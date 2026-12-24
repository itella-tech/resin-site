// npm run build && npm start の後に node --test tests/seo.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";

const base = process.env.SEO_BASE_URL || "http://127.0.0.1:3000";
const canonical = "https://resi-cola.com";

function canonicalUrl(html) {
  const href = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  return new URL(href).href;
}

async function get(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response.text();
}

test("サイトマップの正規URL・見出し・構造化データが初期HTMLにある", async () => {
  const xml = await get("/sitemap.xml");
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => {
    const url = new URL(loc);
    assert.equal(url.origin, canonical);
    return url.pathname;
  });
  for (const path of ["/", "/plans", "/plans/1", "/plans/2", "/lp", "/stories/sanshin"]) assert.ok(paths.includes(path));
  assert.ok(!paths.includes("/lp/normal") && !paths.includes("/booking"));

  for (const path of paths) {
    const html = await get(path);
    assert.equal(canonicalUrl(html), canonical + path);
    assert.doesNotMatch(html, /<meta name="robots"[^>]*noindex/);
    assert.equal(html.match(/<h1\b/g)?.length, 1, path);
    const entities = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap(([, json]) => JSON.parse(json));
    const business = entities.find((e) => e["@id"] === canonical + "/#business");
    assert.ok(business, path);
    if (path.startsWith("/plans/")) {
      const plan = entities.find((e) => e["@type"] === "Service");
      const offer = business.makesOffer.find((o) => o.url === canonical + path);
      assert.equal(plan.provider["@id"], business["@id"]);
      assert.equal(plan["@id"], offer.itemOffered["@id"]);
      assert.equal(plan.offers.price, offer.price);
      assert.ok(plan.image.length);
    }
    if (path === "/stories/sanshin") {
      const article = entities.find((e) => e["@type"] === "BlogPosting");
      assert.equal(article.author["@id"], business["@id"]);
      assert.equal(article.mainEntityOfPage, canonical + path);
      assert.match(html, /10〜20分/);
      assert.match(html, /三線おじぃが歌う八重山の民謡/);
      assert.match(html, /制作の24時間後/);
      assert.match(html, /href="\/reports\/ishigaki-resin-art-family-workshop#sanshin"/);
    }
    if (path === "/reports/ishigaki-resin-art-family-workshop") {
      assert.match(html, /id="sanshin"[\s\S]*?href="\/stories\/sanshin"/);
    }
    if (path.startsWith("/reports/")) {
      const article = entities.find((e) => e["@type"] === "BlogPosting");
      assert.equal(article.about["@type"], "Service");
      assert.equal(article.publisher["@id"], business["@id"]);
    }
    if (path === "/plans" || path === "/lp") {
      assert.ok(html.includes('id="booking"'));
      for (const time of ["09:50", "11:30", "14:30", "16:30", "17:00"]) assert.ok(html.includes(time));
    }
  }
});

test("旧通常LPは広告パラメータを維持してトップに恒久転送する", async () => {
  for (const query of ["", "?utm_source=google&utm_campaign=sea%20art&gclid=abc123"]) {
    const url = new URL("/lp/normal" + query, base);
    const response = await fetch(url, { redirect: "manual" });
    assert.equal(response.status, 308);
    const target = new URL(response.headers.get("location"), url);
    assert.equal(target.origin, url.origin);
    assert.equal(target.pathname, "/");
    assert.equal(target.searchParams.toString(), url.searchParams.toString());
    assert.equal(target.hash, "");
    const home = await get(target.pathname + target.search);
    assert.equal(canonicalUrl(home), canonical + "/");
    assert.match(home, /id="booking"/);
  }
});

test("個別の予約入力画面は検索対象外", async () => {
  assert.match(await get("/booking"), /<meta name="robots"[^>]*noindex/);
});

test("体験条件と当日の電話案内が本文にあり、FAQの回答と一致する", async () => {
  for (const path of ["/", "/lp", "/plans", "/plans/1", "/plans/2"]) {
    const html = await get(path);
    const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
    for (const fact of ["制作の24時間後から", "店舗の隣に駐車場があります（2台分）", "20cm × 30cm", "送料は500円", "体験の2日後", "5歳未満", "見学の人数制限はありません", "2人で1作品", "15:00以降の当日予約は16:00まで"]) {
      assert.ok(body.includes(fact), path + " " + fact);
    }
    assert.match(body, /id="booking"[\s\S]*?href="tel:0980-82-3522"/);
    if (path === "/plans") {
      assert.match(body, /12,500円/);
      continue;
    }
    const faq = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap(([, json]) => JSON.parse(json)).find(e => e["@type"] === "FAQPage");
    assert.ok(faq?.mainEntity.length);
    for (const q of faq.mainEntity) assert.ok(body.includes(q.acceptedAnswer.text), path + " " + q.name);
  }
});

