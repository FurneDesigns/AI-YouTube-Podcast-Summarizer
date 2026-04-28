/**
 * PT — secondary strings.
 */
export const secondary: Record<string, string> = {
  /* Verify page */
  "verify.success.title.a": "Email",
  "verify.success.title.b": "confirmado.",
  "verify.success.body.prefix": "Está tudo pronto,",
  "verify.success.body.suffix":
    ". As tuas duas horas grátis de resumos estão prontas.",
  "verify.error.invalid.title": "Esse link não é válido.",
  "verify.error.invalid.body":
    "O link pode ter expirado (os links duram 7 dias) ou já ter sido usado. Inicia sessão para te enviares um novo.",
  "verify.error.unknown.title": "Não conseguimos verificar esse email.",
  "verify.error.unknown.body":
    "Esta conta já não existe ou o email mudou. Tenta iniciar sessão para refrescar o link.",
  "verify.resend": "Reenviar confirmação",
  "verify.resend.sending": "A enviar…",
  "verify.resend.sent": "Email enviado",
  "verify.signin_retry": "Iniciar sessão para tentar de novo",

  /* Welcome modal (post-signup) */
  "welcome.badge": "Boas-vindas",
  "welcome.title.prefix": "Obrigado,",
  "welcome.body":
    "Falta um último passo. Acabámos de te enviar uma magic link — clica para confirmares o endereço e desbloqueares as tuas duas horas grátis de resumos.",
  "welcome.didnt_get": "Não recebeste?",
  "welcome.didnt_get.body":
    "Verifica o spam ou pede-nos para reenviar o email. Os links duram 7 dias.",
  "welcome.cta": "Entendi",

  /* Verified modal */
  "verified.badge": "Tudo pronto",
  "verified.title.a": "Email",
  "verified.title.b": "confirmado",
  "verified.body.prefix": "Está tudo pronto,",
  "verified.body.suffix":
    ". As tuas duas horas grátis de resumos estão prontas — cola qualquer URL do YouTube e tratamos do resto.",
  "verified.cta.try": "Experimentar um resumo",
  "verified.cta.stay": "Ficar aqui",

  /* Locked dashboard */
  "locked.eyebrow": "Conta em espera",
  "locked.title.prefix": "Falta um último passo,",
  "locked.body":
    "O teu dashboard, uso e histórico de resumos estão bloqueados até confirmares o email. Enviámos uma magic link para o endereço abaixo — ao clicares, desbloqueias tudo.",
  "locked.sent_to": "enviado para",
  "locked.note": "◦ Link válido por 7 dias · vê o spam se não aparecer",
  "locked.steps.s1.title": "Abre o teu inbox",
  "locked.steps.s1.body":
    "Enviámos o link para o endereço abaixo. Vê o spam se não o vires.",
  "locked.steps.s2.title": "Clica em “Confirmar o meu email”",
  "locked.steps.s2.body":
    "Carrega na magic link no email e prova que és o dono do endereço.",
  "locked.steps.s3.title": "Volta aqui",
  "locked.steps.s3.body":
    "O teu dashboard, uso e histórico vão desbloquear automaticamente.",

  /* Verify banner (in dashboard before verification) */
  "verify_banner.title": "Email ainda não verificado",
  "verify_banner.body.prefix": "Enviámos um link de confirmação para",
  "verify_banner.body.suffix": ". Clica para desbloquear tudo.",

  /* Upgrade modal (rate limit) */
  "upgrade.badge": "Limite atingido",
  "upgrade.title.a": "Hora de",
  "upgrade.title.b": "subir de nível",
  "upgrade.body.prefix": "Já usaste o teu",
  "upgrade.body.suffix": ". Faz upgrade para continuar a resumir sem interrupções.",
  "upgrade.cta.see": "Ver planos",
  "upgrade.cta.later": "Talvez depois",
  "upgrade.over.prefix": "Este",
  "upgrade.over.middle": "vídeo deixava-te com",
  "upgrade.over.suffix": "acima do plano.",
  "upgrade.plans.title": "Escolhe um plano e continua",
  "upgrade.plan.upgrade": "Fazer upgrade",
  "upgrade.plan.redirecting": "A redireccionar…",
  "upgrade.plan.current": "Plano actual",
  "upgrade.plan.popular": "Popular",
  "upgrade.plan.hours.starter": "10 h / mês",
  "upgrade.plan.hours.pro": "30 h / mês",
  "upgrade.plan.hours.business": "100 h / mês",

  /* Anonymous (pre-signup) gate modal */
  "anon.badge.duration": "Limite de 45 min",
  "anon.badge.quota": "Resumo grátis usado",
  "anon.title.duration.a": "Atenção — esse é",
  "anon.title.duration.b": "longo",
  "anon.title.quota.a": "Já usaste o teu",
  "anon.title.quota.b": "resumo grátis",
  "anon.body.duration.prefix": "Este vídeo tem",
  "anon.body.duration.middle": "de duração. Sem conta, limitamos os resumos grátis a",
  "anon.body.duration.suffix": " por vídeo.",
  "anon.body.quota":
    "Já usaste o teu resumo grátis. Cria uma conta gratuita e ganhas 2 horas de vídeo todos os meses — mais um histórico guardado de cada resumo.",
  "anon.free.eyebrow": "Conta grátis",
  "anon.free.title.a": "2 horas / mês,",
  "anon.free.title.b": "por nossa conta",
  "anon.free.bullet.hours": "2 horas de resumos de vídeo todos os meses, sem cartão",
  "anon.free.bullet.history": "Todos os resumos guardados, organizados por projecto",
  "anon.free.bullet.translate": "Traduzir, exportar e partilhar em 12 idiomas",
  "anon.cta.later": "Talvez depois",
  "anon.cta.signup": "Criar conta grátis",

  /* Manage-billing modal (paying users) */
  "billing.badge": "Gerir plano",
  "billing.title.a": "O teu",
  "billing.title.b": "plano",
  "billing.body.renews": "Renova automaticamente em",
  "billing.body.canceling.prefix": "O plano fica activo até",
  "billing.body.canceling.suffix": ". Depois disso passas para o Free.",
  "billing.cancel.cta": "Cancelar subscrição",
  "billing.cancel.confirm": "Tens a certeza? Mantens o acesso até ao fim do período.",
  "billing.cancel.confirm.yes": "Sim, cancelar no fim do período",
  "billing.cancel.confirm.no": "Manter o meu plano",
  "billing.cancel.pending": "A cancelar…",
  "billing.resume.cta": "Retomar subscrição",
  "billing.resume.pending": "A retomar…",
  "billing.payment.cta": "Actualizar método de pagamento",
  "billing.plans.title": "Mudar de plano",
  "billing.close": "Fechar",

  /* Upgrade success banner */
  "upgrade.success.title": "Plano actualizado",
  "upgrade.success.body.with_plan":
    "Bem-vindo ao {plan}. Os novos limites mensais já estão activos.",
  "upgrade.success.body.generic":
    "O teu novo plano está activo. Limites mensais mais altos desbloqueados.",
};
