import { describe, expect, it } from 'vitest';
import { Client, makeEnv, registerCompany } from './harness';
import { TERMS_VERSION } from '../worker/src/lib/legal';
import { COMPANY, LEGAL_VERSION, POLICY } from '../web/src/legal/company';
import { LEGAL_KEYS, legalDoc } from '../web/src/legal/content';

const tokenOf = (link: string) => /invite=([\w-]+)/.exec(link)![1];

describe('Consent to the Terms and Privacy Policy', () => {
  it('registration records the accepted version', async () => {
    const env = makeEnv();
    const { client } = await registerCompany(env, 'Consent Co');
    const me = (await client.get('/api/auth/me')).data;
    const rows = env.DB.raw.prepare('SELECT document, version FROM consent_records WHERE user_id=?').all(me.user.id) as any[];
    expect(rows).toEqual([{ document: 'terms_privacy', version: TERMS_VERSION }]);
    expect((await new Client(env).get('/api/auth/config')).data.terms_version).toBe(TERMS_VERSION);
  });

  it('registration without acceptance is refused', async () => {
    const env = makeEnv();
    const r = await new Client(env).post('/api/auth/register', { full_name: 'A', company_name: 'B', email: 'nc@x.com', password: 'L0ngEnoughPass', state: 'GA', city: 'X', accept_terms: false });
    expect(r.status).toBe(422);
    expect(r.data.details.accept_terms).toBe('required');
  });

  it('an invited person must accept too, and the acceptance is recorded', async () => {
    const env = makeEnv();
    const { client: owner } = await registerCompany(env, 'Invite Consent Co');
    const inv = await owner.post('/api/invitations', { email: 'helper.consent@example.com', full_name: 'Hana', role: 'scheduler' });
    const token = tokenOf(inv.data.link);
    const refused = await new Client(env).post('/api/invitations/accept', { token, password: 'Welcome2Team!x' });
    expect(refused.status).toBe(422);
    expect(refused.data.details.accept_terms).toBe('required');
    expect(env.DB.raw.prepare("SELECT id FROM users WHERE email='helper.consent@example.com'").get()).toBeUndefined();   // nothing created
    const ok = await new Client(env).post('/api/invitations/accept', { token, password: 'Welcome2Team!x', accept_terms: true });
    expect(ok.status).toBe(200);
    const row = env.DB.raw.prepare("SELECT c.version FROM consent_records c JOIN users u ON u.id=c.user_id WHERE u.email='helper.consent@example.com'").get() as any;
    expect(row.version).toBe(TERMS_VERSION);
  });
});

describe('Legal pages content', () => {
  it('server and web use the same version of the documents', () => {
    expect(LEGAL_VERSION).toBe(TERMS_VERSION);
  });

  it('every document exists in EN, PT and ES with the same sections', () => {
    for (const k of LEGAL_KEYS) {
      const [en, pt, es] = (['en', 'pt', 'es'] as const).map((l) => legalDoc(k, l));
      for (const d of [en, pt, es]) { expect(d.title).toBeTruthy(); expect(d.intro).toBeTruthy(); }
      expect(pt.sections.length).toBe(en.sections.length);
      expect(es.sections.length).toBe(en.sections.length);
      pt.sections.forEach((s, i) => expect(s.p.length).toBe(en.sections[i].p.length));
      es.sections.forEach((s, i) => expect(s.p.length).toBe(en.sections[i].p.length));
    }
  });

  it('texts show the company data and the business rules from the single config file', () => {
    for (const l of ['en', 'pt', 'es'] as const) {
      const terms = JSON.stringify(legalDoc('terms', l));
      expect(terms).toContain(COMPANY.legalName);
      expect(terms).toContain(COMPANY.taxId);
      expect(terms).toContain(String(POLICY.refundWindowDays));
      expect(JSON.stringify(legalDoc('privacy', l))).toContain(COMPANY.privacyEmail);
      expect(JSON.stringify(legalDoc('refunds', l))).toContain(COMPANY.supportEmail);
    }
  });

  it('numbers quoted in the texts match the server', async () => {
    const { readFileSync } = await import('node:fs');
    const sec = readFileSync(new URL('../worker/src/lib/security.ts', import.meta.url), 'utf8');
    expect(sec).toMatch(new RegExp(`SESSION_DAYS = ${POLICY.sessionDays};`));
    const auth = readFileSync(new URL('../worker/src/modules/auth.ts', import.meta.url), 'utf8');
    expect(auth).toContain(`Date.now() + ${POLICY.trialDays} * 864e5`);
    const maint = readFileSync(new URL('../worker/src/modules/maintenance.ts', import.meta.url), 'utf8');
    expect(maint).toContain(`PURGE_AFTER_DAYS || '${POLICY.purgeAfterDays}'`);
  });
});

describe('Legal pages render', () => {
  it('renders every page, the footer and the consent checkbox in each language', async () => {
    const React = await import('react');
    const { renderToStaticMarkup } = await import('react-dom/server');
    const { I18nProvider } = await import('../web/src/ui');
    const { LegalPage, LegalFooter, ConsentCheckbox } = await import('../web/src/pages/legal');
    for (const lang of ['en', 'pt', 'es'] as const) {
      for (const k of LEGAL_KEYS) {
        const html = renderToStaticMarkup(React.createElement(I18nProvider, { initial: lang, children: React.createElement(LegalPage, { doc: k, signedIn: false }) }));
        expect(html).toContain(legalDoc(k, lang).title);
        expect(html).toContain(COMPANY.legalName);      // footer with company data
        expect(html).toContain('href="#/privacy"');
      }
      const consent = renderToStaticMarkup(React.createElement(I18nProvider, { initial: lang, children: React.createElement(ConsentCheckbox, { checked: false, onChange: () => {} }) }));
      expect(consent).toContain('href="#/terms"');
      expect(consent).toContain('required');
      const footer = renderToStaticMarkup(React.createElement(I18nProvider, { initial: lang, children: React.createElement(LegalFooter) }));
      expect(footer).toContain(COMPANY.taxId);
      expect(footer).toContain(COMPANY.supportEmail);
    }
  });
});
