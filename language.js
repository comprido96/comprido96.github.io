// English/Italian homepage switch. English remains the source language in the
// HTML; the Italian copy is applied client-side and the preference is saved.
(function () {
  var root = document.documentElement;
  var italian = {
    "meta.title": "Federico Gambassi — Ingegnere indipendente di sistemi AI",
    "meta.description": "Federico Gambassi progetta sistemi AI misurabili e affidabili, valutazioni LLM, agenti e backend per la produzione.",
    "meta.socialDescription": "Sistemi AI misurabili, valutazioni LLM, agenti LLM e backend affidabili.",
    "skip": "Vai al contenuto",
    "home.aria": "FG/ Federico Gambassi, home page",
    "nav.aria": "Navigazione principale",
    "nav.work": "Progetti",
    "nav.services": "Servizi",
    "nav.method": "Metodo",
    "nav.notes": "Note",
    "nav.about": "Chi sono",
    "nav.contact": "Contatti",
    "hero.kicker": "Ingegnere indipendente di sistemi AI · Firenze, Italia",
    "hero.title": "Sistemi AI misurabili, affidabili e pronti per la produzione.",
    "hero.deck": "Progetto e costruisco <span class=\"hl\">agenti LLM</span>, <span class=\"hl\">sistemi di valutazione</span> e <span class=\"hl\">backend di produzione</span> per team che hanno bisogno di software affidabile, non dell’ennesima demo.",
    "hero.discuss": "Parliamo del progetto <span aria-hidden=\"true\">↗</span>",
    "hero.evidence": "Guarda le prove <span aria-hidden=\"true\">↓</span>",
    "hero.cv": "Scarica il CV (PDF)",
    "evidence.aria": "Risultati selezionati",
    "evidence.title": "Risultati verificabili",
    "evidence.model": "Un modello 4B fine-tuned ha superato il miglior baseline con prompting su un set congelato di 400 esempi. Dati e predizioni grezze sono pubblici.",
    "evidence.modelLink": "comando · risultato misurato ↗",
    "evidence.live": "In produzione",
    "evidence.product": "Un prodotto in abbonamento con clienti paganti e hardware presso i clienti, costruito e gestito in autonomia.",
    "evidence.productLink": "Sistema in produzione ↗",
    "problem.index": "01 / Cosa lo rende affidabile",
    "problem.eyebrow": "Dal prototipo a un prodotto affidabile",
    "problem.title": "La chiamata al modello è solo il centro del sistema.",
    "problem.intro": "Costruisco le protezioni intorno al modello affinché il tuo team possa misurare la qualità, controllare ciò che il sistema fa e diagnosticare i guasti.",
    "problem.mapAria": "Un flusso AI di produzione dall’input dell’utente, attraverso modello e strumenti, fino a un risultato verificato, circondato da controlli di valutazione, policy e osservabilità",
    "problem.input": "Input",
    "problem.model": "Modello",
    "problem.tools": "Strumenti",
    "problem.result": "Risultato verificato",
    "problem.eval": "Gate di valutazione",
    "problem.policy": "Policy degli strumenti",
    "problem.observability": "Osservabilità",
    "problem.oneTitle": "Sapere se la qualità sta migliorando.",
    "problem.oneCopy": "Definisco una baseline e valutazioni ripetibili, così puoi vedere quali modifiche aiutano e dove il sistema continua a fallire.",
    "problem.twoTitle": "Gestire flussi reali e relativi casi limite.",
    "problem.twoCopy": "Definisco a cosa può accedere il sistema e come deve rispondere quando un’API fallisce o restituisce un risultato inatteso.",
    "problem.threeTitle": "Mantenere chiara la responsabilità dal modello al backend.",
    "problem.threeCopy": "Mi assumo la responsabilità dell’integrazione del modello, del backend e dei controlli che verificano il loro funzionamento congiunto.",
    "services.index": "02 / Servizi",
    "services.eyebrow": "Per cosa puoi ingaggiarmi",
    "services.title": "Ingegneria per il tuo prossimo traguardo in produzione.",
    "services.number": "Numero",
    "services.service": "Servizio",
    "services.outcome": "Cosa ottieni",
    "services.oneTitle": "Misurare e migliorare una funzionalità AI esistente",
    "services.primary": "Attività principale",
    "services.oneCopy": "Ottieni un set di valutazione fisso, una baseline di confronto e criteri di rilascio legati agli errori che contano per i tuoi utenti.",
    "services.baseline": "Baseline misurata",
    "services.gate": "Gate di rilascio",
    "services.twoTitle": "Automatizzare un flusso di lavoro con un agente LLM",
    "services.twoCopy": "Ottieni un agente integrato con le tue API, con permessi espliciti sugli strumenti, validazione esterna al modello e tracce ispezionabili dal team.",
    "services.tools": "Strumenti controllati",
    "services.runs": "Esecuzioni osservabili",
    "services.threeTitle": "Costruire il backend per un rilascio in produzione",
    "services.threeCopy": "Ottieni le API, la persistenza dei dati e i controlli operativi necessari al rilascio, integrati con lo stack esistente.",
    "services.boundaries": "Confini testati",
    "services.notes": "Note operative",
    "services.cta": "Raccontami cosa stai costruendo <span aria-hidden=\"true\">→</span>",
    "work.index": "03 / Progetti selezionati",
    "work.eyebrow": "Prove, non una vetrina",
    "work.title": "Casi studio di sistemi costruiti e misurati.",
    "work.browse": "Esplora tutti i progetti <span aria-hidden=\"true\">→</span>",
    "work.caseOne": "Caso studio 001",
    "work.production": "SaaS in produzione",
    "work.oneTitle": "Costruire da solo un SaaS in produzione senza considerare la correttezza un lusso.",
    "work.oneCopy": "Un prodotto in abbonamento attivo con clienti paganti. Il caso studio descrive transizioni di ciclo di vita protette, billing provato in sandbox prima della produzione, migrazioni con rollback testato e regole operative nate dagli incidenti.",
    "work.oneCta": "Leggi il caso studio <span aria-hidden=\"true\">→</span>",
    "work.diagramAria": "Diagramma semplificato con un nucleo di dominio circondato dagli adapter per API, database, billing e operazioni",
    "work.domain": "NUCLEO<br>DOMINIO",
    "work.data": "DATI",
    "work.billing": "BILLING",
    "work.ops": "OPS",
    "work.caseTwo": "Caso studio 002",
    "work.evaluation": "Valutazione",
    "work.twoTitle": "Un modello più piccolo ha superato la baseline con prompting. La valutazione spiega perché.",
    "work.twoCopy": "Il fine-tuning LoRA di Qwen3-4B ha raggiunto il 98,5% di exact match contro il 90,25% della baseline gpt-5-mini con prompting, su un set di valutazione congelato e verificato manualmente, con ablation sulla quantità di dati e tassonomia degli errori pubblicate.",
    "work.twoCta": "Esamina l’esperimento <span aria-hidden=\"true\">→</span>",
    "work.comparisonAria": "Confronto exact match: Qwen3-4B fine-tuned 98,5%; gpt-5-mini con prompting 90,25%",
    "work.prompted": "gpt-5-mini con prompting",
    "work.frozen": "Set di valutazione congelato e verificato manualmente · exact match",
    "method.index": "04 / Metodo di lavoro",
    "method.eyebrow": "Ingegneria potenziata dagli agenti",
    "method.title": "Consegna potenziata dall’AI.<br>Verifica sotto responsabilità umana.",
    "method.intro": "Gli agenti di coding parallelizzano attività delimitate. Mantengo la responsabilità dell’architettura, delle condizioni di accettazione e della verifica finale.",
    "method.frame": "Inquadrare",
    "method.frameCopy": "Problema, vincoli, accettazione.",
    "method.parallelize": "Parallelizzare",
    "method.parallelizeCopy": "Attività delimitate, contesto esplicito.",
    "method.verify": "Verificare",
    "method.verifyCopy": "Code review, test, valutazioni.",
    "method.handoff": "Consegnare",
    "method.handoffCopy": "Decisioni, compromessi, note operative.",
    "method.note": "L’obiettivo è accorciare il ciclo di feedback, non delegare il giudizio tecnico a un modello.",
    "notes.index": "05 / Note dal campo",
    "notes.eyebrow": "Scritti dal banco di lavoro",
    "notes.title": "Note sulla costruzione e misurazione dei sistemi.",
    "notes.browse": "Leggi tutte le note <span aria-hidden=\"true\">→</span>",
    "notes.read": "Leggi in inglese <span aria-hidden=\"true\">→</span>",
    "about.index": "06 / Chi sono",
    "about.plateAria": "Federico Gambassi, ingegnere indipendente di sistemi AI e cofondatore di Dymora, con base a Firenze e lavoro da remoto",
    "about.based": "Base",
    "about.location": "Firenze, Italia",
    "about.mode": "Modalità",
    "about.remote": "Remoto",
    "about.focus": "Focus",
    "about.reliability": "Affidabilità AI",
    "about.founder": "Cofondatore",
    "about.experience": "Esperienza",
    "about.years": "4+ anni",
    "about.stack": "Stack",
    "about.languages": "Lingue",
    "about.langs": "Italiano · Inglese",
    "about.availability": "Disponibile",
    "about.availableFrom": "Da maggio 2027",
    "about.eyebrow": "Un unico responsabile tecnico",
    "about.title": "Dall’architettura alle operazioni.",
    "about.lead": "Sono Federico, un ingegnere AI e backend che costruisce e gestisce sistemi di produzione end to end.",
    "about.dymora": "Ho cofondato Dymora e lo gestisco come prodotto in abbonamento. Lavoro al meglio con team che valorizzano risultati misurabili e comunicazione diretta.",
    "about.current": "Attualmente: ingegnere indipendente su una piattaforma AI enterprise (sotto NDA).",
    "about.engagements": "Incarichi: un cliente alla volta, definiti da consegne e milestone invece che dalle ore. Anche part-time. Da remoto, con base a Firenze (CET).",
    "about.cv": "Scarica il CV ↓",
    "contact.eyebrow": "Hai un sistema da costruire o rendere più robusto?",
    "contact.title": "Dimmi cosa deve funzionare.",
    "contact.subject": "Nuova richiesta di progetto da comprido96.github.io",
    "contact.name": "Nome",
    "contact.company": "Azienda <span>(facoltativo)</span>",
    "contact.message": "Cosa deve funzionare?",
    "contact.hint": "Bastano lo stato attuale, il risultato desiderato e una tempistica indicativa.",
    "contact.submit": "Invia la richiesta <span aria-hidden=\"true\">→</span>",
    "contact.note": "Consegnato alla mia casella tramite FormSubmit. Nessuna mailing list.",
    "footer.role": "Ingegnere indipendente di sistemi AI<br>Firenze, Italia · Remoto",
    "footer.fast": "Veloce, accessibile, statico."
  };

  function current() {
    return root.getAttribute("lang") === "it" ? "it" : "en";
  }

  function capture(selector, property, attribute) {
    return Array.prototype.map.call(document.querySelectorAll(selector), function (element) {
      return {
        element: element,
        key: element.getAttribute(attribute),
        english: property === "attribute" ? element.getAttribute("content") : element[property]
      };
    });
  }

  var textNodes = capture("[data-i18n]", "textContent", "data-i18n");
  var htmlNodes = capture("[data-i18n-html]", "innerHTML", "data-i18n-html");
  var ariaNodes = Array.prototype.map.call(document.querySelectorAll("[data-i18n-aria-label]"), function (element) {
    return { element: element, key: element.getAttribute("data-i18n-aria-label"), english: element.getAttribute("aria-label") };
  });
  var valueNodes = Array.prototype.map.call(document.querySelectorAll("[data-i18n-value]"), function (element) {
    return { element: element, key: element.getAttribute("data-i18n-value"), english: element.value };
  });
  var contentNodes = Array.prototype.map.call(document.querySelectorAll("[data-i18n-content]"), function (element) {
    return { element: element, key: element.getAttribute("data-i18n-content"), english: element.getAttribute("content") };
  });

  function translated(key, english, language) {
    return language === "it" && italian[key] ? italian[key] : english;
  }

  function apply(language) {
    root.setAttribute("lang", language);
    textNodes.forEach(function (item) { item.element.textContent = translated(item.key, item.english, language); });
    htmlNodes.forEach(function (item) { item.element.innerHTML = translated(item.key, item.english, language); });
    ariaNodes.forEach(function (item) { item.element.setAttribute("aria-label", translated(item.key, item.english, language)); });
    valueNodes.forEach(function (item) { item.element.value = translated(item.key, item.english, language); });
    contentNodes.forEach(function (item) { item.element.setAttribute("content", translated(item.key, item.english, language)); });

    document.querySelectorAll(".language-toggle").forEach(function (button) {
      var target = language === "it" ? "en" : "it";
      var label = language === "it" ? "Passa all’inglese" : "Switch to Italian";
      button.hidden = false;
      button.textContent = target.toUpperCase();
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      button.setAttribute("lang", target);
    });

    document.dispatchEvent(new CustomEvent("languagechange", { detail: { language: language } }));
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest(".language-toggle");
    if (!button) return;
    var next = current() === "it" ? "en" : "it";
    try { localStorage.setItem("language", next); } catch (e) { /* storage blocked: choice lasts this page only */ }
    apply(next);
  });

  apply(current());
})();
