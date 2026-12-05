import { Reveal } from "./Reveal";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: "start" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = "start",
}: SectionHeaderProps) {
  const alignCls = align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl";

  return (
    <Reveal className={alignCls}>
      <p
        className={`text-xs uppercase tracking-[0.22em] font-medium mb-4 ${
          dark ? "text-[#B49A78]" : "text-[#B49A78]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] tracking-tight ${
          dark ? "text-white" : "text-[#171717]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed ${
            dark ? "text-white/72" : "text-[#706B64]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
