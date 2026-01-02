"use client";

import * as NavigationMenu from "@radix-ui/react-navigation-menu";

const navItems = [
	{ label: "Home", href: "/", active: true },
	{ label: "Products", href: "/products", active: false },
	{ label: "About", href: "/about", active: false },
	{ label: "Contact", href: "/contact", active: false },
];

export function Header() {
	return (
		<header className="absolute top-10 left-0 right-0 z-50 flex items-center justify-between px-12">
			{/* Navigation - floating pill style */}
			<NavigationMenu.Root className="relative z-10">
				<NavigationMenu.List className="flex items-center gap-0.5 rounded-full bg-white px-1.5 py-1.5 shadow-lg">
					{navItems.map((item) => (
						<NavigationMenu.Item key={item.label}>
							<NavigationMenu.Link
								href={item.href}
								className={`nav-link px-5 py-2.5 text-sm font-medium transition-all ${
									item.active
										? "rounded-full bg-[#1a1a1a] text-white"
										: "rounded-full text-[#1a1a1a] hover:bg-[#f5f5f5]"
								}`}
							>
								{item.label}
							</NavigationMenu.Link>
						</NavigationMenu.Item>
					))}
				</NavigationMenu.List>
			</NavigationMenu.Root>

			{/* Discover More Button - pill style */}
			<button
				type="button"
				className="btn-primary rounded-full border-2 border-[#1a1a1a] bg-white px-7 py-3 text-sm font-medium text-[#1a1a1a] shadow-lg transition-all hover:bg-[#1a1a1a] hover:text-white"
			>
				Discover more
			</button>
		</header>
	);
}
