"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [46],
  {
    5046: (d, r, o) => {
      o.r(r), o.d(r, { FlowViewModule: () => m });
      var l = o(6814),
        c = o(1896),
        e = o(5879),
        h = o(6593),
        a = o(4658);
      function w(t, p) {
        if ((1 & t && e._UZ(0, "iframe", 1), 2 & t)) {
          const s = e.oxw();
          e.Q6J("src", s.url, e.uOi);
        }
      }
      const f = [
        {
          path: "",
          component: (() => {
            class t {
              constructor(s, i, n) {
                (this.sanitizer = s),
                  (this.commonService = i),
                  (this.cdr = n),
                  (this.url = ""),
                  (this.flowId = ""),
                  (this.baseUrl = "https://uatworkflow.eazyiot.in:1880/#flow/");
              }
              sanitizeUrl(s) {
                return this.sanitizer.bypassSecurityTrustResourceUrl(s);
              }
              ngOnInit() {
                const s = this.commonService.getWorkflowToken();
                (this.baseUrl = `https://uatworkflow.eazyiot.in:1880?access_token=${s}&expires_in=604800&token_type=Bearer/#flow/`),
                  (this.triggerFlowChanged = this.commonService
                    .getTriggerFlowChange()
                    .subscribe((i) => {
                      i &&
                        i.length > 0 &&
                        (console.log("Received flowId:", i, this.baseUrl),
                        (this.flowId = i),
                        document.getElementById("iFrame"),
                        (this.url = ""),
                        setTimeout(() => {
                          this.url = this.sanitizeUrl(
                            this.baseUrl + this.flowId,
                          );
                        }, 100),
                        console.log("Updated URL:", this.url),
                        this.cdr.detectChanges());
                    }));
              }
              ngOnDestroy() {
                this.triggerFlowChanged &&
                  this.triggerFlowChanged.unsubscribe();
              }
              static #t = (this.ɵfac = function (i) {
                return new (i || t)(e.Y36(h.H7), e.Y36(a.v), e.Y36(e.sBO));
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
                template: function (i, n) {
                  1 & i && e.YNc(0, w, 1, 1, "iframe", 0),
                    2 & i && e.Q6J("ngIf", "" != n.flowId && "" !== n.url);
                },
                dependencies: [l.O5],
              }));
            }
            return t;
          })(),
        },
      ];
      let u = (() => {
          class t {
            static #t = (this.ɵfac = function (i) {
              return new (i || t)();
            });
            static #e = (this.ɵmod = e.oAB({ type: t }));
            static #i = (this.ɵinj = e.cJS({
              imports: [c.Bz.forChild(f), c.Bz],
            }));
          }
          return t;
        })(),
        m = (() => {
          class t {
            static #t = (this.ɵfac = function (i) {
              return new (i || t)();
            });
            static #e = (this.ɵmod = e.oAB({ type: t }));
            static #i = (this.ɵinj = e.cJS({ imports: [l.ez, u] }));
          }
          return t;
        })();
    },
  },
]);
