/*
 * Just Career: Rangfolge aus Paarvergleichen
 *
 * Vollständiges Verfahren (alle Paare):
 *   1. Jeder gewählte Wert bekommt einen Punkt.
 *   2. Bei gleicher Punktzahl entscheidet der direkte Vergleich zwischen
 *      den gleichstehenden Werten (bei drei oder mehr Werten: die Punkte
 *      nur aus den Vergleichen untereinander).
 *   3. Bleibt es danach gleich (z. B. A vor B, B vor C, C vor A),
 *      teilen sich die Werte einen Platz.
 *
 * Verkürztes Verfahren (binäres Einsortieren):
 *   Jeder neue Wert wird per Halbierungssuche in die bisherige Reihenfolge
 *   einsortiert. Bei 10 Werten sind das höchstens 25 Fragen.
 */
(function (root) {
  'use strict';

  /** answers: [{ a, b, w }] mit w = gewählter Wert */
  function winsWithin(group, answers) {
    const wins = {};
    group.forEach((id) => { wins[id] = 0; });
    answers.forEach((x) => {
      if (x.a in wins && x.b in wins) wins[x.w] += 1;
    });
    return wins;
  }

  function splitByScore(group, score) {
    const buckets = new Map();
    group.forEach((id) => {
      const s = score[id];
      if (!buckets.has(s)) buckets.set(s, []);
      buckets.get(s).push(id);
    });
    return [...buckets.keys()].sort((x, y) => y - x).map((k) => buckets.get(k));
  }

  /** Liefert Ränge als Liste von Gruppen; eine Gruppe mit >1 Wert = geteilter Platz. */
  function orderGroup(group, answers) {
    if (group.length === 1) return [group];
    const parts = splitByScore(group, winsWithin(group, answers));
    if (parts.length === 1) return [group];
    return parts.flatMap((p) => orderGroup(p, answers));
  }

  /** Anzahl widersprüchlicher Dreiecke (A>B, B>C, C>A). Nur bei vollständigem Vergleich. */
  function circularTriads(ids, points) {
    const n = ids.length;
    const c2 = (k) => (k * (k - 1)) / 2;
    const all = (n * (n - 1) * (n - 2)) / 6;
    return all - ids.reduce((sum, id) => sum + c2(points[id]), 0);
  }

  function rankFull(ids, answers) {
    const points = winsWithin(ids, answers);
    return {
      tiers: orderGroup(ids, answers),
      points,
      triads: circularTriads(ids, points),
    };
  }

  /* ---------- Verkürztes Verfahren ---------- */

  function shortStart(ids) {
    return { queue: ids.slice(), sorted: [ids[0]], i: 1, lo: 0, hi: 1 };
  }

  /** Das aktuelle Paar: [neuer Wert, Vergleichswert] */
  function shortPair(s) {
    return [s.queue[s.i], s.sorted[Math.floor((s.lo + s.hi) / 2)]];
  }

  /** Antwort verarbeiten; gibt true zurück, wenn alle Werte einsortiert sind. */
  function shortAnswer(s, winner) {
    const [incoming] = shortPair(s);
    const mid = Math.floor((s.lo + s.hi) / 2);
    if (winner === incoming) s.hi = mid; else s.lo = mid + 1;
    if (s.lo >= s.hi) {
      s.sorted.splice(s.lo, 0, incoming);
      s.i += 1;
      s.lo = 0;
      s.hi = s.sorted.length;
    }
    return s.i >= s.queue.length;
  }

  function shortMaxQuestions(n) {
    let total = 0;
    for (let k = 1; k < n; k += 1) total += Math.ceil(Math.log2(k + 1));
    return total;
  }

  const api = { rankFull, circularTriads, shortStart, shortPair, shortAnswer, shortMaxQuestions };
  root.JCRank = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
