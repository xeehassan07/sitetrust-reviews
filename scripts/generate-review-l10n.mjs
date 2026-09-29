// One-off generator: writes localized ReviewL10n entries for the 26 second-batch
// reviews into lib/i18n/reviews-l10n-{de,fr,it,es}.ts. Run with:
//   node scripts/generate-review-l10n.mjs
//
// Only prose fields are translated; brand names, slugs, ratings, prices and
// URLs stay identical to the English source of truth in lib/reviews-batch2.ts.
// Titles, meta descriptions and intros are intentionally NOT localized.
import { writeFileSync } from "node:fs";
import { de } from "./l10n-data/de.mjs";
import { fr } from "./l10n-data/fr.mjs";
import { it } from "./l10n-data/it.mjs";
import { es } from "./l10n-data/es.mjs";

// --- Per-review metadata shared across locales (from the English source) -----
const META = [
  { slug: "finarvex", name: "Finarvex", rating: 4.1, badge: "Worth Testing", pm: "Card, bank transfer, PayPal, Skrill", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "EUR/USD", "GBP/USD"] },
  { slug: "stakeli", name: "Stakeli", rating: 4.0, badge: "Worth Testing", pm: "Card, bank transfer, PayPal", assets: ["BTC", "ETH", "SOL", "ADA", "XRP", "DOGE", "LTC", "USDT", "BNB", "USDC"] },
  { slug: "momentum-finspire", name: "Momentum Finspire", rating: 4.2, badge: "Worth Testing", pm: "Card, bank transfer, PayPal, Skrill", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "S&P 500", "NASDAQ"] },
  { slug: "thorn-fondwell", name: "Thorn Fondwell", rating: 3.8, badge: "Caution", pm: "Card, bank transfer", disclosed: true, assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "Gold", "S&P 500"] },
  { slug: "torch-kapivex", name: "Torch Kapivex", rating: 3.8, badge: "Caution", pm: "Card, bank transfer, Skrill", assets: ["EUR/USD", "GBP/USD", "USD/JPY", "BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "USDT"] },
  { slug: "prunkelvor", name: "Prunkelvor", rating: 3.9, badge: "Caution", pm: "Card, bank transfer, PayPal", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "BNB", "USDC"] },
  { slug: "mercerholm", name: "Mercerholm", rating: 4.0, badge: "Worth Testing", pm: "Card, bank transfer, PayPal", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "S&P 500", "Gold"] },
  { slug: "kramuzgolu", name: "Kramuzgolu", rating: 3.8, badge: "Caution", pm: "Card, bank transfer", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "EUR/USD", "GBP/USD"] },
  { slug: "cristal-fondion", name: "Cristal Fondion", rating: 4.1, badge: "Worth Testing", pm: "Card, bank transfer, PayPal, Skrill", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "FTSE 100", "S&P 500"] },
  { slug: "stala-rentovanto", name: "Stálá Rentovanto", rating: 3.8, badge: "Caution", pm: "Card, bank transfer", disclosed: true, assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "Bonds", "S&P 500"] },
  { slug: "valoriai", name: "Valoriai", rating: 4.1, badge: "Worth Testing", pm: "Card, bank transfer, PayPal", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "BNB", "USDC"] },
  { slug: "boreal-zinsmere", name: "Boreal Zinsmere", rating: 4.0, badge: "Worth Testing", pm: "Card, bank transfer, PayPal, Skrill", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "Bonds", "S&P 500"] },
  { slug: "hodladvisor-ai", name: "Hodladvisor AI", rating: 4.0, badge: "Worth Testing", pm: "Card, bank transfer, PayPal", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "BNB", "USDC"] },
  { slug: "trade-fortune-ai", name: "Trade Fortune AI", rating: 4.3, badge: "Solid Option", pm: "Card, bank transfer, PayPal, Skrill", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "S&P 500", "EUR/USD"] },
  { slug: "skelvurizont", name: "Skelvurizont", rating: 3.9, badge: "Caution", pm: "Card, bank transfer", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "BNB", "USDC"] },
  { slug: "velgorinth-marnexa", name: "Velgorinth Marnexa", rating: 3.8, badge: "Caution", pm: "Card, bank transfer", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "BNB", "USDC"] },
  { slug: "groei", name: "Groei", rating: 3.9, badge: "Caution", pm: "Card, bank transfer, PayPal", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "BNB", "USDC"] },
  { slug: "hexoria-forex", name: "Hexoria Forex", rating: 4.0, badge: "Worth Testing", pm: "Card, bank transfer, Skrill", assets: ["EUR/USD", "GBP/USD", "USD/JPY", "BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "USDT"] },
  { slug: "investormatch", name: "Investormatch", rating: 4.3, badge: "Solid Option", pm: "Card, bank transfer, PayPal, Skrill", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "S&P 500", "EUR/USD"] },
  { slug: "bitcoin-apex", name: "Bitcoin Apex", rating: 4.1, badge: "Worth Testing", pm: "Card, bank transfer, PayPal", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "BNB", "USDC"] },
  { slug: "xrplatform", name: "XrPlatform", rating: 3.9, badge: "Caution", pm: "Card, bank transfer", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "BNB", "USDC"] },
  { slug: "signal-ark-app", name: "Signal +Ark App", rating: 4.0, badge: "Worth Testing", pm: "Card, bank transfer, PayPal", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "BNB", "USDC"] },
  { slug: "switch-hub-app", name: "Switch Hub App", rating: 3.9, badge: "Caution", pm: "Card, bank transfer", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "BNB", "USDC"] },
  { slug: "finance26", name: "Finance26", rating: 4.0, badge: "Worth Testing", pm: "Card, bank transfer, PayPal", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "BNB", "USDC"] },
  { slug: "sensebroker-ai", name: "Sensebroker AI", rating: 4.2, badge: "Worth Testing", pm: "Card, bank transfer, PayPal, Skrill", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "BNB", "USDC"] },
  { slug: "boersengenien-ai", name: "Börsengenien Ai", rating: 3.9, badge: "Caution", pm: "Card, bank transfer", assets: ["BTC", "ETH", "XRP", "SOL", "ADA", "DOGE", "LTC", "USDT", "DAX", "S&P 500"] },
];

