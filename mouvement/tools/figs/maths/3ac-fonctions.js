(function () {
      var g = function (a, b, pts, lab) { return K.graph(-1, 6, Math.min(0, b - 2, a * 6 + b) - 1, Math.max(a * 6 + b, b, 6) + 2, { fns: [{ f: function (x) { return a * x + b; }, label: lab }], pts: pts }); };
      return { prep: [g(3, 0, [{ x: 4, y: 12, t: 'f(4) = ?', guide: 1 }], 'f(x) = 3x'), g(1.5, 0, [], 'proportionnel'), g(1, 20, [], 'g(x) = x + 20')],
        seul: [g(5, 0, [{ x: 3, y: 15, t: '?', guide: 1 }], 'f(x) = 5x'), g(4, 0, [{ x: 7, y: 28, t: '?' }], 'f(x) = 4x').replace('viewBox', 'viewBox'), g(-2, 6, [{ x: 1, y: 4, t: '?', guide: 1 }], 'h(x) = −2x + 6'), g(7, 0, [{ x: 2, y: 14, t: 'f(2) = 14', guide: 1 }], 'f(x) = ?x')] };
    })()
