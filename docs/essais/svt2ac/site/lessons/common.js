/* svt2ac · helpers shared by the lesson files */
(() => {
const PC = window.PC2AC;
const b = (fr, ar) => ({ fr, ar });
PC.add = ({ id, n, sym, sem, title, voix, hook, cards, lab, words, quiz, memo }) => {
  PC.VOIX[id] = voix;
  PC.lessons.push({ id, n, sym, fam: sem === 1 ? 'env' : 'elec', sem, title: b(...title),
    hook: { title: b(...hook.title), tease: b(...hook.tease), text: b(...hook.text), q: b(...hook.q), reveal: b(...hook.reveal),
      options: hook.options.map((o, i) => ({ ...b(...o), ...(i === hook.ok ? { ok: true } : {}) })) },
    cards: cards.map(([tf, ta, bf, ba]) => ({ t: b(tf, ta), b: b(bf, ba) })),
    labs: [{ tab: b(...lab.tab), sim: lab.sim, intro: b(...lab.intro), missions: lab.missions.map(([mid, text, ar]) => ({ id: mid, text, ar })), required: lab.missions.map(m => m[0]) }],
    lexique: words.map(([fr, ar, d]) => ({ fr, ar, def: { fr: d } })),
    quiz: quiz.map(([qf, qa, opts, ok, wf, wa]) => ({ q: b(qf, qa), options: opts.map(o => b(...o)), ok, why: b(wf, wa) })),
    memo: { formula: memo.formula, points: memo.points.map(p => b(...p)) } });
};
})();
