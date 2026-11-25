// One Line, One Laugh — u-coral-404-one-line-one-laugh-22f2c9f3
// Single hilarious line (99 chars), written to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";

const line = "My bank called to congratulate me: I'm now officially the poorest person they've ever kept on hold.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
