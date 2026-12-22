// BOZZA - testi da approvare con FRD. Ogni fatto ha la fonte nel commento.
export const home = {
  it: {
    kicker: 'Candidata di punta di Volt Italia · Politiche 2027',
    h1a: 'Chi lavora deve potersi permettere ', h1b: 'una casa.',
    lead: 'Sono Francesca Romana D’Antuono. Per quasi cinque anni ho guidato Volt in Europa. Ora mi candido al Parlamento italiano, e comincio da dove vivi e da quanto ti costa.',
    donate: 'Sostieni il mio lavoro', sign: 'Firma per la casa',
    // Fonte: pagina GoFundMe, letta il 22/12/2026
    donateNote: 'Donazione personale su GoFundMe: copre le mie spese mentre faccio politica a tempo pieno.',
    whyT: 'Perché mi candido',
    // Fonti: Il Progressista 18/11/2026; Il Resto del Carlino 8/6/2026
    why: [
      'Sono una donna del Sud, cresciuta a Roma e fiorita in Europa.',
      'Lavoravo nel marketing farmaceutico, a Berlino. Nel 2021 aspettavo un figlio e con il mio compagno volevamo dividerci il congedo. L’azienda insisteva perché la maternità lunga la prendessi io. Volevo tornare al lavoro e ho trovato un muro di gomma. Dopo un anno mi sono licenziata.',
      'Da co-presidente di Volt Europa ho visto il partito passare da uno a cinque eurodeputati. In Parlamento a Roma, invece, Volt non è mai entrato. Voglio portarcelo io.',
    ],
    whyMore: 'La mia storia',
    battlesT: 'Tre battaglie', battlesMore: 'Come voglio farlo',
    battles: [
      // Fonte: voltitalia.it/right-to-housing
      { id: 'casa', t: 'Casa', h: 'Un fondo europeo permanente', b: 'Con Right to Housing, l’iniziativa dei cittadini europei di cui sono portavoce, chiediamo un fondo europeo per la casa, regole sugli affitti brevi e incentivi per recuperare gli edifici vuoti.', c: 'Firma l’iniziativa', u: 'https://citizens-initiative.europa.eu/initiatives/details/2026/000010_it' },
      // Fonte: telenord.it 8/11/2026
      { id: 'economia', t: 'Economia giusta', h: 'Più tasse sui grandi patrimoni, meno sul lavoro', b: 'Chi ha più di 5 milioni di patrimonio netto paghi un’imposta progressiva, dall’1,2 al 2,5%. Con quei soldi si finanziano salari, casa e ricerca. È la proposta che Volt Italia ha approvato a Genova, a novembre.', c: 'Leggi la notizia', u: 'https://telenord.it/volt-dantuono-candidata-alle-politiche-2027-abbraccio-tra-111016' },
      // Fonte: voltitalia.it 14/12/2026; tuttieuropaventitrenta.eu 20/12/2026
      { id: 'europa', t: 'Europa', h: 'Una difesa comune e Kyiv al tavolo', b: 'Sostengo il diritto dell’Ucraina a difendersi. Agli alleati del centrosinistra ho proposto un patto: sui temi che ci dividono il Parlamento vota libero e il governo resta in piedi.', c: 'Leggi l’articolo', u: 'https://tuttieuropaventitrenta.eu/2026/12/20/per-lucraina-in-italia-serve-un-patto-di-responsabilita-democratica/' },
    ],
    feK: 'Il Grattacielo di Ferrara', feT: 'Fuori casa da gennaio',
    // Fonti: ildiariodellavoro.it 21/12/2026; estense.com 4/11/2026; ilrestodelcarlino.it 11/2026
    fe: 'A gennaio 2026 il Comune ha fatto evacuare le tre torri del Grattacielo. Circa 500 persone sono ancora fuori, e tra loro c’è chi paga il mutuo di una casa in cui non può entrare.',
    feL: [['Novembre', 'Con gli eurodeputati di Volt portiamo il caso al Parlamento europeo.'], ['Novembre', 'Ne parlo in Senato con Ilaria Cucchi: valutiamo il ricorso alla Corte europea dei diritti dell’uomo.'], ['Dicembre', 'Torno a Ferrara e chiedo al sindaco Fabbri un tavolo con gli abitanti.']],
    feC: 'Guarda la storia', 
    caK: 'Prova', caT: 'Quanto ti costa la casa?', caB: 'Scrivi quanto entra in casa ogni mese e quanto spendi tra affitto o mutuo e bollette. Il calcolo resta sul tuo telefono.',
    caIn: 'Entrate nette della famiglia, al mese', caOut: 'Spese per la casa, al mese', caGo: 'Calcola',
    caHi: 'Spendi il {p}% di quello che entra. Eurostat parla di costo eccessivo sopra il 40%.', caLo: 'Spendi il {p}% di quello che entra. Eurostat parla di costo eccessivo sopra il 40%: sei sotto la soglia.', caErr: 'Servono due numeri maggiori di zero.',
    // Fonte: Eurostat ilc_lvho07c, Italia 2025, aggiornato 8/12/2026
    caFact: 'In Italia supera quella soglia il 22,3% di chi vive in affitto a prezzi di mercato. Nel 2024 era il 19,4%.', caSrc: 'Fonte: Eurostat, 2025',
    prT: 'In TV e sui giornali', prA: 'Tutta la rassegna',
    press: [
      ['La7 · Omnibus', '18 ottobre 2026', 'Crisi abitativa e tasse sui grandi patrimoni', 'https://www.la7.it/omnibus/rivedila7/omnibus-dibattito-18-10-2026-662215'],
      ['The Post Internazionale', '23 ottobre 2026', 'La grande battaglia dei nostri tempi', 'https://www.thepostinternazionale.it/2026/10/23/la-grande-battaglia-dei-nostri-tempi-di-francesca-romana-dantuono/'],
      ['ANSA', '8 novembre 2026', 'D’Antuono eletta candidata di punta da Volt Italia', 'https://www.ansa.it/liguria/notizie/2026/11/08/elezioni-2027-dantuono-eletta-candidata-di-punta-da-volt-italia_dd4b6163-a8e1-4502-b216-1a7a4626903d.html'],
      ['Il Resto del Carlino', '8 giugno 2026', '“Ero incinta, l’azienda insisteva per la maternità lunga: mi sono licenziata”', 'https://www.ilrestodelcarlino.it/bologna/cronaca/francesca-brand-manager-volt-europa-maternita-licenziata-krrexouk'],
    ],
    voB: 'Mi candido con Volt, un partito che esiste in tutta Europa. Sono anche portavoce del Comitato Uguali, per il matrimonio egualitario.', voC: 'Conosci Volt',
  },
  en: {
    kicker: 'Lead candidate for Volt Italia · 2027 general election',
    h1a: 'If you work, you should be able to afford ', h1b: 'a home.',
    lead: 'I’m Francesca Romana D’Antuono. I led Volt in Europe for almost five years. Now I’m running for the Italian Parliament, and I’m starting with where you live and what it costs you.',
    donate: 'Support my work', sign: 'Sign for housing',
    donateNote: 'A personal donation on GoFundMe: it covers my living costs while I do politics full time.',
    whyT: 'Why I’m running',
    why: [
      'I’m a woman from the South of Italy. I grew up in Rome and came into my own in Europe.',
      'I used to work in pharmaceutical marketing, in Berlin. In 2021 I was expecting a child, and my partner and I wanted to share the leave. The company kept pushing for me to take the long one. I wanted to go back to work and hit a wall. After a year I quit.',
      'As co-president of Volt Europa I saw the party go from one MEP to five. Volt has never had a seat in the Italian Parliament. I want to be the one who changes that.',
    ],
    whyMore: 'My story',
    battlesT: 'Three fights', battlesMore: 'How I want to do it',
    battles: [
      { id: 'casa', t: 'Housing', h: 'A permanent European fund', b: 'I’m a spokesperson for Right to Housing, a European Citizens’ Initiative. We’re asking for a European housing fund, rules on short-term rentals and incentives to bring empty buildings back into use.', c: 'Sign the initiative', u: 'https://citizens-initiative.europa.eu/initiatives/details/2026/000010_en' },
      { id: 'economia', t: 'A fair economy', h: 'Tax large fortunes more, work less', b: 'People with more than €5 million in net wealth should pay a progressive tax, from 1.2 to 2.5%. The money would go to wages, housing and research. Volt Italia approved the proposal in Genoa in November.', c: 'Read the news (in Italian)', u: 'https://telenord.it/volt-dantuono-candidata-alle-politiche-2027-abbraccio-tra-111016' },
      { id: 'europa', t: 'Europe', h: 'Common defence, and Kyiv at the table', b: 'I support Ukraine’s right to defend itself. I’ve offered our centre-left allies a pact: on the issues that divide us, Parliament votes freely and the government stays in office.', c: 'Read the article (in Italian)', u: 'https://tuttieuropaventitrenta.eu/2026/12/20/per-lucraina-in-italia-serve-un-patto-di-responsabilita-democratica/' },
    ],
    feK: 'The Grattacielo in Ferrara', feT: 'Locked out since January',
    fe: 'In January 2026 the city evacuated the three Grattacielo towers. About 500 people are still out, and some of them are paying a mortgage on a home they can’t enter.',
    feL: [['November', 'With Volt’s MEPs we take the case to the European Parliament.'], ['November', 'I discuss it in the Senate with Ilaria Cucchi: we consider going to the European Court of Human Rights.'], ['December', 'I go back to Ferrara and ask mayor Fabbri to sit down with the residents.']],
    feC: 'Watch the story',
    caK: 'Test', caT: 'What does your home cost you?', caB: 'Enter what comes in each month and what you spend on rent or mortgage plus bills. The numbers stay on your phone.',
    caIn: 'Household net income, per month', caOut: 'Housing costs, per month', caGo: 'Work it out',
    caHi: 'You spend {p}% of what comes in. Eurostat calls housing costs above 40% excessive.', caLo: 'You spend {p}% of what comes in. Eurostat calls housing costs above 40% excessive: you’re under the line.', caErr: 'Enter two numbers above zero.',
    caFact: 'In Italy 22.3% of people renting at market prices are over that line. In 2024 it was 19.4%.', caSrc: 'Source: Eurostat, 2025',
    prT: 'On TV and in the papers', prA: 'All coverage',
    press: [
      ['La7 · Omnibus', '18 October 2026', 'The housing crisis and taxing large fortunes', 'https://www.la7.it/omnibus/rivedila7/omnibus-dibattito-18-10-2026-662215'],
      ['The Post Internazionale', '23 October 2026', 'The great fight of our time', 'https://www.thepostinternazionale.it/2026/10/23/la-grande-battaglia-dei-nostri-tempi-di-francesca-romana-dantuono/'],
      ['ANSA', '8 November 2026', 'D’Antuono elected lead candidate by Volt Italia', 'https://www.ansa.it/liguria/notizie/2026/11/08/elezioni-2027-dantuono-eletta-candidata-di-punta-da-volt-italia_dd4b6163-a8e1-4502-b216-1a7a4626903d.html'],
      ['Il Resto del Carlino', '8 June 2026', '“I was pregnant, the company pushed for long maternity leave: I quit”', 'https://www.ilrestodelcarlino.it/bologna/cronaca/francesca-brand-manager-volt-europa-maternita-licenziata-krrexouk'],
    ],
    voB: 'I’m running with Volt, a party that exists across Europe. I’m also a spokesperson for Comitato Uguali, which campaigns for marriage equality in Italy.', voC: 'Meet Volt',
  },
} as const;
