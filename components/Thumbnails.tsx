import Image from "next/image";

interface ThumbnailProps {
	images: string[];
}

export function Thumbnails({ images }: ThumbnailProps) {
	return (
		<div className="flex flex-col gap-3">
			{images.map((src, index) => (
				<div
					key={`thumbnail-${index + 1}`}
					className="thumbnail h-16 w-28 cursor-pointer overflow-hidden rounded-2xl shadow-lg"
				>
					<Image
						src={src}
						alt={`Thumbnail ${index + 1}`}
						width={112}
						height={64}
						className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
					/>
				</div>
			))}
		</div>
	);
}
