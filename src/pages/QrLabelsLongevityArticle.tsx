import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  Calendar,
  User,
  Clock,
  Share2,
  Bookmark,
  Check,
  ShieldAlert,
  Ruler,
  ExternalLink,
  HelpCircle,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  List
} from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { QR_DURABILITY_ARTICLE_TRANSLATIONS } from '../constants/qrDurabilityArticleTranslations';

const ARTICLE_SECTION_IDS = [
  'cost',
  'materials',
  'engineering',
  'calculator',
  'link-rot',
  'comparison',
  'faq',
  'references'
];

export const QrLabelsLongevityArticle: React.FC = () => {
  const { language, t, localizePath } = useTranslation();
  const langCode = language.toLowerCase();
  const art = QR_DURABILITY_ARTICLE_TRANSLATIONS[language] || QR_DURABILITY_ARTICLE_TRANSLATIONS.EN;

  const slug = 'how-long-do-qr-storage-labels-last';
  const pageUrl = `https://www.qrsortable.com/articles/${slug}`;
  const canonicalUrl = language !== 'EN' ? `${pageUrl}?lang=${langCode}` : pageUrl;
  const heroImagePath = '/images/qr_storage_labels_longevity_hero.jpg';
  const ogImageUrl = `https://www.qrsortable.com${heroImagePath}`;

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('cost');
  const [isTocMobileOpen, setIsTocMobileOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Interactive QR Size & Scan Distance Calculator
  const [distanceCm, setDistanceCm] = useState<number>(50);
  const [isDimRoom, setIsDimRoom] = useState<boolean>(false);

  const divisor = isDimRoom ? 8 : 10;
  const rawCm = distanceCm / divisor;
  const recommendedCm = Math.max(2.0, Number(rawCm.toFixed(1)));
  const recommendedMm = Math.round(recommendedCm * 10);

  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      const saved = JSON.parse(localStorage.getItem('qrsortable_bookmarks') || '[]');
      if (Array.isArray(saved) && saved.includes(slug)) {
        setIsBookmarked(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
      }

      const scrollPosition = window.scrollY + 200;
      for (let i = ARTICLE_SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(ARTICLE_SECTION_IDS[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(ARTICLE_SECTION_IDS[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2600);
  };

  const handleShare = async () => {
    const shareData = { title: art.title, text: art.lead, url: window.location.href };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      triggerToast(art.shareCopied);
    } catch {
      triggerToast(art.shareCopied);
    }
  };

  const handleToggleBookmark = () => {
    try {
      const saved = JSON.parse(localStorage.getItem('qrsortable_bookmarks') || '[]');
      const next = Array.isArray(saved) ? [...saved] : [];
      const idx = next.indexOf(slug);
      if (idx > -1) {
        next.splice(idx, 1);
        setIsBookmarked(false);
        triggerToast(art.toastRemoved);
      } else {
        next.push(slug);
        setIsBookmarked(true);
        triggerToast(art.toastSaved);
      }
      localStorage.setItem('qrsortable_bookmarks', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const tocItems = [
    { id: 'cost', label: art.toc.cost },
    { id: 'materials', label: art.toc.materials },
    { id: 'engineering', label: art.toc.engineering },
    { id: 'calculator', label: art.toc.calculator },
    { id: 'link-rot', label: art.toc.linkRot },
    { id: 'comparison', label: art.toc.comparison },
    { id: 'faq', label: art.toc.faq },
    { id: 'references', label: art.toc.references }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col font-sans">
      <Helmet htmlAttributes={{ lang: langCode }}>
        <title>{art.seoTitle}</title>
        <meta name="description" content={art.seoDesc} />
        <meta name="keywords" content={art.seoKeywords} />
        <meta name="author" content="QrSortable Team" />
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />

        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="QrSortable" />
        <meta
          property="og:locale"
          content={
            language === 'DE'
              ? 'de_DE'
              : language === 'FR'
              ? 'fr_FR'
              : language === 'ES'
              ? 'es_ES'
              : 'en_US'
          }
        />
        <meta property="og:title" content={art.seoTitle} />
        <meta property="og:description" content={art.seoDesc} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:image:alt" content={art.figAriaLabel} />
        <meta property="article:published_time" content="2026-12-07T00:00:00Z" />
        <meta property="article:modified_time" content="2026-12-07T00:00:00Z" />
        <meta property="article:section" content={art.categoryLabel} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={art.seoTitle} />
        <meta name="twitter:description" content={art.seoDesc} />
        <meta name="twitter:image" content={ogImageUrl} />

        <link rel="alternate" hrefLang="en" href={pageUrl} />
        <link rel="alternate" hrefLang="de" href={`${pageUrl}?lang=de`} />
        <link rel="alternate" hrefLang="fr" href={`${pageUrl}?lang=fr`} />
        <link rel="alternate" hrefLang="es" href={`${pageUrl}?lang=es`} />
        <link rel="alternate" hrefLang="x-default" href={pageUrl} />
        <link rel="canonical" href={canonicalUrl} />
        <link
          rel="alternate"
          type="text/markdown"
          title="AI & Markdown Version"
          href="https://www.qrsortable.com/articles/how-long-do-qr-storage-labels-last.md"
        />

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: t('articles', 'homeBreadcrumb') || 'Home', item: 'https://www.qrsortable.com/' },
              { '@type': 'ListItem', position: 2, name: t('articles', 'articlesBreadcrumb') || 'Articles', item: 'https://www.qrsortable.com/articles' },
              { '@type': 'ListItem', position: 3, name: art.title, item: pageUrl }
            ]
          })}
        </script>

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: art.title,
            description: art.seoDesc,
            image: [ogImageUrl],
            datePublished: '2026-12-07',
            dateModified: '2026-12-07',
            inLanguage: langCode,
            mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
            author: { '@type': 'Organization', name: 'QrSortable', url: 'https://www.qrsortable.com' },
            publisher: {
              '@type': 'Organization',
              name: 'QrSortable',
              url: 'https://www.qrsortable.com',
              logo: {
                '@type': 'ImageObject',
                url: 'https://www.qrsortable.com/images/qrsortable-logo-512.png',
                width: 512,
                height: 512
              }
            },
            about: ['QR storage labels', 'QR code for organization', 'adhesive label longevity', 'ISO/IEC 18004 sizing'],
            citation: art.referencesSection.items.map((r) => r.url),
            speakable: {
              '@type': 'SpeakableSpecification',
              cssSelector: ['#article-headline', '#article-lead', '#cost', '#materials', '#faq']
            }
          })}
        </script>

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: art.faqSection.items.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: { '@type': 'Answer', text: item.a }
            }))
          })}
        </script>
      </Helmet>

      <Header />

      <div className="fixed top-20 left-0 right-0 h-1 bg-transparent z-40 pointer-events-none">
        <div
          className="h-full bg-[#FDB623] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <main className="flex-grow pt-28 sm:pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <Link
            to={localizePath('/articles')}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-[#FDB623] font-bold transition-colors group text-sm sm:text-base"
          >
            <ChevronLeft className="h-5 w-5 transform group-hover:-translate-x-1 transition-transform" />
            {t('articles', 'back') || 'Back to Articles'}
          </Link>
        </div>

        <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="max-w-4xl mx-auto mb-10">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-extrabold text-amber-600 tracking-wide mb-4">
              <span>{art.kicker}</span>
            </div>

            <h1
              id="article-headline"
              className="text-3xl sm:text-5xl lg:text-[3.1rem] font-black text-gray-900 mb-6 leading-[1.12] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {art.title}
            </h1>

            <p id="article-lead" className="text-lg sm:text-xl text-gray-600 font-medium leading-relaxed mb-8">
              {art.lead}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-6 py-5 border-y border-gray-100">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-amber-100 flex items-center justify-center border-2 border-[#FDB623]/30 text-gray-900">
                  <User className="h-5 w-5 text-[#1a1a1a]" />
                </div>
                <div>
                  <div className="font-extrabold text-gray-900 text-sm sm:text-base">{art.metaByline}</div>
                  <div className="text-xs sm:text-sm font-medium text-gray-500 flex flex-wrap items-center gap-2 mt-0.5">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-gray-400" />
                      {art.metaDate}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-gray-400" />
                      {art.metaReadTime}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 relative">
                <button
                  onClick={handleShare}
                  className="p-2.5 rounded-full hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors border border-gray-200"
                  title={art.shareTitle}
                  aria-label={art.shareTitle}
                >
                  <Share2 className="h-5 w-5" />
                </button>
                <button
                  onClick={handleToggleBookmark}
                  className={`p-2.5 rounded-full transition-colors border ${
                    isBookmarked
                      ? 'bg-[#FDB623]/20 text-gray-900 border-[#FDB623]'
                      : 'hover:bg-gray-100 text-gray-600 border-gray-200'
                  }`}
                  title={isBookmarked ? art.toastRemoved : art.bookmarkTitle}
                  aria-label={art.bookmarkTitle}
                >
                  <Bookmark className={`h-5 w-5 ${isBookmarked ? 'fill-current text-[#FDB623]' : ''}`} />
                </button>

                <AnimatePresence>
                  {showToast && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="absolute -top-14 right-0 bg-gray-900 shadow-xl text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap z-50 border border-gray-800"
                    >
                      <Check className="h-4 w-4 text-[#FDB623]" />
                      {toastMessage}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </header>

          {/* Hero Figure */}
          <figure className="max-w-4xl mx-auto mb-12 rounded-3xl overflow-hidden shadow-lg bg-white border border-gray-100">
            <img
              src={heroImagePath}
              alt={art.figAriaLabel}
              width={6140}
              height={4096}
              className="w-full h-auto block object-cover"
              referrerPolicy="no-referrer"
              loading="eager"
            />
            <figcaption className="py-3 px-4 bg-gray-50 border-t border-gray-100 text-xs sm:text-sm text-gray-500 font-medium italic text-center">
              {art.figCaption}
            </figcaption>
          </figure>

          {/* 2-Column Editorial Layout matching existing custom articles */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Sidebar TOC */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 order-1 space-y-6">
              {/* Mobile Collapsible TOC */}
              <div className="lg:hidden bg-amber-50/80 border border-amber-200/80 rounded-2xl p-4">
                <button
                  type="button"
                  onClick={() => setIsTocMobileOpen(!isTocMobileOpen)}
                  className="w-full flex items-center justify-between font-bold text-gray-900 text-base"
                  aria-expanded={isTocMobileOpen}
                >
                  <span className="flex items-center gap-2">
                    <List className="h-5 w-5 text-[#FDB623]" />
                    {art.tocTitle}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-gray-500 transition-transform ${
                      isTocMobileOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isTocMobileOpen && (
                  <nav className="mt-3 pt-3 border-t border-amber-200/60 flex flex-col gap-1.5" aria-label={art.tocTitle}>
                    {tocItems.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={() => setIsTocMobileOpen(false)}
                        className={`text-sm font-semibold py-1.5 px-3 rounded-lg transition-colors ${
                          activeSection === item.id
                            ? 'bg-[#FDB623] text-gray-900 font-bold'
                            : 'text-gray-700 hover:bg-amber-100/60'
                        }`}
                      >
                        {item.label}
                      </a>
                    ))}
                  </nav>
                )}
              </div>

              {/* Desktop Sticky TOC */}
              <div className="hidden lg:block bg-gray-50/80 border border-gray-200/70 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-2 text-gray-900 font-extrabold text-base mb-4 pb-3 border-b border-gray-200">
                  <List className="h-5 w-5 text-amber-500" />
                  {art.tocTitle}
                </div>
                <nav className="flex flex-col gap-1" aria-label={art.tocTitle}>
                  {tocItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`text-sm font-semibold py-2 px-3 rounded-lg transition-colors ${
                        activeSection === item.id
                          ? 'bg-[#FDB623] text-gray-900 font-black shadow-sm'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Main Editorial Column */}
            <div className="lg:col-span-8 order-2 space-y-12 text-gray-800 text-lg leading-relaxed max-w-prose">
              <section className="space-y-5">
                <p>{art.introP1}</p>
                <p>{art.introP2}</p>
              </section>

              {/* Section 1: Data on Search & Clutter Cost */}
              <section id="cost" className="scroll-mt-28 space-y-5 pt-8 border-t border-gray-100">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                  {art.costSection.title}
                </h2>
                <p>{art.costSection.p1}</p>
                <p>{art.costSection.p2}</p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {[
                    { val: art.costSection.stat1Val, label: art.costSection.stat1Label },
                    { val: art.costSection.stat2Val, label: art.costSection.stat2Label },
                    { val: art.costSection.stat3Val, label: art.costSection.stat3Label }
                  ].map((stat, idx) => (
                    <div
                      key={idx}
                      className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-5"
                    >
                      <div className="text-3xl font-black text-gray-900 mb-1.5">{stat.val}</div>
                      <div className="text-sm text-gray-700 font-medium leading-snug">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 2: Materials, LSE Bins & Honest Adhesive Note */}
              <section id="materials" className="scroll-mt-28 space-y-5 pt-8 border-t border-gray-100">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                  {art.materialsSection.title}
                </h2>
                <p>{art.materialsSection.p1}</p>
                <p>{art.materialsSection.p2}</p>

                <div className="bg-gray-900 text-white rounded-2xl p-6 sm:p-7 border border-gray-800 shadow-lg">
                  <div className="flex items-start gap-3.5">
                    <ShieldAlert className="h-6 w-6 text-[#FDB623] flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-lg font-extrabold text-[#FDB623] mb-2">
                        {art.materialsSection.honestCalloutTitle}
                      </h3>
                      <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
                        {art.materialsSection.honestCalloutText}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 space-y-4">
                  <h3 className="text-xl font-extrabold text-gray-900">{art.materialsSection.lseTitle}</h3>
                  <p className="text-gray-700 text-sm sm:text-base">{art.materialsSection.lseText}</p>
                  <div className="font-bold text-sm text-gray-900 pt-1">{art.materialsSection.careTipsTitle}</div>
                  <ul className="space-y-2.5">
                    {art.materialsSection.careTips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-gray-700">
                        <Check className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Section 3: ISO/IEC 18004 Engineering Rules */}
              <section id="engineering" className="scroll-mt-28 space-y-5 pt-8 border-t border-gray-100">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                  {art.engineeringSection.title}
                </h2>
                <p>{art.engineeringSection.p1}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {art.engineeringSection.rules.map((rule, i) => (
                    <div
                      key={i}
                      className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:border-[#FDB623] transition-colors"
                    >
                      <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-amber-700 bg-amber-100 px-2.5 py-1 rounded-md mb-3">
                        {rule.code}
                      </span>
                      <h3 className="text-lg font-extrabold text-gray-900 mb-2">{rule.title}</h3>
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{rule.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Interactive Calculator */}
              <section
                id="calculator"
                className="scroll-mt-28 pt-8 border-t border-gray-100"
              >
                <div className="bg-gray-50 border border-gray-200 rounded-3xl p-6 sm:p-8 space-y-6">
                  <div className="flex items-start gap-3">
                    <Ruler className="h-6 w-6 text-[#FDB623] flex-shrink-0 mt-1" />
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                        {art.calculatorSection.title}
                      </h2>
                      <p className="text-sm sm:text-base text-gray-600 mt-1">
                        {art.calculatorSection.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div className="space-y-4">
                      <div>
                        <label
                          htmlFor="qr-distance-slider"
                          className="block text-sm font-bold text-gray-800 mb-2"
                        >
                          {art.calculatorSection.distanceLabel}:{' '}
                          <span className="text-amber-700 font-black tabular-nums">{distanceCm} cm</span>
                        </label>
                        <input
                          id="qr-distance-slider"
                          type="range"
                          min={15}
                          max={200}
                          step={5}
                          value={distanceCm}
                          onChange={(e) => setDistanceCm(Number(e.target.value))}
                          className="w-full accent-[#FDB623] cursor-pointer"
                        />
                      </div>

                      <div>
                        <div className="text-sm font-bold text-gray-800 mb-2">
                          {art.calculatorSection.lightingLabel}
                        </div>
                        <div className="flex flex-col gap-2">
                          <button
                            type="button"
                            onClick={() => setIsDimRoom(false)}
                            aria-pressed={!isDimRoom}
                            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border text-left transition-colors ${
                              !isDimRoom
                                ? 'bg-gray-900 text-white border-gray-900'
                                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                            }`}
                          >
                            {art.calculatorSection.lightingStandard}
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsDimRoom(true)}
                            aria-pressed={isDimRoom}
                            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border text-left transition-colors ${
                              isDimRoom
                                ? 'bg-gray-900 text-white border-gray-900'
                                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                            }`}
                          >
                            {art.calculatorSection.lightingDim}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3 shadow-sm">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                        {art.calculatorSection.minSizeLabel}
                      </div>
                      <div className="text-3xl sm:text-4xl font-black text-gray-900 tabular-nums">
                        {recommendedCm} cm × {recommendedCm} cm{' '}
                        <span className="text-base font-bold text-gray-500">({recommendedMm} mm)</span>
                      </div>
                      <div className="pt-2 border-t border-gray-100 text-xs sm:text-sm text-gray-600 leading-relaxed">
                        <strong className="text-gray-900">{art.calculatorSection.quietZoneLabel}:</strong>{' '}
                        {art.calculatorSection.noteText}
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 4: Link Rot & No-Account Control */}
              <section id="link-rot" className="scroll-mt-28 space-y-5 pt-8 border-t border-gray-100">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                  {art.linkRotSection.title}
                </h2>
                <p>{art.linkRotSection.p1}</p>
                <p>{art.linkRotSection.p2}</p>

                <div className="bg-amber-50/60 border border-amber-200 rounded-2xl p-6 space-y-3">
                  <h3 className="text-lg font-extrabold text-gray-900">{art.linkRotSection.checklistTitle}</h3>
                  <ul className="space-y-2.5">
                    {art.linkRotSection.checklist.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-gray-800">
                        <ChevronRight className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Section 5: Comparison Table */}
              <section id="comparison" className="scroll-mt-28 space-y-5 pt-8 border-t border-gray-100">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                    {art.comparisonSection.title}
                  </h2>
                  <p className="text-gray-600 mt-2">{art.comparisonSection.subtitle}</p>
                </div>

                <div className="overflow-x-auto border border-gray-200 rounded-2xl shadow-sm">
                  <table className="min-w-full divide-y divide-gray-200 text-sm">
                    <thead className="bg-gray-900 text-white">
                      <tr>
                        {art.comparisonSection.headers.map((header, i) => (
                          <th key={i} className="px-4 py-3.5 text-left font-bold tracking-wide">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                      {art.comparisonSection.rows.map((row, idx) => (
                        <tr key={idx} className={idx % 2 === 1 ? 'bg-gray-50/70' : ''}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3.5 leading-snug ${
                                cIdx === 0 ? 'font-bold text-gray-900' : 'text-gray-700'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Section 6: Interactive FAQ Accordion */}
              <section id="faq" className="scroll-mt-28 space-y-5 pt-8 border-t border-gray-100">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2.5">
                  <HelpCircle className="h-7 w-7 text-[#FDB623] shrink-0" />
                  {art.faqSection.title}
                </h2>
                <div className="space-y-3.5">
                  {art.faqSection.items.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={idx}
                        className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-xs transition-all"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full text-left p-4 sm:p-5 font-extrabold text-gray-900 text-base sm:text-lg flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                        >
                          <span>{item.q}</span>
                          <ChevronDown
                            className={`h-5 w-5 text-gray-500 shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-amber-500' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-4 sm:px-5 pb-5 text-gray-600 text-base leading-relaxed border-t border-gray-100 pt-3">
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Primary References */}
              <section id="references" className="scroll-mt-28 pt-8 border-t border-gray-100">
                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 space-y-4">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                      {art.referencesSection.title}
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">{art.referencesSection.subtitle}</p>
                  </div>
                  <ul className="space-y-3">
                    {art.referencesSection.items.map((ref, idx) => (
                      <li key={idx} className="bg-white border border-gray-200 rounded-xl p-4">
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-gray-900 hover:text-amber-600 inline-flex items-center gap-1.5 text-sm sm:text-base"
                        >
                          {ref.title}
                          <ExternalLink className="h-4 w-4 flex-shrink-0" />
                        </a>
                        <div className="text-xs font-semibold text-gray-500 mt-0.5">{ref.publisher}</div>
                        <p className="text-xs sm:text-sm text-gray-600 mt-1">{ref.note}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Signature Amber Gradient CTA Card */}
              <section className="bg-gradient-to-r from-amber-500 via-[#FDB623] to-amber-400 rounded-3xl p-8 sm:p-10 shadow-xl border border-amber-300 space-y-4">
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-900">
                  {art.ctaSection.title}
                </h2>
                <p className="text-gray-900/85 font-semibold text-base sm:text-lg leading-relaxed">
                  {art.ctaSection.desc}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to={localizePath('/features/qr-code-generator-storage')}
                    className="inline-flex items-center gap-2 bg-gray-900 text-white font-black px-5 py-3.5 rounded-xl hover:bg-black transition-colors text-sm sm:text-base shadow-md"
                  >
                    {art.ctaSection.primaryBtn}
                    <ArrowRight className="h-4 w-4 text-[#FDB623]" />
                  </Link>
                  <Link
                    to={localizePath('/features/no-account-needed')}
                    className="inline-flex items-center gap-2 bg-white text-gray-900 font-black px-5 py-3.5 rounded-xl hover:bg-gray-100 transition-colors text-sm sm:text-base border border-gray-200"
                  >
                    {art.ctaSection.secondaryBtn}
                  </Link>
                  <Link
                    to={localizePath('/#products')}
                    className="inline-flex items-center gap-2 bg-white text-gray-900 font-black px-5 py-3.5 rounded-xl hover:bg-gray-100 transition-colors text-sm sm:text-base border border-gray-200"
                  >
                    {art.ctaSection.tertiaryBtn}
                  </Link>
                </div>
              </section>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};
