"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [46],
  {
    5046: (d, r, o) => {
      o.r(r), o.d(r, { FlowViewModule: () => w });
      var c = o(6814),
        l = o(1896),
        e = o(5879),
        h = o(6593),
        a = o(4658);
      function u(t, p) {
        if ((1 & t && e._UZ(0, "iframe", 1), 2 & t)) {
          const i = e.oxw();
          e.Q6J("src", i.url, e.uOi);
        }
      }
      const m = [
        {
          path: "",
          component: (() => {
            class t {
              constructor(i, s, n) {
                (this.sanitizer = i),
                  (this.commonService = s),
                  (this.cdr = n),
                  (this.url = ""),
                  (this.flowId = ""),
                  (this.baseUrl = "https://uatworkflow.eazyiot.in:1880/#flow/");
              }
              sanitizeUrl(i) {
                return this.sanitizer.bypassSecurityTrustResourceUrl(i);
              }
              ngOnInit() {
                this.triggerFlowChanged = this.commonService
                  .getTriggerFlowChange()
                  .subscribe((i) => {
                    i &&
                      i.length > 0 &&
                      (console.log("Received flowId:", i),
                      (this.flowId = i),
                      document.getElementById("iFrame"),
                      (this.url = ""),
                      setTimeout(() => {
                        this.url = this.sanitizeUrl(this.baseUrl + this.flowId);
                      }, 100),
                      console.log("Updated URL:", this.url),
                      this.cdr.detectChanges());
                  });
              }
              ngOnDestroy() {
                this.triggerFlowChanged &&
                  this.triggerFlowChanged.unsubscribe();
              }
              static #t = (this.ɵfac = function (s) {
                return new (s || t)(e.Y36(h.H7), e.Y36(a.v), e.Y36(e.sBO));
              });
              static #e = (this.ɵcmp = e.Xpm({
                type: t,
                selectors: [["app-flow-view"]],
                decls: 1,
                vars: 1,
                consts: [
                  [
                    "id",
                    "iFrame",
                    "style",
                    "width: 100%; height: calc(100% - 14%)",
                    3,
                    "src",
                    4,
                    "ngIf",
                  ],
                  [
                    "id",
                    "iFrame",
                    2,
                    "width",
                    "100%",
                    "height",
                    "calc(100% - 14%)",
                    3,
                    "src",
                  ],
                ],
                template: function (s, n) {
                  1 & s && e.YNc(0, u, 1, 1, "iframe", 0),
                    2 & s && e.Q6J("ngIf", "" != n.flowId && "" !== n.url);
                },
                dependencies: [c.O5],
              }));
            }
            return t;
          })(),
        },
      ];
      let f = (() => {
          class t {
            static #t = (this.ɵfac = function (s) {
              return new (s || t)();
            });
            static #e = (this.ɵmod = e.oAB({ type: t }));
            static #i = (this.ɵinj = e.cJS({
              imports: [l.Bz.forChild(m), l.Bz],
            }));
          }
          return t;
        })(),
        w = (() => {
          class t {
            static #t = (this.ɵfac = function (s) {
              return new (s || t)();
            });
            static #e = (this.ɵmod = e.oAB({ type: t }));
            static #i = (this.ɵinj = e.cJS({ imports: [c.ez, f] }));
          }
          return t;
        })();
    },
  },
]);
