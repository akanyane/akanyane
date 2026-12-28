import { readdirSync, readFileSync } from "node:fs";
import mdx from "@mdx-js/rollup";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import viteReact from "@vitejs/plugin-react";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import type { Plugin } from "vite";
import { defineConfig } from "vite";

interface HastNode {
	tagName?: string;
	data?: { meta?: string | null };
	properties?: Record<string, unknown>;
	children?: HastNode[];
}

/** Exposes the text after a code fence's language as the block's label. */
function rehypeCodeLabel() {
	return function visit(node: HastNode) {
		const meta = node.children?.[0]?.data?.meta;
		if (node.tagName === "pre" && meta) {
			node.properties = { ...node.properties, "data-label": meta };
		}
		node.children?.forEach(visit);
	};
}

function publishedSlugs(dir: "posts" | "guides") {
	const root = new URL(`./content/${dir}/`, import.meta.url);
	return readdirSync(root)
		.filter((file) => file.endsWith(".md"))
		.filter(
			(file) =>
				!/^draft: true$/m.test(readFileSync(new URL(file, root), "utf8")),
		)
		.map((file) => `${dir}/${file.slice(0, -3)}`);
}

/** Emits sitemap.xml with the static pages and every published article. */
function sitemap(): Plugin {
	return {
		name: "sitemap",
		apply: "build",
		generateBundle() {
			const posts = publishedSlugs("posts");
			const paths = [
				"",
				"projects",
				"tools",
				"cheatsheets",
				"about",
				"guides",
				...publishedSlugs("guides"),
				...(posts.length > 0 ? ["posts", ...posts] : []),
			];
			const urls = paths
				.map((path) => `  <url><loc>https://akanyane.dev/${path}</loc></url>\n`)
				.join("");
			this.emitFile({
				type: "asset",
				fileName: "sitemap.xml",
				source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}</urlset>\n`,
			});
		},
	};
}

const config = defineConfig({
	resolve: { tsconfigPaths: true },
	plugins: [
		devtools(),
		tailwindcss(),
		{
			enforce: "pre",
			...mdx({
				remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter],
				rehypePlugins: [rehypeCodeLabel],
			}),
		},
		tanstackRouter({ target: "react", autoCodeSplitting: true }),
		viteReact({ include: /\.(md|tsx?|jsx?)$/ }),
		sitemap(),
	],
});

export default config;
