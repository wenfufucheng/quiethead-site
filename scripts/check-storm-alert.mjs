import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SITE_DIR = path.resolve(__dirname, '..');
const CITY_INDEX_PATH = path.join(SITE_DIR, 'city', 'index.html');
const BASE_URL = 'https://wenfufucheng.github.io/quiethead-site';
const THRESHOLD_HPA = -6.0;
const JP_SLUGS = new Set(['tokyo', 'osaka', 'sapporo', 'fukuoka', 'nagoya', 'kyoto', 'sendai']);

function parseCityDrops(html) {
  const updatedMatch = html.match(/(\d{4}-\d{2}-\d{2})\s+(\d{2}:\d{2})\s+UTC/);
  const updatedDate = updatedMatch ? updatedMatch[1] : new Date().toISOString().slice(0, 10);
  const updatedTs = updatedMatch ? `${updatedMatch[1]} ${updatedMatch[2]} UTC` : updatedDate;

  const cities = [];
  const re =
    /<a class="c-card" href="\.\/([^"]+)\.html">[\s\S]*?<strong>([^<]+)<\/strong><span class="c-en">([^<]+)<\/span>[\s\S]*?6h max drop:\s*(-?\d+[.,]\d+)\s*hPa/g;
  for (const m of html.matchAll(re)) {
    const slug = m[1];
    const name = m[2].trim();
    const enName = m[3].trim();
    const drop = Number(m[4].replace(',', '.'));
    if (!Number.isFinite(drop)) continue;
    cities.push({ slug, name, enName, drop, isJp: JP_SLUGS.has(slug) });
  }
  cities.sort((a, b) => a.drop - b.drop);
  return { updatedDate, updatedTs, cities };
}

function fmtDrop(drop) {
  return drop.toFixed(1);
}

function buildIssueContent(updatedDate, updatedTs, stormCities) {
  const title = `[Storm Alert] ${updatedDate}`;
  const jpCities = stormCities.filter((c) => c.isJp);
  const globalCities = stormCities.filter((c) => !c.isJp);

  const lines = [
    `Automatic 30-city barometric pressure monitor detected **${stormCities.length}** city/cities with a 6-hour drop of **≤ ${THRESHOLD_HPA.toFixed(1)} hPa** (forecast updated \`${updatedTs}\`).`,
    '',
    '| City | Region | Sharpest 6h Drop (48h) | Live Chart |',
    '| :--- | :---: | :---: | :--- |',
  ];

  for (const c of stormCities) {
    lines.push(
      `| **${c.name}** (${c.enName}) | ${c.isJp ? 'JP' : 'Global'} | **${fmtDrop(c.drop)} hPa** | [city/${c.slug}.html](${BASE_URL}/city/${c.slug}.html) |`
    );
  }

  if (jpCities.length > 0) {
    const top = jpCities[0];
    lines.push(
      '',
      '---',
      '',
      `### X Public-Service Draft (JP — ${top.name}, main post ZERO links!)`,
      '```text',
      `【低気圧注意報】${top.name}で今後48時間以内に最大 ${fmtDrop(top.drop).replace('-', '−')} hPa／6h の急な気圧低下が予測されています`,
      '',
      '偏頭痛・気象病が出やすい方は、無理をせず早めに水分補給・照明を落とすなど備えてください。',
      '',
      '48時間の無料気圧グラフはリプライに置いておきます',
      `#低気圧頭痛 #気象病 #片頭痛 #${top.name}`,
      '```',
      '',
      '**Reply #1:**',
      '```text',
      `▼ 登録不要・無料の48時間気圧グラフ（${top.name}・毎日更新）`,
      `${BASE_URL}/city/${top.slug}.html`,
      '',
      '▼ 深夜の低下を前夜20:30に静音通知するiOSアプリ「QuietHead」',
      'https://apps.apple.com/app/id6845593030',
      '```'
    );
  }

  if (globalCities.length > 0) {
    const top = globalCities[0];
    const cityTag = top.enName.replace(/[^A-Za-z0-9]/g, '');
    lines.push(
      '',
      '---',
      '',
      `### X Public-Service Draft (EN — ${top.enName}, main post ZERO links!)`,
      '```text',
      `Barometric pressure alert for ${top.enName}: a sharp ${fmtDrop(top.drop).replace('-', '−')} hPa drop in 6 hours is forecast within the next 48h.`,
      '',
      'If weather shifts trigger your migraines, consider dimming screens early, staying hydrated, and keeping rescue meds nearby.',
      '',
      'Free 48h dark-mode pressure chart (no sign-up) in the reply below',
      `#migraine #barometricpressure #weathermigraine #${cityTag}`,
      '```',
      '',
      '**Reply #1:**',
      '```text',
      `Free live 48h pressure chart (${top.enName}): ${BASE_URL}/city/${top.slug}.html`,
      'QuietHead iOS (sleep-safe overnight drop alerts, zero ads): https://apps.apple.com/app/id6845593030',
      '```'
    );
  }

  lines.push(
    '',
    '---',
    '_Public Open-Meteo weather data only — automated by `deploy-pages.yml` (1 issue max per UTC day, only when any city ≤ -6.0 hPa / 6h). Remove App Store link in Reply #1 if `v1.0.0` is still in review._'
  );

  return { title, body: lines.join('\n') };
}

