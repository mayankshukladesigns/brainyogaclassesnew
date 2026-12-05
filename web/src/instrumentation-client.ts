import { initBotId } from "botid/client/core";

/*
 * Vercel BotID, Basic mode (SECURITY-PROMPT §3.3): marks requests to the
 * enquiry endpoint so the server's checkBotId() can tell people from bots.
 *
 * Only in builds made on Vercel (NEXT_PUBLIC_BOTID is set in next.config.ts):
 * elsewhere BotID's challenge script doesn't exist, and loading it would only
 * log a 404. The script is served from our own origin, so the CSP is unchanged.
 */
if (process.env.NEXT_PUBLIC_BOTID === "1") {
  initBotId({ protect: [{ path: "/api/enquiry", method: "POST" }] });
}
