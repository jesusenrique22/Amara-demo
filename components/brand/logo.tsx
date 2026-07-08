import { cn } from "@/lib/utils";

type LogoProps = {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  className?: string;
  variant?: "light" | "dark";
};

const sizes = {
  sm: { textName: 12, textSub: 5, gap: 1 },
  md: { textName: 16, textSub: 6, gap: 2 },
  lg: { textName: 22, textSub: 8, gap: 3 },
  xl: { textName: 30, textSub: 11, gap: 4 },
};

export function LumaLogo({
  size = "md",
  className,
  variant = "dark",
}: LogoProps) {
  const s = sizes[size];
  const isDark = variant === "dark";

  return (
    <div
      className={cn("flex flex-col select-none justify-center", className)}
      style={{ gap: s.gap }}
    >
      <span
        style={{
          fontFamily: "var(--font-display, 'Playfair Display', Georgia, serif)",
          fontWeight: 900,
          fontSize: s.textName,
          lineHeight: 1,
          letterSpacing: "0.12em",
          paddingLeft: "0.12em",
          textTransform: "uppercase",
          color: isDark ? "#ffffff" : "#121212",
          display: "block",
        }}
      >
        LUMA
      </span>
      <span
        style={{
          fontFamily: "var(--font-sans, Inter, sans-serif)",
          fontWeight: 600,
          fontSize: s.textSub,
          lineHeight: 1,
          letterSpacing: "0.38em",
          paddingLeft: "0.38em",
          textTransform: "uppercase",
          color: isDark ? "rgba(255,255,255,0.45)" : "#746d5c",
          display: "block",
        }}
      >
        STUDIO
      </span>
    </div>
  );
}

export const AmaraLogo = LumaLogo;
export const TerracotaLogo = LumaLogo;
export const GroupLogo = LumaLogo;
export default LumaLogo;