test("robots.txt がサイトマップを案内し、連絡先は JavaScript なしでも読める", async () => {
  const response = await fetch(new URL("/robots.txt", base), { redirect: "manual" });
  assert.equal(response.status, 200);
  assert.doesNotMatch(response.headers.get("cache-control") ?? "", /immutable/i);
  const robots = await response.text();
  assert.ok(robots.split(/\r?\n/).includes(`Sitemap: ${canonical}/sitemap.xml`));
  const html = (await get("/tokushoho")).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  assert.doesNotMatch(html, /href="\/cdn-cgi\/l\/email-protection/);
  assert.ok(html.replace(/<[^>]*>/g, "").includes("info@itella.tech"));
});

test("ものづくり体験の比較ページに制作事例と予約への導線がある", async () => {
  const html = (await get("/plans")).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  assert.match(html, /<title>石垣島のものづくり体験/);
  assert.match(html, /<h1\b[^>]*>石垣島のものづくり体験/);
  assert.match(html, /href="\/reports\/ishigaki-resin-art-family-workshop"/);
  for (const id of ["times", "pickup", "booking"]) {
    assert.ok(html.includes(`href="#${id}"`) && html.includes(`id="${id}"`));
  }
  for (const price of ["5,000円", "7,500円", "5,500円"]) assert.ok(html.includes(price));
});

test("親子・カップルのガイドがサイトマップとプラン一覧から辿れ、料金と予約方法を確認できる", async () => {
  const sitemap = await get("/sitemap.xml");
  const menus = await Promise.all(["/", "/plans", "/plans/1", "/plans/2"].map(get));
  for (const [path, terms] of [
    ["/guides/family", ["子ども", "親子2人で1作品", "5歳未満", "10,000円", "小学5年生"]],
    ["/guides/couples", ["カップル", "手作り体験", "2人でフォト1作品", "12,500円", "15,000円"]],
  ]) {
    assert.ok(sitemap.includes(`<loc>${canonical}${path}</loc>`));
    for (const menu of menus) assert.ok(menu.includes(`href="${path}"`));
    const html = await get(path);
    const body = html.split("<main")[1].split("</main>")[0];
    for (const term of [...terms, "5,000円", "7,500円", "24時間後", 'href="#booking"', 'id="booking"']) {
      assert.ok(body.includes(term), path + " " + term);
    }
    const page = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap(([, json]) => JSON.parse(json)).find(e => e["@type"] === "WebPage");
    assert.equal(page.url, canonicalUrl(html));
    assert.ok(html.includes(`<title>${page.name}`));
    if (path === "/guides/family") {
      assert.match(html, /<title>石垣島で子どもとものづくり体験｜5歳から1組貸切・5,000円〜/);
      assert.match(html, /<meta name="description" content="[^"]*税込5,000円・約90分から[^"]*"/);
    }
  }
});

test("工房の分析ツールと個人情報の取り扱いを公開ページで確認できる", async () => {
  const home = await get("/");
  const policy = await get("/privacy");
  const analysis = await get("/access-analysis");
  assert.match(home, /href="\/privacy"/);
  assert.equal(canonicalUrl(policy), canonical + "/privacy");
  assert.equal(canonicalUrl(analysis), canonical + "/access-analysis");
  assert.match(analysis, /href="\/privacy"/);
  assert.match(policy, /href="\/access-analysis"/);
  for (const page of [analysis, policy]) {
    assert.match(page, /れじこら工房アクセス分析/);
    assert.match(page, /Search Console/);
    assert.match(page, /Google アナリティクス/);
  }
});

test("トップと雨の日LPの冒頭から予約前にプランを比較できる", async () => {
  for (const path of ["/", "/lp"]) {
    const html = (await get(path)).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
    const hero = html.split("<main>")[1].split("</section>")[0];
    assert.match(hero, /<a [^>]*href="\/plans"[^>]*>2つのプランの作品例・料金・時間を比べる/);
    assert.match(hero, /href="#booking"/);
    assert.match(hero, /href="tel:/);
    if (path === "/") assert.match(html, /<title>石垣島のものづくり体験｜2人で作れる/);
  }
});

test("石垣島のものづくり体験5選から各工房の案内と受け取り方法を確認できる", async () => {
  const path = "/guides/crafts";
  const html = await get(path);
  assert.equal(canonicalUrl(html), canonical + path);
  assert.ok((await get("/sitemap.xml")).includes(`<loc>${canonical}${path}</loc>`));
  for (const from of ["/", "/plans", "/lp"]) {
    assert.ok((await get(from)).split("</main>")[0].includes(`href="${path}"`));
  }
  const body = html.split("<article")[1].split("</article>")[0];
  for (const [id, url] of [
    ["shisa", "https://takekoubou.com/"],
    ["minsah", "https://minsah.co.jp/experience/"],
    ["pottery", "https://rinka-ishigaki.com/utsuwa/"],
    ["glass", "https://ponte-glass.com/blown-glass/"],
    ["resin", "/plans"],
  ]) {
    assert.ok(body.includes(`href="#${id}"`) && body.includes(`id="${id}"`));
    assert.ok(body.includes(`href="${url}"`));
  }
  for (const term of ["翌々日", "約2か月後", "24時間後", "2027年1月1日", "6,000円"]) assert.ok(body.includes(term));
  const article = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(([, json]) => JSON.parse(json)).find(e => e["@type"] === "Article");
  assert.equal(article.mainEntityOfPage, canonical + path);
  assert.ok(html.includes(`<title>${article.headline}`));
});

test("シンプルプランの制作実例と料金が初期HTMLにあり、雨の日と工芸のガイドから直接辿れる", async () => {
  const page = (await get("/plans/1")).split("<main>")[1].split("</main>")[0];
  for (const term of ["斜め", "10,000円", "14時30分", "5,500円", "シンプルレジンアートの空き状況を見る"]) {
    assert.ok(page.includes(term), term);
  }
  assert.ok(!(await get("/plans/2")).includes('id="ocean-board"'));
  for (const from of ["/lp", "/guides/crafts"]) {
    const main = (await get(from)).split("<main")[1].split("</main>")[0];
    assert.match(main, /<a [^>]*href="\/plans\/1"[^>]*>[^<]*シンプルレジンアート/);
  }
});
