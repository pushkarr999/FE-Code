"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [826],
  {
    2826: (E, a, e) => {
      e.r(a), e.d(a, { SearchViewModule: () => v });
      var r = e(6814),
        s = e(1896),
        t = e(5879),
        d = e(4658),
        l = e(7462),
        h = e(2939),
        m = e(8290);
      function g(i, C) {
        if ((1 & i && t._UZ(0, "app-filter", 2), 2 & i)) {
          const n = t.oxw();
          t.Q6J("isMagicModeEnabled", n.isMagicModeEnabled);
        }
      }
      const u = [
        {
          path: "",
          component: (() => {
            class i {
              constructor(n, o, c, S, b) {
                (this.commonService = n),
                  (this.backendService = o),
                  (this.snackBar = c),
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
                this.magicModeToggleSubscription &&
                  this.magicModeToggleSubscription.unsubscribe();
              }
              static #t = (this.ɵfac = function (o) {
                return new (o || i)(
                  t.Y36(d.v),
                  t.Y36(l.v),
                  t.Y36(h.ux),
                  t.Y36(s.gz),
                  t.Y36(s.F0),
                );
              });
              static #i = (this.ɵcmp = t.Xpm({
                type: i,
                selectors: [["app-search-view-component"]],
                decls: 2,
                vars: 1,
                consts: [
                  [1, "search-magic"],
                  [3, "isMagicModeEnabled", 4, "ngIf"],
                  [3, "isMagicModeEnabled"],
                ],
                template: function (o, c) {
                  1 & o &&
                    (t.TgZ(0, "div", 0),
                    t.YNc(1, g, 1, 1, "app-filter", 1),
                    t.qZA()),
                    2 & o && (t.xp6(1), t.Q6J("ngIf", c.isMagicModeEnabled));
                },
                dependencies: [r.O5, m.z],
                styles: [".search-magic[_ngcontent-%COMP%]{margin:10% 20%}"],
              }));
            }
            return i;
          })(),
        },
      ];
      let M = (() => {
        class i {
          static #t = (this.ɵfac = function (o) {
            return new (o || i)();
          });
          static #i = (this.ɵmod = t.oAB({ type: i }));
          static #e = (this.ɵinj = t.cJS({
            imports: [s.Bz.forChild(u), s.Bz],
          }));
        }
        return i;
      })();
      var f = e(3421),
        p = e(5253);
      let v = (() => {
        class i {
          static #t = (this.ɵfac = function (o) {
            return new (o || i)();
          });
          static #i = (this.ɵmod = t.oAB({ type: i }));
          static #e = (this.ɵinj = t.cJS({
            imports: [r.ez, p.h, M, f.MainModule],
          }));
        }
        return i;
      })();
    },
  },
]);