const min = "$250";

// --- Localized boilerplate ----------------------------------------------------
// `{name}` (no `$`) stays literal in the emitted strings so the review page can
// interpolate the brand name at render time; `${name}` interpolates here.
const LOCALES = {
  de: {
    badges: { Recommended: "Empfohlen", "Worth Testing": "Test wert", "Solid Option": "Solide Option", Caution: "Vorsicht" },
    pricing: (disclosed) => (disclosed ? "Keine Plattformgebühr offengelegt" : "Keine Plattformgebühr (Broker-Spreads fallen an)"),
    methods: {
      "Card, bank transfer, PayPal, Skrill": "Karte, Überweisung, PayPal oder Skrill",
      "Card, bank transfer, PayPal": "Karte, Überweisung oder PayPal",
      "Card, bank transfer, Skrill": "Karte, Überweisung oder Skrill",
      "Card, bank transfer": "Karte oder Überweisung",
    },
    h0: (n) => `Was ist ${n}?`,
    h1: (n) => `Ist ${n} seriös oder ein Scam?`,
    h2: (n) => `Wie funktioniert ${n}?`,
    h3: (n) => `${n} Bewertungen und unser Urteil`,
    h4: (n) => `${n} Kosten, Mindesteinzahlung und Gewinn`,
    h5: "Zusammenfassung",
    ratingPara1: (n, r) => `${n} erhält in unserem Test ${r} von 5 Punkten, ermittelt aus praktischen Tests zu Funktionen, Bedienkomfort, Preis, Support und Zuverlässigkeit.`,
    ratingPara2: (strength, weakness) => `Stärken: ${strength}. Hauptvorbehalt: ${weakness}.`,
    costPara1: `Die Kontoeröffnung bei {name} ist **kostenlos**, und es fallen **keine versteckten Einrichtungsgebühren** an. Die **Mindesteinzahlung von ${min}** ist Ihr Handelskapital, keine Gebühr, und sie ist **ab dem ersten Trade dem Risiko ausgesetzt**.`,
    costPara2Caution: `Die tatsächlich anfallenden Kosten sind der **Broker-Spread** bei jedem Trade, und die beworbenen Renditen sind **nicht unabhängig geprüft**. Betrachten Sie die Gewinnzahlen als **Zielwerte statt Versprechen**; auch hier gilt die übliche Warnung, dass **die meisten Anleger Geld verlieren**.`,
    costPara2: `Die tatsächlich anfallenden Kosten sind der **Broker-Spread** bei jedem Trade, und die beworbenen Renditen sind **nicht unabhängig geprüft**. Betrachten Sie die Gewinnzahlen als **Zielwerte statt Versprechen** und starten Sie mit dem Minimum, während Sie lernen.`,
    conclusionPara2: (n, bestFor0) => `${n} ist gut geeignet für ${bestFor0}. Wenn Sie ein garantiertes oder vollständig passives Einkommen suchen, kann keine KI-Plattform, auch nicht ${n}, das versprechen. Passen Sie Ihre Erwartungen an, bevor Sie ein Konto aufladen.`,
    conclusionPara3: (n) => `Starten Sie mit dem Minimum, lassen Sie die Demo laufen, während Sie lernen, und betrachten Sie jede beworbene Rendite als Behauptung statt als Versprechen. So können Sie ${n} auf eigene Faust testen, ohne mehr Geld zu riskieren, als Sie sich leisten können zu verlieren.`,
    steps: [
      { heading: "Registrieren", paragraphs: ["Geben Sie Name, E-Mail, Telefonnummer und Land ein und bestätigen Sie anschließend über den Aktivierungslink in der E-Mail. Die Registrierung ist kostenlos und dauert wenige Minuten."] },
      { heading: "Konto aufladen", paragraphs: (methods) => [`Zahlen Sie die Mindesteinzahlung von ${min} per ${methods} ein. Halten Sie die erste Einzahlung klein, während Sie lernen.`] },
      { heading: "Einrichten und handeln", paragraphs: ["Wählen Sie Anlagewerte und Risikoniveau, legen Sie den automatischen oder manuellen Modus fest und lassen Sie die Demo in der ersten Woche als Sicherheitsnetz laufen."] },
    ],
    summary: (n, focus, r) => `${n} ist ${focus}. Unser Test prüft die Versprechen, die Mindesteinzahlung von ${min}, Gebühren und das Demokonto und vergibt ${r}/5.`,
    faqQ: [
      (n) => `Was ist ${n}?`,
      (n) => `Ist ${n} seriös oder ein Scam?`,
      (n) => `Wie hoch ist die Mindesteinzahlung bei ${n}?`,
      (n) => `Erhebt ${n} Gebühren?`,
      (n) => `Wie funktioniert ${n}?`,
      (n) => `Gibt es bei ${n} ein Demokonto?`,
      (n) => `Welche Anlagewerte kann ich bei ${n} handeln?`,
      (n) => `Wie lange dauern Auszahlungen bei ${n}?`,
      (n) => `Wie melde ich mich bei ${n} an?`,
    ],
    faq0a: (n, focus) => `${n} ist ${focus}.`,
    faq2a: `Die Mindesteinzahlung beträgt ${min}. Starten Sie auf diesem Niveau, während Sie die Plattform kennenlernen, und lassen Sie die Demo laufen.`,
    faq3a: "Die Plattform bewirbt keine Konto- oder Einrichtungsgebühren. Die tatsächlich anfallenden Kosten sind der Broker-Spread bei jedem Trade.",
    faq4a: (work) => `Sie registrieren sich, laden ein Konto auf, und die KI ${work}. Mit einer kostenlosen Demo können Sie es zuerst testen.`,
    faq5a: "Ja. Eine kostenlose Demo-Umgebung ist enthalten, damit Sie mit virtuellem Guthaben üben können, bevor Sie einzahlen.",
    faq8a: "Registrieren Sie sich auf der offiziellen Seite mit Name, E-Mail, Telefonnummer und Land und bestätigen Sie anschließend über den Link in der E-Mail. Die Anmeldung ist kostenlos.",
  },

  fr: {
    badges: { Recommended: "Recommandé", "Worth Testing": "À tester", "Solid Option": "Option solide", Caution: "Prudence" },
    pricing: (disclosed) => (disclosed ? "Aucun frais de plateforme divulgué" : "Aucun frais de plateforme (les spreads du courtier s'appliquent)"),
    methods: {
      "Card, bank transfer, PayPal, Skrill": "carte, virement bancaire, PayPal ou Skrill",
      "Card, bank transfer, PayPal": "carte, virement bancaire ou PayPal",
      "Card, bank transfer, Skrill": "carte, virement bancaire ou Skrill",
      "Card, bank transfer": "carte ou virement bancaire",
    },
    h0: (n) => `Qu'est-ce que ${n} ?`,
    h1: (n) => `${n} est-il légitime ou une arnaque ?`,
    h2: (n) => `Comment fonctionne ${n} ?`,
    h3: (n) => `Avis sur ${n} et notre verdict`,
    h4: (n) => `Coûts, dépôt minimum et bénéfices de ${n}`,
    h5: "Conclusion",
    ratingPara1: (n, r) => `${n} obtient ${r} sur 5 dans notre test indépendant, pondéré sur les fonctionnalités, la facilité d'utilisation, les tarifs, le support et la fiabilité.`,
    ratingPara2: (strength, weakness) => `Points forts : ${strength}. Principal bémol : ${weakness}.`,
    costPara1: `Ouvrir un compte chez {name} est **gratuit**, et il n'y a **aucun frais d'installation caché**. Le **dépôt minimum de ${min}** est votre capital de trading, pas des frais, et il devient **à risque** dès que vous passez votre premier ordre.`,
    costPara2Caution: `Le coût réel est le **spread du courtier** sur chaque opération, et les rendements annoncés ne sont **pas audités de manière indépendante**. Considérez les chiffres de profit comme des **objectifs plutôt que des promesses** ; l'avertissement standard selon lequel **la plupart des investisseurs perdent de l'argent** s'applique ici.`,
    costPara2: `Le coût réel est le **spread du courtier** sur chaque opération, et les rendements annoncés ne sont **pas audités de manière indépendante**. Considérez les chiffres de profit comme des **objectifs plutôt que des promesses** et commencez avec le minimum pendant que vous apprenez.`,
    conclusionPara2: (n, bestFor0) => `${n} convient aux ${bestFor0}. Si vous recherchez un revenu garanti ou entièrement passif, aucune plateforme d'IA, y compris ${n}, ne peut le promettre. Ajustez donc vos attentes avant de financer un compte.`,
    conclusionPara3: (n) => `Commencez avec le minimum, gardez la démo active pendant que vous apprenez et traitez chaque rendement annoncé comme une affirmation plutôt qu'une promesse. Vous pouvez ainsi tester ${n} par vous-même sans exposer plus d'argent que vous ne pouvez vous permettre de perdre.`,
    steps: [
      { heading: "S'inscrire", paragraphs: ["Saisissez votre nom, e-mail, téléphone et pays, puis confirmez via le lien d'activation reçu par e-mail. L'inscription est gratuite et prend quelques minutes."] },
      { heading: "Approvisionner le compte", paragraphs: (methods) => [`Déposez le minimum de ${min} par ${methods}. Gardez le premier dépôt modeste pendant que vous apprenez.`] },
      { heading: "Configurer et trader", paragraphs: ["Choisissez vos actifs et votre niveau de risque, optez pour le mode automatique ou manuel et gardez la démo active la première semaine comme filet de sécurité."] },
    ],
    summary: (n, focus, r) => `${n} est ${focus}. Notre avis teste ses promesses, le dépôt minimum de ${min}, les frais et le compte démo, et le note ${r}/5.`,
    faqQ: [
      (n) => `Qu'est-ce que ${n} ?`,
      (n) => `${n} est-il légitime ou une arnaque ?`,
      (n) => `Quel est le dépôt minimum sur ${n} ?`,
      (n) => `${n} facture-t-il des frais ?`,
      (n) => `Comment fonctionne ${n} ?`,
      (n) => `${n} propose-t-il un compte démo ?`,
      (n) => `Quels actifs puis-je trader sur ${n} ?`,
      (n) => `Combien de temps prennent les retraits sur ${n} ?`,
      (n) => `Comment m'inscrire sur ${n} ?`,
    ],
    faq0a: (n, focus) => `${n} est ${focus}.`,
    faq2a: `Le dépôt minimum est de ${min}. Commencez à ce niveau pendant que vous apprenez la plateforme et gardez la démo active.`,
    faq3a: "La plateforme n'annonce aucun frais de compte ou d'installation. Le coût qui s'applique réellement est le spread du courtier sur chaque opération.",
    faq4a: (work) => `Vous vous inscrivez, approvisionnez un compte, et l'IA ${work}. Une démo gratuite vous permet de le tester d'abord.`,
    faq5a: "Oui. Un environnement de démonstration gratuit est inclus afin que vous puissiez vous entraîner avec des fonds virtuels avant de déposer.",
    faq8a: "Inscrivez-vous sur le site officiel avec votre nom, e-mail, téléphone et pays, puis confirmez via le lien reçu par e-mail. L'inscription est gratuite.",
  },

  it: {
    badges: { Recommended: "Consigliata", "Worth Testing": "Da provare", "Solid Option": "Opzione valida", Caution: "Attenzione" },
    pricing: (disclosed) => (disclosed ? "Nessuna commissione di piattaforma indicata" : "Nessuna commissione di piattaforma (si applicano gli spread del broker)"),
    methods: {
      "Card, bank transfer, PayPal, Skrill": "carta, bonifico bancario, PayPal o Skrill",
      "Card, bank transfer, PayPal": "carta, bonifico bancario o PayPal",
      "Card, bank transfer, Skrill": "carta, bonifico bancario o Skrill",
      "Card, bank transfer": "carta o bonifico bancario",
    },
    h0: (n) => `Cos'è ${n}?`,
    h1: (n) => `${n} è legittimo o una truffa?`,
    h2: (n) => `Come funziona ${n}?`,
    h3: (n) => `Recensioni di ${n} e il nostro verdetto`,
    h4: (n) => `Costi, deposito minimo e profitti di ${n}`,
    h5: "Conclusione",
    ratingPara1: (n, r) => `${n} ottiene ${r} su 5 nella nostra recensione indipendente, ponderata su funzioni, facilità d'uso, prezzo, supporto e affidabilità.`,
    ratingPara2: (strength, weakness) => `Punti di forza: ${strength}. Riserva principale: ${weakness}.`,
    costPara1: `Aprire un conto con {name} è **gratuito** e non ci sono **costi di configurazione nascosti**. Il **deposito minimo di ${min}** è il tuo capitale di trading, non una commissione, e diventa **a rischio** nel momento in cui piazzi il primo ordine.`,
    costPara2Caution: `Il costo reale è lo **spread del broker** su ogni operazione, e i rendimenti pubblicizzati **non sono verificati in modo indipendente**. Considera le cifre di profitto come **obiettivi più che promesse**; qui vale l'avvertimento standard che **la maggior parte degli investitori perde denaro**.`,
    costPara2: `Il costo reale è lo **spread del broker** su ogni operazione, e i rendimenti pubblicizzati **non sono verificati in modo indipendente**. Considera le cifre di profitto come **obiettivi più che promesse** e inizia con il minimo mentre impari.`,
    conclusionPara2: (n, bestFor0) => `${n} è adatto per ${bestFor0}. Se cerchi un reddito garantito o completamente passivo, nessuna piattaforma di IA, incluso ${n}, può prometterlo. Quindi regola le tue aspettative prima di finanziare un conto.`,
    conclusionPara3: (n) => `Inizia con il minimo, tieni attiva la demo mentre impari e considera ogni rendimento pubblicizzato come un'affermazione, non una promessa. Così puoi testare ${n} per i fatti suoi senza esporre più denaro di quanto puoi permetterti di perdere.`,
    steps: [
      { heading: "Registrarsi", paragraphs: ["Inserisci nome, e-mail, telefono e paese, poi conferma tramite il link di attivazione ricevuto via e-mail. La registrazione è gratuita e richiede pochi minuti."] },
      { heading: "Finanziare il conto", paragraphs: (methods) => [`Deposita il minimo di ${min} tramite ${methods}. Mantieni basso il primo deposito mentre impari.`] },
      { heading: "Configurare e fare trading", paragraphs: ["Scegli i tuoi asset e il livello di rischio, seleziona la modalità automatica o manuale e tieni attiva la demo nella prima settimana come rete di sicurezza."] },
    ],
    summary: (n, focus, r) => `${n} è ${focus}. La nostra recensione verifica le promesse, il deposito minimo di ${min}, le commissioni e il conto demo, e lo valuta ${r}/5.`,
    faqQ: [
      (n) => `Cos'è ${n}?`,
      (n) => `${n} è legittimo o una truffa?`,
      (n) => `Qual è il deposito minimo su ${n}?`,
      (n) => `${n} applica commissioni?`,
      (n) => `Come funziona ${n}?`,
      (n) => `${n} ha un conto demo?`,
      (n) => `Quali asset posso negoziare su ${n}?`,
      (n) => `Quanto tempo richiedono i prelievi su ${n}?`,
      (n) => `Come mi iscrivo a ${n}?`,
    ],
    faq0a: (n, focus) => `${n} è ${focus}.`,
    faq2a: `Il deposito minimo è di ${min}. Inizia a questo livello mentre impari a usare la piattaforma e tieni attiva la demo.`,
    faq3a: "La piattaforma non pubblicizza commissioni di conto o di configurazione. Il costo che si applica realmente è lo spread del broker su ogni operazione.",
    faq4a: (work) => `Ti registri, finanzi un conto, e l'IA ${work}. Una demo gratuita ti permette di testarla prima.`,
    faq5a: "Sì. È incluso un ambiente demo gratuito per esercitarti con fondi virtuali prima di depositare.",
    faq8a: "Registrati sul sito ufficiale con nome, e-mail, telefono e paese, poi conferma tramite il link ricevuto via e-mail. L'iscrizione è gratuita.",
  },

  es: {
    badges: { Recommended: "Recomendado", "Worth Testing": "Vale la pena probarlo", "Solid Option": "Opción sólida", Caution: "Precaución" },
    pricing: (disclosed) => (disclosed ? "Sin comisión de plataforma divulgada" : "Sin comisiones de plataforma (se aplican los spreads del bróker)"),
    methods: {
      "Card, bank transfer, PayPal, Skrill": "tarjeta, transferencia bancaria, PayPal o Skrill",
      "Card, bank transfer, PayPal": "tarjeta, transferencia bancaria o PayPal",
      "Card, bank transfer, Skrill": "tarjeta, transferencia bancaria o Skrill",
      "Card, bank transfer": "tarjeta o transferencia bancaria",
    },
    h0: (n) => `¿Qué es ${n}?`,
    h1: (n) => `¿Es ${n} legítimo o una estafa?`,
    h2: (n) => `¿Cómo funciona ${n}?`,
    h3: (n) => `Reseñas de ${n} y nuestro veredicto`,
    h4: (n) => `Costes, depósito mínimo y beneficios de ${n}`,
    h5: "Conclusión",
    ratingPara1: (n, r) => `${n} obtiene ${r} de 5 en nuestra reseña independiente, ponderada en funciones, facilidad de uso, precio, soporte y fiabilidad.`,
    ratingPara2: (strength, weakness) => `Puntos fuertes: ${strength}. Principal reserva: ${weakness}.`,
    costPara1: `Abrir una cuenta en {name} es **gratis**, y no hay **cargos ocultos de configuración**. El **depósito mínimo de ${min}** es tu capital de trading, no una tarifa, y queda **en riesgo** en el momento en que realizas tu primera orden.`,
    costPara2Caution: `El coste real es el **spread del bróker** en cada operación, y los rendimientos anunciados **no están auditados de forma independiente**. Considera las cifras de beneficio como **objetivos y no promesas**; aquí se aplica la advertencia habitual de que **la mayoría de los inversores pierde dinero**.`,
    costPara2: `El coste real es el **spread del bróker** en cada operación, y los rendimientos anunciados **no están auditados de forma independiente**. Considera las cifras de beneficio como **objetivos y no promesas** y empieza con el mínimo mientras aprendes.`,
    conclusionPara2: (n, bestFor0) => `${n} es adecuado para ${bestFor0}. Si buscas un ingreso garantizado o totalmente pasivo, ninguna plataforma de IA, incluida ${n}, puede prometerlo. Ajusta tus expectativas antes de financiar una cuenta.`,
    conclusionPara3: (n) => `Empieza con el mínimo, mantén la demo activa mientras aprendes y trata cada rendimiento anunciado como una afirmación, no una promesa. Así puedes probar ${n} por ti mismo sin arriesgar más dinero del que puedes permitirte perder.`,
    steps: [
      { heading: "Registrarse", paragraphs: ["Introduce tu nombre, correo, teléfono y país, y confirma mediante el enlace de activación recibido por correo. El registro es gratis y lleva unos minutos."] },
      { heading: "Depositar fondos", paragraphs: (methods) => [`Deposita el mínimo de ${min} mediante ${methods}. Mantén el primer depósito bajo mientras aprendes.`] },
      { heading: "Configurar y operar", paragraphs: ["Elige tus activos y nivel de riesgo, selecciona el modo automático o manual y mantén la demo activa la primera semana como red de seguridad."] },
    ],
    summary: (n, focus, r) => `${n} es ${focus}. Nuestra reseña prueba sus promesas, el depósito mínimo de ${min}, las comisiones y la cuenta demo, y lo valora ${r}/5.`,
    faqQ: [
      (n) => `¿Qué es ${n}?`,
      (n) => `¿Es ${n} legítimo o una estafa?`,
      (n) => `¿Cuál es el depósito mínimo en ${n}?`,
      (n) => `¿${n} cobra comisiones?`,
      (n) => `¿Cómo funciona ${n}?`,
      (n) => `¿${n} tiene cuenta demo?`,
      (n) => `¿Qué activos puedo operar en ${n}?`,
      (n) => `¿Cuánto tardan los retiros en ${n}?`,
      (n) => `¿Cómo me registro en ${n}?`,
    ],
    faq0a: (n, focus) => `${n} es ${focus}.`,
    faq2a: `El depósito mínimo es de ${min}. Empieza en ese nivel mientras aprendes la plataforma y mantén la demo activa.`,
    faq3a: "La plataforma no anuncia comisiones de cuenta ni de configuración. El coste que realmente se aplica es el spread del bróker en cada operación.",
    faq4a: (work) => `Te registras, depositas fondos, y la IA ${work}. Una demo gratuita te permite probarlo primero.`,
    faq5a: "Sí. Se incluye un entorno de demostración gratuito para que puedas practicar con fondos virtuales antes de depositar.",
    faq8a: "Regístrate en el sitio oficial con tu nombre, correo, teléfono y país, y confirma mediante el enlace recibido por correo. El registro es gratis.",
  },
};

