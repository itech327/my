(function () {
      var tr = function (a, b, o) { o = o || {}; var f = K.rtri(a, b, o), sh = o.lb && String(o.lb).length > 4 ? String(o.lb).length * 7.5 - 22 : 0, sc = Math.min((230 - sh) / a, 140 / b), B = [50 + sh + a * sc, 164];
        return f.replace('</svg>', G.arc(B[0], B[1], 30, 180 - Math.atan2(b, a) * 180 / Math.PI, 180, { fill: 'glow', op: 0.7 }) + '</svg>'); };
      return { prep: [K.rtri(4, 3, { lc: 'hypoténuse', names: ['', '', ''] }), tr(4, 3, { la: 'adjacent', names: ['', 'A', ''] }), tr(4, 3, { la: 'côté', lc: 'hypoténuse', names: ['', '', ''] })],
        seul: [tr(4, 3, { la: 'adjacent', lc: 'hypoténuse', names: ['', 'A', ''] }), tr(4, 3, { la: '4 cm', lc: '5 cm', names: ['', 'A', ''] }), tr(3, 11.6, { la: '?', lc: '12 cm', names: ['', 'A', ''] }),
          G.svg(320, 170, tr(9, 4.36, { la: '', names: ['', '', ''] }).replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/transform="[^"]*"/g, ''), { label: 'cos 0,9 : un angle presque fermé' })] };
    })()
