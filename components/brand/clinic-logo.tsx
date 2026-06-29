import { cn } from "@/lib/utils";
import type { Clinic } from "@/lib/clinics";
import { AmaraLogo } from "@/components/brand/logo";

type ClinicLogoProps = {
  clinic?: Clinic;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
  variant?: "light" | "dark";
};

/** Siempre muestra la marca Amara Studio — sin fotos ni avatares */
export function ClinicLogo({
  size = "md",
  showText = true,
  className,
  variant = "dark",
}: ClinicLogoProps) {
  return (
    <AmaraLogo
      size={size}
      showText={showText}
      className={className}
      variant={variant}
    />
  );
}
