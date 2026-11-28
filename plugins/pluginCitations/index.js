/**
 * pluginCitations — Citations & Bibliography for 11ty, rendered with Liquid.
 *
 * Fork of eleventy-plugin-citations (MIT, © Lea Verou / h-tex)
 * https://github.com/h-tex/eleventy-plugin-citations
 * rewritten to render citations through Liquid (liquidjs) instead of Nunjucks.
 *
 * Usage:
 *   import pluginCitations from "./plugins/pluginCitations/index.js";
 *   eleventyConfig.addPlugin(pluginCitations, {
 *     citationTemplate: "includes/citations.liquid", // optional
 *     bibliography: "bib.bib",
 *   });
 *
 * Options:
 *   citationTemplate {string}  Path to a Liquid template used to render each citation.
 *   citationRender {function}  Custom render function, receives {parts, text, uuid, impliedCitations}.
 *   style / locale             CSL style & locale (defaults: Vancouver, en-US).
 *   bibliography {string|string[]}  Global BibTeX file(s); pages may add more via a `bibliography` data key.
 */
import { Liquid } from "liquidjs";

import { readTextFile } from "./util.js";
import Bibliography from "./Bibliography.js";
import Bibliographies from "./Bibliographies.js";
import * as citations from "./citations.js";

export { Bibliography };

const liquid = new Liquid();

const defaultTemplate = `<span class=citation>
	{%- for part in parts -%}
		{%- if part.citation -%}
			<a href='#bib-{{ part.citation.id }}'
				class='reference{% if part.citation.missing %} missing{% endif %}'
				id='ref-bib-{{ part.citation.id }}'>{{ part.text }}</a>
		{%- else -%}
			{{ part }}
		{%- endif -%}
	{%- endfor -%}
</span>`;

function defaultRenderCitation (citationTemplate) {
	let source = citationTemplate
		? readTextFile(citationTemplate, {
			description: "citation template",
			mustNotBeEmpty: true,
		})
		: defaultTemplate;
	let template = liquid.parse(source);
	return info => liquid.renderSync(template, info);
}

let doiTemplates = {
	url: '<a href="$&" class="doi">$&</a>',
	id: '<a href="https://doi.org/$1" class="doi">$1</a>',
};

/**
 * Wrap bare URLs in anchor tags. Existing anchors are left untouched
 * (so this composes with the doi_link option), and trailing punctuation
 * that is almost certainly not part of the URL is kept out of the link.
 */
function linkifyUrls (html) {
	return html.split(/(<a\b[^>]*>[\s\S]*?<\/a>)/g).map((part, index) => {
		if (index % 2 === 1) {
			// Existing anchor element, leave it as is
			return part;
		}
		return part.replace(/https?:\/\/[^\s<>"']+/g, url => {
			let trailing = "";
			let punctuation = url.match(/[.,;:]+$/);
			if (punctuation) {
				trailing = punctuation[0];
				url = url.slice(0, -trailing.length);
			}
			if (url.endsWith(")") && !url.includes("(")) {
				trailing = ")" + trailing;
				url = url.slice(0, -1);
			}
			return `<a href="${url}">${url}</a>${trailing}`;
		});
	}).join("");
}

