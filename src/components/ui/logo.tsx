"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";

interface LogoProps {
  variant?: "icon" | "full" | "monochrome";
  size?: number;
  className?: string;
}

export function Logo({ variant = "icon", size = 36, className = "" }: LogoProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  if (variant === "icon") {
    return (
      <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
        <Image
          src="/logo/icon/logo.png"
          alt="Venterr Logo"
          width={size}
          height={size}
          style={{ width: "auto", height: "auto" }}
          className="object-contain"
          priority
        />
      </div>
    );
  }

  if (variant === "monochrome") {
    return (
      <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
        <Image
          src={isDark ? "/logo/icon/logoWhite.png" : "/logo/icon/logoBlack.png"}
          alt="Venterr Logo"
          width={size}
          height={size}
          style={{ width: "auto", height: "auto" }}
          className="object-contain transition-opacity duration-300"
          priority
        />
      </div>
    );
  }

  // Full Logo Variant: logoDark.png for Dark Mode (white text), logoLight.png for Light Mode (dark text)
  const fullLogoSrc = isDark ? "/logo/fullLogo/logoDark.png" : "/logo/fullLogo/logoLight.png";

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      <Image
        key={fullLogoSrc}
        src={fullLogoSrc}
        alt="Venterr"
        width={size * 3.4}
        height={size}
        style={{ width: "auto", height: "auto" }}
        className="object-contain transition-opacity duration-300"
        priority
      />
    </div>
  );
}

export default Logo;
