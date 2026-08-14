import React from 'react';
import Link from 'next/link';
import { PropertyTool, toolAccentClasses, toolHref } from '@/data/toolsData';

export const ToolCard: React.FC<{ tool: PropertyTool; compact?: boolean }> = ({
  tool,
  compact = false,
}) => {
  const accent = toolAccentClasses[tool.accent];

  return (
    <Link
      href={toolHref(tool)}
      className={`group relative flex flex-col bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${accent.ring}`}
    >
      {tool.badge && (
        <span className="absolute top-4 right-4 text-[9px] font-extrabold uppercase tracking-wider bg-secondary/15 text-secondary px-2 py-0.5 rounded-full">
          {tool.badge}
        </span>
      )}

      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${accent.iconBg} transition-transform duration-300 group-hover:scale-110`}
      >
        <span className={`material-symbols-outlined text-2xl ${accent.iconText}`}>{tool.icon}</span>
      </div>

      <h3 className="font-display font-bold text-base text-primary group-hover:text-secondary transition-colors leading-snug">
        {tool.title}
      </h3>
      <p className="text-xs text-secondary font-semibold mt-1">{tool.tagline}</p>

      {!compact && (
        <p className="text-xs text-on-surface-variant leading-relaxed mt-2.5 flex-grow">
          {tool.description}
        </p>
      )}

      {!compact && (
        <ul className="flex flex-wrap gap-1.5 mt-4">
          {tool.highlights.map((h) => (
            <li
              key={h}
              className="text-[10px] font-semibold text-on-surface-variant bg-surface-container px-2 py-1 rounded-full"
            >
              {h}
            </li>
          ))}
        </ul>
      )}

      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-primary group-hover:text-secondary transition-colors mt-4">
        Open Tool
        <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">
          arrow_forward
        </span>
      </span>
    </Link>
  );
};

export default ToolCard;
