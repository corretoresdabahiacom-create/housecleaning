// Texts of the public legal pages (Terms, Privacy, Cookies, Cancellation & refunds) in EN / PT / ES.
// DRAFTS: they must be reviewed by a qualified attorney before the Service is offered to the public.
// Company data and business decisions come from ./company.ts (the single place to fill them in).
import type { Lang } from '../i18n';
import { COMPANY as C, LEGAL_VERSION, POLICY as P } from './company';

export type LegalKey = 'terms' | 'privacy' | 'cookies' | 'refunds';
export const LEGAL_KEYS: LegalKey[] = ['terms', 'privacy', 'cookies', 'refunds'];
export type LegalSection = { h: string; p: string[] };
export type LegalDoc = { title: string; intro: string; sections: LegalSection[] };

const who = `${C.legalName}, ${C.taxIdLabel} ${C.taxId}, ${C.address}`;

const EN: Record<LegalKey, LegalDoc> = {
  terms: {
    title: 'Terms of Service',
    intro: `These Terms govern the use of House Cleaning Management (“the Service”), provided by ${who} (“we”). By creating an account or accepting an invitation you agree to these Terms and to the Privacy Policy.`,
    sections: [
      { h: '1. The Service', p: ['Software for residential cleaning businesses to manage customers, properties, schedules, helpers, messages, and business finances. It is a management tool only. It is not a payroll provider, staffing agency, employer of record, payment processor, bank, or a legal, tax, or accounting service.'] },
      { h: '2. Accounts', p: ['You must be at least 18 years old and able to enter into contracts. The business owner is responsible for the accuracy of registration data, for every person they invite, and for keeping passwords and recovery codes confidential.'] },
      { h: '3. Your business data', p: ['The business controls the data it enters about its own clients, properties, and helpers, and must have a lawful basis and any notices or consents required to do so (for example, consent before sending service reminders). We process that data only to provide the Service, as described in the Privacy Policy.'] },
      { h: '4. Acceptable use', p: ['Do not use the Service to break the law, send spam, harass anyone, upload malware, try to access other companies’ data, or overload or reverse-engineer the Service. We may suspend accounts that put other users or the Service at risk.'] },
      { h: '5. Financial reports and messages', p: ['Income statement (DRE), cash flow, and profitability reports are management estimates based on the data you enter. They are not GAAP financial statements or tax filings; consult a qualified accountant.', 'Messages are deleted 24 hours after they are sent. Do not use the Service as a record-keeping system for communications.'] },
      { h: '6. Free trial', p: [`New companies get a ${P.trialDays}-day free trial. No payment method is requested for the trial and nothing is charged when it ends unless you choose a plan and subscribe.`] },
      { h: '7. Plans, prices, and automatic renewal', p: [
        'Plans are billed monthly in US dollars. The price, the billing period, and the limits of each plan are shown in Settings → Plan & billing before you subscribe, and again on the payment page.',
        'Subscriptions renew automatically every month at the price shown when you subscribed, until you cancel. Taxes may apply where required by law.',
        `If we change the price of your plan, we will email the account owner at least ${P.priceChangeNoticeDays} days before the new price applies to you. You can cancel before then.`,
        'Payments are processed by Stripe. We never see or store your full card number.'] },
      { h: '8. Cancellation', p: ['You can cancel at any time, without calling anyone, in Settings → Plan & billing → Cancel subscription. After cancellation there are no further charges and the plan stays active until the end of the period already paid.', 'Deleting the company account does not cancel the subscription by itself: cancel the subscription first.'] },
      { h: '9. Refunds', p: [`If you ask within ${P.refundWindowDays} days of your first subscription charge, we refund it in full. Charges made by mistake (for example, a duplicate charge or a charge after cancellation) are always refunded. Details and how to ask are on the Cancellation and refunds page.`] },
      { h: '10. Ending the account and your data', p: [`The owner can delete the company account in Settings. The company is deactivated immediately and its data is permanently deleted ${P.purgeAfterDays} days later. Export any reports you want to keep before deleting.`] },
      { h: '11. Changes to the Service and to these Terms', p: ['We may improve or change features. If we change these Terms in a way that matters to you, we will notify the account owner in advance and ask you to accept the new version.'] },
      { h: '12. Disclaimers and limitation of liability', p: ['[To be drafted by an attorney.]'] },
      { h: '13. Governing law and disputes', p: [`${C.governingLaw}. [To be drafted by an attorney.]`] },
      { h: '14. Contact', p: [`${who}. Email: ${C.supportEmail}.`] },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    intro: `This Policy explains what personal data House Cleaning Management collects, why, who receives it, and how you can exercise your rights. Controller of account data: ${who}. Contact: ${C.privacyEmail}.`,
    sections: [
      { h: '1. Data we collect', p: [
        'Account data: name, email, password (stored only as a salted hash), preferred language, company name, state, city, optional business phone, and, if you use Google sign-in, your Google account identifier and verified email.',
        'Business data you enter: your clients’ names, contacts, and residential addresses; property details and photos; access instructions (stored encrypted); helpers’ names, contacts, rates, and notes; appointments; financial records and receipts.',
        'Messages and attachments, which are deleted 24 hours after being sent.',
        'Technical and security data: session records, security events with a hashed IP address, and an audit log of important actions. If you turn on push notifications, the push address of your browser.',
        'Billing data: plan, subscription status, and Stripe customer and subscription identifiers. Card data is collected and kept by Stripe, never by us.'] },
      { h: '2. Why we use it', p: ['To provide and support the Service, keep it secure and prevent abuse, bill subscriptions, send service emails (verification, password reset, invitations, reminders you turn on), and comply with the law.', 'We do not sell personal data, do not use your business data for advertising, and do not use analytics or advertising trackers (pixels).'] },
      { h: '3. Who receives it', p: [
        'Cloudflare, Inc.: hosting, database, file storage, bot protection (Turnstile) and, only if you use the translation button, message translation.',
        'Stripe, Inc.: subscription payments and, if your company connects its own Stripe account, payment links sent to your clients.',
        'Google (Firebase Authentication): only if you choose Google sign-in.',
        'Resend: delivery of service emails.',
        'Meta (WhatsApp Cloud API): only if your company turns on WhatsApp sending.',
        'Authorities, when required by law. These providers act under contract and only for the purposes above.'] },
      { h: '4. Data your clients and helpers give the cleaning company', p: ['For data a cleaning business enters about its clients and helpers, that business decides how it is used and we act as its service provider. Requests about that data should go to the business; we will help it answer.'] },
      { h: '5. How long we keep it', p: [`Messages: 24 hours. Business records: while the company account is active. Deleted company accounts: permanently deleted after ${P.purgeAfterDays} days, except records we must keep by law. Sessions: until they expire (${P.sessionDays} days) or you sign out.`] },
      { h: '6. Security', p: ['Encryption in transit, encrypted access instructions and payment keys, hashed passwords, optional two-step verification, role-based access, isolation between companies, and audit logs.'] },
      { h: '7. Your rights', p: [`Depending on where you live (for example, under the privacy laws of several US states, or Brazil’s LGPD), you may have the right to access, correct, delete, or receive a copy of your data, and to object to certain processing. Email ${C.privacyEmail}; we reply within ${P.responseBusinessDays} business days or sooner if the law requires.`] },
      { h: '8. Children', p: ['The Service is meant for businesses and is not directed to children.'] },
      { h: '9. Changes', p: ['We will publish any update here with a new effective date and, if the change matters to you, notify the account owner.'] },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    intro: 'We only store what the Service needs to work. We do not use analytics, advertising, or tracking cookies or pixels, so there is nothing to opt in to. If that ever changes, we will ask for your consent first.',
    sections: [
      { h: 'What is stored in your browser', p: [
        `hcm_session (cookie, essential): keeps you signed in. Secure, HttpOnly, and same-site only; expires after ${P.sessionDays} days or when you sign out.`,
        'hcm_lang (local storage, preference): remembers the language you chose.',
        'Offline files and push subscription (service worker, optional): only if you install the app or turn on notifications.',
        'Google sign-in (Firebase, essential for that option): only when you choose “Continue with Google”; we end the Google session right after confirming your identity.',
        'Cloudflare Turnstile (essential, security): only on the sign-in and sign-up pages, to tell people from bots.'] },
      { h: 'How to remove them', p: ['Signing out deletes the session cookie. You can also clear this site’s data in your browser settings; you will then need to sign in again.'] },
    ],
  },
  refunds: {
    title: 'Cancellation and refunds',
    intro: 'How to cancel your plan and how to get your money back, in plain words.',
    sections: [
      { h: 'How to cancel', p: ['Settings → Plan & billing → Cancel subscription. It opens Stripe’s secure billing page, where cancellation takes a couple of clicks. No call or email is needed.', 'After you cancel there are no more charges, and you keep your plan until the end of the period already paid.'] },
      { h: 'When you get a refund', p: [
        `First charge: full refund if you ask within ${P.refundWindowDays} days of your first subscription charge.`,
        'Billing mistakes: a duplicate charge, a charge after you canceled, or a charge for a different amount than shown are always refunded in full.',
        'Other charges are not refunded for partial months, except where the law requires it.'] },
      { h: 'How to ask', p: [`Email ${C.supportEmail} with your company name, the email of the account, and the date of the charge. We answer within ${P.responseBusinessDays} business days. The refund goes back to the card you paid with through Stripe; your bank usually shows it within 5 to 10 business days.`] },
      { h: 'Payments from your own clients', p: ['Payments your clients make through payment links go to your company’s own Stripe account, not to us. Refunds of those payments are made by your company in its Stripe dashboard.'] },
    ],
  },
};

const PT: Record<LegalKey, LegalDoc> = {
  terms: {
    title: 'Termos de Serviço',
    intro: `Estes Termos regem o uso do House Cleaning Management (“o Serviço”), oferecido por ${who} (“nós”). Ao criar uma conta ou aceitar um convite, você concorda com estes Termos e com a Política de Privacidade.`,
    sections: [
      { h: '1. O Serviço', p: ['Software para empresas de limpeza residencial organizarem clientes, imóveis, agenda, ajudantes, mensagens e finanças. É apenas uma ferramenta de gestão. Não é folha de pagamento, agência de trabalho, empregador, processador de pagamentos, banco nem serviço jurídico, fiscal ou contábil.'] },
      { h: '2. Contas', p: ['É preciso ter pelo menos 18 anos e capacidade para contratar. O dono da empresa responde pela exatidão dos dados de cadastro, por todas as pessoas que convidar e pelo sigilo de senhas e códigos de recuperação.'] },
      { h: '3. Os dados da sua empresa', p: ['A empresa controla os dados que cadastra sobre seus clientes, imóveis e ajudantes e precisa ter base legal e os avisos ou consentimentos exigidos (por exemplo, o consentimento antes de enviar lembretes de serviço). Nós tratamos esses dados só para prestar o Serviço, como descrito na Política de Privacidade.'] },
      { h: '4. Uso aceitável', p: ['Não use o Serviço para violar a lei, enviar spam, assediar pessoas, enviar vírus, tentar acessar dados de outras empresas, sobrecarregar ou fazer engenharia reversa do Serviço. Podemos suspender contas que ponham em risco outros usuários ou o Serviço.'] },
      { h: '5. Relatórios financeiros e mensagens', p: ['DRE, fluxo de caixa e rentabilidade são estimativas gerenciais feitas a partir dos dados que você cadastra. Não são demonstrações contábeis oficiais nem declarações fiscais; consulte um contador.', 'As mensagens são apagadas 24 horas depois de enviadas. Não use o Serviço como arquivo de comunicações.'] },
      { h: '6. Teste grátis', p: [`Empresas novas ganham ${P.trialDays} dias de teste grátis. Não pedimos cartão para o teste e nada é cobrado quando ele termina, a menos que você escolha um plano e assine.`] },
      { h: '7. Planos, preços e renovação automática', p: [
        'Os planos são cobrados por mês, em dólares americanos. O preço, o período de cobrança e os limites de cada plano aparecem em Configurações → Plano e cobrança antes de você assinar, e de novo na página de pagamento.',
        'A assinatura se renova automaticamente todo mês, pelo preço mostrado na contratação, até você cancelar. Podem incidir impostos onde a lei exigir.',
        `Se mudarmos o preço do seu plano, avisaremos o dono da conta por e-mail com pelo menos ${P.priceChangeNoticeDays} dias de antecedência. Você pode cancelar antes disso.`,
        'Os pagamentos são processados pela Stripe. Nós nunca vemos nem guardamos o número completo do seu cartão.'] },
      { h: '8. Cancelamento', p: ['Você pode cancelar a qualquer momento, sem precisar ligar para ninguém, em Configurações → Plano e cobrança → Cancelar assinatura. Depois do cancelamento não há novas cobranças, e o plano continua ativo até o fim do período já pago.', 'Excluir a conta da empresa não cancela a assinatura sozinho: cancele a assinatura antes.'] },
      { h: '9. Reembolso', p: [`Se você pedir em até ${P.refundWindowDays} dias da primeira cobrança da assinatura, devolvemos o valor integral. Cobranças feitas por erro (por exemplo, em duplicidade ou depois do cancelamento) são sempre devolvidas. Os detalhes e como pedir estão na página Cancelamento e reembolso.`] },
      { h: '10. Encerramento da conta e seus dados', p: [`O dono pode excluir a conta da empresa em Configurações. A empresa é desativada na hora e os dados são apagados de vez ${P.purgeAfterDays} dias depois. Exporte os relatórios que quiser guardar antes de excluir.`] },
      { h: '11. Mudanças no Serviço e nestes Termos', p: ['Podemos melhorar ou mudar funções. Se mudarmos estes Termos de um jeito que afete você, avisaremos o dono da conta com antecedência e pediremos o aceite da nova versão.'] },
      { h: '12. Isenções e limitação de responsabilidade', p: ['[A ser redigido por advogado.]'] },
      { h: '13. Lei aplicável e foro', p: [`${C.governingLaw}. [A ser redigido por advogado.]`] },
      { h: '14. Contato', p: [`${who}. E-mail: ${C.supportEmail}.`] },
    ],
  },
  privacy: {
    title: 'Política de Privacidade',
    intro: `Esta Política explica quais dados pessoais o House Cleaning Management coleta, para quê, com quem compartilha e como você exerce seus direitos. Controlador dos dados de conta: ${who}. Contato: ${C.privacyEmail}.`,
    sections: [
      { h: '1. Dados que coletamos', p: [
        'Dados de conta: nome, e-mail, senha (guardada só como hash com sal), idioma, nome da empresa, estado, cidade, telefone comercial opcional e, se você entrar com o Google, o identificador e o e-mail confirmado da sua conta Google.',
        'Dados que você cadastra: nome, contatos e endereço residencial dos seus clientes; dados e fotos dos imóveis; instruções de acesso (guardadas criptografadas); nome, contatos, valores e anotações das ajudantes; agendamentos; registros financeiros e comprovantes.',
        'Mensagens e anexos, apagados 24 horas depois do envio.',
        'Dados técnicos e de segurança: registros de sessão, eventos de segurança com o IP transformado em hash e registro de auditoria das ações importantes. Se você ligar as notificações, o endereço de notificação do seu navegador.',
        'Dados de cobrança: plano, situação da assinatura e identificadores de cliente e assinatura na Stripe. Os dados do cartão são coletados e guardados pela Stripe, nunca por nós.'] },
      { h: '2. Para que usamos', p: ['Para prestar o Serviço e dar suporte, manter a segurança e evitar abuso, cobrar as assinaturas, enviar e-mails do serviço (confirmação, troca de senha, convites, lembretes que você ligar) e cumprir a lei.', 'Não vendemos dados pessoais, não usamos os dados da sua empresa para publicidade e não usamos ferramentas de análise nem rastreadores de anúncios (pixels).'] },
      { h: '3. Com quem compartilhamos', p: [
        'Cloudflare, Inc.: hospedagem, banco de dados, arquivos, proteção contra robôs (Turnstile) e, só se você usar o botão de tradução, a tradução de mensagens.',
        'Stripe, Inc.: pagamento das assinaturas e, se sua empresa conectar a própria conta Stripe, os links de pagamento enviados aos seus clientes.',
        'Google (Firebase Authentication): só se você escolher entrar com o Google.',
        'Resend: envio dos e-mails do serviço.',
        'Meta (WhatsApp Cloud API): só se a sua empresa ligar o envio por WhatsApp.',
        'Autoridades, quando a lei exigir. Esses fornecedores atuam sob contrato e só para as finalidades acima.'] },
      { h: '4. Dados que clientes e ajudantes passam à empresa de limpeza', p: ['Para os dados que uma empresa de limpeza cadastra sobre seus clientes e ajudantes, é essa empresa que decide o uso, e nós atuamos como prestador de serviço (operador). Pedidos sobre esses dados devem ir à empresa; nós a ajudamos a responder.'] },
      { h: '5. Por quanto tempo guardamos', p: [`Mensagens: 24 horas. Registros da empresa: enquanto a conta estiver ativa. Contas excluídas: apagadas de vez depois de ${P.purgeAfterDays} dias, salvo o que a lei obrigar a guardar. Sessões: até expirarem (${P.sessionDays} dias) ou você sair.`] },
      { h: '6. Segurança', p: ['Criptografia em trânsito, instruções de acesso e chaves de pagamento criptografadas, senhas em hash, verificação em duas etapas opcional, acesso por função, isolamento entre empresas e registro de auditoria.'] },
      { h: '7. Seus direitos', p: [`Conforme o lugar onde você mora (por exemplo, pelas leis de privacidade de vários estados americanos ou pela LGPD no Brasil), você pode ter direito a acessar, corrigir, apagar ou receber uma cópia dos seus dados e a se opor a certos tratamentos. Escreva para ${C.privacyEmail}; respondemos em até ${P.responseBusinessDays} dias úteis, ou antes se a lei exigir.`] },
      { h: '8. Crianças', p: ['O Serviço é voltado a empresas e não se destina a crianças.'] },
      { h: '9. Mudanças', p: ['Publicaremos qualquer atualização aqui, com nova data de vigência, e avisaremos o dono da conta quando a mudança afetar você.'] },
    ],
  },
  cookies: {
    title: 'Política de Cookies',
    intro: 'Guardamos só o necessário para o Serviço funcionar. Não usamos cookies nem pixels de análise, publicidade ou rastreamento, por isso não há nada para você autorizar. Se isso mudar, pediremos seu consentimento antes.',
    sections: [
      { h: 'O que fica no seu navegador', p: [
        `hcm_session (cookie, essencial): mantém você conectado. Seguro, HttpOnly e só deste site; vale ${P.sessionDays} dias ou até você sair.`,
        'hcm_lang (armazenamento local, preferência): lembra o idioma escolhido.',
        'Arquivos offline e inscrição de notificações (service worker, opcional): só se você instalar o app ou ligar as notificações.',
        'Login com Google (Firebase, essencial para essa opção): só quando você escolhe “Continuar com o Google”; encerramos a sessão do Google logo depois de confirmar sua identidade.',
        'Cloudflare Turnstile (essencial, segurança): só nas telas de entrar e de cadastro, para diferenciar pessoas de robôs.'] },
      { h: 'Como apagar', p: ['Ao sair da conta, o cookie de sessão é apagado. Você também pode limpar os dados deste site nas configurações do navegador; depois disso, precisará entrar de novo.'] },
    ],
  },
  refunds: {
    title: 'Cancelamento e reembolso',
    intro: 'Como cancelar o plano e como receber seu dinheiro de volta, em palavras simples.',
    sections: [
      { h: 'Como cancelar', p: ['Configurações → Plano e cobrança → Cancelar assinatura. Abre a página segura de cobrança da Stripe, onde o cancelamento leva poucos cliques. Não precisa ligar nem mandar e-mail.', 'Depois de cancelar não há novas cobranças, e você continua com o plano até o fim do período já pago.'] },
      { h: 'Quando há reembolso', p: [
        `Primeira cobrança: reembolso integral se você pedir em até ${P.refundWindowDays} dias da primeira cobrança da assinatura.`,
        'Erros de cobrança: cobrança em duplicidade, depois do cancelamento ou de valor diferente do mostrado são sempre devolvidas por inteiro.',
        'As demais cobranças não são devolvidas por meses parciais, salvo quando a lei exigir.'] },
      { h: 'Como pedir', p: [`Escreva para ${C.supportEmail} com o nome da empresa, o e-mail da conta e a data da cobrança. Respondemos em até ${P.responseBusinessDays} dias úteis. O valor volta para o cartão usado, pela Stripe; o banco costuma mostrar em 5 a 10 dias úteis.`] },
      { h: 'Pagamentos dos seus próprios clientes', p: ['Os pagamentos que seus clientes fazem pelos links de pagamento vão para a conta Stripe da sua empresa, não para nós. O reembolso desses pagamentos é feito pela sua empresa, no painel da Stripe.'] },
    ],
  },
};

const ES: Record<LegalKey, LegalDoc> = {
  terms: {
    title: 'Términos de Servicio',
    intro: `Estos Términos rigen el uso de House Cleaning Management (“el Servicio”), ofrecido por ${who} (“nosotros”). Al crear una cuenta o aceptar una invitación, usted acepta estos Términos y la Política de Privacidad.`,
    sections: [
      { h: '1. El Servicio', p: ['Software para empresas de limpieza residencial que organiza clientes, propiedades, agenda, ayudantes, mensajes y finanzas. Es solo una herramienta de gestión. No es un servicio de nómina, agencia de personal, empleador, procesador de pagos, banco ni servicio legal, fiscal o contable.'] },
      { h: '2. Cuentas', p: ['Debe tener al menos 18 años y capacidad para contratar. El dueño de la empresa responde por la exactitud de los datos de registro, por cada persona que invite y por la confidencialidad de contraseñas y códigos de recuperación.'] },
      { h: '3. Los datos de su empresa', p: ['La empresa controla los datos que registra sobre sus clientes, propiedades y ayudantes y debe tener base legal y los avisos o consentimientos exigidos (por ejemplo, el consentimiento antes de enviar recordatorios del servicio). Tratamos esos datos solo para prestar el Servicio, como se describe en la Política de Privacidad.'] },
      { h: '4. Uso aceptable', p: ['No use el Servicio para infringir la ley, enviar spam, acosar a nadie, subir malware, intentar acceder a datos de otras empresas, sobrecargar el Servicio o hacer ingeniería inversa. Podemos suspender cuentas que pongan en riesgo a otros usuarios o al Servicio.'] },
      { h: '5. Informes financieros y mensajes', p: ['El estado de resultados, el flujo de caja y la rentabilidad son estimaciones de gestión basadas en los datos que usted registra. No son estados financieros GAAP ni declaraciones de impuestos; consulte a un contador.', 'Los mensajes se eliminan 24 horas después de enviarse. No use el Servicio como archivo de comunicaciones.'] },
      { h: '6. Prueba gratuita', p: [`Las empresas nuevas tienen ${P.trialDays} días de prueba gratuita. No pedimos tarjeta para la prueba y no se cobra nada al terminar, salvo que usted elija un plan y se suscriba.`] },
      { h: '7. Planes, precios y renovación automática', p: [
        'Los planes se cobran por mes, en dólares estadounidenses. El precio, el período de cobro y los límites de cada plan se muestran en Configuración → Plan y facturación antes de suscribirse, y otra vez en la página de pago.',
        'La suscripción se renueva automáticamente cada mes, al precio mostrado al contratar, hasta que usted la cancele. Pueden aplicarse impuestos donde la ley lo exija.',
        `Si cambiamos el precio de su plan, avisaremos al dueño de la cuenta por correo con al menos ${P.priceChangeNoticeDays} días de anticipación. Puede cancelar antes.`,
        'Los pagos los procesa Stripe. Nunca vemos ni guardamos el número completo de su tarjeta.'] },
      { h: '8. Cancelación', p: ['Puede cancelar en cualquier momento, sin llamar a nadie, en Configuración → Plan y facturación → Cancelar suscripción. Después de cancelar no hay más cargos, y el plan sigue activo hasta el final del período ya pagado.', 'Eliminar la cuenta de la empresa no cancela la suscripción por sí solo: cancele la suscripción antes.'] },
      { h: '9. Reembolsos', p: [`Si lo pide dentro de los ${P.refundWindowDays} días siguientes al primer cargo de la suscripción, le devolvemos el importe completo. Los cargos hechos por error (por ejemplo, duplicados o posteriores a la cancelación) siempre se devuelven. Los detalles y cómo pedirlo están en la página Cancelación y reembolsos.`] },
      { h: '10. Cierre de la cuenta y sus datos', p: [`El dueño puede eliminar la cuenta de la empresa en Configuración. La empresa se desactiva de inmediato y sus datos se eliminan definitivamente ${P.purgeAfterDays} días después. Exporte los informes que quiera conservar antes de eliminarla.`] },
      { h: '11. Cambios en el Servicio y en estos Términos', p: ['Podemos mejorar o cambiar funciones. Si cambiamos estos Términos de una forma que le afecte, avisaremos al dueño de la cuenta con anticipación y le pediremos aceptar la nueva versión.'] },
      { h: '12. Exenciones y limitación de responsabilidad', p: ['[A redactar por un abogado.]'] },
      { h: '13. Ley aplicable y disputas', p: [`${C.governingLaw}. [A redactar por un abogado.]`] },
      { h: '14. Contacto', p: [`${who}. Correo: ${C.supportEmail}.`] },
    ],
  },
  privacy: {
    title: 'Política de Privacidad',
    intro: `Esta Política explica qué datos personales recoge House Cleaning Management, para qué, quién los recibe y cómo ejercer sus derechos. Responsable de los datos de cuenta: ${who}. Contacto: ${C.privacyEmail}.`,
    sections: [
      { h: '1. Datos que recogemos', p: [
        'Datos de cuenta: nombre, correo, contraseña (guardada solo como hash con sal), idioma, nombre de la empresa, estado, ciudad, teléfono comercial opcional y, si entra con Google, el identificador y el correo verificado de su cuenta de Google.',
        'Datos que usted registra: nombre, contactos y dirección residencial de sus clientes; datos y fotos de las propiedades; instrucciones de acceso (guardadas cifradas); nombre, contactos, tarifas y notas de las ayudantes; citas; registros financieros y comprobantes.',
        'Mensajes y adjuntos, que se eliminan 24 horas después de enviarse.',
        'Datos técnicos y de seguridad: registros de sesión, eventos de seguridad con la IP convertida en hash y un registro de auditoría de las acciones importantes. Si activa las notificaciones, la dirección de notificación de su navegador.',
        'Datos de facturación: plan, estado de la suscripción e identificadores de cliente y suscripción en Stripe. Los datos de la tarjeta los recoge y guarda Stripe, nunca nosotros.'] },
      { h: '2. Para qué los usamos', p: ['Para prestar el Servicio y dar soporte, mantener la seguridad y evitar abusos, cobrar las suscripciones, enviar correos del servicio (verificación, cambio de contraseña, invitaciones, recordatorios que usted active) y cumplir la ley.', 'No vendemos datos personales, no usamos los datos de su empresa para publicidad y no usamos herramientas de analítica ni rastreadores publicitarios (píxeles).'] },
      { h: '3. Quién los recibe', p: [
        'Cloudflare, Inc.: alojamiento, base de datos, archivos, protección contra bots (Turnstile) y, solo si usa el botón de traducir, la traducción de mensajes.',
        'Stripe, Inc.: pago de las suscripciones y, si su empresa conecta su propia cuenta de Stripe, los enlaces de pago enviados a sus clientes.',
        'Google (Firebase Authentication): solo si elige entrar con Google.',
        'Resend: envío de los correos del servicio.',
        'Meta (WhatsApp Cloud API): solo si su empresa activa el envío por WhatsApp.',
        'Autoridades, cuando la ley lo exija. Estos proveedores actúan bajo contrato y solo para los fines anteriores.'] },
      { h: '4. Datos que clientes y ayudantes dan a la empresa de limpieza', p: ['Para los datos que una empresa de limpieza registra sobre sus clientes y ayudantes, esa empresa decide su uso y nosotros actuamos como proveedor de servicios. Las solicitudes sobre esos datos deben dirigirse a la empresa; nosotros la ayudamos a responder.'] },
      { h: '5. Cuánto tiempo los guardamos', p: [`Mensajes: 24 horas. Registros de la empresa: mientras la cuenta esté activa. Cuentas eliminadas: se borran definitivamente después de ${P.purgeAfterDays} días, salvo lo que la ley obligue a conservar. Sesiones: hasta que expiran (${P.sessionDays} días) o usted cierra sesión.`] },
      { h: '6. Seguridad', p: ['Cifrado en tránsito, instrucciones de acceso y claves de pago cifradas, contraseñas con hash, verificación en dos pasos opcional, acceso por rol, aislamiento entre empresas y registro de auditoría.'] },
      { h: '7. Sus derechos', p: [`Según donde viva (por ejemplo, por las leyes de privacidad de varios estados de EE. UU. o por la LGPD de Brasil), puede tener derecho a acceder, corregir, eliminar u obtener una copia de sus datos y a oponerse a ciertos tratamientos. Escriba a ${C.privacyEmail}; respondemos en un máximo de ${P.responseBusinessDays} días hábiles, o antes si la ley lo exige.`] },
      { h: '8. Menores', p: ['El Servicio está pensado para empresas y no está dirigido a menores.'] },
      { h: '9. Cambios', p: ['Publicaremos cualquier actualización aquí, con nueva fecha de vigencia, y avisaremos al dueño de la cuenta cuando el cambio le afecte.'] },
    ],
  },
  cookies: {
    title: 'Política de Cookies',
    intro: 'Solo guardamos lo necesario para que el Servicio funcione. No usamos cookies ni píxeles de analítica, publicidad o seguimiento, así que no hay nada que autorizar. Si eso cambia, le pediremos su consentimiento antes.',
    sections: [
      { h: 'Qué se guarda en su navegador', p: [
        `hcm_session (cookie, esencial): mantiene su sesión iniciada. Segura, HttpOnly y solo de este sitio; dura ${P.sessionDays} días o hasta que cierre sesión.`,
        'hcm_lang (almacenamiento local, preferencia): recuerda el idioma elegido.',
        'Archivos sin conexión y suscripción a notificaciones (service worker, opcional): solo si instala la app o activa las notificaciones.',
        'Inicio de sesión con Google (Firebase, esencial para esa opción): solo cuando elige “Continuar con Google”; cerramos la sesión de Google justo después de confirmar su identidad.',
        'Cloudflare Turnstile (esencial, seguridad): solo en las pantallas de inicio de sesión y registro, para distinguir personas de bots.'] },
      { h: 'Cómo eliminarlos', p: ['Al cerrar sesión se borra la cookie de sesión. También puede borrar los datos de este sitio en la configuración del navegador; después tendrá que volver a iniciar sesión.'] },
    ],
  },
  refunds: {
    title: 'Cancelación y reembolsos',
    intro: 'Cómo cancelar su plan y cómo recuperar su dinero, en palabras sencillas.',
    sections: [
      { h: 'Cómo cancelar', p: ['Configuración → Plan y facturación → Cancelar suscripción. Abre la página segura de facturación de Stripe, donde cancelar toma pocos clics. No hace falta llamar ni escribir.', 'Después de cancelar no hay más cargos, y conserva el plan hasta el final del período ya pagado.'] },
      { h: 'Cuándo hay reembolso', p: [
        `Primer cargo: reembolso completo si lo pide dentro de los ${P.refundWindowDays} días siguientes al primer cargo de la suscripción.`,
        'Errores de cobro: un cargo duplicado, posterior a la cancelación o de un importe distinto al mostrado siempre se devuelve completo.',
        'Los demás cargos no se reembolsan por meses parciales, salvo cuando la ley lo exija.'] },
      { h: 'Cómo pedirlo', p: [`Escriba a ${C.supportEmail} con el nombre de la empresa, el correo de la cuenta y la fecha del cargo. Respondemos en un máximo de ${P.responseBusinessDays} días hábiles. El dinero vuelve a la tarjeta usada, a través de Stripe; su banco suele mostrarlo en 5 a 10 días hábiles.`] },
      { h: 'Pagos de sus propios clientes', p: ['Los pagos que sus clientes hacen con los enlaces de pago van a la cuenta de Stripe de su empresa, no a nosotros. Los reembolsos de esos pagos los hace su empresa en su panel de Stripe.'] },
    ],
  },
};

const ALL: Record<Lang, Record<LegalKey, LegalDoc>> = { en: EN, pt: PT, es: ES };

export function legalDoc(key: LegalKey, lang: Lang): LegalDoc { return (ALL[lang] || EN)[key]; }
export const LEGAL_EFFECTIVE_DATE = LEGAL_VERSION;
