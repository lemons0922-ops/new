"use client";

import React from "react";
import { tokens } from "../../styles/tokens"; // Using relative path just in case alias is different

export default function DesignShowcase() {
  const renderSwatches = (categoryObj: Record<string, any>, prefix: string) => {
    return Object.entries(categoryObj).map(([key, value]) => {
      if (typeof value === "string") {
        return (
          <div key={key} className="flex flex-col gap-2 p-4 border border-gray-200 rounded-lg bg-white shadow-sm">
            <div
              className="h-20 w-full rounded-md border border-gray-100"
              style={{ backgroundColor: value }}
            ></div>
            <div className="text-sm font-mono text-gray-700">
              <p className="font-bold">{prefix}-{key}</p>
              <p className="text-xs text-gray-500 break-all">{value}</p>
            </div>
          </div>
        );
      }
      
      // If nested
      return (
        <div key={key} className="col-span-full">
          <h4 className="text-md font-semibold mt-4 mb-2 capitalize">{key}</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {renderSwatches(value, `${prefix}-${key}`)}
          </div>
        </div>
      );
    });
  };

  const renderSpacing = () => {
    return Object.entries(tokens.spacing)
      .filter(([key]) => !key.startsWith("negative"))
      .sort((a, b) => parseInt(a[0]) - parseInt(b[0]))
      .map(([key, value]) => (
        <div key={key} className="flex items-center gap-4 mb-4">
          <div className="w-24 text-sm font-mono">space-{key}</div>
          <div className="text-xs text-gray-500 w-32">{value}</div>
          <div className="bg-brand-default" style={{ width: value, height: "16px" }}></div>
        </div>
      ));
  };

  const renderRadius = () => {
    return Object.entries(tokens.radius).map(([key, value]) => (
      <div key={key} className="flex flex-col items-center gap-2">
        <div
          className="w-24 h-24 bg-brand-default flex items-center justify-center text-white text-xs"
          style={{ borderRadius: value }}
        >
          {value}
        </div>
        <div className="text-sm font-mono">radius-{key}</div>
      </div>
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans text-gray-900 pb-24">
      <div className="max-w-6xl mx-auto space-y-16">
        <header className="border-b border-gray-200 pb-8">
          <h1 className="text-4xl font-bold mb-2">Design System Showcase</h1>
          <p className="text-gray-600">Overview of semantic tokens, colors, spacing, and radius.</p>
        </header>

        <section>
          <h2 className="text-2xl font-bold mb-6">Semantic Background Colors</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {renderSwatches(tokens.colors.semantic.background, "bg")}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6">Semantic Text Colors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(tokens.colors.semantic.text).map(([key, value]) => {
              if (typeof value === "string") return null;
              return (
                <div key={key} className="p-4 border border-gray-200 rounded-lg bg-white shadow-sm">
                  <h4 className="text-md font-semibold mb-2 capitalize">{key}</h4>
                  <div className="space-y-2">
                    {Object.entries(value).map(([subKey, subValue]) => {
                      if (typeof subValue === "string") {
                        return (
                          <div key={subKey} className="flex flex-col">
                            <span className="text-2xl font-bold" style={{ color: subValue }}>Aa</span>
                            <span className="text-xs font-mono text-gray-500">text-{key}-{subKey} ({subValue})</span>
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        
        <section>
          <h2 className="text-2xl font-bold mb-6">Semantic Border Colors</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {renderSwatches(tokens.colors.semantic.border, "border")}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6">Spacing System</h2>
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm overflow-x-auto">
            {renderSpacing()}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6">Border Radius</h2>
          <div className="flex flex-wrap gap-8 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            {renderRadius()}
          </div>
        </section>
      </div>
    </div>
  );
}
