/**
 * PT — legal strings.
 */
export const legal: Record<string, string> = {
  /* ====================== /contact ====================== */
  "contact.eyebrow": "Contato",
  "contact.number": "C · 01",
  "contact.title.a": "Diga",
  "contact.title.b": "oi",
  "contact.title.c": ". Lemos tudo.",
  "contact.subtitle":
    "Quer seja um bug, uma ideia de recurso, uma parceria ou apenas uma nota gentil – seu atalho de caixa de entrada para caixa de entrada está abaixo.",

  "contact.channels.label": "Canais",
  "contact.channel.email": "E-mail",
  "contact.channel.twitter": "X/Twitter",
  "contact.channel.github": "GitHub",
  "contact.channel.status": "Estado",
  "contact.channel.status.value": "Todos os sistemas normais",

  "contact.hours.title": "Horário comercial",
  "contact.hours.body":
    "Somos uma equipe pequena na Europa. As respostas geralmente chegam em um dia útil, geralmente mais rápido.",
  "contact.hours.window": "Seg-Sex · 09h00-18h00 CET",

  /* Form */
  "contact.form.topic": "Tópico",
  "contact.form.topic.general": "Geral",
  "contact.form.topic.sales": "Vendas / preços",
  "contact.form.topic.bug": "Relatório de bug",
  "contact.form.topic.feature": "Solicitação de recurso",
  "contact.form.topic.press": "Pressione",
  "contact.form.field.name": "Nome",
  "contact.form.field.email": "E-mail",
  "contact.form.field.message": "Mensagem",
  "contact.form.placeholder.name": "Ada Lovelace",
  "contact.form.placeholder.email": "ada@exemplo.com",
  "contact.form.placeholder.message":
    "Conte-nos o que você está construindo, o que quebrou ou o que você gostaria que o Hubly pudesse fazer…",
  "contact.form.reply_within": "◦ Respondemos em até 24 horas",
  "contact.form.cta": "Enviar mensagem",
  "contact.form.cta.sending": "Enviando…",

  "contact.success.title": "Mensagem enviada.",
  "contact.success.body":
    "Obrigado {nome}. Recebemos sua mensagem e responderemos a {email} dentro de um dia útil.",
  "contact.success.cta": "Envie outro",

  "contact.error.send": "Não foi possível enviar a mensagem. Tente novamente ou envie um e-mail diretamente para hello@hubly.app.",

  /* ====================== /privacy ====================== */
  "privacy.eyebrow": "Privacidade",
  "privacy.number": "L · 01",
  "privacy.title.a": "Seus dados, em",
  "privacy.title.b": "inglês simples.",
  "privacy.subtitle":
    "Sem padrões obscuros, sem compartilhamento surpresa de dados, sem rastreamento além do que precisamos para manter as luzes acesas.",
  "privacy.updated": "27/04/2026",

  "privacy.intro":
    "Esta política explica quais dados o Hubly coleta quando você usa nosso AI YouTube & Podcast Summarizer, por que os coletamos, onde eles residem e como solicitar que os excluamos. Se algo abaixo não estiver claro, envie um e-mail para {emailLink} e uma pessoa responderá.",

  "privacy.h.collect": "O que coletamos",
  "privacy.collect.account":
    "Dados da conta – e-mail, senha com hash (ou token de link mágico), nome de exibição. Usado para autenticar você.",
  "privacy.collect.usage":
    "Dados de uso — minutos de vídeo processados, vinculados à sua conta. Usado para impor limites do plano e faturar corretamente.",
  "privacy.collect.summaries":
    "Resumos salvos — apenas os resumos que você salva explicitamente. As transcrições são processadas na memória e não persistem, a menos que você as salve.",
  "privacy.collect.logs":
    "Logs operacionais — status de solicitação, códigos de erro, dados de tempo anonimizados. Retido por 30 dias para depuração.",

  "privacy.h.dont_collect": "O que não coletamos",
  "privacy.dont.tracking": "Não rastreamos você na web.",
  "privacy.dont.sell": "Nós nunca vendemos seus dados.",
  "privacy.dont.transcripts":
    "Não armazenamos a transcrição bruta de cada vídeo que você resume.",
  "privacy.dont.train": "Não treinamos modelos em seus resumos salvos.",

  "privacy.h.where": "Onde os dados residem",
  "privacy.where.body":
    "Hubly roda em Vercel e usa um banco de dados Postgres gerenciado (regiões na Europa e América do Norte). Stripe lida com dados de faturamento; nunca vemos o número completo do seu cartão. A inferência de IA é realizada por meio da API OpenAI de acordo com a política de uso de dados da OpenAI.",

  "privacy.h.rights": "Seus direitos",
  "privacy.rights.body":
    "Você pode solicitar uma cópia de todos os seus dados, corrigir qualquer erro ou solicitar a exclusão de sua conta a qualquer momento. Envie um e-mail para {emailLink} e agiremos dentro de 30 dias. Se você estiver na UE/Reino Unido, você tem direitos GDPR; se você estiver na Califórnia, serão aplicados os direitos da CCPA.",

  "privacy.h.cookies": "Biscoitos",
  "privacy.cookies.body":
    "Usamos um pequeno número de cookies primários para autenticação e para lembrar sua preferência de idioma. Não utilizamos cookies de publicidade de terceiros.",

  "privacy.h.changes": "Alterações nesta política",
  "privacy.changes.body":
    "Quando fizermos alterações materiais, aumentaremos a data no topo desta página e enviaremos e-mail aos titulares das contas. Versões mais antigas são mantidas mediante solicitação.",

  "privacy.quote":
    "A privacidade na Hubly é um princípio de produto, não uma caixa de seleção.",

  /* ====================== /terms ====================== */
  "terms.eyebrow": "Termos",
  "terms.number": "L · 02",
  "terms.title.a": "O",
  "terms.title.b": "versão curta.",
  "terms.title.c": "Seja excelente.",
  "terms.subtitle":
    "Ao usar o Hubly você concorda com estes termos. Eles são curtos de propósito. A equipe jurídica recebeu sua parte, mas a mantivemos legível.",
  "terms.updated": "27/04/2026",

  "terms.h.service": "1. O serviço",
  "terms.service.body":
    "Hubly (“nós”, “nos”) fornece um serviço de resumo AI YouTube e Podcast disponível em {siteLink}. Podemos melhorar, alterar ou descontinuar recursos a qualquer momento e avisaremos com antecedência quando removermos qualquer coisa que você use ativamente.",

  "terms.h.account": "2. Sua conta",
  "terms.account.body":
    "Você é responsável por manter suas credenciais seguras e por qualquer atividade em sua conta. Informe-nos em {emailLink} se você suspeitar de comprometimento.",

  "terms.h.use": "3. Uso aceitável",
  "terms.use.b1":
    "Não use o Hubly para violar direitos autorais, assediar outras pessoas ou processar conteúdo ao qual você não tem direito de acesso.",
  "terms.use.b2":
    "Não tente contornar os limites do plano ou destruir o serviço.",
  "terms.use.b3":
    "Não tente fazer engenharia reversa no pipeline de IA para redistribuí-lo como um produto clone.",
  "terms.use.body":
    "Podemos suspender contas que violem essas regras.",

  "terms.h.billing": "4. Faturamento",
  "terms.billing.b1":
    "Plano gratuito: gratuito, limitado a 2 horas de duração total do vídeo.",
  "terms.billing.b2":
    "Os planos pagos são renovados mensalmente. Você pode cancelar a qualquer momento — o acesso continua até o final do período atual.",
  "terms.billing.b3":
    "Não cobramos automaticamente se o seu uso exceder o plano; perguntamos primeiro.",
  "terms.billing.b4":
    "Os clientes da UE são cobrados em euros; O IVA é adicionado quando aplicável.",

  "terms.h.refunds": "5. Reembolsos",
  "terms.refunds.body":
    "No prazo de 14 dias após uma assinatura paga, envie um e-mail para {emailLink} para obter um reembolso total - sem necessidade de justificá-lo. Depois disso, não reembolsaremos o período atual, mas o cancelamento interromperá cobranças futuras.",

  "terms.h.ip": "6. Conteúdo e IP",
  "terms.ip.body":
    "Você mantém total propriedade dos vídeos que nos indica e dos resumos que geramos para você. Mantemos a propriedade do produto, marca e código Hubly.",

  "terms.h.warranty": "7. Garantia e responsabilidade",
  "terms.warranty.body":
    "Hubly é fornecido “como está”. O resumo de IA é um resultado de modelo e pode conter erros. Não o utilize como única fonte para decisões legais, médicas ou críticas de segurança. Nossa responsabilidade total por qualquer reclamação é limitada ao valor que você nos pagou nos 12 meses anteriores.",

  "terms.h.termination": "8. Rescisão",
  "terms.termination.body":
    "Você pode excluir sua conta a qualquer momento nas configurações ou enviando-nos um e-mail. Podemos encerrar contas que violem estes termos; informaremos o motivo e lhe daremos a oportunidade de exportar seus resumos primeiro.",

  "terms.h.law": "9. Lei aplicável",
  "terms.law.body":
    "Estes termos são regidos pelas leis da Espanha. Os litígios estão sujeitos aos tribunais de Barcelona, ​​a menos que a legislação local do consumidor lhe conceda direitos mais fortes.",

  "terms.h.contact": "10. Contato",
  "terms.contact.body":
    "Dúvidas sobre esses termos? Escreva para {emailLink}.",

  "terms.tldr":
    "DR - seja um bom cidadão, pague se estiver usando recursos pagos e faremos tudo o que pudermos para manter o Hubly excelente.",

  /* Shared */
  "legal.last_updated": "Última atualização",
};
