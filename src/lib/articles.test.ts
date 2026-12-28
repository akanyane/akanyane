import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const modules = import.meta.glob<{ frontmatter: Record<string, unknown> }>(
	"/content/*/*.md",
	{ eager: true },
);
const paths = Object.keys(modules);

function linkTarget(href: string) {
	return modules[`/content${href.replace(/#.*$/, "")}.md`];
}

describe.each(paths)("%s", (path) => {
	const { frontmatter } = modules[path];

	it("has the frontmatter its page needs", () => {
		expect(frontmatter.title).toEqual(expect.any(String));
		expect(frontmatter.readTime).toEqual(expect.any(String));
		if (path.startsWith("/content/posts/")) {
			expect(frontmatter.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
			expect(frontmatter.excerpt).toEqual(expect.any(String));
			expect(frontmatter.tags).toEqual(expect.any(Array));
		} else {
			expect(frontmatter.summary).toEqual(expect.any(String));
			expect(["beginner", "intermediate", "advanced"]).toContain(
				frontmatter.difficulty,
			);
		}
	});

	it("only links to published articles", () => {
		if (frontmatter.draft) return;
		const source = readFileSync(`.${path}`, "utf8");
		const links = source.matchAll(/\]\((\/(?:posts|guides)\/[^)]+)\)/g);
		for (const [, href] of links) {
			expect(linkTarget(href), href).toBeDefined();
			expect(linkTarget(href)?.frontmatter.draft, href).toBeFalsy();
		}
	});
});
