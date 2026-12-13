import { products } from "@/lib/products";
import { Metadata } from "next";

export async function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = products.find((x) => String(x.id) === id);
  if (!p) return { title: "プランが見つかりません", robots: { index: false } };

  const title = `石垣島の${p.name}体験｜${p.price.toLocaleString("ja-JP")}円・${p.durationLabel}`;
  const description = `${p.summary} 料金${p.price.toLocaleString()}円（1作品・税込）、所要時間${p.durationLabel}、各枠1組貸切・4名まで、${p.age}。石垣島・平得のれじこら工房。`;
  return {
    title,
    description,
    alternates: { canonical: `/plans/${p.id}` },
    openGraph: { url: `/plans/${p.id}`, title, description, images: [{ url: p.images[0] }] },
  };
}
