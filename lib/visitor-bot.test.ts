import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isBotVisit } from "./visitor-bot";
import { createMemoryVisitorCountStore } from "./visitor-count-store";
import { visitorCookieSecret } from "./visitor-cookie";
import { resolveVisit } from "./visitor-visit";

describe("bot filter", () => {
  const blocked = [
    "",
    "WhatsApp/2.24.1",
    "facebookexternalhit/1.1",
    "LinkedInBot/1.0",
    "Twitterbot/1.0",
    "Slackbot-LinkExpanding 1.0",
    "Discordbot/2.0",
    "TelegramBot (like TwitterBot)",
    "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
    "Mozilla/5.0 (compatible; ExampleCrawler/1.0)",
    "SomethingSpider",
    "LinkPreview/1.0",
    "HeadlessChrome/131.0.0.0",
  ];

  for (const userAgent of blocked) {
    it(`treats ${JSON.stringify(userAgent)} as a bot`, () => {
      assert.equal(isBotVisit({ userAgent }), true);
    });
  }

  it("treats prefetch purpose headers as bots", () => {
    assert.equal(
      isBotVisit({
        userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
        purpose: "prefetch",
      }),
      true,
    );
    assert.equal(
      isBotVisit({
        userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
        secPurpose: "prefetch;prerender",
      }),
      true,
    );
  });

  it("lets a normal browser through", () => {
    assert.equal(
      isBotVisit({
        userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
      }),
      false,
    );
  });

  it("returns the current total and assigns no number to a bot", async () => {
    const store = createMemoryVisitorCountStore();
    const secret = visitorCookieSecret({ NODE_ENV: "test" });
    await resolveVisit({
      secret,
      store,
      bot: { userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36" },
    });
    const bot = await resolveVisit({
      secret,
      store,
      bot: { userAgent: "Googlebot/2.1" },
    });
    assert.equal(bot.numbered, false);
    assert.equal(bot.count, 1);
    assert.equal(bot.setVisitorCookie, undefined);
    assert.equal(await store.readHead(), 1);
  });
});
