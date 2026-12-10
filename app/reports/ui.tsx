/** サイト共通の明朝（layout で読み込んだ Shippori Mincho） */
export const serif = { className: "font-serif" };

/** 【要記入】【要差し替え】を含む文を下書き中だけ目立たせる */
export function T({ children }: { children: string }) {
  if (!children.includes("【要")) return <>{children}</>;
  return (
    <mark className="bg-amber-100 text-amber-900 rounded px-1 decoration-clone">
      {children}
    </mark>
  );
}

export function formatDate(d: string) {
  const [y, m, day] = d.split("-").map(Number);
  return `${y}年${m}月${day}日`;
}