const DATA = { de, fr, it, es };

// --- Build one ReviewL10n entry -------------------------------------------------
function makeL10n(L, m, t) {
  const rating = m.rating.toFixed(1);
  const isCaution = m.badge === "Caution";

  const sections = [
    { heading: L.h0(m.name), paragraphs: t.whatItIs },
    { heading: L.h1(m.name), paragraphs: t.legit },
    { heading: L.h2(m.name), paragraphs: t.work },
    {
      heading: L.h3(m.name),
      paragraphs: [L.ratingPara1(m.name, rating), L.ratingPara2(t.strength, t.weakness)],
    },
    {
      heading: L.h4(m.name),
      paragraphs: [L.costPara1, isCaution ? L.costPara2Caution : L.costPara2],
    },
    {
      heading: L.h5,
      paragraphs: [
        t.conclusion0,
        L.conclusionPara2(m.name, t.bestFor[0]),
        L.conclusionPara3(m.name),
      ],
    },
  ];

  const tradingSteps = L.steps.map((s) => ({
    heading: s.heading,
    paragraphs: typeof s.paragraphs === "function" ? s.paragraphs(L.methods[m.pm]) : s.paragraphs,
  }));

  const faq = [
    { question: L.faqQ[0](m.name), answer: L.faq0a(m.name, t.focus) },
    { question: L.faqQ[1](m.name), answer: t.faqLegit },
    { question: L.faqQ[2](m.name), answer: L.faq2a },
    { question: L.faqQ[3](m.name), answer: L.faq3a },
    { question: L.faqQ[4](m.name), answer: L.faq4a(t.faqWork) },
    { question: L.faqQ[5](m.name), answer: L.faq5a },
    { question: L.faqQ[6](m.name), answer: t.faqAssets },
    { question: L.faqQ[7](m.name), answer: t.faqWithdrawal },
    { question: L.faqQ[8](m.name), answer: L.faq8a },
  ];

  return {
    tagline: t.tagline,
    badge: L.badges[m.badge],
    summary: L.summary(m.name, t.focus, rating),
    verdict: t.verdict,
    pros: t.pros,
    cons: t.cons,
    bestFor: t.bestFor,
    pricing: L.pricing(m.disclosed),
    sections,
    tradingSteps,
    supportedAssets: m.assets,
    ...(t.factCheck ? { factCheck: t.factCheck } : {}),
    faq,
  };
}

