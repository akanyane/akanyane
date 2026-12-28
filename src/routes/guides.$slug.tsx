import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Markdown } from "@/components/markdown";
import { guides } from "@/lib/articles";
import { usePageTitle } from "@/lib/page-title";

export const Route = createFileRoute("/guides/$slug")({
	loader: ({ params }) => {
		const guide = guides.find((g) => g.slug === params.slug);
		if (!guide) throw notFound();
		return guide;
	},
	component: GuideDetail,
});

function GuideDetail() {
	const guide = Route.useLoaderData();
	usePageTitle(guide.title);

	return (
		<div>
			<Link
				to="/guides"
				className="mb-[14px] inline-block font-mono text-[13px] text-brand"
			>
				$ cd ../guides
			</Link>
			<div className="mb-[14px] flex gap-[10px]">
				<span className="rounded-[5px] border border-primary px-[9px] py-[3px] font-mono text-[11px] text-brand uppercase">
					{guide.difficulty}
				</span>
				<span className="font-mono text-[11px] text-muted-foreground">
					{guide.readTime}
				</span>
			</div>
			<h1 className="mb-4 max-w-[760px] font-mono text-[32px] font-bold leading-[1.2] text-foreground">
				{guide.title}
			</h1>
			<p className="mb-11 max-w-[680px] text-base leading-[1.65] text-muted-foreground">
				{guide.summary}
			</p>

			<Markdown content={guide.Content} />
		</div>
	);
}
