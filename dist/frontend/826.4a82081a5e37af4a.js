"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [826],
  {
    2826: (E, c, n) => {
      n.r(c), n.d(c, { SearchViewModule: () => v });
      var r = n(6814),
        a = n(1896),
        t = n(5879),
        d = n(4658),
        l = n(7462),
        h = n(2939),
        m = n(8089);
      function u(e, C) {
        if ((1 & e && t._UZ(0, "app-filter", 1), 2 & e)) {
          const i = t.oxw();
          t.Q6J("isMagicModeEnabled", i.isMagicModeEnabled);
        }
      }
      const M = [
        {
          path: "",
          component: (() => {
            class e {
              constructor(i, o, s, b, S) {
                (this.commonService = i),
                  (this.backendService = o),
                  (this.snackBar = s),
                  (this.activatedRoute = b),
                  (this.route = S),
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
              static #t = (this.ɵfac = function (o) {
                return new (o || e)(
                  t.Y36(d.v),
                  t.Y36(l.v),
                  t.Y36(h.ux),
                  t.Y36(a.gz),
                  t.Y36(a.F0),
                );
              });
              static #e = (this.ɵcmp = t.Xpm({
                type: e,
                selectors: [["app-search-view-component"]],
                decls: 3,
                vars: 2,
                consts: [
                  [3, "isMagicModeEnabled", 4, "ngIf"],
                  [3, "isMagicModeEnabled"],
                ],
                template: function (o, s) {
                  1 & o &&
                    (t.TgZ(0, "p"),
                    t._uU(1),
                    t.qZA(),
                    t.YNc(2, u, 1, 1, "app-filter", 0)),
                    2 & o &&
                      (t.xp6(1),
                      t.hij("magic mode ", s.isMagicModeEnabled, ""),
                      t.xp6(1),
                      t.Q6J("ngIf", s.isMagicModeEnabled));
                },
                dependencies: [r.O5, m.z],
              }));
            }
            return e;
          })(),
        },
      ];
      let f = (() => {
        class e {
          static #t = (this.ɵfac = function (o) {
            return new (o || e)();
          });
          static #e = (this.ɵmod = t.oAB({ type: e }));
          static #i = (this.ɵinj = t.cJS({
            imports: [a.Bz.forChild(M), a.Bz],
          }));
        }
        return e;
      })();
      var g = n(2124),
        p = n(5763);
      let v = (() => {
        class e {
          static #t = (this.ɵfac = function (o) {
            return new (o || e)();
          });
          static #e = (this.ɵmod = t.oAB({ type: e }));
          static #i = (this.ɵinj = t.cJS({
            imports: [r.ez, p.h, f, g.MainModule],
          }));
        }
        return e;
      })();
    },
  },
]);
