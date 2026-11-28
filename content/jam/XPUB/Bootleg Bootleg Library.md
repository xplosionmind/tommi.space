---
date: 2026-10-01T13:54:53+02:00
updated: 2026-10-03T13:31:45+02:00
tags: [XPUB/RapidPrototype]
permalink: /xpub/bbl/
redirect_from: [/bbl/]
description: A scrappy, essential, bootleg version of XPUB’s Bootleg Library. It sits on my desk in the XPUB Studio.
image: /assets/xpub/bootleg-bootleg-library.jpg
---
<figure>
	<img src='{{ image }}' alt='The Bootleg-Bootleg Library sign described below, on my desk on the XPUB Studio.'>
</figure>

As I returned to Rotterdam after the summer, I had a pile of books, zines, and leaflets I ~~hoarded~~collected over the past year.

Finally, I found some time to sort it. Once I was done, I hated the idea of placing them back on a shelf and forgetting them there. Furthermore, I am keen to explore and play with the concept of sharing, be it for tools^[See the [Toolitheque](Toolitheque.md)] or for books^[See XPUB’s original [Bootleg Library](https://pzwiki.wdka.nl/mediadesign/The_bootleg_library 'The bootleg library – XPUB Wiki')].

Therefore, I brought all the books to the XPUB Studio, and placed them on my desk.

Just below the books, I stuck a <q>Bootleg Bootleg Library</q> sign and a QR code to scan if someone is interested in borrowing a volume.

The sign consists of one sheet of paper whose borders I burnt with [Kiki](https://pzwiki.wdka.nl/mediadesign/User:Kiki 'Kiki’s user page on the XPUB Wiki')’s lighter, in order to give it an antique look. The graphic was made with [Inkscape](https://inkscape.org) and the typeface of the text is [Garabosse Nonpareille](https://u270d.eesab.fr/projets/garabosse/ 'The page of Garabosse in the U+270D website').

I quickly made the QR Code using the `qrencode` command line tool^[[`qrencode`’s project page](https://fukuchi.org/en/works/qrencode/)] and encoding a `mailto:` link^[[Email links documentation on MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_links#email_links)] in the string:

```zsh
qrencode -o library-sign.svg -m 0 -t SVG 'mailto:email.redacted.to.avoid.spam@example.org?subject=Bootleg-Bootleg%20Library%20Loan'
```

<div class=embed><embed type=application/pdf src='/xpub/Bootleg-Bootleg%20Library.pdf'/></div>

## Potential developments

- Creating a catalogue or a simple list of the books, because some are not easily visible without browsing
- Connect this to a wider book exchange database, e.g. [Inventaire](https://inventaire.org)
