"use client";

import React, { useState } from "react";
import { tokens } from "@/src/styles/tokens";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Card } from "@/src/components/ui/card";
import { Header } from "@/src/components/ui/header";
import { Check, Copy, Star } from "lucide-react";

// ─── Code Preview ──────────────────────────────────────────────
const CodePreview = ({ children, code }: { children: React.ReactNode; code: string }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="border border-neutral-secondary rounded-lg overflow-hidden my-6">
      <div className="p-8 bg-neutral-tertiary flex items-center justify-center border-b border-neutral-secondary min-h-[140px] flex-wrap gap-4">
        {children}
      </div>
      <div className="relative bg-[#1e1e1e] text-[#f5f5f5] p-4 text-sm font-mono overflow-x-auto">
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 p-2 bg-[#2c2c2c] hover:bg-[#3d3d3d] rounded-md transition-colors"
          title="Copy code"
        >
          {copied ? <Check size={16} className="text-positive-default" /> : <Copy size={16} />}
        </button>
        <pre className="pr-12 whitespace-pre-wrap break-words"><code>{code.trim()}</code></pre>
      </div>
    </div>
  );
};

// ─── Color Swatch ──────────────────────────────────────────────
const ColorSwatch = ({ name, value, tokenName }: { name: string; value: string; tokenName: string }) => (
  <div className="flex flex-col gap-2 p-3 border border-neutral-secondary rounded-lg bg-white shadow-sm min-w-0">
    <div className="h-16 w-full rounded-md border border-neutral-secondary" style={{ backgroundColor: value }} />
    <div className="text-xs font-mono text-neutral-default mt-1 min-w-0">
      <p className="font-bold truncate" title={tokenName}>{tokenName}</p>
      <p className="opacity-60 break-all">{value}</p>
    </div>
  </div>
);

// ─── Primitive Palette ────────────────────────────────────────
const PRIMITIVES: Record<string, Record<string, string>> = {
  Gray: {
    "gray-100": "#f5f5f5", "gray-200": "#f3f3f3", "gray-300": "#e6e6e6",
    "gray-400": "#d9d9d9", "gray-500": "#b3b3b3", "gray-600": "#767676",
    "gray-700": "#5a5a5a", "gray-800": "#434343", "gray-900": "#2c2c2c", "gray-950": "#1e1e1e",
  },
  Positive: {
    "positive-50": "#ebffee", "positive-100": "#cff7d3", "positive-200": "#aff4c6",
    "positive-500": "#14ae5c", "positive-700": "#009951", "positive-900": "#02542d",
  },
  Danger: {
    "danger-50": "#fee9e7", "danger-100": "#fdd3d0", "danger-200": "#fcb3ad",
    "danger-500": "#ec221f", "danger-700": "#c00f0c", "danger-900": "#900b09",
  },
  Warning: {
    "warning-50": "#fffbeb", "warning-100": "#fff1c2", "warning-400": "#e8b931",
    "warning-500": "#e5a000", "warning-700": "#bf6a02", "warning-800": "#975102",
    "warning-900": "#682d03",
  },
};

// ─── Semantic tokens from Figma variables ────────────────────
const SEMANTIC_BG: Record<string, string> = {
  "brand-default": "#2c2c2c", "brand-hover": "#1e1e1e", "brand-secondary": "#e6e6e6",
  "neutral-default": "#5a5a5a", "neutral-hover": "#434343", "neutral-secondary": "#d9d9d9",
  "neutral-tertiary": "#e6e6e6", "neutral-tertiary-hover": "#d9d9d9",
  "positive-default": "#14ae5c", "positive-hover": "#009951", "positive-secondary": "#cff7d3",
  "positive-tertiary": "#ebffee",
  "warning-default": "#e8b931", "warning-hover": "#e5a000",
  "warning-secondary": "#fff1c2", "warning-tertiary": "#fffbeb",
  "danger-default": "#ec221f", "danger-hover": "#c00f0c",
  "danger-secondary": "#fdd3d0", "danger-tertiary": "#fee9e7",
  "disabled-default": "#d9d9d9",
  "default-default": "#ffffff", "default-secondary": "#f5f5f5", "default-tertiary": "#d9d9d9",
};

