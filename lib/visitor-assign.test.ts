import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { assignNextVisitorNumber, createMemoryVisitorCountStore } from "./visitor-count-store";
import { signVisitorCookie, visitorCookieSecret } from "./visitor-cookie";
import { resolveVisit } from "./visitor-visit";

const human = { userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36" };

describe("visitor number assignment", () => {
  it("gives concurrent visitors unique numbers when claims conflict", async () => {
    const store = createMemoryVisitorCountStore({ claimDelayMs: 15 });
    const numbers = await Promise.all(Array.from({ length: 12 }, () => assignNextVisitorNumber(store)));
    assert.deepEqual([...numbers].sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    assert.equal(await store.readHead(), 12);
  });

  it("starts from a stale head and skips numbers that are already claimed", async () => {
    const store = createMemoryVisitorCountStore({ claimed: [1, 2, 3], head: 0 });
    const next = await assignNextVisitorNumber(store);
    assert.equal(next, 4);
  });

  it("does not assign a new number when a valid visitor cookie is present", async () => {
    const store = createMemoryVisitorCountStore();
    const secret = visitorCookieSecret({ NODE_ENV: "test" });
    const first = await resolveVisit({ secret, store, bot: human });
    assert.equal(first.count, 1);
    assert.equal(first.numbered, true);
    const cookie = first.setVisitorCookie;
    assert.ok(cookie);

    const again = await resolveVisit({
      secret,
      store,
      bot: human,
      visitorCookie: cookie,
    });
    assert.equal(again.count, 1);
    assert.equal(again.numbered, true);
    assert.equal(again.setVisitorCookie, undefined);
    assert.equal(await store.readHead(), 1);
  });

  it("lets a second browser take the next number", async () => {
    const store = createMemoryVisitorCountStore();
    const secret = visitorCookieSecret({ NODE_ENV: "test" });
    const first = await resolveVisit({ secret, store, bot: human });
    const second = await resolveVisit({ secret, store, bot: human });
    assert.equal(first.count, 1);
    assert.equal(second.count, 2);
  });

  it("ignores a forged visitor cookie and assigns a real number", async () => {
    const store = createMemoryVisitorCountStore();
    const secret = visitorCookieSecret({ NODE_ENV: "test" });
    const forged = signVisitorCookie({ id: "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee", n: 99 }, "other-secret");
    const result = await resolveVisit({ secret, store, bot: human, visitorCookie: forged });
    assert.equal(result.count, 1);
    assert.equal(result.numbered, true);
  });
});
