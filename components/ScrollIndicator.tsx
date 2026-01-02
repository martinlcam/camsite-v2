"use client";

import { ChevronDown } from "lucide-react";

export function ScrollIndicator() {
	const circularText = "live green stay green for the elegance king brand ";

	return (
		<div className="relative flex h-32 w-32 items-center justify-center">
			{/* Rotating circular text */}
			<div className="animate-rotate-text absolute inset-0">
				<svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
					<defs>
						<path
							id="circlePath"
							d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
						/>
					</defs>
					<text className="fill-[#1a1a1a] text-[8px] uppercase tracking-[0.15em]">
						<textPath href="#circlePath">{circularText}</textPath>
					</text>
				</svg>
			</div>

			{/* Center content */}
			<div className="z-10 flex flex-col items-center gap-1">
				<span className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]">
					SCROLL
				</span>
				<span className="text-xs font-bold uppercase tracking-wider text-[#1a1a1a]">
					DOWN
				</span>
				<ChevronDown
					className="mt-1 h-4 w-4 text-[#1a1a1a]"
					strokeWidth={1.5}
				/>
			</div>
		</div>
	);
}
