import Image from "next/image";

interface PhotoPreviewProps {
  url: string;
  desc: string;
  loc: string;
  preload?: boolean;
  revealed?: boolean;
}

// One thumbnail for both layouts. On phones (below lg) a tap reveals the
// description over a faded photo; on desktop the overlay is never shown.
export default function PhotoPreview({
  url,
  desc,
  loc,
  preload = false,
  revealed = false,
}: PhotoPreviewProps) {
  return (
    <div className="relative aspect-[3/2] w-[calc(100vw-1rem)] overflow-hidden duration-200 lg:w-[20rem] lg:hover:scale-[1.01] lg:hover:opacity-90 lg:hover:duration-200 2xl:w-[25rem] 3xl:w-[40rem]">
      <Image
        src={url}
        alt={desc || "Portfolio photo"}
        fill
        sizes="(max-width: 1023px) 100vw, (max-width: 1535px) 20rem, (max-width: 1999px) 25rem, 40rem"
        className={`object-cover transition-opacity duration-200 ${revealed ? "opacity-10 lg:opacity-100" : ""}`}
        quality={50}
        preload={preload}
      />
      {revealed && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center lg:hidden">
          <p className="text-wrap text-sm">{desc}</p>
          <p className="text-wrap text-xs">{loc}</p>
        </div>
      )}
    </div>
  );
}
