// Public legal pages (#/terms, #/privacy, #/cookies, #/refunds), the company footer and the data-collection notice.
// Company data lives only in ../legal/company.ts.
import React from 'react';
import { useT } from '../ui';
import type { Lang } from '../i18n';
import { COMPANY, LEGAL_REVIEWED, isPlaceholder } from '../legal/company';
import { LEGAL_EFFECTIVE_DATE, LEGAL_KEYS, legalDoc, type LegalKey } from '../legal/content';

export const LEGAL_PATHS: Record<string, LegalKey> = { '/terms': 'terms', '/privacy': 'privacy', '/cookies': 'cookies', '/refunds': 'refunds' };
const LINK_LABEL: Record<LegalKey, string> = { terms: 'Terms of Service', privacy: 'Privacy Policy', cookies: 'Cookie Policy', refunds: 'Cancellation and refunds' };

/** Links to the legal pages. They open in a new tab so a half-filled form is not lost. */
export function LegalLinks({ only }: { only?: LegalKey[] }) {
  const { t } = useT();
  return <>{(only || LEGAL_KEYS).map((k, i) => <React.Fragment key={k}>{i > 0 && ' · '}<a href={`#/${k}`} target="_blank" rel="noopener">{t(LINK_LABEL[k])}</a></React.Fragment>)}</>;
}

/** Footer with the seller's company data and the legal links, shown on every screen. */
export function LegalFooter() {
  const { t } = useT();
  const parts = [COMPANY.legalName, `${COMPANY.taxIdLabel} ${COMPANY.taxId}`, COMPANY.address].filter(Boolean);
  return <footer className="legal-footer">
    <p>© {new Date().getFullYear()} {parts.join(' · ')}</p>
    <p>{t('Contact')}: <a href={isPlaceholder(COMPANY.supportEmail) ? undefined : `mailto:${COMPANY.supportEmail}`}>{COMPANY.supportEmail}</a>{COMPANY.phone ? <> · {COMPANY.phone}</> : null}</p>
    <p><LegalLinks /></p>
  </footer>;
}

/** Plain-language notice of what is collected at sign-up, shown next to the consent checkbox. */
export function DataNotice() {
  const { t } = useT();
  return <div className="data-notice">
    <b>{t('What we collect and why')}</b>
    <p className="small">{t('We collect your name, email, company name, state, city and, if you add it, a business phone, to create and secure your account, send service emails, and bill your plan. Card data stays with Stripe. We do not sell your data or use advertising or analytics trackers.')} <a href="#/privacy" target="_blank" rel="noopener">{t('Privacy Policy')}</a></p>
  </div>;
}

/** Consent checkbox whose label links to the documents. */
export function ConsentCheckbox({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  const { t } = useT();
  return <label className="field check full consent">
    <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} required />
    <span>{t('I have read and accept the')} <a href="#/terms" target="_blank" rel="noopener">{t('Terms of Service')}</a> {t('and the')} <a href="#/privacy" target="_blank" rel="noopener">{t('Privacy Policy')}</a>.</span>
  </label>;
}

export function LegalPage({ doc, signedIn }: { doc: LegalKey; signedIn: boolean }) {
  const { t, lang, setLang } = useT();
  const d = legalDoc(doc, lang);
  return <div className="legal-page">
    <header className="legal-top">
      <a href="#/" className="brand"><span className="logo" aria-hidden>⌂</span><span><b>House Cleaning</b><small>Management</small></span></a>
      <select value={lang} aria-label={t('Language')} onChange={(e) => setLang(e.target.value as Lang)}>
        <option value="en">EN</option><option value="pt">PT</option><option value="es">ES</option>
      </select>
    </header>
    <main id="main" className="legal-body">
      <nav className="legal-nav" aria-label={t('Legal documents')}><LegalLinks /></nav>
      <article>
        <h1>{d.title}</h1>
        <p className={LEGAL_REVIEWED ? 'muted small' : 'banner small'}>{LEGAL_REVIEWED ? '' : t('Draft under legal review.') + ' '}{t('Effective date')}: {LEGAL_EFFECTIVE_DATE}</p>
        <p>{d.intro}</p>
        {d.sections.map((s) => <section key={s.h}><h2>{s.h}</h2>{s.p.map((p, i) => <p key={i}>{p}</p>)}</section>)}
      </article>
      <p><a href="#/">{signedIn ? t('Back to the app') : t('Back to sign in')}</a></p>
    </main>
    <LegalFooter />
  </div>;
}
