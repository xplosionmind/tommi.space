---
date: 2026-12-02T23:07:10+01:00
tags: [wip, dev/linux]
description: Notes on Post-Quantum Cryptography learnings and adoption.
---
Usually, I don’t follow cryptography and I am not particularly interested in it because I consider it beyond my reach, and there are many humans and robots that are much better ad dealing with it, so I just update things when necessary.

Nevertheless, the NSA published [an advisory recommending an <q>immediate transition to post-quantum cryptography</q>](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) today, and this got me curious. (Update: [unsurprisingly GAFAM are surfing this wave too](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography), now)

Can I switch to ML-DSA and ML-KEM? How?

I started by reading [Filippo Valsorda’s article](https://words.filippo.io/nsa-advisory/ 'What to Make of the NSA Advisory') commenting the news.

[OpenSSH supports and recommends to use `mlkem768x25519-sha256`](https://www.openssh.org/pq.html 'Post-Quantum Cryptography – OpenSSH').