export default function (config, {
	citationTemplate,
	citationRender = defaultRenderCitation(citationTemplate),
	style, locale, // defaults set in Bibliography
	bibliography: globalBibliography,
} = {}) {
	const references = new Bibliographies({globalBibliography, style, locale});

	/**
	 * Read a value from the template data cascade, no matter how the function
	 * was invoked. In Eleventy’s Liquid engine:
	 * — filters are called with `this` bound to the liquidjs filter context
	 *   (the liquidjs Context is at `this.context`),
	 * — paired shortcodes are called with `this` bound to Eleventy’s normalized
	 *   scope (the liquidjs Context is at `this.ctx`).
	 * In both cases Eleventy augments `page` and `eleventy` onto `this`
	 * (as lazy getter functions when strictVariables is enabled).
	 */
	function templateData (scope, key) {
		let value = scope[key];
		if (typeof value === "function") {
			value = value();
		}
		if (value !== undefined) {
			return value;
		}
		let liquidContext = scope.context ?? scope.ctx;
		if (typeof liquidContext?.get === "function") {
			return liquidContext.get([key]);
		}
	}

	/**
	 * Get the Bibliography instance for a page, pre-registering the citations
	 * found in its raw input if that has not been done yet.
	 *
	 * Citations are normally processed when the rendered content goes through
	 * the `citations` filter in the layout — but that happens *after* the
	 * template body has rendered, so a `references` loop in the body would
	 * always see an empty list. Pre-registering here makes `references`
	 * usable anywhere: cite() results are memoized, so the layout pass later
	 * reuses them instead of double-citing.
	 *
	 * Caveat: citations that only appear in the *rendered* output but not in
	 * the raw input (e.g. emitted by shortcodes, includes, or embeds) are
	 * registered during the layout pass, hence numbered after the others.
	 */
	function getReferences (page, bibliography) {
		let refs = references.getOrCreate(page, bibliography);

		// Note: Eleventy runs computed data functions through a proxy pass to
		// discover their dependencies, so this runs for every page — don’t
		// bother pre-scanning pages without any bibliography configured.
		if (!refs.prescanned && refs.paths.length > 0 && page?.rawInput) {
			refs.prescanned = true;
			// Drop front matter before scanning for citation patterns
			let rawInput = page.rawInput.replace(/^---\S*\n[\s\S]*?\n---(?:\n|$)/, "");
			for (let sequence of citations.parse(rawInput)) {
				refs.cite(sequence.parsed);
			}
		}

		return refs;
	}

	function renderCitations (content) {
		let refs = getReferences(templateData(this, "page"), templateData(this, "bibliography"));

		return citations.render(content, refs, {
			render: citationRender,
		});
	}

	config.addGlobalData("referencesByPage", references);

	let eleventyComputed = config.globalData.eleventyComputed ?? {};
	config.addGlobalData("eleventyComputed", {
		...eleventyComputed,
		references (data) {
			if (data.page?.url) {
				let refs = getReferences(data.page, data.bibliography);
				return refs?.sortedReferences ?? [];
			}
		}
	});

	config.addFilter("citations", renderCitations);
	config.addPairedShortcode("citations", renderCitations);

	// Both filters accept a reference object, an {id} object, or a plain id string,
	// so they can be used as `{{ ref | bibliography_entry }}` or `{{ "key" | bibliography_entry }}`.
	config.addFilter("bibliography_citation", function (ref) {
		let id = typeof ref === "string" ? ref : ref?.id;
		let refs = getReferences(templateData(this, "page"), templateData(this, "bibliography"));
		let ret = refs.format(id);
		return ret.citation ?? `[${id}]`;
	});

	config.addFilter("bibliography_entry", function (ref, doi_link) {
		let id = typeof ref === "string" ? ref : ref?.id;
		let refs = getReferences(templateData(this, "page"), templateData(this, "bibliography"));
		let formatted = refs.format(id);
		if (!formatted) {
			return `[${id}]`;
		}
		let ret = formatted.entry ?? formatted.html;

		// --- is used to create em dashes in LaTeX
		ret = ret.replaceAll(/-{3}/g, "—");

		if (doi_link) {
			let template = doiTemplates[doi_link] ?? doi_link;
			ret = ret.replaceAll(/https?:\/\/doi\.org\/(10\.\d{4,9}\/[\w.:\/\(\)-]*\w)/gi, template);
		}

		// Make URLs in the entry clickable
		ret = linkifyUrls(ret);

		return ret;
	});

	// Run me before --watch or --serve re-runs
	config.on("eleventy.beforeWatch", async (changedFiles) => {
		for (let inputPath of changedFiles) {
			references.clear({inputPath});
		}
	});
}
