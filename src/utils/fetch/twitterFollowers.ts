import z from "zod";

import { logErrorEmbed } from "../coms/logAction";
import { ENV } from "../env";

const FollowerResponseZ = z.object({
  data: z.object({
    followers: z.number().int().nonnegative()
  })
});

async function getTwitterFollowers(username: string): Promise<number | null> {
  try {
    const useBlipbird = ENV.X_FOLLOWERS_PROVIDER === "blipbird";
    const key = useBlipbird ? ENV.BLIPBIRD_API_KEY : ENV.X_API_KEY;
    if (!key) throw new Error("Missing follower lookup credential");
    const host = useBlipbird ? "api.blipbird.com" : "api.twitterapi.io";
    const url = new URL(`https://${host}/twitter/user/info`);
    url.searchParams.set("userName", username);
    const response = await fetch(url, {
      headers: { "X-API-Key": key },
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) throw new Error(`Follower lookup returned HTTP ${response.status}`);
    const data = await response.json();
    if (data?.status === "error") throw new Error("X profile unavailable");
    return FollowerResponseZ.parse(data).data.followers;
  } catch (err) {
    await logErrorEmbed(`**Unable to fetch twitter followers for @${username} - ${err}**`);
    return null;
  }
}

export default getTwitterFollowers;