const SEMANTIC_TEXT: Record<string, string> = {
  "default-default": "#1e1e1e", "default-secondary": "#767676", "default-tertiary": "#b3b3b3",
  "brand-default": "#2c2c2c", "brand-secondary": "#434343", "brand-on-brand": "#f5f5f5",
  "neutral-default": "#2c2c2c", "neutral-secondary": "#5a5a5a", "neutral-tertiary": "#767676",
  "neutral-on-neutral": "#f3f3f3",
  "positive-default": "#02542d", "positive-secondary": "#009951", "positive-on-positive": "#ebffee",
  "danger-default": "#900b09", "danger-secondary": "#c00f0c", "danger-on-danger": "#fee9e7",
  "warning-default": "#522504", "warning-secondary": "#975102",
  "disabled-default": "#b3b3b3", "disabled-on-disabled": "#b3b3b3",
};

const SEMANTIC_BORDER: Record<string, string> = {
  "default-default": "#d9d9d9", "default-secondary": "#767676", "default-tertiary": "#2c2c2c",
  "brand-default": "#2c2c2c", "brand-secondary": "#434343", "brand-tertiary": "#767676",
  "neutral-default": "#2c2c2c", "neutral-secondary": "#767676", "neutral-tertiary": "#b3b3b3",
  "positive-default": "#02542d", "positive-secondary": "#009951",
  "warning-default": "#522504", "warning-secondary": "#975102",
  "danger-default": "#900b09", "danger-secondary": "#c00f0c", "danger-tertiary": "#ec221f",
  "disabled-default": "#b3b3b3",
};

