"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [46],
  {
    5046: (f, r, s) => {
      s.r(r), s.d(r, { FlowViewModule: () => u });
      var c = s(6814),
        l = s(1896),
        o = s(5879),
        a = s(6593),
        h = s(4658);
      function w(t, g) {
        if ((1 & t && o._UZ(0, "iframe", 1), 2 & t)) {
          const i = o.oxw();
          o.Q6J("src", i.url, o.uOi);
        }
      }
      const m = [
        {
          path: "",
          component: (() => {
            class t {
              constructor(i, e, n) {
                (this.sanitizer = i),
                  (this.commonService = e),
                  (this.cdr = n),
                  (this.url = ""),
                  (this.flowId = ""),
                  (this.baseUrl =
                    window.location.protocol +
                    "//" +
                    window.location.hostname +
                    ":1880/#flow/");
              }
              sanitizeUrl(i) {
                return this.sanitizer.bypassSecurityTrustResourceUrl(i);
              }
              ngOnInit() {
                const i = this.commonService.getWorkflowToken();
                (this.baseUrl = `${
                  "http:" == window.location.protocol
                    ? "https:"
                    : window.location.protocol
                }//${
                  "localhost" == window.location.hostname
                    ? "uatapp.eazyiot.in"
                    : window.location.hostname
                }:1880?access_token=${i}&expires_in=604800&token_type=Bearer/#flow/`),
                  (this.triggerFlowChanged = this.commonService
                    .getTriggerFlowChange()
                    .subscribe((e) => {
                      e &&
                        e.length > 0 &&
                        (console.log("Received flowId:", e, this.baseUrl),
                        (this.flowId = e),
                        document.getElementById("iFrame"),
                        (this.url = ""),
                        setTimeout(() => {
                          this.url = this.sanitizeUrl(
                            this.baseUrl + this.flowId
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
              static #t = (this.ɵfac = function (e) {
                return new (e || t)(o.Y36(a.H7), o.Y36(h.v), o.Y36(o.sBO));
              });
              static #o = (this.ɵcmp = o.Xpm({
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
                template: function (e, n) {
                  1 & e && o.YNc(0, w, 1, 1, "iframe", 0),
                    2 & e && o.Q6J("ngIf", "" != n.flowId && "" !== n.url);
                },
                dependencies: [c.O5],
              }));
            }
            return t;
          })(),
        },
      ];
      let d = (() => {
          class t {
            static #t = (this.ɵfac = function (e) {
              return new (e || t)();
            });
            static #o = (this.ɵmod = o.oAB({ type: t }));
            static #e = (this.ɵinj = o.cJS({
              imports: [l.Bz.forChild(m), l.Bz],
            }));
          }
          return t;
        })(),
        u = (() => {
          class t {
            static #t = (this.ɵfac = function (e) {
              return new (e || t)();
            });
            static #o = (this.ɵmod = o.oAB({ type: t }));
            static #e = (this.ɵinj = o.cJS({ imports: [c.ez, d] }));
          }
          return t;
        })();
    },
  },
]);