async function main() {
  if (!fs.existsSync(CITY_INDEX_PATH)) {
    console.warn(`Missing ${CITY_INDEX_PATH}; skipping storm check.`);
    return;
  }
  const html = fs.readFileSync(CITY_INDEX_PATH, 'utf8');
  const { updatedDate, updatedTs, cities } = parseCityDrops(html);
  if (cities.length === 0) {
    console.warn('Parsed 0 cities from city/index.html; skipping storm alert.');
    return;
  }

  const stormCities = cities.filter((c) => c.drop <= THRESHOLD_HPA);
  console.log(
    `Storm check (${updatedTs}): scanned ${cities.length} cities | sharpest=${cities[0].slug}(${fmtDrop(cities[0].drop)}hPa) | alerts(<= ${THRESHOLD_HPA})=${stormCities.length}`
  );

  if (stormCities.length === 0) {
    console.log('No city hit <= -6.0 hPa / 6h today. No issue created.');
    return;
  }

  const { title, body } = buildIssueContent(updatedDate, updatedTs, stormCities);
  if (process.env.DRY_RUN === '1') {
    console.log('--- DRY_RUN ISSUE TITLE ---\n' + title);
    console.log('--- DRY_RUN ISSUE BODY ---\n' + body);
    return;
  }

  const token = process.env.GH_TOKEN;
  const repo = process.env.GH_REPO;
  if (!token || !repo) {
    console.warn('Missing GH_TOKEN or GH_REPO; skipping GitHub Issue creation.');
    return;
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'Content-Type': 'application/json',
  };

  // Dedupe: skip if an issue with the exact same UTC day title already exists
  const listRes = await fetch(`https://api.github.com/repos/${repo}/issues?state=all&per_page=30`, {
    headers,
  });
  if (!listRes.ok) {
    throw new Error(`Failed listing issues: HTTP ${listRes.status}`);
  }
  const existing = await listRes.json();
  if (Array.isArray(existing) && existing.some((i) => i && i.title === title)) {
    console.log(`Issue "${title}" already exists; skipping duplicate.`);
    return;
  }

  // Create issue (retry once without label if label creation is ever rejected with 422)
  let createRes = await fetch(`https://api.github.com/repos/${repo}/issues`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ title, body, labels: ['storm-alert'] }),
  });
  if (createRes.status === 422) {
    createRes = await fetch(`https://api.github.com/repos/${repo}/issues`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ title, body }),
    });
  }
  if (!createRes.ok) {
    const errText = await createRes.text();
    throw new Error(`Failed creating issue: HTTP ${createRes.status} ${errText}`);
  }
  const created = await createRes.json();
  console.log(`Created storm alert issue #${created.number}: ${created.html_url}`);
}

main().catch((err) => {
  console.error('Storm alert error:', err.message);
  process.exit(1);
});
