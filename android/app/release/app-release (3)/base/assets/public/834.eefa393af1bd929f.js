"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [834],
  {
    5209: (T, u, s) => {
      s.d(u, { K: () => w });
      var e = s(5879),
        h = s(1896),
        t = s(4658),
        g = s(6814),
        _ = s(9206),
        f = s(417),
        v = s(4894),
        p = s(7184),
        x = s(8290);
      function b(c, l) {
        if (
          (1 & c &&
            (e.ynx(0),
            e.TgZ(1, "div", 3)(2, "div", 4),
            e._UZ(3, "app-label-text", 5),
            e.qZA(),
            e.TgZ(4, "div", 6),
            e._UZ(5, "app-button", 7)(6, "app-button", 8),
            e.qZA()(),
            e.TgZ(7, "div", 9)(8, "div", 10),
            e._UZ(9, "app-filter", 11),
            e.qZA(),
            e.TgZ(10, "div", 6),
            e._UZ(11, "app-paginator", 12),
            e.qZA()(),
            e.BQk()),
          2 & c)
        ) {
          const r = e.oxw();
          e.xp6(3),
            e.Q6J("showToolTip", !0)("item", r.titleField)("isUiView", !0),
            e.xp6(2),
            e.Q6J("inHeader", !0)("element", r.actionButton),
            e.xp6(1),
            e.Q6J("inHeader", !0)("element", r.addButton),
            e.xp6(3),
            e.Q6J("element", r.searchBoxField)("policy", r.searchBoxField)(
              "sourceFieldView",
              r.sourceFieldView
            ),
            e.xp6(2),
            e.Q6J("element", r.paginatorField);
        }
      }
      function E(c, l) {
        if ((1 & c && e._UZ(0, "app-button", 8), 2 & c)) {
          const r = e.oxw(2);
          e.Q6J("inHeader", !0)("element", r.saveButton);
        }
      }
      function C(c, l) {
        if (
          (1 & c &&
            (e.ynx(0),
            e.TgZ(1, "div", 3)(2, "div", 4),
            e._UZ(3, "app-label-text", 5),
            e.qZA(),
            e.TgZ(4, "div", 6),
            e._UZ(5, "app-button", 8)(6, "app-button", 8),
            e.YNc(7, E, 1, 2, "app-button", 13),
            e.qZA()(),
            e.BQk()),
          2 & c)
        ) {
          const r = e.oxw();
          e.xp6(3),
            e.Q6J("showToolTip", !0)("item", r.titleField)("isUiView", !0),
            e.xp6(2),
            e.Q6J("inHeader", !0)("element", r.goToDetailPage),
            e.xp6(1),
            e.Q6J("inHeader", !0)("element", r.secondaryButton),
            e.xp6(1),
            e.Q6J(
              "ngIf",
              r.saveButton &&
                r.saveButton[1240] &&
                (null == r.saveButton[1240]
                  ? null
                  : r.saveButton[1240].isVisible)
            );
        }
      }
      function y(c, l) {
        if ((1 & c && e._UZ(0, "app-button", 8), 2 & c)) {
          const r = e.oxw(2);
          e.Q6J("inHeader", !0)("element", r.saveButton);
        }
      }
      function I(c, l) {
        if (
          (1 & c &&
            (e.ynx(0),
            e.TgZ(1, "div", 3)(2, "div", 4),
            e._UZ(3, "app-label-text", 5),
            e.qZA(),
            e.TgZ(4, "div", 6),
            e._UZ(5, "app-button", 14),
            e.YNc(6, y, 1, 2, "app-button", 13),
            e._UZ(7, "app-toggle", 15),
            e.qZA()(),
            e.BQk()),
          2 & c)
        ) {
          const r = e.oxw();
          e.xp6(3),
            e.Q6J("showToolTip", !0)("item", r.titleField)("isUiView", !0),
            e.xp6(2),
            e.Q6J("inHeader", !0)("hideInVertical", !0)("element", r.addButton),
            e.xp6(1),
            e.Q6J(
              "ngIf",
              r.saveButton &&
                r.saveButton[1240] &&
                (null == r.saveButton[1240]
                  ? null
                  : r.saveButton[1240].isVisible)
            ),
            e.xp6(1),
            e.Q6J("inHeader", !0)("showToolTip", !0)("hideInVertical", !0)(
              "element",
              r.toggleButton
            );
        }
      }
      let w = (() => {
        class c {
          constructor(r, i) {
            (this.activatedRoute = r),
              (this.commonService = i),
              (this.gridsterPolicy = {}),
              (this.titleField = {}),
              (this.addButton = {}),
              (this.actionButton = {}),
              (this.toggleButton = {}),
              (this.saveButton = {}),
              (this.secondaryButton = {}),
              (this.goToDetailPage = {}),
              (this.searchBoxField = { page_type: "" }),
              (this.paginatorField = {});
          }
          ngOnInit() {
            this.activatedRouteSubscription =
              this.activatedRoute.queryParams.subscribe((r) => {
                null != r.collection &&
                  ((this.collection = r.collection),
                  this.makeElements(),
                  console.log(" $UiViewComponent ", this.gridsterPolicy));
              });
          }
          ngOnChanges(r) {
            this.makeElements();
          }
          makeElements() {
            const i = this.commonService
                .getNavbarFieldsData()
                .find((m) => m.key == this.collection),
              n = i?.name,
              a = Object.keys(this.gridsterPolicy),
              d = ["devicetypes", "widgettypes", "reporttypes"];
            a.forEach((m) => {
              let o = this.gridsterPolicy[m];
              if (
                (console.log("$UIVIEWCOMPONENT ", o.key),
                "textTitle" == o.key || "name" == o.key)
              )
                (o.name = n), (o[1240].name = n), (this.titleField = o);
              else if (o.key?.includes("searchBox")) this.searchBoxField = o;
              else if (o.key?.includes("paginator")) this.paginatorField = o;
              else if (o.key?.includes("add")) this.addButton = o;
              else if (o.key?.includes("actionButton")) this.actionButton = o;
              else if ("toggleEditMode" == o.key) this.toggleButton = o;
              else if ("saveDashboard" == o.key || "save" == o.key)
                this.saveButton = o;
              else if ("changePassword" == o.key) {
                const B = this.activatedRoute.snapshot.queryParams,
                  P = this.commonService.getUserCredentials();
                console.log("changePassword ", B, P),
                  (this.secondaryButton = o),
                  (this.secondaryButton[1240].isVisible =
                    B.resourceId == P.userId);
              } else
                "export" == o.key ||
                ("fetch" == o.key && n && d?.includes(i?.key)) ||
                "publishAsset" == o.key
                  ? (this.secondaryButton = o)
                  : "navigatetoDetail" == o.key && (this.goToDetailPage = o);
              this.gridsterPolicy[m] = o;
            }),
              console.log(
                "$UiViewComponent ",
                this.gridsterPolicy,
                this.saveButton,
                n,
                i
              );
          }
          static #e = (this.ɵfac = function (i) {
            return new (i || c)(e.Y36(h.gz), e.Y36(t.v));
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: c,
            selectors: [["app-ui-view"]],
            inputs: {
              gridsterPolicy: "gridsterPolicy",
              sourceFieldView: "sourceFieldView",
              gridTemplate: "gridTemplate",
              viewType: "viewType",
            },
            features: [e.TTD],
            decls: 5,
            vars: 3,
            consts: [
              [1, "uiViewComponent"],
              [1, "uiViewGrid"],
              [4, "ngIf"],
              [1, "firstRow", "row"],
              [1, "firstHalf"],
              [3, "showToolTip", "item", "isUiView"],
              [1, "secondHalf"],
              [2, "grid-area", "actionButton", 3, "inHeader", "element"],
              [3, "inHeader", "element"],
              [1, "secondRow", "row"],
              [1, "firstHalf", 2, "width", "672px"],
              [
                1,
                "filterHeight",
                2,
                "margin-left",
                "1.5rem",
                3,
                "element",
                "policy",
                "sourceFieldView",
              ],
              [3, "element"],
              [3, "inHeader", "element", 4, "ngIf"],
              [3, "inHeader", "hideInVertical", "element"],
              [3, "inHeader", "showToolTip", "hideInVertical", "element"],
            ],
            template: function (i, n) {
              1 & i &&
                (e.TgZ(0, "div", 0)(1, "div", 1),
                e.YNc(2, b, 12, 11, "ng-container", 2),
                e.YNc(3, C, 8, 8, "ng-container", 2),
                e.YNc(4, I, 8, 11, "ng-container", 2),
                e.qZA()()),
                2 & i &&
                  (e.xp6(2),
                  e.Q6J("ngIf", 1 == n.viewType),
                  e.xp6(1),
                  e.Q6J("ngIf", 2 == n.viewType),
                  e.xp6(1),
                  e.Q6J("ngIf", 4 == n.viewType));
            },
            dependencies: [g.O5, _.r, f.p, v.J, p.n, x.z],
            styles: [
              ".uiViewComponent[_ngcontent-%COMP%]   .uiViewGrid[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]{height:2rem;display:flex;width:100%;justify-content:space-between}.uiViewComponent[_ngcontent-%COMP%]   .uiViewGrid[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]   .secondHalf[_ngcontent-%COMP%]{display:flex}.uiViewComponent[_ngcontent-%COMP%]   .uiViewGrid[_ngcontent-%COMP%]   .firstRow[_ngcontent-%COMP%]   .secondHalf[_ngcontent-%COMP%]{margin-right:1.75rem}.uiViewComponent[_ngcontent-%COMP%]   .uiViewGrid[_ngcontent-%COMP%]   .secondRow[_ngcontent-%COMP%]   .secondHalf[_ngcontent-%COMP%]{margin-right:18px}",
            ],
          }));
        }
        return c;
      })();
    },
    5013: (T, u, s) => {
      s.d(u, { L: () => c });
      var e = s(8612),
        h = s(5918),
        t = s(5879),
        g = s(9347),
        _ = s(4658),
        f = s(1896),
        v = s(2939),
        p = s(6814),
        x = s(617),
        b = s(6311);
      function E(l, r) {
        if ((1 & l && t._UZ(0, "mat-icon", 9), 2 & l)) {
          const i = t.oxw(),
            n = i.$implicit,
            a = i.index,
            d = t.oxw();
          t.Q6J("svgIcon", d.getIcon(n, a));
        }
      }
      function C(l, r) {
        if ((1 & l && t._UZ(0, "mat-icon", 10), 2 & l)) {
          const i = t.oxw().index,
            n = t.oxw();
          t.Q6J(
            "ngClass",
            i === n.visibleCrumbs.length - 2 ? "frontArrowActive" : ""
          );
        }
      }
      function y(l, r) {
        if (1 & l) {
          const i = t.EpF();
          t.TgZ(0, "div", 11),
            t.NdJ("click", function () {
              const a = t.CHM(i),
                d = a.$implicit,
                m = a.index,
                o = t.oxw(2);
              return t.KtG(o.onClick(d, m, "hidden"));
            }),
            t._UZ(1, "mat-icon", 9),
            t.TgZ(2, "a", 12),
            t._uU(3),
            t.ALo(4, "slice"),
            t.qZA()();
        }
        if (2 & l) {
          const i = r.$implicit,
            n = t.oxw(2);
          t.xp6(1),
            t.Q6J("svgIcon", n.getIcon(i, 0)),
            t.xp6(2),
            t.Oqu(
              i.name && i.name.length > 25
                ? t.Dn7(4, 2, i.name, 0, 22) + "..."
                : i.name
            );
        }
      }
      function I(l, r) {
        if (1 & l) {
          const i = t.EpF();
          t.TgZ(0, "span", 2)(1, "span", 2),
            t.YNc(2, E, 1, 1, "mat-icon", 3),
            t.TgZ(3, "a", 4),
            t.NdJ("click", function () {
              const a = t.CHM(i),
                d = a.$implicit,
                m = a.index,
                o = t.oxw();
              return t.KtG(o.onClick(d, m, "visible"));
            }),
            t._uU(4),
            t.ALo(5, "slice"),
            t.qZA(),
            t.YNc(6, C, 1, 1, "mat-icon", 5),
            t.TgZ(7, "mat-menu", 6, 7),
            t.YNc(9, y, 5, 6, "div", 8),
            t.qZA()()();
        }
        if (2 & l) {
          const i = r.$implicit,
            n = r.index,
            a = t.MAs(8),
            d = t.oxw();
          t.xp6(2),
            t.Q6J("ngIf", "..." != i.name && "" != i.url),
            t.xp6(1),
            t.Q6J(
              "ngClass",
              n === d.visibleCrumbs.length - 1
                ? "leadingCrumb"
                : "" != i.url
                ? "trailingCrumb"
                : "accordionCrumb"
            )("matMenuTriggerFor", "..." == i.name ? a : null),
            t.xp6(1),
            t.Oqu(
              i.name && i.name.length > 25
                ? t.Dn7(5, 6, i.name, 0, 22) + "..."
                : i.name
            ),
            t.xp6(2),
            t.Q6J("ngIf", n != d.visibleCrumbs.length - 1),
            t.xp6(3),
            t.Q6J("ngForOf", d.hiddenCrumbs);
        }
      }
      const w = function (l) {
        return { "margin-inline": l };
      };
      let c = (() => {
        class l {
          constructor(i, n, a, d) {
            (this.dialog = i),
              (this.commonService = n),
              (this.router = a),
              (this.snackBar = d),
              (this.currentUrl = this.router.url),
              (this.margin = 0);
          }
          ngOnDestroy() {
            this.breadCrumbSubscription &&
              this.breadCrumbSubscription.unsubscribe(),
              this.breadCrumbMarginSubscription &&
                this.breadCrumbMarginSubscription.unsubscribe();
          }
          ngOnInit() {
            if (
              ((this.breadcrumb = this.commonService.breadcrumb),
              (this.visibleCrumbs = this.commonService.visibleCrumb),
              (this.hiddenCrumbs = this.commonService.hiddenCrumb),
              (this.poppedItems = this.commonService.poppedItem),
              this.breadcrumb && 0 == this.breadcrumb.length)
            ) {
              let i = sessionStorage.getItem("lastBreadcrumb");
              if (this.poppedItems && 0 == this.poppedItems.length) {
                let n = sessionStorage.getItem("poppedItem");
                if (null != n) {
                  let a = JSON.parse(n);
                  this.poppedItems = a;
                }
              }
              if (null != i) {
                let n = JSON.parse(i);
                (this.breadcrumb = n),
                  this.commonService.setBreadcrumb(
                    this.breadcrumb,
                    this.poppedItems
                  ),
                  (this.breadcrumb = this.commonService.breadcrumb),
                  (this.visibleCrumbs = this.commonService.visibleCrumb),
                  (this.hiddenCrumbs = this.commonService.hiddenCrumb),
                  (this.poppedItems = this.commonService.poppedItem),
                  (this.lastCrumb =
                    this.breadcrumb[this.breadcrumb.length - 1]);
              }
            }
            if (
              ((this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1]),
              (this.breadCrumbSubscription = this.commonService
                .getBreadcrumbListener()
                .subscribe((i) => {
                  (this.breadcrumb = this.commonService.breadcrumb),
                    (this.visibleCrumbs = this.commonService.visibleCrumb),
                    (this.hiddenCrumbs = this.commonService.hiddenCrumb),
                    (this.poppedItems = this.commonService.poppedItem),
                    (this.lastCrumb =
                      this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.wholeBreadcrumb = this.commonService.wholeBreadcrumb);
                })),
              (this.breadCrumbMarginSubscription = this.commonService
                .getBreadCrumbMarginListener()
                .subscribe((i) => {
                  setTimeout(() => {
                    this.margin = i;
                  }, 200);
                })),
              (0, e.kT)(
                this.currentUrl,
                this.breadcrumb[this.breadcrumb.length - 2]
              ) &&
                structuredClone(this.poppedItems) &&
                (this.poppedItems.push(
                  this.breadcrumb[this.breadcrumb.length - 1]
                ),
                (this.breadcrumb = this.breadcrumb.slice(
                  0,
                  this.breadcrumb.length - 1
                )),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems
                )),
              this.poppedItems &&
                this.poppedItems.length > 0 &&
                (0, e.kT)(
                  this.currentUrl,
                  this.poppedItems[this.poppedItems.length - 1]
                ) &&
                ((this.poppedItems = this.poppedItems.slice(
                  0,
                  this.poppedItems.length - 1
                )),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems
                )),
              2 == this.breadcrumb.length)
            ) {
              const i = this.breadcrumb[0],
                n = this.breadcrumb[1];
              i &&
                n &&
                i.params.tabId !== n.params.tabId &&
                ((this.breadcrumb = this.breadcrumb.slice(1)),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems
                ));
            }
          }
          ngOnChanges(i) {}
          getIcon(i, n) {
            let a = "";
            return (
              "list" == i.url && (a = "listBreadcrumb"),
              "list" == i.url &&
                n === this.visibleCrumbs.length - 1 &&
                (a = "listBreadcrumbBlue"),
              "detail" == i.url && (a = "detailBreadcrumb"),
              "detail" == i.url &&
                n === this.visibleCrumbs.length - 1 &&
                (a = "detailBreadcrumbBlue"),
              "graphical" == i.url && (a = "canvasBreadcrumb"),
              "graphical" == i.url &&
                n === this.visibleCrumbs.length - 1 &&
                (a = "canvasBreadcrumbBlue"),
              a
            );
          }
          onClick(i, n, a) {
            if (
              "..." != i.name &&
              (this.lastCrumb.url != i.url ||
                !(0, e.JB)(this.lastCrumb.params, i.params))
            ) {
              const d = i.url,
                m = this.commonService.getMagicMode();
              let o = i.params;
              m && (o = { ...o, magic: !0 }),
                this.commonService.getDashboardChanged()
                  ? this.dialog
                      .open(h.e, { height: "10rem", width: "25rem" })
                      .afterClosed()
                      .subscribe((k) => {
                        this.commonService.setDashboardChanged(!1);
                      })
                  : (this.router
                      .navigateByUrl("/loader", { skipLocationChange: !0 })
                      .then(() => {
                        this.router.navigate([d], { queryParams: o });
                      }),
                    "visible" == a
                      ? (this.breadcrumb = this.breadcrumb.slice(
                          0,
                          this.hiddenCrumbs.length + n + 1
                        ))
                      : "hidden" == a &&
                        (this.breadcrumb = this.breadcrumb.slice(0, n + 2)),
                    this.commonService.setBreadcrumb(this.breadcrumb));
            }
          }
          static #e = (this.ɵfac = function (n) {
            return new (n || l)(
              t.Y36(g.uw),
              t.Y36(_.v),
              t.Y36(f.F0),
              t.Y36(v.ux)
            );
          });
          static #t = (this.ɵcmp = t.Xpm({
            type: l,
            selectors: [["app-breadcrumb"]],
            features: [t.TTD],
            decls: 2,
            vars: 4,
            consts: [
              [1, "breadcrumb", 3, "ngStyle"],
              ["class", "crumbText", 4, "ngFor", "ngForOf"],
              [1, "crumbText"],
              ["class", "breadcrumbIcon", 3, "svgIcon", 4, "ngIf"],
              [3, "ngClass", "matMenuTriggerFor", "click"],
              [
                "class",
                "frontArrow",
                "svgIcon",
                "frontArrowB",
                3,
                "ngClass",
                4,
                "ngIf",
              ],
              [1, "matMenu"],
              ["menu", "matMenu"],
              ["class", "menuItem", 3, "click", 4, "ngFor", "ngForOf"],
              [1, "breadcrumbIcon", 3, "svgIcon"],
              ["svgIcon", "frontArrowB", 1, "frontArrow", 3, "ngClass"],
              [1, "menuItem", 3, "click"],
              [1, "hiddenCrumbs"],
            ],
            template: function (n, a) {
              1 & n &&
                (t.TgZ(0, "div", 0), t.YNc(1, I, 10, 10, "span", 1), t.qZA()),
                2 & n &&
                  (t.Q6J("ngStyle", t.VKq(2, w, a.margin + "px")),
                  t.xp6(1),
                  t.Q6J("ngForOf", a.visibleCrumbs));
            },
            dependencies: [p.mk, p.sg, p.O5, p.PC, x.Hw, b.VK, b.p6, p.OU],
            styles: [
              ".breadcrumb{display:flex;background-color:var(--global-header-background);padding-left:24px}.breadcrumbIcon{width:14px;padding-bottom:1px;padding-right:4px}.crumbText{display:flex;align-items:center;height:2rem}.leadingCrumb{color:var(--primary-color);font-weight:500;font-size:var(--H3);line-height:.975rem;cursor:default}.trailingCrumb{color:var(--text-body-5-color);font-weight:400;font-size:var(--H3);line-height:.975rem}.accordionCrumb{color:var(--text-body-5-color);font-weight:400;font-size:var(--H3);line-height:.975rem;cursor:default}.leadingCrumbicon{fill:var(--primary-color)}.trailingCrumbicon{fill:var(--text-body-5-color)}.trailingCrumb:hover{text-decoration:underline;cursor:pointer}.frontArrowActive{stroke:var(--primary-color)!important}.frontArrow{stroke:#adb5bd;height:12px;padding-bottom:12px}.hiddenCrumbs{display:block;color:var(--text-body-6-color);font-weight:400;font-size:var(--H3);line-height:.975rem}.matMenu{max-height:14rem!important;width:15rem;overflow:scroll;border-radius:.25rem;box-shadow:0 0 4px #00000040}.menuItem{height:2rem;padding-left:.5rem;display:flex;align-items:center}.menuItem:hover{background-color:var(--table-row-hover);cursor:pointer}.menuItem:active{background-color:var(--table-row-active)}::-webkit-scrollbar{width:4px;height:4px;flex-shrink:0}::-webkit-scrollbar-track{background:var(--global-scroll-background);width:.5rem;border-radius:8px}::-webkit-scrollbar-thumb{border-right:4px white transparent;background-clip:padding-box;background:var(--global-scroll-thumb-color);border-radius:12px}@media (max-width: 1000px){.breadcrumbIcon{display:none}}\n",
            ],
            encapsulation: 2,
          }));
        }
        return l;
      })();
    },
    2966: (T, u, s) => {
      s.d(u, { A9: () => e, WJ: () => t, fo: () => h });
      const e = {
          textTitle: {
            1240: {
              visibility: 1,
              theme: {
                "font-size": "16px !important",
                "font-weight": "500 !important",
                "line-height": "20.8px !important",
                color: "var(--text-body-1-color) !important",
                "margin-right": "1.5rem !important",
                "margin-left": "1.5rem !important",
              },
              isVisible: !0,
            },
            edit: { isEditable: !0 },
          },
          searchBox: {
            page_type: "",
            1240: {
              visibility: 1,
              theme: { "background-color": "blue" },
              fIcon: "filter",
            },
            fIcon: "filter",
            visible: {
              isVisible: !0,
              condition: { dependentField: [], expr: "" },
            },
            edit: { isEditable: !0 },
          },
          addButton: {
            1240: {
              valRepresentation: 68,
              fIcon: "addIcon",
              theme: {
                border: "#326EE9 1px solid !important",
                "margin-left": "24px",
                width: "80px !important",
                height: "32px !important",
                "border-radius": "4px !important",
                color: "#326EE9",
                "font-family": "Poppins",
                stroke: "#326EE9 !important",
              },
              isVisible: !0,
              cta: {
                click: {
                  type: 1,
                  detail: {
                    url: "addRecord",
                    view: "detail",
                    data: {
                      params: {
                        resourceId: "addRecord",
                        collection: { key: "roleaccess", _id: "00070022" },
                      },
                    },
                  },
                },
              },
            },
            name: "Add",
            cta: {
              click: {
                type: 1,
                detail: {
                  url: "addRecord",
                  view: "detail",
                  data: {
                    params: {
                      resourceId: "addRecord",
                      collection: { key: "roleaccess", _id: "00070022" },
                    },
                  },
                },
              },
            },
            edit: { isEditable: !0 },
          },
          actionButton: {
            access_view: !0,
            name: "Action",
            1240: {
              valRepresentation: 69,
              fIcon: "settings",
              visible: { isVisible: !0 },
              theme: {
                border: "#6C757D 1px solid !important",
                width: "104px !important",
                height: "32px !important",
                "border-radius": "4px !important",
                color: "#6C757D",
                "font-family": "Poppins",
                stroke: "#6C757D !important",
              },
              isVisible: !0,
            },
            cta: { click: { type: 0, detail: { url: "" } } },
            affected: [
              {
                action: [0, 2],
                dependentFields: ["00055657", "00055666"],
                expr: "function editable(data) {\n    let isVisible = false;\n   const checkChilds = (item) => {\n        if (item.check !== undefined) {\n            return item.check;\n        }\n        if (item.childs && item.childs.data) {\n            for (let child of item.childs.data) {\n                if (checkChilds(child)) {\n                    return true;\n                }\n            }\n        }\n        return false;\n    };\n\n    if (data.listTable) {\n        isVisible = data.listTable.some(row => checkChilds(row));\n    }\n\n    const returnValue = { '1240.isVisible': isVisible };\n    console.log('$actionButtonHide', data, returnValue);\n    return returnValue;\n}\n",
              },
            ],
            edit: { isEditable: !0 },
          },
          removeButton: {
            name: "Remove",
            key: "removeAction",
            1240: {
              key: "removeAction",
              theme: {
                color: "var(--body-regular)",
                display: "flex",
                "justify-items": "flex-start",
                "justify-content": "flex-start !important",
              },
              layout: { x: 0, y: 0, cols: 1, rows: 1 },
              cta: { click: { type: 0, detail: { url: "remove" } } },
              visible: { isVisible: !0 },
              valRepresentation: 2,
              fIcon: "",
              isVisible: !0,
            },
            cta: { click: { type: 0, detail: { url: "remove", view: "" } } },
            edit: { isEditable: !0 },
          },
        },
        h = {
          name: {
            1240: {
              visibility: 3,
              theme: {
                "font-size": "16px !important",
                "font-weight": "500 !important",
                "line-height": "20.8px !important",
                color: "#212529 !important",
                "margin-right": "1.5rem !important",
                "margin-left": "1.5rem !important",
                height: "100%",
                display: "flex",
                "align-items": "end",
              },
              isVisible: !0,
            },
            edit: { isEditable: !0 },
          },
          toggleEditMode: {
            cta: { click: { type: 0, detail: { url: "toggleEditWidget" } } },
            1240: {
              theme: { "margin-left": "20px", "margin-right": "-18px" },
              edit: { isEditable: !0 },
              isVisible: !0,
              cta: { click: { type: 0, detail: { url: "toggleEditWidget" } } },
              visibility: 3,
            },
            edit: { isEditable: !0 },
          },
          saveDashboard: {
            1240: {
              fIcon: "saveBlue",
              visibility: 2,
              valRepresentation: 68,
              name: "Add",
              theme: {
                border: "#326EE9 1px solid !important",
                "margin-left": "24px",
                width: "72px !important",
                height: "32px !important",
                "border-radius": "4px !important",
                color: "#326EE9",
                "font-family": "Poppins",
                stroke: "#326EE9 !important",
              },
              isVisible: !1,
              cta: { click: { type: 0, detail: { url: "saveDashboard" } } },
            },
            name: "Save",
            edit: { isEditable: !0 },
          },
          addWidget: {
            1240: {
              fIcon: "fullscreenButton",
              visibility: 2,
              valRepresentation: 69,
              name: "Full Screen",
              theme: {
                border: "#326EE9 1px solid !important",
                "padding-inline": "20px",
                height: "32px !important",
                "border-radius": "4px !important",
                color: "#326EE9",
                "font-family": "Poppins",
                stroke: "#326EE9 !important",
                gap: "8px",
              },
              isVisible: !0,
              cta: { click: { type: 0, detail: { url: "fullScreen" } } },
            },
            name: "Full Screen",
            edit: { isEditable: !0 },
          },
        },
        t = {
          name: {
            1240: {
              visibility: 3,
              theme: {
                "font-size": "16px !important",
                "font-weight": "500 !important",
                "line-height": "20.8px !important",
                color: "#212529 !important",
                "margin-right": "1.5rem !important",
                "margin-left": "1.5rem !important",
                height: "100%",
                display: "flex",
                "align-items": "end",
              },
              isVisible: !0,
              name: "Device Name",
            },
            edit: { isEditable: !0 },
          },
          save: {
            name: "Save",
            1240: {
              fIcon: "saveBlue",
              visibility: 2,
              theme: {
                border: "#326EE9 1px solid !important",
                width: "72px !important",
                height: "32px !important",
                "border-radius": "4px !important",
                color: "#326EE9",
                "font-family": "Poppins",
                stroke: "#326EE9 !important",
                "margin-left": "1.5rem",
                "margin-right": "1.5rem",
              },
              valRepresentation: 68,
              isVisible: !0,
              name: "Save",
              cta: { click: { type: 0, detail: { url: "addResource" } } },
            },
            edit: { isEditable: !0 },
          },
          changePassword: {
            name: "Change Password",
            1240: {
              valRepresentation: 2,
              fIcon: "changePassword",
              visible: { isVisible: !0 },
              theme: {
                width: "150px !important",
                height: "32px !important",
                color: "#326EE9",
                "font-family": "Poppins",
                fill: "#326EE9 !important",
                gap: "3px",
              },
              isVisible: !0,
              cta: { click: { detail: { url: "changePassword" }, type: 0 } },
            },
            cta: { click: { detail: { url: "changePassword" }, type: 0 } },
            edit: { isEditable: !0 },
          },
          export: {
            name: "Export",
            1240: {
              valRepresentation: 69,
              fIcon: "export",
              visible: { isVisible: !0 },
              theme: {
                height: "32px !important",
                color: "#326EE9",
                "font-family": "Poppins",
                stroke: "#326EE9 !important",
                "margin-left": "12px",
                gap: "3px",
              },
              isVisible: !0,
              cta: { click: { detail: { url: "exportDetail" }, type: 0 } },
            },
            edit: { isEditable: !0 },
          },
          fetch: {
            name: "Update",
            1240: {
              cta: { click: { detail: { url: "updateAsset" }, type: 0 } },
              valRepresentation: 69,
              fIcon: "update",
              visible: { isVisible: !0 },
              theme: {
                height: "32px !important",
                color: "#326EE9",
                "font-family": "Poppins",
                stroke: "#326EE9 !important",
                "margin-left": "12px",
                gap: "3px",
              },
              isVisible: !0,
            },
            edit: { isEditable: !0 },
          },
          publishAsset: {
            name: "Publish",
            1240: {
              valRepresentation: 69,
              fIcon: "publish",
              cta: { click: { type: 0, detail: { url: "publishAsset" } } },
              theme: {
                width: "87px !important",
                height: "32px !important",
                "border-radius": "4px !important",
                color: "#326EE9",
                "font-family": "Poppins",
                stroke: "#326EE9 !important",
              },
              visible: { isVisible: !0 },
              isVisible: !0,
            },
            affected: [
              {
                action: [0],
                dependentFields: ["00022631"],
                expr: "function editable(data){\n   let isEdit = true;\n    if(data['_id'] == null){\n        isEdit = false\n    }\n  const returnValue={\"edit.isEditable\": isEdit,\"1240.isVisible\": isEdit};  console.log('$tabHIDE',data,returnValue);  return returnValue \n}",
              },
            ],
            edit: { isEditable: !0 },
          },
          navigatetoDetail: {
            name: "Detail",
            1240: {
              valRepresentation: 69,
              visible: { isVisible: !0 },
              fIcon: "detailview",
              cta: {
                click: {
                  type: 0,
                  detail: { url: "navigateToDeviceDetailPage" },
                },
              },
              theme: {
                height: "32px !important",
                "border-radius": "4px !important",
                color: "#326EE9",
                "font-family": "Poppins",
                stroke: "#326EE9 !important",
                "margin-right": "1.5rem",
              },
              isVisible: !0,
            },
            edit: { isEditable: !0 },
          },
        };
    },
  },
]);
