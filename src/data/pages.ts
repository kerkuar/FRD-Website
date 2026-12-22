// BOZZA - testi da approvare con FRD. Fonti nei commenti.
export const battles = {
  it: {
    title: 'Le mie battaglie', desc: 'Casa, economia giusta, Europa: le tre battaglie di Francesca Romana D’Antuono per le politiche 2027.',
    lead: 'Sono tre, e si tengono insieme: la casa costa troppo, i salari non le stanno dietro, e da sola l’Italia ha pochi strumenti per cambiare le cose.',
    pL: 'Il problema', aL: 'Che cosa chiedo', dL: 'Che cosa ho fatto',
    items: [
      { id: 'casa', t: 'Casa',
        // Eurostat ilc_lvho07c 2025
        p: 'In Italia il 22,3% di chi affitta a prezzi di mercato spende per la casa più del 40% di quello che guadagna. L’anno prima era il 19,4%.',
        // voltitalia.it/right-to-housing
        a: ['Un fondo europeo permanente per la casa: almeno 220 miliardi di euro tra il 2028 e il 2034.', 'Un registro degli affitti brevi, con la possibilità per ogni Paese di fissare un tetto annuale.', 'Incentivi per ristrutturare gli edifici vuoti e misure contro la speculazione dove gli affitti corrono di più.'],
        d: ['Sono tra le promotrici e portavoce di Right to Housing, registrata dalla Commissione europea il 17 luglio 2026.', 'Seguo gli abitanti del Grattacielo di Ferrara, fuori casa da gennaio 2026.'],
        c: 'Firma l’iniziativa', u: 'https://citizens-initiative.europa.eu/initiatives/details/2026/000010_it' },
      { id: 'economia', t: 'Economia giusta',
        p: 'Chi vive del proprio stipendio paga le tasse ogni mese. Un’imposta generale sui grandi patrimoni, in Italia, non esiste.',
        // telenord.it 8/11/2026
        a: ['Un’imposta progressiva sui patrimoni netti sopra i 5 milioni di euro, dall’1,2 al 2,5%, solo sulla parte che supera la soglia.', 'Quei soldi vanno a salari, casa, ricerca e giovani.', 'Una riforma delle tasse sugli immobili che scoraggi le case tenute vuote e alleggerisca il lavoro.'],
        d: ['L’assemblea di Genova che mi ha eletta candidata, a novembre 2026, ha approvato queste proposte.', 'Ne ho parlato a Omnibus, su La7.'],
        c: 'Guarda Omnibus', u: 'https://www.la7.it/omnibus/rivedila7/omnibus-dibattito-18-10-2026-662215' },
      { id: 'europa', t: 'Europa',
        p: 'Guerra, energia, grandi piattaforme: sono decisioni che nessun Paese europeo riesce a prendere da solo. L’Unione le prende tardi, o non le prende.',
        // voltitalia.it 14/12/2026; tuttieuropaventitrenta.eu 20/12/2026
        a: ['Una difesa comune europea.', 'Sostegno all’Ucraina e un percorso credibile verso l’ingresso nell’Unione.', 'Liste transnazionali per il Parlamento europeo, così chi vota sceglie davvero chi governa l’Europa.'],
        d: ['Per quasi cinque anni ho guidato Volt Europa come co-presidente.', 'A dicembre ho proposto agli alleati del centrosinistra un patto per gestire i disaccordi sull’Ucraina senza far cadere il governo.'],
        c: 'Leggi la proposta', u: 'https://www.voltitalia.it/ucraina-patto-per-il-dissenso/' },
    ],
    alsoT: 'E poi', also: [
      // Politico Europe, Il Post, Linkiesta 11/2024
      ['Migrazione', 'Nel novembre 2024 sono andata a Gjadër, in Albania, a vedere il centro per migranti costruito dal governo italiano. L’Italia deve smettere di spostare le sue frontiere in un altro Paese.'],
      // Euractiv Italia 4/2025
      ['Matrimonio egualitario', 'Sono portavoce del Comitato Uguali. Due persone che si amano devono avere gli stessi diritti, chiunque siano.'],
    ],
  },
  en: {
    title: 'What I’m fighting for', desc: 'Housing, a fair economy, Europe: Francesca Romana D’Antuono’s three priorities for the 2027 Italian election.',
    lead: 'There are three, and they hang together: homes cost too much, wages don’t keep up, and Italy alone has few tools to change that.',
    pL: 'The problem', aL: 'What I’m asking for', dL: 'What I’ve done',
    items: [
      { id: 'casa', t: 'Housing', p: 'In Italy 22.3% of people renting at market prices spend more than 40% of their income on housing. A year earlier it was 19.4%.',
        a: ['A permanent European housing fund: at least €220 billion between 2028 and 2034.', 'A register of short-term rentals, with each country free to set a yearly cap.', 'Incentives to renovate empty buildings, and measures against speculation where rents are rising fastest.'],
        d: ['I’m one of the organisers and a spokesperson for Right to Housing, registered by the European Commission on 17 July 2026.', 'I’m working with the residents of the Grattacielo in Ferrara, out of their homes since January 2026.'],
        c: 'Sign the initiative', u: 'https://citizens-initiative.europa.eu/initiatives/details/2026/000010_en' },
      { id: 'economia', t: 'A fair economy', p: 'People who live on a salary pay tax every month. Italy has no general tax on large fortunes.',
        a: ['A progressive tax on net wealth above €5 million, from 1.2 to 2.5%, only on the part over the threshold.', 'That money goes to wages, housing, research and young people.', 'A property tax reform that discourages keeping homes empty and takes weight off work.'],
        d: ['The Genoa assembly that elected me as candidate approved these proposals in November 2026.', 'I made the case on Omnibus, on La7.'],
        c: 'Watch Omnibus (in Italian)', u: 'https://www.la7.it/omnibus/rivedila7/omnibus-dibattito-18-10-2026-662215' },
      { id: 'europa', t: 'Europe', p: 'War, energy, big platforms: no European country can deal with these alone. The Union decides late, or doesn’t decide.',
        a: ['A common European defence.', 'Support for Ukraine and a credible path into the Union.', 'Transnational lists for the European Parliament, so that voters really choose who runs Europe.'],
        d: ['I led Volt Europa as co-president for almost five years.', 'In December I offered our centre-left allies a pact to handle disagreements over Ukraine without bringing the government down.'],
        c: 'Read the proposal (in Italian)', u: 'https://www.voltitalia.it/ucraina-patto-per-il-dissenso/' },
    ],
    alsoT: 'And also', also: [
      ['Migration', 'In November 2024 I went to Gjadër, in Albania, to see the migrant centre built by the Italian government. Italy must stop moving its borders to another country.'],
      ['Marriage equality', 'I’m a spokesperson for Comitato Uguali. Two people who love each other should have the same rights, whoever they are.'],
    ],
  },
} as const;

