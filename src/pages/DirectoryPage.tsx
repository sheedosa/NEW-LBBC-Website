import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { SEO } from '../components/SEO';
import { GlueUpWidget } from '../components/GlueUpWidget';
import { partners } from '../config';

// Members page (/members).
//
// The member list is GlueUp's own live directory widget. It loads in the visitor's browser
// straight from GlueUp, so it always shows the current members the moment LBBC changes them
// in GlueUp — nothing on this site has to be refreshed, scraped or redeployed.
//
// Why not our own Council / Corporate layout: that was built from public/data/members.json,
// which stopped updating on 3 July 2026 when GlueUp began blocking server-side requests
// (Cloudflare 403). A stale list is worse than the widget's layout, so the live widget is
// back until GlueUp API access is in place (see CLAUDE.md). The tabs inside the widget
// (Company / Individual) are controlled in GlueUp's Membership Directory settings, not here.
const DIRECTORY_URL = 'https://lbbc.glueup.com/organization/5915/widget/membership-directory/corporate/';

export const DirectoryPage = () => {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32">
      <SEO
        title={t.nav.directory}
        description="Explore LBBC members – leading British and Libyan companies across various sectors."
        canonical="members"
      />

      {/* Hero Banner */}
      <section className="relative h-[250px] md:h-[300px] flex items-center overflow-hidden bg-gradient-to-br from-[#1a3323] via-lbbc-green to-[#0f2117]">
        <picture className="absolute inset-0 w-full h-full">
          <source srcSet="/images/1m0pcFsUJoAa0h4oTj57jnTosPbhuOTjS.webp" type="image/webp" />
          <img
            src="/images/1m0pcFsUJoAa0h4oTj57jnTosPbhuOTjS.png"
            alt=""
            className="w-full h-full object-cover opacity-60"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a3323]/95 via-lbbc-green/50 to-transparent rtl:from-[#1a3323]/95 rtl:via-lbbc-green/50 rtl:to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-block bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-white font-black text-[9px] mb-4 md:mb-6 border border-white/20">
              {t.directory.pageTag}
            </span>
            <h1 className="text-2xl md:text-5xl font-black text-white leading-tight max-w-3xl tracking-tight">
              {t.directory.pageTitle}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-10 md:py-14 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
            {t.directory.intro}
          </p>
        </div>
      </section>

      {/* Live GlueUp member directory — always current */}
      <section id="directory" className="py-8 md:py-12 bg-slate-50/50 min-h-[600px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden p-2 md:p-4">
            <GlueUpWidget src={DIRECTORY_URL} title="LBBC Members" minHeight="900px" />
          </div>
        </div>
      </section>

      {/* Partners — its own box at the bottom of the page */}
      <section id="partners" aria-labelledby="partners-title" className="py-12 md:py-16 bg-slate-50/50 border-t border-slate-100 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-10">
            <h2 id="partners-title" className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-8">{t.directory.partnersTitle}</h2>
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {partners.map((partner) => (
                <li key={partner.name}>
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center gap-3 h-full rounded-xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-lg transition-all p-5"
                  >
                    <span className="h-20 md:h-24 w-full flex items-center justify-center">
                      <img src={partner.logo} alt="" className="max-h-full max-w-[85%] object-contain" loading="lazy" referrerPolicy="no-referrer" />
                    </span>
                    <span className="text-[11px] font-black uppercase tracking-[0.15em] text-slate-600 text-center group-hover:text-lbbc-green transition-colors">{partner.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

    </div>
  );
};

export default DirectoryPage;
