type ImagePlaceholderProps = {
  /** What real photo should replace this box, e.g. "Factory floor, workers welding pipes" */
  label: string;
  className?: string;
};

/**
 * Stand-in for a real photo. Every section that needs product/factory/industry
 * photography uses this instead of a broken <img>, so the layout is fully
 * previewable today and swapping in real photos later is just deleting this
 * component and dropping an <Image> in its place.
 */
export default function ImagePlaceholder({ label, className = "" }: ImagePlaceholderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-200 to-slate-300 text-slate-500 dark:from-slate-700 dark:to-slate-800 dark:text-slate-400 ${className}`}
    >
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
      <span className="px-4 text-center text-xs font-medium">{label}</span>
    </div>
  );
}
