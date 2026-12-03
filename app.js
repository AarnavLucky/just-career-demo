/*
 * Just Career · Demo
 * Paarvergleich für Arbeitssuchende und Arbeitgebende.
 * Keine Datenspeicherung: alles bleibt im Browser.
 */
(function () {
  'use strict';

  const R = window.JCRank;

  /* ---------- Beispielwerte (die echten Werte liefert das Projektteam) ---------- */

  const VALUES = {
    seeker: [
      { id: 'einkommen', name: { de: 'Gutes Einkommen', en: 'Good pay' }, desc: { de: 'Ich verdiene genug, um gut davon leben zu können.', en: 'I earn enough to live well.' } },
      { id: 'sicherheit', name: { de: 'Sicherer Arbeitsplatz', en: 'Job security' }, desc: { de: 'Ich weiß, dass mein Job auch nächstes Jahr noch da ist.', en: 'I know my job will still be there next year.' } },
      { id: 'flexibel', name: { de: 'Flexible Arbeitszeiten', en: 'Flexible hours' }, desc: { de: 'Ich kann meine Arbeitszeiten mitgestalten.', en: 'I have a say in when I work.' } },
      { id: 'team', name: { de: 'Gutes Team', en: 'A good team' }, desc: { de: 'Ich arbeite mit Menschen, mit denen ich mich gut verstehe.', en: 'I work with people I get along with.' } },
      { id: 'sinn', name: { de: 'Sinnvolle Arbeit', en: 'Meaningful work' }, desc: { de: 'Meine Arbeit hat für mich einen Sinn.', en: 'My work feels meaningful to me.' } },
      { id: 'lernen', name: { de: 'Lernen und Wachsen', en: 'Learning and growing' }, desc: { de: 'Ich kann Neues lernen und mich weiterentwickeln.', en: 'I can learn new things and grow.' } },
      { id: 'weg', name: { de: 'Kurzer Arbeitsweg', en: 'Short commute' }, desc: { de: 'Ich komme schnell und einfach zur Arbeit.', en: 'Getting to work is quick and easy.' } },
      { id: 'anerkennung', name: { de: 'Anerkennung', en: 'Recognition' }, desc: { de: 'Meine Arbeit wird gesehen und geschätzt.', en: 'My work is noticed and valued.' } },
      { id: 'selbst', name: { de: 'Selbstständig arbeiten', en: 'Independence' }, desc: { de: 'Ich kann vieles selbst entscheiden.', en: 'I can make many decisions myself.' } },
      { id: 'ausgleich', name: { de: 'Zeit für mein Leben', en: 'Time for my life' }, desc: { de: 'Neben der Arbeit bleibt genug Zeit für Familie, Freunde und mich.', en: 'I have enough time for family, friends and myself.' } },
    ],
    employer: [
      { id: 'sofort', name: { de: 'Sofort verfügbar', en: 'Available right away' }, desc: { de: 'Die Person kann sofort anfangen.', en: 'The person can start right away.' } },
      { id: 'erfahrung', name: { de: 'Berufserfahrung', en: 'Work experience' }, desc: { de: 'Die Person hat schon Erfahrung in diesem Bereich.', en: 'The person already has experience in this field.' } },
      { id: 'lernbereit', name: { de: 'Lernbereitschaft', en: 'Willingness to learn' }, desc: { de: 'Die Person will Neues lernen.', en: 'The person wants to learn new things.' } },
      { id: 'zuverlaessig', name: { de: 'Zuverlässigkeit', en: 'Reliability' }, desc: { de: 'Auf die Person ist Verlass.', en: 'The person can be relied on.' } },
      { id: 'teamfit', name: { de: 'Passt ins Team', en: 'Fits the team' }, desc: { de: 'Die Person versteht sich gut mit dem Team.', en: 'The person gets along well with the team.' } },
      { id: 'bleiben', name: { de: 'Bleibt langfristig', en: 'Stays long-term' }, desc: { de: 'Die Person möchte lange bei uns bleiben.', en: 'The person wants to stay with us for a long time.' } },
      { id: 'deutsch', name: { de: 'Deutschkenntnisse', en: 'German skills' }, desc: { de: 'Die Person spricht gut Deutsch.', en: 'The person speaks good German.' } },
      { id: 'vielseitig', name: { de: 'Vielseitig einsetzbar', en: 'Versatile' }, desc: { de: 'Die Person kann verschiedene Aufgaben übernehmen.', en: 'The person can take on different tasks.' } },
      { id: 'initiative', name: { de: 'Eigeninitiative', en: 'Initiative' }, desc: { de: 'Die Person packt Dinge selbst an.', en: 'The person gets things done on their own.' } },
      { id: 'kunden', name: { de: 'Kundenfreundlich', en: 'Good with customers' }, desc: { de: 'Die Person geht gut mit Kundinnen und Kunden um.', en: 'The person is good with customers.' } },
    ],
  };

  /* ---------- Texte ---------- */
  // Schlüssel mit Endung S/E gelten für Arbeitssuchende (du) bzw. Arbeitgebende (Sie).

  const T = {
    de: {
      skip: 'Zum Inhalt springen',
      startTitle: 'Was zählt im Moment wirklich?',
      startLead: 'Statt Lebenslauf und Persönlichkeitstest: Sie sehen immer zwei Werte und wählen den wichtigeren. Am Ende steht eine klare Rangfolge.',
      chooseRole: 'Für wen ist der Test?',
      roleSeeker: 'Ich suche Arbeit',
      roleSeekerSub: 'Für Arbeitssuchende und alle, die sich beruflich neu orientieren',
      roleEmployer: 'Wir besetzen eine Stelle',
      roleEmployerSub: 'Für Unternehmen, Personalverantwortliche und Führungskräfte',
      settings: 'Demo-Einstellungen',
      modeLegend: 'Verfahren',
      modeFull: 'Vollständig: alle 45 Paare',
      modeShort: 'Verkürzt: höchstens 25 Fragen',
      examples: 'Beispielwerte: Die echten Werte und Texte liefert das Projektteam.',
      foot: 'Unverbindliche Demo zum Angebot für den Prototyp „Just Career“. Es werden keine Daten gespeichert oder übertragen.',

      introTitle: 'So funktioniert’s',
      introHowS: 'Du siehst immer zwei Werte. Tippe auf den Wert, der dir im Moment wichtiger ist. Es gibt kein Richtig oder Falsch.',
      introHowE: 'Sie sehen immer zwei Werte. Wählen Sie den Wert, der für diese Stelle im Moment wichtiger ist.',
      introTime: 'Dauer: etwa {min} Minuten ({n} Fragen{max}).',
      introMax: 'höchstens ',
      introNoEval: 'Das Ergebnis ist keine Bewertung und kein Persönlichkeitsprofil.',
      introDataS: 'In dieser Demo wird nichts gespeichert. Deine Antworten bleiben nur in deinem Browser.',
      introDataE: 'In dieser Demo wird nichts gespeichert. Ihre Antworten bleiben nur in Ihrem Browser.',
      jobLabel: 'Bezeichnung der Stelle (optional)',
      jobPlaceholder: 'z. B. Verkäufer*in im Einzelhandel',
      consent: 'Ich habe die Hinweise gelesen und bin einverstanden.',
      startS: 'Los geht’s',
      startE: 'Starten',
      back: 'Zurück',

      questionS: 'Was ist dir im Moment wichtiger?',
      questionE: 'Was ist für diese Stelle wichtiger?',
      progressFull: 'Paar {n} von {t}',
      progressShort: 'Frage {n} von höchstens {t}',
      or: 'oder',
      undo: 'Letzte Antwort ändern',
      keys: 'Tipp: Pfeiltasten ← → zum Auswählen',

      resultTitleS: 'Dein Ergebnis',
      resultTitleE: 'Ihr Ergebnis',
      kicker: 'Am wichtigsten ist mir derzeit:',
      kickerJob: 'Für die Stelle „{job}“ ist mir derzeit am wichtigsten:',
      rankingS: 'Deine Rangfolge',
      rankingE: 'Ihre Rangfolge',
      shared: 'geteilter Platz',
      noteS: 'Das Ergebnis zeigt, was dir im Moment wichtig ist. Es ist keine Bewertung deiner Person.',
      noteE: 'Das Ergebnis zeigt, was für diese Stelle im Moment zählt. Es ist keine Bewertung von Personen.',
      sharedNote: 'Geteilter Platz: Diese Werte liegen gleichauf, auch im direkten Vergleich untereinander.',
      pdf: 'Als PDF speichern',
      restart: 'Neu starten',
      nextTitle: 'Wie geht es weiter?',
      nextS: 'Just-Go-For-It begleitet dich gern bei der Jobsuche und der beruflichen Neuorientierung.',
      nextE: 'Just-Go-For-It unterstützt Sie gern bei der Suche nach der passenden Person für diese Stelle.',
      sendResult: 'Mein Ergebnis mitsenden (freiwillig, gesonderte Einwilligung)',
      contact: 'Kontakt aufnehmen',
      contactDemo: 'In der Demo ist das Senden ausgeschaltet. In der echten Version öffnet sich hier ein Kontaktformular an Just-Go-For-It.',

      teamTitle: 'Für das Projektteam: Datensatz dieses Durchlaufs',
      teamIntro: 'So sieht ein anonymer Datensatz aus. In der echten Version sammelt der Admin-Bereich alle Durchläufe und exportiert sie als CSV oder Excel.',
      kId: 'Anonyme ID', kRole: 'Rolle', kMode: 'Verfahren', kLang: 'Sprache', kTime: 'Dauer', kAnswers: 'Antworten', kTriads: 'Widersprüchliche Dreiecke',
      triadsHelp: 'Ein widersprüchliches Dreieck ist z. B. A vor B, B vor C, aber C vor A. Bei 10 Werten sind höchstens 40 möglich; je weniger, desto stimmiger die Antworten.',
      notAvailable: 'nur im vollständigen Verfahren',
      roleS: 'Arbeitssuchende', roleE: 'Arbeitgebende',
      modeNameFull: 'vollständig', modeNameShort: 'verkürzt',
      langName: 'Deutsch',
      seconds: '{m} Min. {s} Sek.',
      points: 'Punkte',
      csv: 'Als CSV herunterladen',
      printMeta: 'Just Career · Demo mit Beispielwerten · erstellt am {date}',
      liveNext: 'Paar {n}: {a} oder {b}',
      pauseThird: 'Ein Drittel geschafft!',
      pauseTwoThirds: 'Zwei Drittel geschafft!',
      pauseHalf: 'Halbzeit!',
      pauseLeftFull: 'Noch {left} Paare.',
      pauseLeftShort: 'Noch höchstens {left} Fragen.',
      pauseTextS: 'Kurz durchatmen. Antworte weiter aus dem Bauch heraus, es gibt kein Richtig oder Falsch.',
      pauseTextE: 'Kurz durchatmen. Entscheiden Sie weiter danach, was für diese Stelle im Moment wirklich zählt.',
      resume: 'Weiter',
    },
    en: {
      skip: 'Skip to content',
      startTitle: 'What really matters right now?',
      startLead: 'Instead of CVs and personality tests: you always see two values and pick the more important one. At the end you get a clear ranking.',
      chooseRole: 'Who is the test for?',
      roleSeeker: 'I am looking for work',
      roleSeekerSub: 'For job seekers and anyone looking for a new direction',
      roleEmployer: 'We are filling a position',
      roleEmployerSub: 'For companies, HR staff and team leads',
      settings: 'Demo settings',
      modeLegend: 'Method',
      modeFull: 'Full: all 45 pairs',
      modeShort: 'Short: at most 25 questions',
      examples: 'Example values: the real values and texts come from the project team.',
      foot: 'Non-binding demo for the offer for the “Just Career” prototype. No data is stored or sent.',

      introTitle: 'How it works',
      introHowS: 'You always see two values. Tap the one that matters more to you right now. There are no right or wrong answers.',
      introHowE: 'You always see two values. Choose the one that matters more for this position right now.',
      introTime: 'Takes about {min} minutes ({max}{n} questions).',
      introMax: 'at most ',
      introNoEval: 'The result is not an assessment and not a personality profile.',
      introDataS: 'Nothing is stored in this demo. Your answers stay in your browser.',
      introDataE: 'Nothing is stored in this demo. Your answers stay in your browser.',
      jobLabel: 'Job title (optional)',
      jobPlaceholder: 'e.g. Retail sales assistant',
      consent: 'I have read the information and agree.',
      startS: 'Let’s go',
      startE: 'Start',
      back: 'Back',

      questionS: 'What matters more to you right now?',
      questionE: 'What matters more for this position?',
      progressFull: 'Pair {n} of {t}',
      progressShort: 'Question {n} of at most {t}',
      or: 'or',
      undo: 'Change last answer',
      keys: 'Tip: use the ← → arrow keys',

      resultTitleS: 'Your result',
      resultTitleE: 'Your result',
      kicker: 'What matters most to me right now:',
      kickerJob: 'For the position “{job}”, what matters most to me right now:',
      rankingS: 'Your ranking',
      rankingE: 'Your ranking',
      shared: 'shared place',
      noteS: 'The result shows what matters to you right now. It is not an assessment of you as a person.',
      noteE: 'The result shows what matters for this position right now. It is not an assessment of anyone.',
      sharedNote: 'Shared place: these values are level, even in the direct comparisons between them.',
      pdf: 'Save as PDF',
      restart: 'Start again',
      nextTitle: 'What’s next?',
      nextS: 'Just-Go-For-It is happy to support you with your job search and new career direction.',
      nextE: 'Just-Go-For-It is happy to help you find the right person for this position.',
      sendResult: 'Send my result along (optional, separate consent)',
      contact: 'Get in touch',
      contactDemo: 'Sending is switched off in the demo. In the real version, a contact form to Just-Go-For-It opens here.',

      teamTitle: 'For the project team: data from this run',
      teamIntro: 'This is what an anonymous record looks like. In the real version, the admin area collects all runs and exports them as CSV or Excel.',
      kId: 'Anonymous ID', kRole: 'Role', kMode: 'Method', kLang: 'Language', kTime: 'Duration', kAnswers: 'Answers', kTriads: 'Contradictory triangles',
      triadsHelp: 'A contradictory triangle is e.g. A over B, B over C, but C over A. With 10 values at most 40 are possible; fewer means more consistent answers.',
      notAvailable: 'full method only',
      roleS: 'Job seeker', roleE: 'Employer',
      modeNameFull: 'full', modeNameShort: 'short',
      langName: 'English',
      seconds: '{m} min {s} s',
      points: 'Points',
      csv: 'Download as CSV',
      printMeta: 'Just Career · Demo with example values · created on {date}',
      liveNext: 'Pair {n}: {a} or {b}',
      pauseThird: 'One third done!',
      pauseTwoThirds: 'Two thirds done!',
      pauseHalf: 'Halfway there!',
      pauseLeftFull: '{left} pairs to go.',
      pauseLeftShort: 'At most {left} questions to go.',
      pauseTextS: 'Take a breath. Keep answering from your gut, there are no right or wrong answers.',
      pauseTextE: 'Take a breath. Keep deciding based on what really matters for this position right now.',
      resume: 'Continue',
    },
  };

  /* ---------- Zustand ---------- */

  const state = {
    lang: 'de',
    role: null, // 'seeker' | 'employer'
    mode: 'full', // 'full' | 'short'
    job: '',
    consent: false,
    sendResult: false,
    contactShown: false,
    screen: 'start', // start | intro | compare | result
    cmp: null,
    history: [],
    startedAt: 0,
    finishedAt: 0,
    runId: '',
    result: null,
  };

  const app = document.getElementById('app');
  const live = document.getElementById('live');

  /* ---------- Hilfsfunktionen ---------- */

  function t(key, vars) {
    let s = T[state.lang][key];
    if (s === undefined) s = T.de[key];
    if (s === undefined) return key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  const rt = (key, vars) => t(key + (state.role === 'employer' ? 'E' : 'S'), vars);

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const values = () => VALUES[state.role];
  const byId = (id) => values().find((v) => v.id === id);
  const nameOf = (id) => byId(id).name[state.lang];
  const descOf = (id) => byId(id).desc[state.lang];

  function randomId() {
    const bytes = new Uint8Array(4);
    (window.crypto || window.msCrypto).getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  function totalQuestions() {
    const n = values().length;
    return state.mode === 'full' ? (n * (n - 1)) / 2 : R.shortMaxQuestions(n);
  }

  /* ---------- Ablauf ---------- */

  function startComparison() {
    const ids = shuffle(values().map((v) => v.id));
    state.history = [];
    state.breaksSeen = [];
    state.startedAt = Date.now();
    state.runId = randomId();
    if (state.mode === 'full') {
      const pairs = [];
      for (let i = 0; i < ids.length; i += 1) {
        for (let j = i + 1; j < ids.length; j += 1) {
          pairs.push(Math.random() < 0.5 ? [ids[i], ids[j]] : [ids[j], ids[i]]);
        }
      }
      state.cmp = { kind: 'full', pairs: shuffle(pairs), i: 0, answers: [] };
    } else {
      state.cmp = Object.assign({ kind: 'short', answers: [], flip: Math.random() < 0.5 }, R.shortStart(ids));
    }
    go('compare');
  }

  function currentPair() {
    const c = state.cmp;
    if (c.kind === 'full') return c.pairs[c.i];
    const p = R.shortPair(c);
    return c.flip ? [p[1], p[0]] : p;
  }

  function progress() {
    const c = state.cmp;
    if (c.kind === 'full') return { n: c.i + 1, total: c.pairs.length, frac: c.i / c.pairs.length };
    return { n: c.answers.length + 1, total: totalQuestions(), frac: (c.i - 1) / (c.queue.length - 1) };
  }

  function choose(winner) {
    const c = state.cmp;
    const [a, b] = currentPair();
    if (winner !== a && winner !== b) return;
    state.history.push(JSON.stringify(c));
    c.answers.push({ a, b, w: winner });
    let done;
    if (c.kind === 'full') {
      c.i += 1;
      done = c.i >= c.pairs.length;
    } else {
      done = R.shortAnswer(c, winner);
      c.flip = Math.random() < 0.5;
    }
    if (done) { finish(); return; }
    const pause = pauseDue();
    if (pause) {
      state.breaksSeen.push(pause);
      state.pause = pause;
      go('pause');
    } else {
      renderCompare(true);
    }
  }

  /* Kurze Pausen gegen Ermüdung: nach einem und zwei Dritteln (vollständig) bzw. zur Halbzeit (verkürzt). */
  function pauseDue() {
    const c = state.cmp;
    let key = null;
    if (c.kind === 'full') {
      if (c.i === 15) key = 'third';
      else if (c.i === 30) key = 'twoThirds';
    } else if (c.answers.length >= Math.floor(totalQuestions() / 2)) {
      key = 'half';
    }
    return key && !state.breaksSeen.includes(key) ? key : null;
  }

  function questionsLeft() {
    const c = state.cmp;
    if (c.kind === 'full') return c.pairs.length - c.i;
    let left = 0;
    for (let k = c.sorted.length; k < c.queue.length; k += 1) left += Math.ceil(Math.log2(k + 1));
    return left;
  }

  function resume() {
    state.screen = 'compare';
    renderCompare(true);
  }

  function undo() {
    if (!state.history.length) return;
    state.cmp = JSON.parse(state.history.pop());
    state.screen = 'compare';
    renderCompare(true);
  }

  function finish() {
    state.finishedAt = Date.now();
    const c = state.cmp;
    if (c.kind === 'full') {
      state.result = R.rankFull(values().map((v) => v.id), c.answers);
    } else {
      state.result = { tiers: c.sorted.map((id) => [id]), points: null, triads: null };
    }
    go('result');
  }

  function go(screen) {
    state.screen = screen;
    render();
    window.scrollTo(0, 0);
    const h = document.getElementById('screen-title');
    if (h) h.focus({ preventScroll: true });
  }

  /* ---------- Darstellung ---------- */

  function render() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));
    document.getElementById('skip').textContent = t('skip');
    document.getElementById('foot').innerHTML = '<p>' + esc(t('foot')) + '</p>';
    if (state.screen === 'start') renderStart();
    else if (state.screen === 'intro') renderIntro();
    else if (state.screen === 'compare') renderCompare(false);
    else if (state.screen === 'pause') renderPause();
    else renderResult();
  }

  function progressBar() {
    const p = progress();
    const label = state.cmp.kind === 'full'
      ? t('progressFull', { n: p.n, t: p.total })
      : t('progressShort', { n: p.n, t: p.total });
    const pct = Math.round(p.frac * 100);
    return { label, pct, html: `
      <div class="progress-head">
        <span class="progress-text">${esc(label)}</span>
        <span class="progress-text">${pct} %</span>
      </div>
      <div class="bar" role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>` };
  }

  function renderPause() {
    const left = questionsLeft();
    const leftText = state.cmp.kind === 'full' ? t('pauseLeftFull', { left }) : t('pauseLeftShort', { left });
    const titleKey = { third: 'pauseThird', twoThirds: 'pauseTwoThirds', half: 'pauseHalf' }[state.pause];
    app.innerHTML = `
      ${progressBar().html}
      <div class="pause card">
        <svg class="pause-ico" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12"/><path d="M14 25l7 7 13-15" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <h1 id="screen-title" tabindex="-1">${esc(t(titleKey))}</h1>
        <p class="lead">${esc(leftText)}</p>
        <p>${esc(rt('pauseText'))}</p>
        <button type="button" class="btn btn-primary" data-action="resume">${esc(t('resume'))}</button>
      </div>
      <div class="under-pair">
        <button type="button" class="btn-link" data-action="undo">${esc(t('undo'))}</button>
        <span></span>
      </div>`;
  }

  function renderStart() {
    app.innerHTML = `
      <h1 id="screen-title" tabindex="-1">${esc(t('startTitle'))}</h1>
      <p class="lead">${esc(t('startLead'))}</p>
      <h2 class="sr-only">${esc(t('chooseRole'))}</h2>
      <div class="roles">
        <button type="button" class="role" data-action="role" data-role="seeker">
          <strong>${esc(t('roleSeeker'))}</strong><span>${esc(t('roleSeekerSub'))}</span>
        </button>
        <button type="button" class="role" data-action="role" data-role="employer">
          <strong>${esc(t('roleEmployer'))}</strong><span>${esc(t('roleEmployerSub'))}</span>
        </button>
      </div>
      <details class="settings">
        <summary>${esc(t('settings'))}</summary>
        <fieldset>
          <legend>${esc(t('modeLegend'))}</legend>
          <label class="radio"><input type="radio" name="mode" value="full" ${state.mode === 'full' ? 'checked' : ''}> <span>${esc(t('modeFull'))}</span></label>
          <label class="radio"><input type="radio" name="mode" value="short" ${state.mode === 'short' ? 'checked' : ''}> <span>${esc(t('modeShort'))}</span></label>
        </fieldset>
        <p class="small muted">${esc(t('examples'))}</p>
      </details>`;
  }

  function renderIntro() {
    const n = totalQuestions();
    const minutes = Math.max(2, Math.round((n * 8) / 60));
    const isE = state.role === 'employer';
    app.innerHTML = `
      <div class="stack">
        <h1 id="screen-title" tabindex="-1">${esc(t('introTitle'))}</h1>
        <div class="card">
          <ul class="facts">
            <li><span class="ico" aria-hidden="true">1</span><span>${esc(rt('introHow'))}</span></li>
            <li><span class="ico" aria-hidden="true">2</span><span>${esc(t('introTime', { min: minutes, n, max: state.mode === 'short' ? t('introMax') : '' }))}</span></li>
            <li><span class="ico" aria-hidden="true">3</span><span>${esc(t('introNoEval'))}</span></li>
            <li><span class="ico" aria-hidden="true">4</span><span>${esc(rt('introData'))}</span></li>
          </ul>
          ${isE ? `
          <label class="field" for="job">${esc(t('jobLabel'))}</label>
          <input type="text" id="job" maxlength="80" autocomplete="off" placeholder="${esc(t('jobPlaceholder'))}" value="${esc(state.job)}">
          <div style="height:16px"></div>` : ''}
          <label class="check"><input type="checkbox" id="consent" ${state.consent ? 'checked' : ''}> <span>${esc(t('consent'))}</span></label>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-primary" data-action="begin" ${state.consent ? '' : 'disabled'}>${esc(rt('start'))}</button>
          <button type="button" class="btn-link" data-action="home">${esc(t('back'))}</button>
        </div>
        <p class="small muted">${esc(t('examples'))}</p>
      </div>`;
  }

  function renderCompare(animate) {
    const [a, b] = currentPair();
    const p = progress();
    const bar = progressBar();
    const card = (id) => `
      <button type="button" class="choice" data-action="choose" data-id="${esc(id)}">
        <strong>${esc(nameOf(id))}</strong><span>${esc(descOf(id))}</span>
      </button>`;
    app.innerHTML = `
      ${bar.html}
      <h1 id="screen-title" class="question" tabindex="-1">${esc(rt('question'))}</h1>
      <div class="pair${animate ? ' enter' : ''}">
        ${card(a)}
        <div class="or" aria-hidden="true">${esc(t('or'))}</div>
        ${card(b)}
      </div>
      <div class="under-pair">
        ${state.history.length ? `<button type="button" class="btn-link" data-action="undo">${esc(t('undo'))}</button>` : '<span></span>'}
        <span class="keys">${esc(t('keys'))}</span>
      </div>`;
    if (animate) {
      live.textContent = t('liveNext', { n: p.n, a: nameOf(a), b: nameOf(b) });
      // Fokus auf die Frage, nicht auf eine Antwort: sonst wirkt eine Karte vorausgewählt.
      const q = document.getElementById('screen-title');
      if (q) q.focus({ preventScroll: true });
    }
  }

  function placesFromTiers(tiers) {
    const rows = [];
    let place = 1;
    tiers.forEach((tier) => {
      tier.forEach((id) => rows.push({ id, place, shared: tier.length > 1 }));
      place += tier.length;
    });
    return rows;
  }

  function formatDuration(ms) {
    const total = Math.round(ms / 1000);
    return t('seconds', { m: Math.floor(total / 60), s: total % 60 });
  }

  function renderResult() {
    const res = state.result;
    const rows = placesFromTiers(res.tiers);
    const topIds = res.tiers[0];
    const anyShared = rows.some((r) => r.shared);
    const job = state.role === 'employer' ? state.job.trim() : '';
    const kicker = job ? t('kickerJob', { job }) : t('kicker');
    const date = new Date().toLocaleDateString(state.lang === 'de' ? 'de-DE' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

    const list = rows.map((r) => `
      <li class="${r.place <= 3 ? 'top3' : ''}">
        <span class="place" aria-hidden="true">${r.place}</span>
        <div>
          <strong><span class="sr-only">${r.place}. </span>${esc(nameOf(r.id))}${r.shared ? `<span class="shared">${esc(t('shared'))}</span>` : ''}</strong>
          <span class="desc">${esc(descOf(r.id))}</span>
        </div>
      </li>`).join('');

    const triads = res.triads === null ? t('notAvailable') : `${res.triads} / 40`;

    app.innerHTML = `
      <h1 id="screen-title" tabindex="-1">${esc(rt('resultTitle'))}</h1>
      <p class="print-only small muted">${esc(t('printMeta', { date }))}</p>
      <div class="statement">
        <p class="kicker">${esc(kicker)}</p>
        ${topIds.map((id) => `<p class="big">${esc(descOf(id))}</p>`).join('')}
      </div>
      <h2>${esc(rt('ranking'))}</h2>
      <ol class="ranking">${list}</ol>
      ${anyShared ? `<p class="note">${esc(t('sharedNote'))}</p>` : ''}
      <p class="note">${esc(rt('note'))}</p>

      <div class="btn-row section no-print">
        <button type="button" class="btn btn-primary" data-action="pdf">${esc(t('pdf'))}</button>
        <button type="button" class="btn btn-ghost" data-action="restart">${esc(t('restart'))}</button>
      </div>

      <section class="section card no-print" aria-labelledby="next-title">
        <h2 id="next-title">${esc(t('nextTitle'))}</h2>
        <p>${esc(rt('next'))}</p>
        <label class="check"><input type="checkbox" id="sendResult" ${state.sendResult ? 'checked' : ''}> <span>${esc(t('sendResult'))}</span></label>
        <button type="button" class="btn btn-ghost" data-action="contact" style="margin-top:8px">${esc(t('contact'))}</button>
        <div id="contact-msg" role="status">${state.contactShown ? `<p class="contact-msg">${esc(t('contactDemo'))}</p>` : ''}</div>
      </section>

      <details class="team no-print">
        <summary>${esc(t('teamTitle'))}</summary>
        <p class="small muted" style="margin-top:8px">${esc(t('teamIntro'))}</p>
        <dl class="kv">
          <dt>${esc(t('kId'))}</dt><dd>${esc(state.runId)}</dd>
          <dt>${esc(t('kRole'))}</dt><dd>${esc(rt('role'))}</dd>
          <dt>${esc(t('kMode'))}</dt><dd>${esc(state.cmp.kind === 'full' ? t('modeNameFull') : t('modeNameShort'))}</dd>
          <dt>${esc(t('kLang'))}</dt><dd>${esc(t('langName'))}</dd>
          <dt>${esc(t('kTime'))}</dt><dd>${esc(formatDuration(state.finishedAt - state.startedAt))}</dd>
          <dt>${esc(t('kAnswers'))}</dt><dd>${state.cmp.answers.length}</dd>
          <dt>${esc(t('kTriads'))}</dt><dd>${esc(triads)}</dd>
        </dl>
        <p class="small muted">${esc(t('triadsHelp'))}</p>
        <button type="button" class="btn btn-ghost" data-action="csv">${esc(t('csv'))}</button>
      </details>`;
  }

  /* ---------- Export ---------- */

  function downloadCsv() {
    const res = state.result;
    const rows = placesFromTiers(res.tiers);
    const placeOf = {};
    rows.forEach((r) => { placeOf[r.id] = r.place; });
    const ids = values().map((v) => v.id);
    const head = ['id', 'rolle', 'verfahren', 'sprache', 'dauer_sekunden', 'antworten', 'widerspruechliche_dreiecke']
      .concat(ids.map((id) => 'platz_' + id))
      .concat(ids.map((id) => 'punkte_' + id));
    const line = [
      state.runId,
      state.role === 'employer' ? 'arbeitgebende' : 'arbeitssuchende',
      state.cmp.kind === 'full' ? 'vollstaendig' : 'verkuerzt',
      state.lang,
      Math.round((state.finishedAt - state.startedAt) / 1000),
      state.cmp.answers.length,
      res.triads === null ? '' : res.triads,
    ]
      .concat(ids.map((id) => placeOf[id]))
      .concat(ids.map((id) => (res.points ? res.points[id] : '')));
    const csv = '﻿' + head.join(';') + '\n' + line.join(';') + '\n';
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'just-career-demo-' + state.runId + '.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ---------- Ereignisse ---------- */

  app.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    if (action === 'role') { state.role = el.dataset.role; state.consent = false; go('intro'); }
    else if (action === 'home') go('start');
    else if (action === 'begin') { if (state.consent) startComparison(); }
    else if (action === 'choose') choose(el.dataset.id);
    else if (action === 'undo') undo();
    else if (action === 'resume') resume();
    else if (action === 'pdf') window.print();
    else if (action === 'restart') {
      Object.assign(state, { role: null, job: '', consent: false, sendResult: false, contactShown: false, cmp: null, result: null, history: [] });
      go('start');
    } else if (action === 'contact') {
      state.contactShown = true;
      document.getElementById('contact-msg').innerHTML = `<p class="contact-msg">${esc(t('contactDemo'))}</p>`;
    } else if (action === 'csv') downloadCsv();
  });

  app.addEventListener('change', (e) => {
    const el = e.target;
    if (el.name === 'mode') state.mode = el.value;
    else if (el.id === 'consent') {
      state.consent = el.checked;
      const btn = app.querySelector('[data-action="begin"]');
      if (btn) btn.disabled = !el.checked;
    } else if (el.id === 'sendResult') state.sendResult = el.checked;
  });

  app.addEventListener('input', (e) => {
    if (e.target.id === 'job') state.job = e.target.value;
  });

  document.addEventListener('keydown', (e) => {
    if (state.screen !== 'compare' || e.altKey || e.ctrlKey || e.metaKey) return;
    const [a, b] = currentPair();
    if (e.key === 'ArrowLeft' || e.key === '1') { e.preventDefault(); choose(a); }
    else if (e.key === 'ArrowRight' || e.key === '2') { e.preventDefault(); choose(b); }
  });

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      render();
    });
  });

  render();
})();
