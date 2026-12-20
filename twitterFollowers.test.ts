import assert from "node:assert/strict";
import { test } from "node:test";

for (const key of [
  "INFURA_PROJECT_ID", "INFURA_SECRET", "ALCHEMY_KEY", "ZAPPER_KEY",
  "SUBGRAPH_KEY", "APP_PASSWORD", "MONGO_URI", "DISCORD_WEBHOOK_URL",
]) process.env[key] = "unused";
process.env.X_API_KEY = "webhook-key";
process.env.BLIPBIRD_API_KEY = "profile-key";
process.env.X_FOLLOWERS_PROVIDER = "blipbird";

test("daily profile reads use the selected credential and preserve zero", async (t) => {
  const { ENV } = await import("./src/utils/env");
  const { default: followers } = await import("./src/utils/fetch/twitterFollowers");
  const mock = t.mock.method(globalThis, "fetch", async () => Response.json({ data: { followers: 0 } }));
  assert.equal(await followers("a&b"), 0);
  const [url, init] = mock.mock.calls[0].arguments;
  assert.ok(url instanceof URL && init);
  assert.equal(url.host, "api.blipbird.com");
  assert.equal(url.searchParams.get("userName"), "a&b");
  assert.equal(new Headers(init.headers).get("X-API-Key"), "profile-key");
  assert.equal(init.redirect, "error");
  assert.equal(ENV.X_API_KEY, "webhook-key");
});

test("an HTTP 200 lookup error is not a follower count", async (t) => {
  const { default: followers } = await import("./src/utils/fetch/twitterFollowers");
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ status: "error", data: { followers: 20 } })
  );
  assert.equal(await followers("missing"), null);
});

test("legacy routing ignores the profile key", async (t) => {
  const { ENV } = await import("./src/utils/env");
  const { default: followers } = await import("./src/utils/fetch/twitterFollowers");
  const mock = t.mock.method(globalThis, "fetch", async () => Response.json({ data: { followers: 42 } }));
  ENV.X_FOLLOWERS_PROVIDER = "twitterapi.io";
  assert.equal(await followers("example"), 42);
  const [url, init] = mock.mock.calls[0].arguments;
  assert.ok(url instanceof URL && init);
  assert.equal(url.host, "api.twitterapi.io");
  assert.equal(new Headers(init.headers).get("X-API-Key"), "webhook-key");
});
