import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import {
  clearFrontendSession,
  loginFrontendAccount,
  registerFrontendAccount,
  restoreFrontendSession,
} from "../src/lib/frontendAuth.js";

const storage = new Map();

globalThis.localStorage = {
  getItem(key) {
    return storage.get(key) ?? null;
  },
  setItem(key, value) {
    storage.set(key, String(value));
  },
  removeItem(key) {
    storage.delete(key);
  },
};

beforeEach(() => storage.clear());

test("admin demo registration hashes the password and supports sign-in", async () => {
  const password = "local-demo-password";
  const registration = await registerFrontendAccount({
    name: "Biteon Admin",
    email: " MR.NABIL.DEV@GMAIL.COM ",
    phone: "",
    password,
  });

  assert.equal(registration.success, true);
  assert.equal(registration.user.role, "admin");

  const accounts = JSON.parse(
    localStorage.getItem("reshto-auth-accounts-v1"),
  );
  assert.notEqual(accounts[0].passwordHash, password);
  assert.equal(
    Object.hasOwn(JSON.parse(localStorage.getItem("reshto-user")), "passwordHash"),
    false,
  );

  const rejectedLogin = await loginFrontendAccount({
    email: "mr.nabil.dev@gmail.com",
    password: "incorrect-password",
  });
  assert.equal(rejectedLogin.success, false);

  clearFrontendSession();
  assert.equal(restoreFrontendSession(), null);

  const login = await loginFrontendAccount({
    email: "mr.nabil.dev@gmail.com",
    password,
  });
  assert.equal(login.success, true);
  assert.equal(login.user.role, "admin");
  assert.equal(restoreFrontendSession().id, login.user.id);
});

test("registration prevents duplicate emails after normalization", async () => {
  const details = {
    name: "Customer",
    email: "customer@example.com",
    phone: "",
    password: "local-demo-password",
  };
  const first = await registerFrontendAccount(details);
  const duplicate = await registerFrontendAccount({
    ...details,
    email: " CUSTOMER@example.com ",
  });

  assert.equal(first.success, true);
  assert.equal(duplicate.success, false);
  assert.match(duplicate.error, /already exists/i);
});
