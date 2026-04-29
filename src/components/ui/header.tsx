"use client";

import * as React from "react";
import { cn } from "@/src/lib/utils";
import { Button } from "@/src/components/ui/button";
import { Menu, X } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────

export type HeaderVariant = "default" | "transparent";
export type HeaderPlatform = "desktop" | "mobile";

export interface NavItem {
  label: string;
  href?: string;
  active?: boolean;
}

export interface HeaderProps {
  /** Navigation 링크 목록 */
  navItems?: NavItem[];
  /** 로그인 여부 */
  isLoggedIn?: boolean;
  /** 로고 클릭 핸들러 */
  onLogoClick?: () => void;
  /** Sign in 버튼 클릭 핸들러 */
  onSignIn?: () => void;
  /** Register 버튼 클릭 핸들러 */
  onRegister?: () => void;
  /** 추가 className */
  className?: string;
  /** 헤더 스타일 variant */
  variant?: HeaderVariant;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: "Products" },
  { label: "Solutions", active: true },
  { label: "Community" },
  { label: "Resources" },
  { label: "Pricing" },
  { label: "Contact" },
  { label: "Link" },
];

// ─── Logo ─────────────────────────────────────────────────────
function FigmaLogo({ className }: { className?: string }) {
  return (
    <svg
      className={cn("w-10 h-[35px] shrink-0", className)}
      viewBox="0 0 40 35"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Logo"
    >
      {/* Simplified Figma-style mark */}
      <rect x="0" y="0" width="16" height="16" rx="8" fill="#F24E1E" />
      <rect x="0" y="18" width="16" height="16" rx="8" fill="#FF7262" />
      <rect x="18" y="0" width="16" height="16" rx="4" fill="#A259FF" />
      <circle cx="26" cy="26" r="8" fill="#1ABCFE" />
      <circle cx="8" cy="8" r="4" fill="#0ACF83" />
    </svg>
  );
}

// ─── NavPill ──────────────────────────────────────────────────
interface NavPillProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
  fullWidth?: boolean;
}

function NavPill({ label, active = false, onClick, className, fullWidth }: NavPillProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center justify-center px-200 py-200 rounded-200 transition-colors text-body-medium leading-none whitespace-nowrap",
        active
          ? "bg-neutral-tertiary text-neutral-default"
          : "text-neutral-default hover:bg-neutral-tertiary",
        fullWidth && "w-full",
        className
      )}
    >
      {label}
    </button>
  );
}

// ─── Header Auth ─────────────────────────────────────────────
interface HeaderAuthProps {
  onSignIn?: () => void;
  onRegister?: () => void;
  fullWidth?: boolean;
}

function HeaderAuth({ onSignIn, onRegister, fullWidth }: HeaderAuthProps) {
  return (
    <div className={cn("flex gap-300 items-center", fullWidth && "w-full")}>
      <Button
        variant="neutral"
        size="small"
        onClick={onSignIn}
        className={cn(fullWidth && "flex-1")}
      >
        Sign in
      </Button>
      <Button
        variant="primary"
        size="small"
        onClick={onRegister}
        className={cn(fullWidth && "flex-1")}
      >
        Register
      </Button>
    </div>
  );
}

// ─── Main Header ─────────────────────────────────────────────
const Header = React.forwardRef<HTMLElement, HeaderProps>(
  (
    {
      navItems = DEFAULT_NAV_ITEMS,
      isLoggedIn = false,
      onLogoClick,
      onSignIn,
      onRegister,
      className,
      variant = "default",
    },
    ref
  ) => {
    const [mobileOpen, setMobileOpen] = React.useState(false);

    return (
      <header
        ref={ref}
        className={cn(
          "w-full bg-white border-b border-neutral-secondary",
          variant === "transparent" && "bg-transparent border-transparent",
          className
        )}
      >
        {/* ── Desktop Layout ────────────────────────────── */}
        <div className="hidden md:flex items-center gap-600 px-800 py-800 max-w-[1200px] mx-auto">
          {/* Logo */}
          <button
            onClick={onLogoClick}
            className="shrink-0 hover:opacity-80 transition-opacity"
            aria-label="Go to home"
          >
            <FigmaLogo />
          </button>

          {/* Nav */}
          <nav className="flex flex-1 flex-wrap gap-200 items-center justify-end">
            {navItems.map((item) => (
              <NavPill
                key={item.label}
                label={item.label}
                active={item.active}
                onClick={() => item.href && (window.location.href = item.href)}
              />
            ))}
          </nav>

          {/* Auth */}
          <HeaderAuth onSignIn={onSignIn} onRegister={onRegister} />
        </div>

        {/* ── Mobile Layout ─────────────────────────────── */}
        <div className="md:hidden">
          {/* Mobile Top Bar */}
          <div className="flex items-center justify-between px-600 py-600 border-b border-neutral-secondary">
            <button
              onClick={onLogoClick}
              aria-label="Go to home"
              className="hover:opacity-80 transition-opacity"
            >
              <FigmaLogo />
            </button>
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex items-center justify-center p-200 rounded-full hover:bg-neutral-tertiary transition-colors"
            >
              {mobileOpen ? (
                <X size={20} className="text-neutral-default" />
              ) : (
                <Menu size={20} className="text-neutral-default" />
              )}
            </button>
          </div>

          {/* Mobile Drawer */}
          {mobileOpen && (
            <div className="flex flex-col gap-600 px-600 py-800">
              {/* Mobile Nav */}
              <nav className="flex flex-col gap-200">
                {navItems.map((item) => (
                  <NavPill
                    key={item.label}
                    label={item.label}
                    active={item.active}
                    fullWidth
                    onClick={() => {
                      if (item.href) window.location.href = item.href;
                      setMobileOpen(false);
                    }}
                  />
                ))}
              </nav>

              {/* Mobile Auth */}
              <HeaderAuth onSignIn={onSignIn} onRegister={onRegister} fullWidth />
            </div>
          )}
        </div>
      </header>
    );
  }
);
Header.displayName = "Header";

export { Header };
