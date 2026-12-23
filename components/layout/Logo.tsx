import Image from "next/image";
import Link from "next/link";
import logoImg from "@/public/images/logo.png";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("group inline-flex min-h-11 items-center", className)}
      aria-label={`${site.name}, home`}
    >
      <span className="inline-flex items-center rounded-sm bg-white/95 px-2.5 py-1.5 shadow-sm ring-1 ring-white/15 transition-transform duration-500 ease-[var(--ease-luxe)] group-hover:scale-[1.02]">
        <Image
          src={logoImg}
          alt={site.name}
          width={logoImg.width}
          height={logoImg.height}
          preload
          loading="eager"
          className="h-7 w-auto object-contain sm:h-8"
        />
      </span>
    </Link>
  );
}
