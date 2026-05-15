
    'use strict'
    !(function (d) {
      ;(d.fly = function (t, e) {
        var f = {
            version: '1.0.0',
            autoPlay: !0,
            vertex_Rtop: 20,
            speed: 1.2,
            start: {},
            end: {},
            onEnd: d.noop,
          },
          i = this,
          l = d(t)
        ;(i.init = function (t) {
          this.setOptions(t), this.settings.autoPlay && this.play()
        }),
          (i.setOptions = function (t) {
            this.settings = d.extend(!0, {}, f, t)
            var e = this.settings,
              i = e.start,
              n = e.end
            l
              .css({
                marginTop: '0px',
                marginLeft: '0px',
                position: 'fixed',
              })
              .appendTo('body'),
              null != n.width &&
                null != n.height &&
                d.extend(!0, i, {
                  width: l.width(),
                  height: l.height(),
                })
            var o = Math.min(i.top, n.top) - Math.abs(i.left - n.left) / 3
            o < e.vertex_Rtop && (o = Math.min(e.vertex_Rtop, Math.min(i.top, n.top)))
            var h = Math.sqrt(Math.pow(i.top - n.top, 2) + Math.pow(i.left - n.left, 2)),
              a = Math.ceil(Math.min(Math.max(Math.log(h) / 0.05 - 75, 30), 100) / e.speed),
              s = i.top === o ? 0 : -Math.sqrt((n.top - o) / (i.top - o)),
              p = (s * i.left - n.left) / (s - 1),
              r = n.left === p ? 0 : (n.top - o) / Math.pow(n.left - p, 2)
            d.extend(!0, e, {
              count: -1,
              steps: a,
              vertexLeft: p,
              vertexTop: o,
              curvature: r,
            })
          }),
          (i.play = function () {
            this.move()
          }),
          (i.move = function () {
            var t = this.settings,
              e = t.start,
              i = t.count,
              n = t.steps,
              o = t.end,
              h = e.left + ((o.left - e.left) * i) / n,
              a =
                0 === t.curvature
                  ? e.top + ((o.top - e.top) * i) / n
                  : t.curvature * Math.pow(h - t.vertexLeft, 2) + t.vertexTop
            if (null != o.width && null != o.height) {
              var s = n / 2,
                p = o.width - (o.width - e.width) * Math.cos(i < s ? 0 : (((i - s) / (n - s)) * Math.PI) / 2),
                r = o.height - (o.height - e.height) * Math.cos(i < s ? 0 : (((i - s) / (n - s)) * Math.PI) / 2)
              l.css({
                width: p + 'px',
                height: r + 'px',
                'font-size': Math.min(p, r) + 'px',
              })
            }
            l.css({
              left: h + 'px',
              top: a + 'px',
            }),
              t.count++
            var f = window.requestAnimationFrame(d.proxy(this.move, this))
            i === n && (window.cancelAnimationFrame(f), t.onEnd.apply(this))
          }),
          (i.destroy = function () {
            l.remove()
          }),
          i.init(e)
      }),
        (d.fn.fly = function (t) {
          return this.each(function () {
            void 0 === d(this).data('fly') && d(this).data('fly', new d.fly(this, t))
          })
        })
    })(window.$)
  