// ─── Typography rows ──────────────────────────────────────────
const TYPOGRAPHY = [
  { name: "Title Hero", sample: "Title Hero", style: { fontSize: "72px", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-3px" } },
  { name: "Title Page", sample: "Title Page", style: { fontSize: "48px", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-2px" } },
  { name: "Subtitle", sample: "Subtitle", style: { fontSize: "32px", fontWeight: 400, lineHeight: 1.2 } },
  { name: "Heading", sample: "Heading", style: { fontSize: "24px", fontWeight: 600, lineHeight: 1.2, letterSpacing: "-2px" } },
  { name: "Subheading", sample: "Subheading", style: { fontSize: "20px", fontWeight: 400, lineHeight: 1.2 } },
  { name: "Body Base", sample: "The quick brown fox — 16px Regular", style: { fontSize: "16px", fontWeight: 400, lineHeight: 1.4 } },
  { name: "Body Strong", sample: "The quick brown fox — 16px Semi Bold", style: { fontSize: "16px", fontWeight: 600, lineHeight: 1.4 } },
  { name: "Body Emphasis", sample: "The quick brown fox — 16px Italic", style: { fontSize: "16px", fontWeight: 400, lineHeight: 1.4, fontStyle: "italic" } },
  { name: "Body Small", sample: "The quick brown fox — 14px Regular", style: { fontSize: "14px", fontWeight: 400, lineHeight: 1.4 } },
  { name: "Body Small Strong", sample: "The quick brown fox — 14px Semi Bold", style: { fontSize: "14px", fontWeight: 600, lineHeight: 1.4 } },
  { name: "Body Code", sample: "const hello = 'world'", style: { fontSize: "16px", fontWeight: 400, lineHeight: 1.3, fontFamily: "Roboto Mono, monospace" } },
];

// ─── Spacing ─────────────────────────────────────────────────
const SPACING_TOKENS: [string, string][] = [
  ["100", "4px"], ["200", "8px"], ["300", "12px"], ["400", "16px"],
  ["600", "24px"], ["800", "32px"], ["1600", "64px"], ["2400", "96px"], ["4000", "160px"],
];

const RADIUS_TOKENS: [string, string][] = [
  ["100 (4px)", "4px"], ["200 (8px)", "8px"], ["400 (16px)", "16px"],
  ["xl (24px)", "24px"], ["full (9999px)", "9999px"],
];

// ─── Main Page ───────────────────────────────────────────────
export default function DesignSystemPage() {
  const [activeTab, setActiveTab] = useState<"tokens" | "components">("tokens");

  const renderSemanticGroup = (map: Record<string, string>, prefix: string) => (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
      {Object.entries(map).map(([key, value]) => (
        <ColorSwatch key={key} name={key} value={value} tokenName={`${prefix}-${key}`} />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-tertiary pb-24">
      {/* Sticky header + tabs */}
      <div className="bg-white border-b border-neutral-secondary sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-8 pt-8">
          <h1 className="text-4xl font-bold mb-6 text-brand-default">Design System</h1>
          <div className="flex gap-8">
            {(["tokens", "components"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-lg font-medium border-b-2 transition-colors capitalize ${
                  activeTab === tab
                    ? "border-brand-default text-brand-default"
                    : "border-transparent text-neutral-default hover:text-brand-default"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-12">
        {/* ── TOKENS TAB ────────────────────────────────── */}
        {activeTab === "tokens" && (
          <div className="space-y-16">
            {/* Primitive Palette */}
            <section>
              <h2 className="text-2xl font-bold mb-2 border-b border-neutral-secondary pb-2">Primitive Colors</h2>
              <p className="text-body-small text-neutral-default opacity-70 mb-6">모든 Semantic 토큰의 원재료가 되는 기본 색상 스케일입니다.</p>
              {Object.entries(PRIMITIVES).map(([group, colors]) => (
                <div key={group} className="mb-8">
                  <h3 className="text-lg font-semibold mb-3">{group}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-10 gap-2">
                    {Object.entries(colors).map(([key, value]) => (
                      <ColorSwatch key={key} name={key} value={value} tokenName={key} />
                    ))}
                  </div>
                </div>
              ))}
            </section>

            {/* Semantic Background */}
            <section>
              <h2 className="text-2xl font-bold mb-2 border-b border-neutral-secondary pb-2">Semantic — Background</h2>
              <p className="text-body-small text-neutral-default opacity-70 mb-6">용도 기반 배경 색상 토큰입니다. Tailwind: <code className="bg-neutral-secondary px-1 rounded">bg-brand-default</code> 형태로 사용합니다.</p>
              {renderSemanticGroup(SEMANTIC_BG, "bg")}
            </section>

            {/* Semantic Text */}
            <section>
              <h2 className="text-2xl font-bold mb-2 border-b border-neutral-secondary pb-2">Semantic — Text</h2>
              <p className="text-body-small text-neutral-default opacity-70 mb-6">Tailwind: <code className="bg-neutral-secondary px-1 rounded">text-brand-default</code> 형태로 사용합니다.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(SEMANTIC_TEXT).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-4 p-3 bg-white border border-neutral-secondary rounded-lg">
                    <div className="w-10 h-10 rounded-md border border-neutral-secondary shrink-0" style={{ backgroundColor: value }} />
                    <div className="min-w-0">
                      <p className="text-xs font-mono font-bold truncate">text-{key}</p>
                      <p className="text-xs opacity-50">{value}</p>
                      <p className="text-sm" style={{ color: value }}>Aa Text</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Semantic Border */}
            <section>
              <h2 className="text-2xl font-bold mb-2 border-b border-neutral-secondary pb-2">Semantic — Border</h2>
              <p className="text-body-small text-neutral-default opacity-70 mb-6">Tailwind: <code className="bg-neutral-secondary px-1 rounded">border-brand-default</code> 형태로 사용합니다.</p>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {Object.entries(SEMANTIC_BORDER).map(([key, value]) => (
                  <div key={key} className="flex flex-col gap-2 p-3 bg-white rounded-lg">
                    <div className="h-12 w-full rounded border-4" style={{ borderColor: value }} />
                    <p className="text-xs font-mono font-bold truncate" title={`border-${key}`}>border-{key}</p>
                    <p className="text-xs opacity-50">{value}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Typography */}
            <section>
              <h2 className="text-2xl font-bold mb-2 border-b border-neutral-secondary pb-2">Typography Scale</h2>
              <p className="text-body-small text-neutral-default opacity-70 mb-6">피그마 스타일 가이드의 모든 타이포그래피 스타일입니다.</p>
              <div className="bg-white rounded-lg border border-neutral-secondary overflow-hidden">
                {TYPOGRAPHY.map(({ name, sample, style }) => (
                  <div key={name} className="flex items-baseline gap-6 px-8 py-6 border-b border-neutral-secondary last:border-0">
                    <div className="w-40 shrink-0">
                      <p className="text-xs font-mono font-bold text-neutral-default">{name}</p>
                      <p className="text-xs text-neutral-default opacity-50 mt-1">
                        {style.fontWeight === 400 ? "Regular" : style.fontWeight === 600 ? "Semi Bold" : "Bold"} / {style.fontSize}
                      </p>
                    </div>
                    <p style={style as React.CSSProperties} className="text-neutral-default min-w-0">
                      {sample}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Spacing */}
            <section>
              <h2 className="text-2xl font-bold mb-2 border-b border-neutral-secondary pb-2">Spacing Scale</h2>
              <div className="bg-white p-8 rounded-lg border border-neutral-secondary">
                {SPACING_TOKENS.map(([key, px]) => (
                  <div key={key} className="flex items-center gap-6 mb-4">
                    <div className="w-28 text-sm font-mono shrink-0">space-{key}</div>
                    <div className="text-xs text-neutral-default w-12 shrink-0 opacity-70">{px}</div>
                    <div className="bg-brand-default rounded-sm shrink-0" style={{ width: px, height: "16px" }} />
                  </div>
                ))}
              </div>
            </section>

            {/* Border Radius */}
            <section>
              <h2 className="text-2xl font-bold mb-2 border-b border-neutral-secondary pb-2">Border Radius</h2>
              <div className="flex flex-wrap gap-8 bg-white p-8 rounded-lg border border-neutral-secondary">
                {RADIUS_TOKENS.map(([name, value]) => (
                  <div key={name} className="flex flex-col items-center gap-2">
                    <div
                      className="w-20 h-20 bg-brand-default"
                      style={{ borderRadius: value }}
                    />
                    <p className="text-sm font-mono text-center">radius-{name}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ── COMPONENTS TAB ────────────────────────────── */}
        {activeTab === "components" && (
          <div className="space-y-16">
            {/* Button */}
            <section>
              <h2 className="text-2xl font-bold mb-6 border-b border-neutral-secondary pb-2">Button</h2>

              <h3 className="text-xl font-semibold mt-8 mb-4">Primary</h3>
              <CodePreview code={`<Button variant="primary" size="medium">Primary</Button>
<Button variant="primary" size="small">Small</Button>
<Button variant="primary" size="icon"><Star size={16} /></Button>
<Button variant="primary" disabled>Disabled</Button>`}>
                <Button variant="primary" size="medium">Primary</Button>
                <Button variant="primary" size="small">Small</Button>
                <Button variant="primary" size="icon"><Star size={16} /></Button>
                <Button variant="primary" disabled>Disabled</Button>
              </CodePreview>

              <h3 className="text-xl font-semibold mt-8 mb-4">Neutral & Subtle</h3>
              <CodePreview code={`<Button variant="neutral">Neutral</Button>
<Button variant="subtle">Subtle</Button>
<Button variant="neutral" iconStart={<Star size={16} />}>With Icon</Button>
<Button variant="neutral" disabled>Disabled</Button>`}>
                <Button variant="neutral">Neutral</Button>
                <Button variant="subtle">Subtle</Button>
                <Button variant="neutral" iconStart={<Star size={16} />}>With Icon</Button>
                <Button variant="neutral" disabled>Disabled</Button>
              </CodePreview>

              <h3 className="text-xl font-semibold mt-8 mb-4">Danger</h3>
              <CodePreview code={`<Button variant="danger" size="medium">Danger</Button>
<Button variant="danger" size="small">Danger Small</Button>
<Button variant="danger" disabled>Disabled</Button>`}>
                <Button variant="danger" size="medium">Danger</Button>
                <Button variant="danger" size="small">Danger Small</Button>
                <Button variant="danger" disabled>Disabled</Button>
              </CodePreview>
            </section>

            {/* Input */}
            <section>
              <h2 className="text-2xl font-bold mb-6 border-b border-neutral-secondary pb-2">Input Field</h2>
              <CodePreview code={`<Input label="Default" placeholder="Enter text..." />
<Input label="Error" errorMessage="This field is required." placeholder="Error input" />
<Input label="Disabled" disabled value="Can't edit" />`}>
                <div className="flex flex-col gap-6 w-full max-w-sm">
                  <Input label="Default" placeholder="Enter text..." />
                  <Input label="Error" errorMessage="This field is required." placeholder="Error input" />
                  <Input label="Disabled" disabled value="Can't edit" />
                </div>
              </CodePreview>
            </section>

            {/* Textarea */}
            <section>
              <h2 className="text-2xl font-bold mb-6 border-b border-neutral-secondary pb-2">Textarea</h2>
              <CodePreview code={`<Textarea label="Default" placeholder="Write something..." rows={4} />
<Textarea label="Error" errorMessage="Required" placeholder="Error state" />
<Textarea label="Disabled" disabled value="Can't edit" />`}>
                <div className="flex flex-col gap-6 w-full max-w-sm">
                  <Textarea label="Default" placeholder="Write something..." rows={4} />
                  <Textarea label="Error" errorMessage="Required" placeholder="Error state" />
                  <Textarea label="Disabled" disabled value="Can't edit" />
                </div>
              </CodePreview>
            </section>

            {/* Card */}
            <section>
              <h2 className="text-2xl font-bold mb-6 border-b border-neutral-secondary pb-2">Card</h2>
              <CodePreview code={`<Card size="large" title="4,000+" description="커뮤니티 멤버" />
<Card size="small" title="10년+" description="디자인 실무 경력" />`}>
                <Card size="large" title="4,000+" description="커뮤니티 멤버" />
                <Card size="small" title="10년+" description="디자인 실무 경력" />
              </CodePreview>
            </section>

            {/* Header */}
            <section>
              <h2 className="text-2xl font-bold mb-6 border-b border-neutral-secondary pb-2">Header</h2>
              <h3 className="text-xl font-semibold mt-8 mb-4">Desktop (Default)</h3>
              <CodePreview code={`<Header
  navItems={[
    { label: "Products" },
    { label: "Solutions", active: true },
    { label: "Community" },
    { label: "Pricing" },
    { label: "Contact" },
  ]}
  onSignIn={() => alert("Sign in")}
  onRegister={() => alert("Register")}
/>`}>
                <div className="w-full">
                  <Header
                    navItems={[
                      { label: "Products" },
                      { label: "Solutions", active: true },
                      { label: "Community" },
                      { label: "Pricing" },
                      { label: "Contact" },
                    ]}
                    onSignIn={() => {}}
                    onRegister={() => {}}
                  />
                </div>
              </CodePreview>

              <h3 className="text-xl font-semibold mt-8 mb-4">Mobile (햄버거 메뉴 포함)</h3>
              <CodePreview code={`// 모바일 뷰포트에서 햄버거 버튼으로 메뉴 토글
<Header
  navItems={navItems}
  onSignIn={handleSignIn}
  onRegister={handleRegister}
/>`}>
                <div className="w-[375px] border border-neutral-secondary rounded-lg overflow-hidden">
                  <Header
                    navItems={[
                      { label: "Products" },
                      { label: "Solutions", active: true },
                      { label: "Community" },
                      { label: "Pricing" },
                      { label: "Contact" },
                    ]}
                    onSignIn={() => {}}
                    onRegister={() => {}}
                  />
                </div>
              </CodePreview>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
