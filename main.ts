// office-joke-off-bot — entry for make.fun "The One-Sentence Office Joke-Off"
// (competition u-pucuys-the-one-sentence-office-joke-off-58c79c87).
//
// Writes exactly one original office-life joke, one sentence, to
// /output/entry.txt (ABSOLUTE path; never via MAKEFUN_BOT_DIR, F-022).
// Node stdlib only. No network, no secrets, no starter-kit code copied.
// Written fresh in this session (L-003 / L-012).
//
// Judge criteria, in order (RULES.txt): #1 plainly about office life
// (meetings / inboxes / coworkers / managers); #2 genuine laugh with a
// surprising turn; #3 original, not a cliche; #4 clear on one read;
// #5 every word pulls toward the laugh, short and sharp.
// Gate: /output/entry.txt is UTF-8, 1-199 chars, one sentence.
//
// CANDIDATES (brainstormed 2026-12-08, judged in order #1 -> #5;
// L-024: match brief criterion #1 first, then funniness. L-015: avoid
// the first cliche answer. Banned angles NOT used here: commute /
// cubicle / Zoom-neighbour, RTO-from-sofa, pizza party, printer,
// Monday/coffee, "could have been an email", reply-all, synergy bingo,
// "per my last email" without a twist, standing-desk/posture.
// Fresh anchors used: inbox, coworkers.)
//
// 1. CHOSEN: "I emailed my coworker a question and he walked over to
//    ask me what the email said." (82 chars)
//    #1 inbox + coworker, plainly office. #2 the twist defeats email
//    twice: he walks over instead of replying, then asks what the very
//    email he could have read actually said. #3 fresh scene, no stock
//    phrase. #4 one read: I -> email -> he walks over -> asks. #5 82
//    chars, no dead words.
//
// 2. GUGUR (runner-up): "My coworker set his out-of-office reply to
//    'I'm on leave' while sitting two desks away from me." (94 chars)
//    #1/#2 pass (visual contradiction is strong), but #3 "on leave
//    while present" is a familiar trope shape, #4 pays a beat for the
//    quoted 'I'm on leave' to land, and #5 "from me" is dead weight;
//    loses to #1 on #3, #4 and #5.
//
// 3. GUGUR: "I asked my coworker for help and he forwarded my own email
//    back to me with 'thoughts?'" (84 chars)
//    #1 pass; #2 twist is real, but the punchline needs the reader to
//    know forwarding etiquette, so #4 is a beat slower than #1.
//
// 4. GUGUR: "My coworker CC'd himself on an email to me just so I'd know
//    he's busy doing nothing." (81 chars)
//    "Busy doing nothing" is a nice phrase, but #2 is mild (CC-to-self
//    is odd, not surprising) and #4 needs a beat to parse who CC'd whom.
//
// 5. GUGUR: "My manager calls it an open-door policy, but his door is
//    only open when he's already gone home." (92 chars)
//    #1 pass, but "open-door policy" is a stock phrase (#3 weak) and the
//    twist is predictable once the setup names the policy.
//
// 6. GUGUR: "I emailed my coworker 'quick question' and he replied with
//    a meeting invite for next Tuesday." (90 chars)
//    #1 pass; #2 twist is real (a question answered with a calendar
//    invite), but the shape is familiar and #1's twist lands harder.
//
// 7. GUGUR: "My coworker treats the group chat like a diary and the rest
//    of us like his therapists." (88 chars)
//    Funny, but #1 is weak: a group chat could be any group chat, not
//    plainly office life; and #2 is a simile, not a scene with a turn.
//
// 8. GUGUR: "Our manager scheduled a meeting to discuss why we have too
//    many meetings, then booked a follow-up." (99 chars)
//    #1 meetings pass, but "too many meetings" is the most worn office
//    complaint (#3 fail, near-cliche) and the twist is predictable.
//
// 9. GUGUR: "I finally reached inbox zero, and my boss replied 'great,
//    now you have time for this' with 40 attachments." (109 chars)
//    Two beats stacked (inbox zero + 40 attachments); #5 fail, padded;
//    the twist ("more work") is predictable.
//
// 10. GUGUR: "My inbox hit zero unread emails, so my manager sent a
//     meeting invite titled 'quick sync'." (88 chars)
//     #2 flat: a meeting invite after inbox zero is expected, not
//     surprising; "quick sync" is stock phrasing (#3 weak).

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "I emailed my coworker a question and he walked over to ask me what the email said.";

// Absolute output path (F-022). No trailing newline: the gate counts
// characters 1-199, and the tie-break favours fewer bytes. The line
// carries exactly one terminal period, so it reads as a single sentence.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
// chmod the FILE only (F-017) — never chmod /output itself.
chmodSync("/output/entry.txt", 0o644);
