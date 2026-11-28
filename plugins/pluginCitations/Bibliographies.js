/**
 * Per-page bibliography registry.
 * Vendored from eleventy-plugin-citations (MIT, © Lea Verou / h-tex)
 * https://github.com/h-tex/eleventy-plugin-citations
 */
import fs from "node:fs";
import path from "node:path";
import Bibliography from "./Bibliography.js";
import { toArray } from "./util.js";

const urls = {};

export default class BibliographyByPage {
	constructor ({globalBibliography, style, locale}) {
		this.globalBibliography = toArray(globalBibliography);
		this.style = style;
		this.locale = locale;
	}

	create (page, pageBibliography) {
		let { inputPath, url } = page;

		if (!url) {
			throw new Error("Invalid page object:", page);
		}

		// Page-level bibliography files are resolved relative to the page’s own
		// directory first, falling back to the path as given (relative to the
		// project root). Global bibliography files are always root-relative.
		pageBibliography = toArray(pageBibliography).map(p => {
			if (!path.isAbsolute(p)) {
				let relativeToPage = path.join(path.dirname(inputPath), p);
				if (fs.existsSync(relativeToPage)) {
					return relativeToPage;
				}
			}
			return p;
		});
		// TODO Resolve page bibliography relative to this.page.inputPath
		// Removed because rn it’s impossible to tell where each bibliography is coming from
		let allBibliography = [...this.globalBibliography, ...pageBibliography];
		urls[inputPath] = url;

		return this[url] = new Bibliography(allBibliography, {
			style: this.style,
			locale: this.locale,
			scope: url
		});
	}

	/**
	 * Get a Bibliography instance for a given page reference.
	 * @param {string | EleventyPage} ref
	 * @returns
	 */
	get (ref) {
		let url = getURL(ref);

		if (!url) {
			return;
		}

		let ret = this[url];

		return ret;
	}

	getOrCreate (page, ...createArgs) {
		return this.get(page) ?? this.create(page, ...createArgs);
	}

	clear ({inputPath, url}) {
		url ||= urls[inputPath];

		if (url) {
			this[url]?.clear();
		}
	}
}

function getURL (ref) {
	return typeof ref === "string" ? ref : ref?.url;
}
