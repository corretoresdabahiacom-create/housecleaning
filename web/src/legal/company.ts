// Dados da empresa que vende o House Cleaning Management e decisões comerciais citadas nos textos legais.
// ÚNICO lugar para preencher: o rodapé, as páginas legais e a tela de plano leem tudo daqui.
// Enquanto um valor estiver entre colchetes, ele aparece assim na tela, para lembrar que falta preencher.
// Os textos legais são RASCUNHOS e precisam de revisão de um advogado antes de ir ao ar.

export const COMPANY = {
  /** Razão social (nome jurídico) de quem vende o serviço. */
  legalName: '[RAZÃO SOCIAL]',
  /** Nome do documento fiscal mostrado antes do número: "CNPJ" para empresa brasileira, "EIN" para empresa americana. */
  taxIdLabel: 'CNPJ',
  /** Número do documento fiscal. */
  taxId: '[CNPJ]',
  /** Endereço completo da sede. */
  address: '[ENDEREÇO COMPLETO]',
  /** E-mail de atendimento (cobrança, cancelamento, reembolso, suporte). */
  supportEmail: '[E-MAIL DE CONTATO]',
  /** E-mail para pedidos sobre dados pessoais (pode ser o mesmo de atendimento). */
  privacyEmail: '[E-MAIL DE PRIVACIDADE]',
  /** Telefone de contato (opcional: deixe '' para não mostrar). */
  phone: '[TELEFONE]',
  /** Lei aplicável e foro, como o advogado definir (por exemplo "State of Florida, USA"). */
  governingLaw: '[LEI APLICÁVEL E FORO]',
} as const;

/** Decisões comerciais que aparecem nos textos. Confirme cada uma antes de publicar. */
export const POLICY = {
  /** Reembolso integral da PRIMEIRA cobrança de assinatura pedido até este número de dias depois dela. */
  refundWindowDays: 7,
  /** Antecedência mínima, em dias, do aviso por e-mail antes de um aumento de preço valer para quem já assina. */
  priceChangeNoticeDays: 30,
  /** Prazo para responder a pedidos de reembolso e de privacidade, em dias úteis. */
  responseBusinessDays: 10,
  /** Dias de teste grátis dados no cadastro (precisa bater com o servidor: worker/src/modules/auth.ts). */
  trialDays: 30,
  /** Dias até apagar de vez os dados de uma empresa excluída (padrão do servidor: PURGE_AFTER_DAYS = 30). */
  purgeAfterDays: 30,
  /** Dias de validade da sessão (precisa bater com SESSION_DAYS em worker/src/lib/security.ts). */
  sessionDays: 14,
} as const;

/** Mude para true depois que um advogado revisar os textos: some o aviso de rascunho das páginas legais. */
export const LEGAL_REVIEWED = false;

/** Data de vigência e versão dos Termos e da Política de Privacidade. Mantenha igual a TERMS_VERSION do servidor. */
export const LEGAL_VERSION = '2026-12-14';

/** Valor que ainda não foi preenchido (continua entre colchetes). */
export const isPlaceholder = (v: string) => /^\[.*\]$/.test(v.trim());
