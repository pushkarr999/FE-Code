"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [826],
  {
    2826: (E, o, n) => {
      n.r(o), n.d(o, { SearchViewModule: () => v });
      var r = n(6814),
        s = n(1896),
        t = n(5879),
        d = n(4658),
        l = n(7462),
        h = n(2939),
        m = n(4669);
      function u(e, C) {
        if ((1 & e && t._UZ(0, "app-filter", 2), 2 & e)) {
          const i = t.oxw();
          t.Q6J("isMagicModeEnabled", i.isMagicModeEnabled);
        }
      }
      const g = [
        {
          path: "",
          component: (() => {
            class e {
              constructor(i, c, a, S, b) {
                (this.commonService = i),
                  (this.backendService = c),
                  (this.snackBar = a),
                  (this.activatedRoute = S),
                  (this.route = b),
                  (this.isMagicModeEnabled = !1),
                  (this.viewMapId = "");
              }
              ngOnInit() {
                this.route.url.includes("magic=true") &&
                  (this.isMagicModeEnabled = !0),
                  this.activatedRoute.queryParams.subscribe((i) => {}),
                  this.commonService.getMagicModeToggle().subscribe((i) => {
                    "boolean" == typeof i.isMagicEnabled &&
                      (this.isMagicModeEnabled = i.isMagicEnabled);
                  }),
                  this.commonService.getPageListener().subscribe((i) => {});
              }
              static #t = (this.ɵfac = function (c) {
                return new (c || e)(
                  t.Y36(d.v),
                  t.Y36(l.v),
                  t.Y36(h.ux),
                  t.Y36(s.gz),
                  t.Y36(s.F0),
                );
              });
              static #e = (this.ɵcmp = t.Xpm({
                type: e,
                selectors: [["app-search-view-component"]],
                decls: 2,
                vars: 1,
                consts: [
                  [1, "search-magic"],
                  [3, "isMagicModeEnabled", 4, "ngIf"],
                  [3, "isMagicModeEnabled"],
                ],
                template: function (c, a) {
                  1 & c &&
                    (t.TgZ(0, "div", 0),
                    t.YNc(1, u, 1, 1, "app-filter", 1),
                    t.qZA()),
                    2 & c && (t.xp6(1), t.Q6J("ngIf", a.isMagicModeEnabled));
                },
                dependencies: [r.O5, m.z],
                styles: [".search-magic[_ngcontent-%COMP%]{margin:10% 20%}"],
              }));
            }
            return e;
          })(),
        },
      ];
      let f = (() => {
        class e {
          static #t = (this.ɵfac = function (c) {
            return new (c || e)();
          });
          static #e = (this.ɵmod = t.oAB({ type: e }));
          static #i = (this.ɵinj = t.cJS({
            imports: [s.Bz.forChild(g), s.Bz],
          }));
        }
        return e;
      })();
      var M = n(2124),
        p = n(3023);
      let v = (() => {
        class e {
          static #t = (this.ɵfac = function (c) {
            return new (c || e)();
          });
          static #e = (this.ɵmod = t.oAB({ type: e }));
          static #i = (this.ɵinj = t.cJS({
            imports: [r.ez, p.h, f, M.MainModule],
          }));
        }
        return e;
      })();
    },
  },
]);
