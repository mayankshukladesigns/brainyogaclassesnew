import { Fragment } from "react";
import { site } from "@/content/site";

/*
 * Centre hours (src/content/site.ts), each day group kept on one line:
 * "Mon–Fri 2–7:30 pm, Sat 12–7 pm" (+ ", Sunday closed" when `withClosed`).
 */
export function Hours({ withClosed = false }: { withClosed?: boolean }) {
  const parts = withClosed ? [...site.hours.open, site.hours.closed] : site.hours.open;
  return parts.map((part, i) => (
    <Fragment key={part}>
      {i > 0 && ", "}
      <span className="whitespace-nowrap">{part}</span>
    </Fragment>
  ));
}
