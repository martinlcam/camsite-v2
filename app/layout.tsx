import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "Annatar - Elegant King Clothes",
	description: "Forge in secret elegant king clothes - Cosmic brand fashion",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<head>
				<link
					href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap"
					rel="stylesheet"
				/>
			</head>
			<body className="font-satoshi antialiased">{children}</body>
		</html>
	);
}
