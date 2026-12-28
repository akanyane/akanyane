import { Link } from "@tanstack/react-router";
import { usePageTitle } from "@/lib/page-title";

export function NotFound() {
	usePageTitle("Not found");

	return (
		<div>
			<div className="mb-[14px] font-mono text-[13px] text-brand">
				$ cd {window.location.pathname}
			</div>
			<h1 className="mb-5 font-mono text-[32px] font-bold text-foreground">
				404: no such file or directory
			</h1>
			<p className="mb-8 text-base text-muted-foreground">
				This page doesn't exist, or it moved.
			</p>
			<Link to="/" className="font-mono text-sm text-brand hover:underline">
				$ cd ~
			</Link>
		</div>
	);
}
