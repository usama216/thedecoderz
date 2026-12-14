import Link from "next/link";
import { LensMark } from "./lens-mark";

type LogoProps = {
  size?: "sm" | "md";
  className?: string;
};

const sizes = {
  sm: { mark: "h-8 w-auto", the: "text-[11px]", word: "text-[22px]" },
  md: { mark: "h-11 w-auto", the: "text-[13px]", word: "text-[30px]" },
};

/** Full lockup: Lens mark + "the DECODERZ" wordmark, linking home. */
export function Logo({ size = "md", className = "" }: LogoProps) {
  const s = sizes[size];
  return (
    <Link
      href="/"
      aria-label="The Decoderz — home"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <LensMark className={`${s.mark} transition-transform duration-300 group-hover:-rotate-6`} />
      <span className="flex flex-col">
        <span className={`${s.the} font-medium leading-none text-accent`}>the</span>
        <span
          className={`${s.word} font-extrabold leading-[0.9] tracking-[-0.035em] text-paper`}
        >
          DECODERZ
        </span>
      </span>
    </Link>
  );
}
