import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Markdown } from "@/components/markdown";
import { posts } from "@/lib/articles";
import { formatDate } from "@/lib/format-date";
import { usePageTitle } from "@/lib/page-title";

export const Route = createFileRoute("/posts/$slug")({
	loader: ({ params }) => {
		const post = posts.find((p) => p.slug === params.slug);
		if (!post) throw notFound();
		return post;
	},
	component: PostDetail,
});

function PostDetail() {
	const post = Route.useLoaderData();
	usePageTitle(post.title);

	return (
		<article>
			<Link
				to="/posts"
				className="mb-[14px] inline-block font-mono text-[13px] text-brand"
			>
				$ cd ../posts
			</Link>
			<div className="mb-[14px] font-mono text-xs text-muted-foreground">
				{formatDate(post.date, { year: "numeric" })} · {post.readTime}
			</div>
			<h1 className="mb-4 max-w-[760px] font-mono text-[32px] font-bold leading-[1.2] text-foreground">
				{post.title}
			</h1>
			<p className="mb-11 max-w-[680px] text-base leading-[1.65] text-muted-foreground">
				{post.excerpt}
			</p>
			<Markdown content={post.Content} />
		</article>
	);
}
