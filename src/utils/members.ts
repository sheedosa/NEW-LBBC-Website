// One loader for the member list, used by the home page ticker, the Members page and site search.
//
// The list lives in public/data/members.json and is edited by LBBC staff in Pages CMS
// ("Member List": Council Members / Corporate Members). Because people edit it by hand, this
// loader cleans it up so a blank row, a duplicate or a missing field can never break a page.

export interface Member {
  id: string;
  name: string;
  sector?: string;
  logo?: string;
  about?: string;
  website?: string;
}

export interface MemberLists {
  council: Member[];
  corporate: Member[];
}

const clean = (v: unknown) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '');
const key = (name: string) => name.toLowerCase();

const normaliseWebsite = (v: unknown) => {
  const s = clean(v);
  if (!s) return undefined;
  return /^https?:\/\//i.test(s) ? s : `https://${s}`;
};

function normaliseList(raw: unknown, tier: string, exclude = new Set<string>()): Member[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: Member[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const r = item as Record<string, unknown>;
    const name = clean(r.name);
    if (!name) continue;                       // blank row added in the CMS but not filled in
    const k = key(name);
    if (seen.has(k) || exclude.has(k)) continue; // same company listed twice
    seen.add(k);
    out.push({
      id: clean(r.id) || `${tier}-${k.replace(/[^a-z0-9]+/g, '-')}`,
      name,
      sector: clean(r.sector) || undefined,
      // A logo uploaded in the CMS wins over the older logo link.
      logo: clean(r.logoUpload) || clean(r.logo) || undefined,
      about: typeof r.about === 'string' && r.about.trim() ? r.about.trim() : undefined,
      website: normaliseWebsite(r.website),
    });
  }
  return out.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
}

export function normaliseMembers(data: unknown): MemberLists {
  const d = (data && typeof data === 'object' ? data : {}) as Record<string, unknown>;
  const council = normaliseList(d.council, 'council');
  // A company listed under both tiers shows once, as a Council member.
  const corporate = normaliseList(d.corporate, 'corporate', new Set(council.map((m) => key(m.name))));
  return { council, corporate };
}

let cache: Promise<MemberLists> | null = null;

export function loadMembers(): Promise<MemberLists> {
  if (!cache) {
    cache = fetch('/data/members.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`members.json ${r.status}`))))
      .then(normaliseMembers)
      .catch((err) => {
        cache = null; // let the next visit to a page retry
        throw err;
      });
  }
  return cache;
}
