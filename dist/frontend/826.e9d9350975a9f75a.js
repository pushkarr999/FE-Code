"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [826],
  {
    2826: (y, a, i) => {
      i.r(a), i.d(a, { SearchViewModule: () => v });
      var r = i(6814),
        c = i(1896),
        t = i(5879),
        d = i(4658),
        l = i(7462),
        h = i(2939),
        m = i(8290);
      function g(e, C) {
        if ((1 & e && t._UZ(0, "app-filter", 2), 2 & e)) {
          const n = t.oxw();
          t.Q6J("isMagicModeEnabled", n.isMagicModeEnabled);
        }
      }
      const u = [
        {
          path: "",
          component: (() => {
            class e {
              constructor(n, o, s, S, b) {
                (this.commonService = n),
                  (this.backendService = o),
                  (this.snackBar = s),
                  (this.activatedRoute = S),
                  (this.route = b),
                  (this.isMagicModeEnabled = !1),
                  (this.viewMapId = "");
              }
              ngOnInit() {
                this.route.url.includes("magic=true") &&
                  (this.isMagicModeEnabled = !0),
                  (this.magicModeToggleSubscription = this.commonService
                    .getMagicModeToggle()
                    .subscribe((n) => {
                      "boolean" == typeof n.isMagicEnabled &&
                        (this.isMagicModeEnabled = n.isMagicEnabled);
                    }));
              }
              ngOnDestroy() {
                this.commonService.setSelectedElementKey({
                  key: "",
                  grid: "",
                  gridKey: "",
                }),
                  this.magicModeToggleSubscription &&
                    this.magicModeToggleSubscription.unsubscribe();
              }
              static #t = (this.ɵfac = function (o) {
                return new (o || e)(
                  t.Y36(d.v),
                  t.Y36(l.v),
                  t.Y36(h.ux),
                  t.Y36(c.gz),
                  t.Y36(c.F0),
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
                template: function (o, s) {
                  1 & o &&
                    (t.TgZ(0, "div", 0),
                    t.YNc(1, g, 1, 1, "app-filter", 1),
                    t.qZA()),
                    2 & o && (t.xp6(1), t.Q6J("ngIf", s.isMagicModeEnabled));
                },
                dependencies: [r.O5, m.z],
                styles: [
                  ".search-magic[_ngcontent-%COMP%]{width:100%;height:100%}",
                ],
              }));
            }
            return e;
          })(),
        },
      ];
      let M = (() => {
        class e {
          static #t = (this.ɵfac = function (o) {
            return new (o || e)();
          });
          static #e = (this.ɵmod = t.oAB({ type: e }));
          static #i = (this.ɵinj = t.cJS({
            imports: [c.Bz.forChild(u), c.Bz],
          }));
        }
        return e;
      })();
      var f = i(7375),
        p = i(9451);
      let v = (() => {
        class e {
          static #t = (this.ɵfac = function (o) {
            return new (o || e)();
          });
          static #e = (this.ɵmod = t.oAB({ type: e }));
          static #i = (this.ɵinj = t.cJS({
            imports: [r.ez, p.h, M, f.MainModule],
          }));
        }
        return e;
      })();
    },
  },
]);
