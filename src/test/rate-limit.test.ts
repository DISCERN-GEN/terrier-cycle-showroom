import { expect, it } from "vitest";
import { allowRequest } from "@/lib/rate-limit.server";

it("blocks the 13th chat message within a minute and allows again after", () => {
  for (let i = 0; i < 12; i++) expect(allowRequest("ip-a", 1000 + i)).toBe(true);
  expect(allowRequest("ip-a", 2000)).toBe(false);
  expect(allowRequest("ip-b", 2000)).toBe(true);
  expect(allowRequest("ip-a", 70_000)).toBe(true);
});
