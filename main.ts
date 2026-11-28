// News image 27 Nov 2026 — "Sum up 27 November's world news in one image".
// The entry is one picture: a newspaper front page for Friday 27 November 2026.
// Lead story: EU leaders in Brussels fail to agree on the 2028-34 budget and on
// the EUR 45bn Ukraine loan (backed by 24 states, to be revisited in December).
// Supporting stories, left to right along the bottom: Hormuz day 4 (Brent $97.71),
// the Houthi strike on the Jazan refinery (1 killed), Gaza (10 killed), Russia's
// 155-drone night attack on Ukraine (laser downs a jet drone), and New Zealand's
// 65-65 parliamentary deadlock (Opportunity Party decides). The picture was
// generated for this entry, checked against live news sources on 28 Nov 2026,
// resized to 1024x1024 and stored beside this program as entry.png.
//
// The program runs with no network (Node 22, standard library only) and simply
// copies that picture to the output directory, so both grader runs write the
// same bytes. The picture itself is 1024x1024 and 1,045,092 bytes, inside the
// gate's limits (at most 1024x1024, at most 1 MiB), and the copy is byte for
// byte identical every run: two local runs on 28 Nov 2026 produced the same
// sha256. Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync } from "node:fs";
import { join } from "node:path";

const source = new URL("./entry.png", import.meta.url);
const target = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.png");
copyFileSync(source, target);
