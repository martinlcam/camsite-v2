import Image from "next/image";
import { Header } from "@/components/Header";
import { ScrollIndicator } from "@/components/ScrollIndicator";
import { SocialIcons } from "@/components/SocialIcons";
import { Thumbnails } from "@/components/Thumbnails";

export default function Home() {
	const thumbnails = ["/thumb-1.svg", "/thumb-2.svg"];

	return (
		<div className="relative min-h-screen overflow-hidden bg-[#f5f2eb]">
			{/* Header - overlays the image */}
			<Header />

			{/* Main Hero Section */}
			<main className="relative min-h-screen">
				{/* Hero Image Container - takes up most of the viewport */}
				<div className="absolute inset-0">
					{/* Main image with custom clip path for bottom-left cutout */}
					<div
						className="hero-image absolute top-5 right-5 bottom-5 left-5 overflow-hidden rounded-[2.5rem]"
						style={{
							clipPath:
								"polygon(0 0, 100% 0, 100% 100%, 42% 100%, 42% 58%, 0 58%)",
						}}
					>
						<Image
							src="/hero-king.svg"
							alt="Elegant king in royal attire with golden crown and red cape"
							fill
							className="object-cover object-top"
							priority
						/>
					</div>

					{/* Cloud/decorative element in top right - using image mask effect */}
					<div className="absolute top-5 right-5 h-36 w-52 overflow-hidden rounded-[2rem]">
						<div className="absolute inset-0 bg-gradient-to-br from-[#8B0000] via-[#CD5C5C] to-[#8B4513] opacity-80" />
					</div>
				</div>

				{/* Text Content Area - positioned in the cutout */}
				<div className="absolute bottom-5 left-5 z-10 flex max-w-[40%] flex-col gap-6 pb-8 pl-8">
					{/* Main Headline */}
					<div className="animate-fade-in-up opacity-0">
						<h1 className="mb-6 text-[3.5rem] font-medium leading-[1.05] tracking-tight text-[#1a1a1a] xl:text-[4rem]">
							Annatar forge
							<br />
							in secret elegant
							<br />
							king clothes
						</h1>
					</div>

					{/* Description Text */}
					<div className="delay-200 animate-fade-in-up flex gap-12 opacity-0">
						<div className="max-w-[200px]">
							<p className="text-xs leading-relaxed text-[#6b6b6b]">
								Cosmic brand keep the voice high. Type profi!
								<br />
								We defend natural style
							</p>
						</div>
						<div className="max-w-[200px]">
							<p className="text-xs leading-relaxed text-[#6b6b6b]">
								Cosmic brand keep the voice
								<br />
								high. Type profi!
								<br />
								We defend natural style
							</p>
						</div>
					</div>
				</div>

				{/* Scroll Indicator - centered between text and image */}
				<div className="delay-300 animate-fade-in-up absolute bottom-32 left-[38%] z-20 opacity-0">
					<ScrollIndicator />
				</div>

				{/* Right side thumbnails & social */}
				<div className="absolute right-12 bottom-12 z-20 flex flex-col items-end gap-6">
					<Thumbnails images={thumbnails} />
					<SocialIcons />
				</div>
			</main>
		</div>
	);
}