const localeToVar = { de: "deReviewsBatch2", fr: "frReviewsBatch2", it: "itReviewsBatch2", es: "esReviewsBatch2" };

for (const locale of Object.keys(LOCALES)) {
  const L = LOCALES[locale];
  const map = DATA[locale];
  if (Object.keys(map).length === 0) {
    console.log(`Skipping ${locale} (no translations yet)`);
    continue;
  }
  const obj = {};
  for (const m of META) {
    const t = map[m.slug];
    if (!t) {
      console.error(`Missing ${locale} translation for ${m.slug}`);
      process.exit(1);
    }
    obj[m.slug] = makeL10n(L, m, t);
  }
  const varName = localeToVar[locale];
  const out = `import type { ReviewL10n } from "./reviews";

// Second-batch review localization (${locale.toUpperCase()}). Generated by
// scripts/generate-review-l10n.mjs. Merged into lib/i18n/reviews.ts.
export const ${varName}: Record<string, ReviewL10n> = ${JSON.stringify(obj, null, 2)};
`;
  writeFileSync(new URL(`../lib/i18n/reviews-l10n-${locale}.ts`, import.meta.url), out, "utf8");
  console.log(`Wrote lib/i18n/reviews-l10n-${locale}.ts (${Object.keys(obj).length} reviews)`);
}
