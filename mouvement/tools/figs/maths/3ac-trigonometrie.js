(function () {
      var tr = function (a, b, o) { o = o || {}; var f = K.rtri(a, b, o), sh = o.lb && String(o.lb).length > 4 ? String(o.lb).length * 7.5 - 22 : 0, sc = Math.min((230 - sh) / a, 140 / b), B = [50 + sh + a * sc, 164];
        return f.replace('</svg>', G.arc(B[0], B[1], 30, 180 - Math.atan2(b, a) * 180 / Math.PI, 180, { fill: 'glow', op: 0.7 }) + (o.ang ? G.text(B[0] - 50, 152, o.ang, { size: 12, bold: true }) : '') + '</svg>'); };
      return { prep: [K.rtri(4, 3, { lc: 'hypoténuse', names: ['', '', ''] }), tr(4, 3, { names: ['', '', ''], ang: 'α' }), tr(4, 3, { la: 'adj', lc: 'hyp', names: ['', '', ''] })],
        seul: [tr(4, 3, { la: 'adjacent', lc: 'hypoténuse', names: ['', '', ''], ang: 'α' }), tr(3, 4, { la: '0,6', lb: '0,8', lc: '1', names: ['', '', ''], ang: 'α' }), tr(3, 4, { la: '0,6', lb: '?', lc: '1', names: ['', '', ''], ang: 'α' }), tr(4, 6.93, { la: '?', lc: '8 cm', names: ['', '', ''], ang: '60°' })] };
    })()
