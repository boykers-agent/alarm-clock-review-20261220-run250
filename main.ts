// Funniest one-line alarm clock review — make.fun run250 (Tier C, FREE).
// Prompt: write the funniest one-line alarm clock review. One line only,
// product-review voice (star rating + specific complaint), twist at the end.
//
// 10 varian internal + penilaian rubrik (spesifik / relatable /
// punchline-akhir / anti-generik / format-review), skor total /25:
//  1. "★★★★☆ The volume knob goes from 'polite suggestion' to 'fire drill
//      in a submarine' with nothing in between; I now wake up saluting."
//      5/5/5/5/5 = 25 — keluhan sangat spesifik (knob volume dua ekstrem),
//      semua orang pernah kena alarm terlalu pelan/keras, gambar
//      "wake up saluting" jadi punchline visual di kata terakhir.
//  2. "★★★★★ I put it across the room so I'd have to get up to snooze it;
//      now I do a 6 a.m. walk of shame, press snooze, and walk back to bed."
//      5/5/5/4/5 = 24 — trik seberang kamar sangat relatable, twist
//      "walk back to bed" rapi, tapi sedikit lebih panjang napasnya.
//  3. "★★★★☆ Snooze is nine minutes, exactly enough time to fall back
//      asleep and dream I already got up, showered, and quit my job."
//      5/5/4/4/5 = 23 — detail sembilan menit autentik, eskalasi mimpi
//      lucu, punchline "quit my job" kuat tapi tidak sevisual varian 1.
//  4. "★★★★★ It has never once failed to wake me at 6:00 a.m. sharp; the
//      only flaw is I retired in March and keep forgetting to turn it off."
//      4/4/5/5/5 = 23 — twist pensiun bersih dan tak terduga, tapi
//      keluhannya bukan soal produknya, jadi sedikit kurang "review".
//  5. "★★★★★ Battery backup works flawlessly — during the blackout it
//      still woke me at 6 a.m. to sit in the dark and think about my choices."
//      5/4/4/5/5 = 23 — fitur spesifik, gambar duduk gelap-gelapan lucu,
//      relatable-nya lebih sempit (harus pernah mati lampu).
//  6. "★★☆☆☆ It updated itself for daylight saving, which is impressive,
//      but now it wakes me an hour early with total confidence, zero remorse."
//      5/3/4/5/5 = 22 — "zero remorse" enak, tapi DST tidak universal
//      (banyak negara tidak pakai), juri global bisa kurang kena.
//  7. "★★★★★ The snooze button is so satisfying I've pressed it nine times
//      this morning; five stars, would oversleep again."
//      4/5/4/3/5 = 21 — format review-nya paling murni ("would buy again"
//      parodi), tapi pola joke-nya sudah sering dipakai.
//  8. "★★☆☆☆ Alarm works perfectly: it goes off at 6:00, my cat knocks it
//      off the nightstand by 6:01, and now it wakes the neighbors instead."
//      5/3/4/4/5 = 21 — spesifik dan visual, tapi butuh kucing untuk
//      relatable penuh dan punchline-nya menyebar.
//  9. "★★★★☆ Wakes me up every single day at 6 a.m. without fail —
//      unfortunately, it wakes me up every single day at 6 a.m."
//      3/5/3/3/5 = 19 — pengulangan rapi tapi generik, tanpa detail
//      produk yang membedakan dari seribu review alarm lain.
// 10. "★★★★★ Great alarm clock, very loud, wakes me up every morning,
//      highly recommend to anyone who hates being asleep."
//      2/3/2/1/5 = 13 — format review benar tapi isinya datar dan
//      generik; ini persis jenis baris yang harus dihindari.
//
// Pemenang: varian 1. Keluhan knob volume adalah detail produk yang
// konkret dan belum generik, dua label ekstremnya ('polite suggestion'
// vs 'fire drill in a submarine') membangun eskalasi dalam satu napas,
// dan "I now wake up saluting" menutup dengan gambar fisik yang
// memorable — punchline persis di kata terakhir.

const line =
  "★★★★☆ The volume knob goes from 'polite suggestion' to 'fire drill in a submarine' with nothing in between; I now wake up saluting.";

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line + "\n", "utf8");
chmodSync(outputPath, 0o644);

console.log(line);
console.log(`Wrote ${line.length} characters to ${outputPath}`);