export const about = {
  it: {
    title: 'Chi sono', h1: 'Una donna del Sud, cresciuta a Roma e fiorita in Europa',
    desc: 'La storia di Francesca Romana D’Antuono, candidata di punta di Volt Italia alle politiche 2027.',
    lead: 'Sono nata a Vico Equense nel 1987. Oggi vivo a Roma e sono la candidata di punta di Volt Italia alle elezioni politiche del 2027.',
    sections: [
      ['Prima della politica', ['Mi sono laureata in Farmacia alla Sapienza e ho studiato politica sanitaria a Ginevra. Poi il marketing: AstraZeneca a Milano, Menarini a Firenze, Berlin-Chemie a Berlino. Nel frattempo ho scritto due romanzi con Arianna Lanzuisi, firmati Francesca Del Mar.']],
      // Il Resto del Carlino 8/6/2026
      ['Un anno di congedo e una porta chiusa', ['Nel 2021 aspettavo un figlio. Con il mio compagno avevamo deciso di dividerci la cura: a me la maternità obbligatoria, a lui il congedo parentale. L’azienda insisteva perché la maternità lunga la prendessi io. Volevo tornare al lavoro e ho trovato un muro di gomma.', 'Dopo un anno mi sono licenziata. Lo racconto perché non sono l’unica a cui è successo.']],
      ['Volt', ['Ero entrata in Volt nel 2019, nel gruppo di Firenze. Nell’ottobre del 2021 mi hanno eletta co-presidente di Volt Europa, e nel 2023 mi hanno rieletta. Ho guidato la campagna per le europee del 2024: siamo passati da uno a cinque eurodeputati. Il mandato è finito a luglio 2026.']],
      ['Adesso', ['A novembre l’assemblea di Volt Italia mi ha scelta come candidata di punta. Lavoro soprattutto sulla casa, con l’iniziativa europea Right to Housing, e sono portavoce del Comitato Uguali per il matrimonio egualitario.']],
    ],
    tl: 'Tappe', c1: 'Le mie battaglie', c2: 'Scrivimi',
  },
  en: {
    title: 'About me', h1: 'A woman from the South, raised in Rome, grown in Europe',
    desc: 'The story of Francesca Romana D’Antuono, lead candidate for Volt Italia in the 2027 general election.',
    lead: 'I was born in Vico Equense, near Naples, in 1987. I live in Rome and I’m Volt Italia’s lead candidate for the 2027 general election.',
    sections: [
      ['Before politics', ['I have a degree in Pharmacy from Sapienza University and studied health policy in Geneva. Then came marketing: AstraZeneca in Milan, Menarini in Florence, Berlin-Chemie in Berlin. Along the way I wrote two novels with Arianna Lanzuisi, under the name Francesca Del Mar.']],
      ['A year of leave and a closed door', ['In 2021 I was expecting a child. My partner and I had decided to share the care: compulsory maternity leave for me, parental leave for him. The company kept pushing for me to take the long leave. I wanted to go back to work and hit a wall.', 'After a year I quit. I’m telling this because I’m not the only one it has happened to.']],
      ['Volt', ['I had joined Volt in 2019, in the Florence group. In October 2021 I was elected co-president of Volt Europa, and re-elected in 2023. I led the 2024 European election campaign: we went from one MEP to five. My term ended in July 2026.']],
      ['Now', ['In November the Volt Italia assembly chose me as its lead candidate. I work mostly on housing, with the European initiative Right to Housing, and I’m a spokesperson for Comitato Uguali, for marriage equality.']],
    ],
    tl: 'Milestones', c1: 'What I’m fighting for', c2: 'Write to me',
  },
} as const;
