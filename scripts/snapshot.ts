import { writeFileSync } from "node:fs";
import { fetchContributions } from "../shared/contributions.ts";

const data = { ...(await fetchContributions()), source: "snapshot" as const };
writeFileSync(new URL("../public/contributions.snapshot.json", import.meta.url), JSON.stringify(data));
console.log(`snapshot: ${data.days.length} days, ${data.stats.total} contributions`);
