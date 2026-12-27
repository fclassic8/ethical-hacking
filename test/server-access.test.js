import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import test from "node:test";

async function freePort() {
  const server = net.createServer();
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const { port } = server.address();
  await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  return port;
}

async function waitForServer(baseUrl, child) {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    if (child.exitCode !== null) throw new Error(`Test server exited with code ${child.exitCode}.`);
    try {
      const response = await fetch(`${baseUrl}/api/health`);
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error("Test server did not become ready.");
}

async function api(baseUrl, endpoint, { method = "GET", cookie, body } = {}) {
  const response = await fetch(`${baseUrl}${endpoint}`, {
    method,
    headers: {
      ...(cookie ? { cookie } : {}),
      ...(body ? { "content-type": "application/json" } : {})
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  const data = await response.json();
  return {
    response,
    data,
    cookie: response.headers.get("set-cookie")?.split(";")[0]
  };
}

test("admin unlock, learner isolation, course publishing, and public file boundary", async () => {
  const temporaryDirectory = await mkdtemp(path.join(os.tmpdir(), "hacker-c-test-"));
  const port = await freePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const child = spawn(process.execPath, ["server.js"], {
    cwd: path.resolve(import.meta.dirname, ".."),
    env: {
      ...process.env,
      ADMIN_EMAIL: "owner@example.test",
      ADMIN_UNLOCK_PASSWORD: "test-admin-unlock-secret",
      DATABASE_PATH: path.join(temporaryDirectory, "hacker-c.sqlite"),
      PORT: String(port)
    },
    stdio: "ignore"
  });

  try {
    await waitForServer(baseUrl, child);

    assert.equal((await fetch(`${baseUrl}/manage.html`)).status, 200);
    assert.equal((await fetch(`${baseUrl}/server.js`)).status, 404);
    assert.equal((await fetch(`${baseUrl}/data/hacker-c.sqlite`)).status, 404);

    const learnerResponse = await api(baseUrl, "/api/auth/register", {
      method: "POST",
      body: { name: "First Visitor", email: "student@example.test", password: "learner-password-123" }
    });
    assert.equal(learnerResponse.response.status, 201);
    assert.equal(learnerResponse.data.user.role, "learner");

    const adminResponse = await api(baseUrl, "/api/auth/register", {
      method: "POST",
      body: { name: "Course Owner", email: "OWNER@example.test", password: "owner-password-123" }
    });
    assert.equal(adminResponse.response.status, 201);
    assert.equal(adminResponse.data.user.adminAccount, true);
    const adminCookie = adminResponse.cookie;
    const learnerCookie = learnerResponse.cookie;

    const adminState = await api(baseUrl, "/api/auth/me", { cookie: adminCookie });
    assert.equal(adminState.data.user.adminUnlocked, false);
    assert.equal(adminState.data.user.role, "learner");

    const course = {
      title: "I Know the OS",
      description: "Starter course",
      level: "BEGINNER",
      status: "READY",
      modules: [{
        title: "Introduction",
        subtitle: "",
        objectives: [],
        sections: [{ type: "text", title: "Lesson material", body: "Original lesson text." }],
        activities: [],
        resources: [],
        quiz: null
      }],
      test: { title: "Course Test", questions: [] }
    };

    const lockedWrite = await api(baseUrl, "/api/courses/1", {
      method: "PUT",
      cookie: adminCookie,
      body: course
    });
    assert.equal(lockedWrite.response.status, 403);

    const learnerUnlock = await api(baseUrl, "/api/admin/unlock", {
      method: "POST",
      cookie: learnerCookie,
      body: { password: "test-admin-unlock-secret" }
    });
    assert.equal(learnerUnlock.response.status, 403);

    const wrongPassword = await api(baseUrl, "/api/admin/unlock", {
      method: "POST",
      cookie: adminCookie,
      body: { password: "incorrect-password" }
    });
    assert.equal(wrongPassword.response.status, 401);

    const unlocked = await api(baseUrl, "/api/admin/unlock", {
      method: "POST",
      cookie: adminCookie,
      body: { password: "test-admin-unlock-secret" }
    });
    assert.equal(unlocked.response.status, 200);
    assert.equal(unlocked.data.user.role, "admin");

    const saved = await api(baseUrl, "/api/courses/1", {
      method: "PUT",
      cookie: adminCookie,
      body: course
    });
    assert.equal(saved.response.status, 200);

    const learnerWrite = await api(baseUrl, "/api/courses/1", {
      method: "PUT",
      cookie: learnerCookie,
      body: course
    });
    assert.equal(learnerWrite.response.status, 403);

    const learnerCourses = await api(baseUrl, "/api/courses", { cookie: learnerCookie });
    assert.equal(learnerCourses.data.courses[1].modules[0].sections[0].body, "Original lesson text.");
  } finally {
    child.kill("SIGTERM");
    if (child.exitCode === null) await once(child, "exit");
    await rm(temporaryDirectory, { recursive: true, force: true });
  }
});
