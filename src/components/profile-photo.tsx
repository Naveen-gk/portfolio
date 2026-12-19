import Image from "next/image";
import photo from "@/assets/profile.jpg";
import { profile } from "@/content/profile";

// Hero portrait: framed photo with a theme-coloured glow and a "currently" badge.
export function ProfilePhoto() {
  return (
    <div className="relative mx-auto w-full max-w-[230px] sm:max-w-[300px]">
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-accent/30 via-transparent to-accent-2/25 blur-2xl"
      />

      <div className="relative rotate-2 rounded-[2rem] border border-line bg-surface/60 p-2 shadow-2xl backdrop-blur transition-transform duration-500 hover:rotate-0">
        <div className="relative overflow-hidden rounded-[1.6rem]">
          <Image
            src={photo}
            alt={`Portrait of ${profile.name}`}
            placeholder="blur"
            preload
            sizes="(min-width: 640px) 300px, 230px"
            className="aspect-[4/5] w-full object-cover"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
      </div>

      <p className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface/90 px-4 py-2 text-xs text-ink shadow-xl backdrop-blur">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
        </span>
        {profile.currently}
      </p>
    </div>
  );
}
