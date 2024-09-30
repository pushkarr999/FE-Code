"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [592],
  {
    5013: (x, b, o) => {
      o.d(b, { L: () => f });
      var m = o(8612),
        r = o(5879),
        d = o(4658),
        h = o(1896),
        a = o(6814),
        g = o(617),
        u = o(6311);
      function _(n, c) {
        1 & n && r._UZ(0, "mat-icon", 8);
      }
      function p(n, c) {
        if (1 & n) {
          const e = r.EpF();
          r.TgZ(0, "div", 9),
            r.NdJ("click", function () {
              const i = r.CHM(e).$implicit,
                l = r.oxw(2);
              return r.KtG(l.onClick(i));
            }),
            r.TgZ(1, "a", 10),
            r._uU(2),
            r.ALo(3, "slice"),
            r.qZA()();
        }
        if (2 & n) {
          const e = c.$implicit;
          r.xp6(2),
            r.Oqu(
              e.label && e.label.length > 25
                ? r.Dn7(3, 1, e.label, 0, 22) + "..."
                : e.label,
            );
        }
      }
      function C(n, c) {
        if (1 & n) {
          const e = r.EpF();
          r.TgZ(0, "span", 2)(1, "span", 2)(2, "a", 3),
            r.NdJ("click", function () {
              const i = r.CHM(e).$implicit,
                l = r.oxw();
              return r.KtG(l.onClick(i));
            }),
            r._uU(3),
            r.ALo(4, "slice"),
            r.qZA(),
            r.YNc(5, _, 1, 0, "mat-icon", 4),
            r.TgZ(6, "mat-menu", 5, 6),
            r.YNc(8, p, 4, 5, "div", 7),
            r.qZA()()();
        }
        if (2 & n) {
          const e = c.$implicit,
            t = c.index,
            s = r.MAs(7),
            i = r.oxw();
          r.xp6(2),
            r.Q6J(
              "ngClass",
              t === i.visibleCrumbs.length - 1
                ? "leadingCrumb"
                : "trailingCrumb",
            )("matMenuTriggerFor", "..." == e.label ? s : null),
            r.xp6(1),
            r.Oqu(
              e.label && e.label.length > 25
                ? r.Dn7(4, 5, e.label, 0, 22) + "..."
                : e.label,
            ),
            r.xp6(2),
            r.Q6J("ngIf", t != i.visibleCrumbs.length - 1),
            r.xp6(3),
            r.Q6J("ngForOf", i.hiddenCrumbs);
        }
      }
      const v = function (n) {
        return { "margin-inline": n };
      };
      let f = (() => {
        class n {
          constructor(e, t) {
            (this.commonService = e),
              (this.router = t),
              (this.currentUrl = this.router.url),
              (this.margin = 0),
              console.log("breadcrumb constructor");
          }
          ngOnInit() {
            if (
              ((this.breadcrumb = this.commonService.breadcrumb),
              (this.visibleCrumbs = this.commonService.visibleCrumb),
              (this.hiddenCrumbs = this.commonService.hiddenCrumb),
              console.log("breadcrumb init", this.breadcrumb),
              this.breadcrumb && 0 == this.breadcrumb.length)
            ) {
              const e = localStorage.getItem("lastElement");
              if (null != e) {
                let t = JSON.parse(e);
                this.visibleCrumbs.push(t);
              }
            }
            (this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1]),
              this.commonService.getBreadcrumbListener().subscribe((e) => {
                (this.breadcrumb = this.commonService.breadcrumb),
                  (this.visibleCrumbs = this.commonService.visibleCrumb),
                  (this.hiddenCrumbs = this.commonService.hiddenCrumb),
                  (this.lastCrumb =
                    this.breadcrumb[this.breadcrumb.length - 1]);
              }),
              this.commonService
                .getBreadCrumbMarginListener()
                .subscribe((e) => {
                  console.log("Margin Loaded", e),
                    setTimeout(() => {
                      this.margin = e;
                    }, 200);
                });
          }
          ngOnChanges(e) {
            console.log("changed...");
          }
          onClick(e) {
            if (
              (console.log("onclick...", this.lastCrumb, ">>>>", e),
              console.log(
                "current url:",
                e.url,
                !(0, m.JB)(this.lastCrumb.params, e.params),
              ),
              "..." != e.label &&
                (this.lastCrumb.url != e.url ||
                  !(0, m.JB)(this.lastCrumb.params, e.params)))
            ) {
              const t = e.url,
                s = this.commonService.getMagicMode();
              let i = e.params;
              s && (i = { ...i, magic: !0 }),
                this.router
                  .navigateByUrl("/loader", { skipLocationChange: !0 })
                  .then(() => {
                    this.router.navigate([t], { queryParams: i });
                  }),
                this.breadcrumb.push(e),
                this.commonService.setBreadcrumb(this.breadcrumb);
            }
          }
          static #r = (this.ɵfac = function (t) {
            return new (t || n)(r.Y36(d.v), r.Y36(h.F0));
          });
          static #e = (this.ɵcmp = r.Xpm({
            type: n,
            selectors: [["app-breadcrumb"]],
            features: [r.TTD],
            decls: 2,
            vars: 4,
            consts: [
              [1, "breadcrumb", 3, "ngStyle"],
              ["class", "crumbText", 4, "ngFor", "ngForOf"],
              [1, "crumbText"],
              [3, "ngClass", "matMenuTriggerFor", "click"],
              ["svgIcon", "frontArrow", 4, "ngIf"],
              [1, "matMenu"],
              ["menu", "matMenu"],
              ["class", "menuItem", 3, "click", 4, "ngFor", "ngForOf"],
              ["svgIcon", "frontArrow"],
              [1, "menuItem", 3, "click"],
              [1, "hiddenCrumbs"],
            ],
            template: function (t, s) {
              1 & t &&
                (r.TgZ(0, "div", 0), r.YNc(1, C, 9, 9, "span", 1), r.qZA()),
                2 & t &&
                  (r.Q6J("ngStyle", r.VKq(2, v, s.margin + "px")),
                  r.xp6(1),
                  r.Q6J("ngForOf", s.visibleCrumbs));
            },
            dependencies: [a.mk, a.sg, a.O5, a.PC, g.Hw, u.VK, u.p6, a.OU],
            styles: [
              ".breadcrumb{display:flex;background-color:#fff;padding-left:24px}.crumbText{display:flex;align-items:center;height:2rem}.leadingCrumb{color:var(--primary-color);font-weight:500;font-size:.75rem;line-height:.975rem}.trailingCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem}.trailingCrumb:hover{text-decoration:underline;cursor:pointer}.hiddenCrumbs{margin-left:.5rem;display:block;color:var(--text-body-6-color);font-weight:400;font-size:.75rem;line-height:.975rem}.matMenu{max-height:14rem!important;width:15rem;overflow:scroll;border-radius:.25rem;box-shadow:0 0 4px #00000040}.menuItem{height:2rem;display:flex;align-items:center}.menuItem:hover{background-color:var(--table-row-hover);cursor:pointer}.menuItem:active{background-color:var(--table-row-active)}::-webkit-scrollbar{width:4px;flex-shrink:0}::-webkit-scrollbar-track{background:white;width:.5rem;border-radius:8px}::-webkit-scrollbar-thumb{border-right:4px white transparent;background-clip:padding-box;background:var(--text-body-5-color);border-radius:12px}\n",
            ],
            encapsulation: 2,
          }));
        }
        return n;
      })();
    },
  },
]);
