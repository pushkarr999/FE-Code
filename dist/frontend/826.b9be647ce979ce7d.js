"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [826],
  {
    2826: (y, a, i) => {
      (i.r(a), i.d(a, { SearchViewModule: () => v }));
      var r = i(6814),
        o = i(1896),
        e = i(5879),
        d = i(4658),
        l = i(7462),
        h = i(2939),
        g = i(8290);
      function m(t, C) {
        if ((1 & t && e._UZ(0, "app-filter", 2), 2 & t)) {
          const s = e.oxw();
          e.Q6J("isMagicModeEnabled", s.isMagicModeEnabled);
        }
      }
      const M = [
        {
          path: "",
          component: (() => {
            class t {
              constructor(s, c, n, S, b) {
                ((this.commonService = s),
                  (this.backendService = c),
                  (this.snackBar = n),
                  (this.activatedRoute = S),
                  (this.route = b),
                  (this.isMagicModeEnabled = !1),
                  (this.viewMapId = ""));
              }
              ngOnInit() {
                ((this.isMagicModeEnabled = !(
                  !this.route.url.includes("magic=true") ||
                  1 != this.commonService.getMagicModeAccess()
                )),
                  (this.magicModeToggleSubscription = this.commonService
                    .getMagicModeToggle()
                    .subscribe((s) => {
                      "boolean" == typeof s.isMagicEnabled &&
                        (this.isMagicModeEnabled = s.isMagicEnabled);
                    })));
              }
              ngOnDestroy() {
                (this.commonService.setSelectedElementKey({
                  key: "",
                  grid: "",
                  gridKey: "",
                }),
                  this.magicModeToggleSubscription &&
                    this.magicModeToggleSubscription.unsubscribe());
              }
              static #e = (this.ɵfac = function (c) {
                return new (c || t)(
                  e.Y36(d.v),
                  e.Y36(l.v),
                  e.Y36(h.ux),
                  e.Y36(o.gz),
                  e.Y36(o.F0),
                );
              });
              static #t = (this.ɵcmp = e.Xpm({
                type: t,
                selectors: [["app-search-view-component"]],
                decls: 2,
                vars: 1,
                consts: [
                  [1, "search-magic"],
                  [3, "isMagicModeEnabled", 4, "ngIf"],
                  [3, "isMagicModeEnabled"],
                ],
                template: function (c, n) {
                  (1 & c &&
                    (e.TgZ(0, "div", 0),
                    e.YNc(1, m, 1, 1, "app-filter", 1),
                    e.qZA()),
                    2 & c && (e.xp6(1), e.Q6J("ngIf", n.isMagicModeEnabled)));
                },
                dependencies: [r.O5, g.z],
                styles: [
                  ".search-magic[_ngcontent-%COMP%]{width:100%;height:100%}",
                ],
              }));
            }
            return t;
          })(),
        },
      ];
      let u = (() => {
        class t {
          static #e = (this.ɵfac = function (c) {
            return new (c || t)();
          });
          static #t = (this.ɵmod = e.oAB({ type: t }));
          static #i = (this.ɵinj = e.cJS({
            imports: [o.Bz.forChild(M), o.Bz],
          }));
        }
        return t;
      })();
      var f = i(2170),
        p = i(5533);
      let v = (() => {
        class t {
          static #e = (this.ɵfac = function (c) {
            return new (c || t)();
          });
          static #t = (this.ɵmod = e.oAB({ type: t }));
          static #i = (this.ɵinj = e.cJS({
            imports: [r.ez, p.h, u, f.MainModule],
          }));
        }
        return t;
      })();
    },
  },
]);
