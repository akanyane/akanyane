import type { ComponentType } from "react";
import { projects } from "@/lib/content";

interface Article {
	slug: string;
	title: string;
	readTime: string;
	/** Drafts only show up in the dev server. */
	draft?: boolean;
	Content: ComponentType<{ components?: object }>;
}

export interface Post extends Article {
	/** ISO date, e.g. 2026-07-14. */
	date: string;
	excerpt: string;
	tags: string[];
}

export interface Guide extends Article {
	difficulty: "beginner" | "intermediate" | "advanced";
	summary: string;
}

interface ArticleModule<T> {
	default: Article["Content"];
	frontmatter: Omit<T, "slug" | "Content">;
}

/** Turns markdown modules into articles, using the file name as the slug. */
function toArticles<T extends Article>(
	modules: Record<string, ArticleModule<T>>,
): T[] {
	return Object.entries(modules)
		.map(
			([path, module]) =>
				({
					...module.frontmatter,
					slug: path.replace(/^.*\/|\.md$/g, ""),
					Content: module.default,
				}) as T,
		)
		.filter((article) => !article.draft || import.meta.env.DEV);
}

export const posts = toArticles<Post>(
	import.meta.glob<ArticleModule<Post>>("/content/posts/*.md", { eager: true }),
).sort((a, b) => b.date.localeCompare(a.date));

export const guides = toArticles<Guide>(
	import.meta.glob<ArticleModule<Guide>>("/content/guides/*.md", {
		eager: true,
	}),
).sort((a, b) => a.title.localeCompare(b.title));

export type LatestItem =
	| { type: "POST"; title: string; date: string; slug: string }
	| { type: "PROJECT"; title: string; date: string; href: string };

export const latestItems: LatestItem[] = [
	...posts.map((post) => ({
		type: "POST" as const,
		title: post.title,
		date: post.date,
		slug: post.slug,
	})),
	...projects.map((project) => ({
		type: "PROJECT" as const,
		title: project.name,
		date: project.createdAt,
		href: project.homepage ?? project.href,
	})),
]
	.sort((a, b) => b.date.localeCompare(a.date))
	.slice(0, 4);
