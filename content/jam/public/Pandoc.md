---
date: 2021-03-29T05:32:27+02:00
updated: 2026-10-04T12:59:15+02:00
tags: [geek/apps]
permalink: /pandoc/
description: This is a reference document of notes and hacks for [Pandoc](https://pandoc.org).
toc: true
---
{{ description }}

## Cheat sheet

Convert a Word file into a Markdown file, following the [CommonMark](https://commonmark.org/ 'CommonMark official website') standard

```bash
pandoc -f docx -t commonmark --wrap=none -o ~/Desktop/output.md ~/Desktop/input.docx
```

Convert multiple Word files in a folder in a standalone Markdown file

```bash
pandoc *.docx -f docx -t commonmark --wrap=none -s -o ~/Desktop/output.md
pandoc *.md -f commonmark -t odt -s -o ~/Desktop/output.odt
```

<div class='blue box'>

Replace `commonmark` with `commonmark_x` to have more features. See the [list of supported markdown variants](https://pandoc.org/MANUAL.html#markdown-variants 'Markdown variants — Pandoc User’s Guide').

</div>

convert all files in a folder

```bash
for f in *.docx; do pandoc "$f" -f docx -t commonmark --wrap=none -s -o "$f".md; done
```

## Markdown → Wikitext

I am converting Markdown to [MediaWiki](https://mediawiki.org/)’s [Wikitext](https://www.mediawiki.org/wiki/Wikitext 'Wikitext – MediaWiki’s Wiki') very often because I am mirroring my notes from <cite>[The Jam](/jam/)</cite> (hence this website) to <cite>[PaJamas](https://pzwiki.wdka.nl/mediadesign/User:Tommi/PaJamas 'User:Tommi/PaJamas on the XPUB Wiki')</cite> (on the [XPUB Wiki](https://pzwiki.wdka.nl/mediadesign/)).

The default parameters of the conversion are not great, and I had to edit the configuration and create a Lua filter in order to achieve the result I intended.

- Specifying `-auto_identifiers` both in `--from` and in `--to` to avoid the creation of `<span id=heading-id></span>` before every heading.

```bash
pandoc input.md \
	--from=markdown-auto_identifiers \
	--to=mediawiki-auto_identifiers \
	--lua-filter=wiki-filter.lua \
	--wrap=none \
	-o output.wiki
```

## Academic writing with Pandoc

![Academic writing with Pandoc](Academic%20writing%20with%20Pandoc.md)
