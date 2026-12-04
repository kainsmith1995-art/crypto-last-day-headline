import { mkdir, writeFile } from "node:fs/promises";

const headline = "Crypto's Last Day: The Blockchain Keeps the Receipts—and Everyone Else Keeps the Bags";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", headline, "utf8");
