import { Instagram } from "lucide-react";

// Custom icons for platforms not in lucide
function PinterestIcon({ className }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
			aria-hidden="true"
		>
			<circle cx="12" cy="12" r="10" />
			<path d="M8 12c0-2.5 2-5 4-5s4 2.5 4 5-2 5-4 5c-1 0-1.5-.5-1.5-.5" />
			<path d="M9 21l2-7" />
		</svg>
	);
}

function TikTokIcon({ className }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
			aria-hidden="true"
		>
			<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
		</svg>
	);
}

function XIcon({ className }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
			aria-hidden="true"
		>
			<path d="M4 4l11.733 16h4.267l-11.733-16z" />
			<path d="M4 20l6.768-6.768" />
			<path d="M20 4l-6.768 6.768" />
		</svg>
	);
}

const socialLinks = [
	{ icon: PinterestIcon, href: "#", label: "Pinterest" },
	{ icon: Instagram, href: "#", label: "Instagram" },
	{ icon: TikTokIcon, href: "#", label: "TikTok" },
	{ icon: XIcon, href: "#", label: "X" },
];

export function SocialIcons() {
	return (
		<div className="flex items-center gap-4">
			{socialLinks.map((social) => (
				<a
					key={social.label}
					href={social.href}
					aria-label={social.label}
					className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1a1a1a]/20 text-[#1a1a1a] transition-all hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white"
				>
					<social.icon className="h-4 w-4" />
				</a>
			))}
		</div>
	);
}
