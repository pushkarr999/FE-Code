"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [826],
  {
    2826: (y, a, n) => {
      n.r(a), n.d(a, { SearchViewModule: () => v });
      var r = n(6814),
        s = n(1896),
        t = n(5879),
        d = n(4658),
        l = n(7462),
        h = n(2939),
        m = n(5831);
      function u(i, C) {
        if ((1 & i && t._UZ(0, "app-filter", 2), 2 & i)) {
          const e = t.oxw();
          t.Q6J("isMagicModeEnabled", e.isMagicModeEnabled);
        }
      }
      const g = [
        {
          path: "",
          component: (() => {
            class i {
              constructor(e, o, c, b, S) {
                (this.commonService = e),
                  (this.backendService = o),
                  (this.snackBar = c),
                  (this.activatedRoute = b),
                  (this.route = S),
                  (this.isMagicModeEnabled = !1),
                  (this.viewMapId = "");
              }
              ngOnInit() {
                this.route.url.includes("magic=true") &&
                  (this.isMagicModeEnabled = !0),
                  this.activatedRoute.queryParams.subscribe((e) => {}),
                  (this.magicModeToggleSubscription = this.commonService
                    .getMagicModeToggle()
                    .subscribe((e) => {
                      "boolean" == typeof e.isMagicEnabled &&
                        (this.isMagicModeEnabled = e.isMagicEnabled);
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
                    t.YNc(1, u, 1, 1, "app-filter", 1),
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
            imports: [s.Bz.forChild(g), s.Bz],
          }));
        }
        return i;
      })();
      var f = n(6372),
        p = n(5253);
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
