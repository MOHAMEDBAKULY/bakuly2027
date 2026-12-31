import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  signOwnerCookie,
  signVisitorCookie,
  verifyOwnerCookie,
  verifyVisitorCookie,
  visitorCookieSecret,
} from "./visitor-cookie";
import { createMemoryVisitorCountStore } from "./visitor-count-store";
import { resolveVisit } from "./visitor-visit";

const secret = visitorCookieSecret({ NODE_ENV: "test" });
const human = { userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36" };

describe("visitor cookie sign and verify", () => {
  it("round-trips a signed visitor claim", () => {
    const value = signVisitorCookie({ id: "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee", n: 7 }, secret);
    assert.deepEqual(verifyVisitorCookie(value, secret), {
      id: "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
      n: 7,
    });
  });

  it("rejects a tampered number", () => {
    const value = signVisitorCookie({ id: "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee", n: 7 }, secret);
    const tampered = value.replace(".7.", ".8.");
    assert.equal(verifyVisitorCookie(tampered, secret), null);
  });

  it("rejects a cookie signed with a different secret", () => {
    const value = signVisitorCookie({ id: "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee", n: 7 }, "other-secret");
    assert.equal(verifyVisitorCookie(value, secret), null);
  });

  it("derives a secret from BLOB_READ_WRITE_TOKEN when VISITOR_COOKIE_SECRET is unset", () => {
    const derived = visitorCookieSecret({
      NODE_ENV: "production",
      BLOB_READ_WRITE_TOKEN: "blob-token",
    });
    const again = visitorCookieSecret({
      NODE_ENV: "production",
      BLOB_READ_WRITE_TOKEN: "blob-token",
    });
    assert.equal(derived, again);
    assert.notEqual(derived, "blob-token");
  });
});

describe("owner cookie", () => {
  it("accepts a signed owner cookie and rejects a raw flag", () => {
    const signed = signOwnerCookie(secret);
    assert.equal(verifyOwnerCookie(signed, secret), true);
    assert.equal(verifyOwnerCookie("1", secret), false);
    assert.equal(verifyOwnerCookie(signOwnerCookie("other-secret"), secret), false);
  });

  it("does not assign a number to an owner browser", async () => {
    const store = createMemoryVisitorCountStore();
    const result = await resolveVisit({
      secret,
      store,
      bot: human,
      ownerCookie: signOwnerCookie(secret),
    });
    assert.equal(result.owner, true);
    assert.equal(result.numbered, false);
    assert.equal(result.setVisitorCookie, undefined);
    assert.equal(await store.readHead(), 0);
  });

  it("keeps an existing visitor number after the owner cookie is set", async () => {
    const store = createMemoryVisitorCountStore();
    const first = await resolveVisit({ secret, store, bot: human });
    assert.equal(first.count, 1);
    const owner = await resolveVisit({
      secret,
      store,
      bot: human,
      visitorCookie: first.setVisitorCookie,
      ownerCookie: signOwnerCookie(secret),
    });
    assert.equal(owner.owner, true);
    assert.equal(owner.numbered, false);
    assert.equal(owner.count, 1);
    assert.equal(await store.readHead(), 1);

    const later = await resolveVisit({
      secret,
      store,
      bot: human,
      visitorCookie: first.setVisitorCookie,
      ownerCookie: signOwnerCookie(secret),
    });
    assert.equal(later.count, 1);
    assert.equal(await store.readHead(), 1);
  });
});
