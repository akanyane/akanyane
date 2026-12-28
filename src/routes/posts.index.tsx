import { createFileRoute, Link } from "@tanstack/react-router";

import { posts } from "@/lib/articles";
import { formatDate } from "@/lib/format-date";
import { usePageTitle } from "@/lib/page-title";

export const Route = createFileRoute("/posts/")({ component: Posts });

function Posts() {
	usePageTitle("Posts");

	return (
		<div>
			<div className="mb-[14px] font-mono text-[13px] text-brand">
				$ cat posts/*.md
			</div>
			<h1 className="mb-11 font-mono text-[32px] font-bold text-foreground">
				Posts
			</h1>
			{posts.length === 0 && (
				<p className="text-sm text-muted-foreground">Nothing published yet.</p>
			)}
			<div className="flex flex-col border-t border-border">
				{posts.map((post) => (
					<div
						key={post.slug}
						className="border-b border-border py-[26px] last:border-b-0"
					>
						<div className="mb-2 font-mono text-xs text-muted-foreground">
							{formatDate(post.date, { year: "numeric" })} · {post.readTime}
						</div>
						<Link
							to="/posts/$slug"
							params={{ slug: post.slug }}
							className="mb-2 block font-mono text-[19px] font-semibold text-foreground transition-colors hover:text-brand"
						>
							{post.title}
						</Link>
						<p className="mb-3 max-w-[640px] text-sm leading-[1.6] text-muted-foreground">
							{post.excerpt}
						</p>
						<div className="flex gap-2">
							{post.tags.map((tag) => (
								<span key={tag} className="font-mono text-[11px] text-brand">
									#{tag}
								</span>
							))}
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
