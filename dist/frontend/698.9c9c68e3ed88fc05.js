"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [698],
  {
    8937: (F, D, l) => {
      l.d(D, { I: () => q });
      var E = l(6970),
        i = l(7700),
        w = l(8612),
        B = l(5500),
        e = l(5879),
        W = l(4658),
        O = l(7462),
        U = l(2939),
        L = l(6814),
        Z = l(617),
        v = l(5313),
        P = l(6223),
        R = l(3001),
        h = l(9206),
        y = l(4894),
        a = l(8290);
      function s(o, u) {
        1 & o && e._UZ(0, "mat-icon", 15),
          2 & o && e.Q6J("svgIcon", "buttonLoader");
      }
      function c(o, u) {
        if (
          (1 & o &&
            (e.TgZ(0, "div", 13), e.YNc(1, s, 1, 1, "mat-icon", 14), e.qZA()),
          2 & o)
        ) {
          const t = e.oxw();
          e.xp6(1), e.Q6J("ngIf", t.isLoading);
        }
      }
      function _(o, u) {
        if ((1 & o && e._UZ(0, "app-filter", 18), 2 & o)) {
          const t = e.oxw(2);
          e.Q6J("element", t.filterElement);
        }
      }
      function C(o, u) {
        if ((1 & o && e._UZ(0, "app-paginator", 18), 2 & o)) {
          const t = e.oxw(2);
          e.Q6J("element", t.page_element);
        }
      }
      function x(o, u) {
        if (
          (1 & o &&
            (e.TgZ(0, "div", 16),
            e.YNc(1, _, 1, 1, "app-filter", 17),
            e.YNc(2, C, 1, 1, "app-paginator", 17),
            e.qZA()),
          2 & o)
        ) {
          const t = e.oxw();
          e.xp6(1),
            e.Q6J("ngIf", !t.isLoading),
            e.xp6(1),
            e.Q6J("ngIf", !t.isLoading);
        }
      }
      function A(o, u) {
        1 & o && e._UZ(0, "th", 31);
      }
      function J(o, u) {
        if (1 & o) {
          const t = e.EpF();
          e.TgZ(0, "td", 32)(1, "input", 33),
            e.NdJ("ngModelChange", function (n) {
              const m = e.CHM(t).$implicit;
              return e.KtG((m.check = n));
            })("click", function () {
              const d = e.CHM(t).$implicit,
                m = e.oxw(3);
              return e.KtG(m.onChecked(d));
            }),
            e.qZA()();
        }
        if (2 & o) {
          const t = u.$implicit,
            r = e.oxw(3);
          e.xp6(1),
            e.Q6J("disabled", r.alreadyAddedWidgets.includes(t._id))(
              "ngModel",
              t.check,
            );
        }
      }
      function N(o, u) {
        1 & o && (e.TgZ(0, "th", 34), e._uU(1, "Name"), e.qZA());
      }
      function Q(o, u) {
        if ((1 & o && (e.TgZ(0, "td", 35), e._uU(1), e.qZA()), 2 & o)) {
          const t = u.$implicit;
          e.xp6(1), e.hij(" ", t.name, " ");
        }
      }
      function Y(o, u) {
        1 & o && e._UZ(0, "tr", 36);
      }
      function V(o, u) {
        1 & o && e._UZ(0, "tr", 37);
      }
      function j(o, u) {
        if (
          (1 & o &&
            (e.TgZ(0, "table", 22),
            e.ynx(1, 23),
            e.YNc(2, A, 1, 0, "th", 24),
            e.YNc(3, J, 2, 2, "td", 25),
            e.BQk(),
            e.ynx(4, 26),
            e.YNc(5, N, 2, 0, "th", 27),
            e.YNc(6, Q, 2, 1, "td", 28),
            e.BQk(),
            e.YNc(7, Y, 1, 0, "tr", 29),
            e.YNc(8, V, 1, 0, "tr", 30),
            e.qZA()),
          2 & o)
        ) {
          const t = e.oxw(2);
          e.Q6J("dataSource", t.dataSource),
            e.xp6(7),
            e.Q6J("matHeaderRowDef", t.displayedColumns),
            e.xp6(1),
            e.Q6J("matRowDefColumns", t.displayedColumns);
        }
      }
      function z(o, u) {
        1 & o &&
          (e.TgZ(0, "div", 38), e._uU(1, " No Data in Widget List "), e.qZA());
      }
      function H(o, u) {
        if (
          (1 & o &&
            (e.TgZ(0, "div", 19),
            e.YNc(1, j, 9, 3, "table", 20),
            e.YNc(2, z, 2, 0, "div", 21),
            e.qZA()),
          2 & o)
        ) {
          const t = e.oxw();
          e.xp6(1),
            e.Q6J("ngIf", !t.isLoading),
            e.xp6(1),
            e.Q6J("ngIf", t.dataSource && 0 == t.dataSource.length);
        }
      }
      function $(o, u) {
        if ((1 & o && e._UZ(0, "mat-icon", 39), 2 & o)) {
          const t = e.oxw();
          e.Q6J("svgIcon", t.addBtn.fIcon);
        }
      }
      function G(o, u) {
        if ((1 & o && (e.TgZ(0, "p", 40), e._uU(1), e.qZA()), 2 & o)) {
          const t = e.oxw();
          e.xp6(1), e.hij(" ", t.addBtn.name, " ");
        }
      }
      let q = (() => {
        class o {
          constructor(t, r, n, d, m) {
            (this.commonService = t),
              (this.backendService = r),
              (this.snackBar = n),
              (this.dialogRef = d),
              (this.data = m),
              (this.activepage = 1),
              (this.searchText = ""),
              (this.itemsPerpage = 20),
              (this.filterElement = {
                valRepresentation: 10,
                placeHolder: "Search Widgets",
                page_type: "modal",
                fValue: "",
              }),
              (this.displayedColumns = ["check", "name"]),
              (this.addBtn = {
                valRepresentation: 2,
                fIcon: "addIcon",
                theme: {
                  border: "#326EE9 1px solid !important",
                  "margin-left": "24px",
                  width: "61px !important",
                  height: "32px !important",
                  "border-radius": "4px !important",
                  color: "#326EE9",
                  "font-family": "Poppins",
                  stroke: "#326EE9 !important",
                },
                name: "Add",
                cta: {
                  click: {
                    type: 1,
                    detail: {
                      url: "addResource",
                      view: "detail",
                      data: {
                        params: {
                          resourceId: "addResource",
                          collection: "devices",
                        },
                      },
                    },
                  },
                },
                canEdit: !0,
                key: "fields.addResource",
                _id: "00000000",
                fieldviews_id: "00000000",
              }),
              (this.closeButtonPolicy = {
                theme: {
                  color: "#6C757D",
                  "--button-background-color": "#EAF1F8",
                  "--button-hover-color": "#DEE2E6",
                  "--button-click-color": "#CED4DA",
                },
                valRepresentation: 2,
                fIcon: "modalcross",
                name: "",
                visibility: 1,
                canEdit: !1,
                stroke: !1,
                white: !0,
                elementType: 11,
              }),
              (this.isLoading = !0),
              (this.alreadyAddedWidgets = ""),
              (this.alreadyAddedWidgetsInArray = []),
              (this.selectedWidgets = []),
              (this.selectedWidgetsTypeId = {}),
              (this.dataSource = []),
              (this.dataToBeUpdated = {
                resource: {},
                widgetViewMaps: [],
                resourceViewMapView: {},
                fields: [],
                fieldViews: [],
              }),
              (this.collection = "");
          }
          ngOnInit() {
            (this.collection = this.data.collection),
              this.data.widgets.forEach((t) => {
                Array.isArray(t.value) &&
                  ((this.alreadyAddedWidgets += "'" + t.value + "', "),
                  this.alreadyAddedWidgetsInArray.push(...t.value));
              }),
              this.getData(),
              (this.getSearchTextSubscription = this.commonService
                .getResourceModalSearchListener()
                .subscribe((t) => {
                  (this.searchText = t),
                    (this.filterElement.fValue = this.searchText),
                    this.getData();
                })),
              (this.groupByPaginationSubscription = this.commonService
                .getGroupbyPagination()
                .subscribe((t) => {
                  (this.activepage = t.page), this.getData();
                }));
          }
          getData() {
            const t = this.commonService.getUserCredentials();
            let r = `orgs_id in ['${t.orgId}'] and _id ne '00000000'`;
            this.alreadyAddedWidgetsInArray.length > 0 &&
              (r += `and _id nin [${this.alreadyAddedWidgets}]`);
            let n = {
              orgs_id: t.orgId,
              users_id: t.userId,
              roles_id: t.roleId,
              fields: {
                widgetCollection: 1,
                widgetCollectionRelated: 1,
                listTable: {
                  _id: 1,
                  name: 1,
                  check: 1,
                  widgettypes_id: 1,
                  query: r,
                  sort: "",
                  limit: `listTable limit ${this.itemsPerpage}`,
                  skip:
                    "listTable skip " +
                    (this.activepage > 0
                      ? this.activepage - 1
                      : this.activepage) *
                      this.itemsPerpage,
                },
                paginator: { query: r },
                query: "",
              },
              fieldViews: [],
              collection: "widgets",
              showHidden: !1,
            };
            this.searchText &&
              this.searchText.length > 0 &&
              ((n.fields.listTable.search = `name regex '${this.searchText}'`),
              (n.fields.paginator.search = n.fields.listTable.search)),
              (this.isLoading = !0),
              this.backendService.readv4(n).subscribe(
                (d) => {
                  console.log("!! response from read");
                  let m = d.result.data.listTable;
                  (this.dataSource = []),
                    (this.page_element = {
                      fValue: d.result.data.paginator,
                      itemPerPage: this.itemsPerpage,
                      pageNumber: this.activepage,
                      page_type: "modal",
                    }),
                    m &&
                      m.length > 0 &&
                      m.forEach((p) => {
                        this.dataSource.push(p);
                      }),
                    (this.isLoading = !1);
                },
                (d) => {},
              );
          }
          close() {
            this.dialogRef.close();
          }
          onChecked(t) {
            const r = this.selectedWidgets.findIndex((n) => n == t._id);
            -1 == r
              ? this.selectedWidgets.push(t._id)
              : this.selectedWidgets.splice(r, 1),
              (this.selectedWidgetsTypeId[t._id] = t.widgettypes_id.key);
          }
          addBtnClicked(t) {
            if (this.selectedWidgets.length > 0) {
              let r = this.data.dashboard,
                n = {};
              n[r.canvasKey] = this.alreadyAddedWidgetsInArray.concat(
                this.selectedWidgets,
              );
              let d = [];
              n[r.canvasKey].forEach((g) => {
                "string" == typeof g
                  ? d.push(g)
                  : Array.isArray(g) &&
                    g.forEach((f) => {
                      d.push(f);
                    });
              }),
                (n[r.canvasKey] = d),
                (n._id = r._id),
                (this.dataToBeUpdated.resource = n);
              const m = this.commonService.getUserCredentials(),
                p = {
                  orgs_id: m.orgId,
                  users_id: m.userId,
                  roles_id: m.roleId,
                  data: [n],
                  collection: this.collection,
                  viewMapId: r.viewMapId,
                  action: 1,
                };
              void 0 !== this.data.typeId &&
                "" !== this.data.typeId &&
                (p.typeId = this.data.typeId),
                this.backendService.updateAPI(p).subscribe(
                  (g) => {
                    this.callGetViewMaps(this.selectedWidgets);
                  },
                  (g) => {
                    this.showToaster(
                      { isError: !0 },
                      "Failed to add widget. Please try again.",
                    );
                  },
                );
            }
          }
          callGetViewMaps(t) {
            let r = {},
              n = -1;
            this.commonService.setGraphicData({ isLoading: !0, data: null }),
              this.dialogRef.close(),
              t.forEach((d, m) => {
                const p = this.commonService.getUserCredentials();
                this.backendService
                  .getViewMap({
                    orgs_id: p.orgId,
                    users_id: p.userId,
                    roles_id: p.roleId,
                    source: "00001061",
                    resourceId: d,
                    viewType: 4,
                  })
                  .subscribe(
                    (f) => {
                      n++,
                        (r[d] = f.result.viewmaps[0]),
                        this.dataToBeUpdated.widgetViewMaps.push(r[d]),
                        n == t.length - 1 && this.createFields(r);
                    },
                    (f) => {
                      (this.isLoading = !1),
                        this.showToaster(
                          { isError: !0 },
                          "Failed to add widget. Please try again.",
                        );
                    },
                  );
              });
          }
          createFields(t) {
            const r = this.commonService.getUserCredentials();
            let n = {
              fType: 15,
              dbConfig: {
                source: this.collection,
                idex: !1,
                dbType: 0,
                primaryKey: "_id",
              },
            };
            const d = {
              orgs_id: r.orgId,
              users_id: r.userId,
              roles_id: r.roleId,
              data: [],
              collection: "fields",
              action: 1,
            };
            Object.keys(t).forEach((g) => {
              let f = structuredClone(n);
              (f.value = [g]), d.data.push(f);
            });
            let p = {};
            this.backendService.write(d).subscribe(
              (g) => {
                let f = !1;
                g.data.forEach((I) => {
                  t[I.data.value] && (p[I.data._id] = t[I.data.value]),
                    I.status > 300 && (f = !0),
                    this.dataToBeUpdated.fields.push(I.data);
                }),
                  f
                    ? (this.showToaster(
                        { isError: !0 },
                        "Failed to add widget. Please try again.",
                      ),
                      this.commonService.setGraphicData({
                        isLoading: !1,
                        data: null,
                      }))
                    : this.createFieldViews(t, g.data, p);
              },
              (g) => {
                this.showToaster(
                  { isError: !0 },
                  "Failed to add widget. Please try again.",
                );
              },
            );
          }
          createFieldViews(t, r, n) {
            const d = this.commonService.getUserCredentials();
            let m = {
                name: "",
                fields_id: "",
                view: {
                  1240: {
                    valRepresentation: 35,
                    layout: { rows: 1, cols: 1, x: 0, y: 0 },
                  },
                },
              },
              p = {
                orgs_id: d.orgId,
                users_id: d.userId,
                roles_id: d.roleId,
                data: [],
                collection: "fieldviews",
                action: 1,
              },
              g = [],
              f = Object.keys(t),
              I = [],
              T = {},
              X = this.data.existingWidgetDimension;
            f.forEach((M) => {
              I.push(E.aE[this.selectedWidgetsTypeId[M]] || E.aE.default);
            });
            let K = (0, w.UN)(12, 100, X, I);
            f.forEach((M, b) => {
              if (r[b] && K[b]) {
                let S = r[b].data,
                  ee = K[b],
                  k = structuredClone(m);
                (k.name = S._id),
                  (k.fields_id = S._id),
                  (k.view[1240].layout = ee),
                  g.push(k),
                  (T[S._id] = { key: S.key });
              }
            }),
              (p.data = g),
              this.backendService.write(p).subscribe(
                (M) => {
                  M.data.forEach((b) => {
                    this.dataToBeUpdated.fieldViews.push(b.data),
                      T[b.data.fields_id] &&
                        ((T[b.data.fields_id].fieldviews_id = b.data._id),
                        n[b.data.fields_id] &&
                          (T[b.data.fields_id].viewMapId =
                            n[b.data.fields_id]._id));
                  }),
                    this.insertWidgetsIntoViewMap(T);
                },
                (M) => {
                  this.showToaster(
                    { isError: !0 },
                    "Failed to add widget. Please try again.",
                  ),
                    console.log("!! error from write", M);
                },
              );
          }
          insertWidgetsIntoViewMap(t) {
            let r = structuredClone(this.data.dashboard.viewMap.view);
            this.viewMapHelperFunction(
              r.body,
              this.data.dashboard.canvasKey,
              t,
            );
            const n = this.commonService.getUserCredentials();
            this.backendService
              .updateAPI({
                orgs_id: n.orgId,
                users_id: n.userId,
                roles_id: n.roleId,
                data: [{ view: r, _id: this.data.dashboard.viewMap._id }],
                collection: "viewmaps",
                viewMapId: this.data.dashboard.viewMap._id,
                action: 1,
              })
              .subscribe(
                (m) => {
                  (this.dataToBeUpdated.resourceViewMapView = r),
                    this.commonService.setGraphicData({
                      isLoading: !1,
                      data: this.dataToBeUpdated,
                    }),
                    this.showToaster(
                      { isSuccess: !0 },
                      "Widget added successfully!",
                    );
                },
                (m) => {
                  this.showToaster(
                    { isError: !0 },
                    "Failed to add widget. Please try again.",
                  );
                },
              );
          }
          showToaster(t, r) {
            this.snackBar.openFromComponent(B.B, {
              duration: 5e3,
              horizontalPosition: "start",
              verticalPosition: "bottom",
              data: { title: r, ...t },
            });
          }
          viewMapHelperFunction(t, r, n) {
            if (void 0 !== t)
              for (let d in t)
                t[d].key == r &&
                  ((0, w.p)(t[d].childs) || void 0 === t[d].childs
                    ? ((t[d].childs = {}),
                      Object.keys(n).forEach((p) => {
                        t[d].childs[p] = n[p];
                      }))
                    : Object.keys(n).forEach((p) => {
                        t[d].childs[p] = n[p];
                      })),
                  !(0, w.p)(t[d].childs) &&
                    void 0 !== t[d].childs &&
                    this.viewMapHelperFunction(t[d].childs, r, n);
          }
          ngOnDestroy() {
            this.groupByPaginationSubscription &&
              this.groupByPaginationSubscription.unsubscribe(),
              this.getSearchTextSubscription &&
                this.getSearchTextSubscription.unsubscribe();
          }
          static #e = (this.ɵfac = function (r) {
            return new (r || o)(
              e.Y36(W.v),
              e.Y36(O.v),
              e.Y36(U.ux),
              e.Y36(i.so),
              e.Y36(i.WI),
            );
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: o,
            selectors: [["app-add-widget-modal"]],
            decls: 14,
            vars: 7,
            consts: [
              ["Class", "listViewListNormal"],
              [1, "header"],
              [1, "headingText"],
              [1, "cross"],
              [2, "padding-right", "1rem", 3, "element", "click"],
              [1, "body"],
              ["class", "loaderContainer", 4, "ngIf"],
              ["class", "pageSearchDiv", 4, "ngIf"],
              ["class", "fullTable", 4, "ngIf"],
              [1, "footer"],
              [
                "mat-flat-button",
                "",
                "color",
                "primary",
                1,
                "buttonStyle",
                3,
                "customStyle",
                "click",
              ],
              [
                "class",
                "iconStyle",
                "mat-icon-button",
                "",
                3,
                "svgIcon",
                4,
                "ngIf",
              ],
              ["class", "labelButton", 4, "ngIf"],
              [1, "loaderContainer"],
              ["class", "iconStyle buttonLoader", 3, "svgIcon", 4, "ngIf"],
              [1, "iconStyle", "buttonLoader", 3, "svgIcon"],
              [1, "pageSearchDiv"],
              [3, "element", 4, "ngIf"],
              [3, "element"],
              [1, "fullTable"],
              [
                "mat-table",
                "",
                "class",
                "custom-table",
                "style",
                "overflow: auto",
                3,
                "dataSource",
                4,
                "ngIf",
              ],
              ["class", "emptyState", 4, "ngIf"],
              [
                "mat-table",
                "",
                1,
                "custom-table",
                2,
                "overflow",
                "auto",
                3,
                "dataSource",
              ],
              ["matColumnDef", "check"],
              [
                "mat-header-cell",
                "",
                "class",
                "check-column",
                4,
                "matHeaderCellDef",
              ],
              ["mat-cell", "", "class", "check-column", 4, "matCellDef"],
              ["matColumnDef", "name"],
              [
                "mat-header-cell",
                "",
                "class",
                "name-column",
                4,
                "matHeaderCellDef",
              ],
              ["mat-cell", "", "class", "name-column", 4, "matCellDef"],
              [
                "mat-header-row",
                "",
                "class",
                "custom-header-row",
                4,
                "matHeaderRowDef",
              ],
              [
                "mat-row",
                "",
                "class",
                "custom-data-row",
                4,
                "matRowDef",
                "matRowDefColumns",
              ],
              ["mat-header-cell", "", 1, "check-column"],
              ["mat-cell", "", 1, "check-column"],
              [
                "type",
                "checkbox",
                3,
                "disabled",
                "ngModel",
                "ngModelChange",
                "click",
              ],
              ["mat-header-cell", "", 1, "name-column"],
              ["mat-cell", "", 1, "name-column"],
              ["mat-header-row", "", 1, "custom-header-row"],
              ["mat-row", "", 1, "custom-data-row"],
              [1, "emptyState"],
              ["mat-icon-button", "", 1, "iconStyle", 3, "svgIcon"],
              [1, "labelButton"],
            ],
            template: function (r, n) {
              1 & r &&
                (e.TgZ(0, "div", 0)(1, "div", 1)(2, "span", 2),
                e._uU(3, " Select Widget"),
                e.qZA(),
                e._UZ(4, "div", 3),
                e.TgZ(5, "app-button", 4),
                e.NdJ("click", function () {
                  return n.close();
                }),
                e.qZA()(),
                e.TgZ(6, "div", 5),
                e.YNc(7, c, 2, 1, "div", 6),
                e.YNc(8, x, 3, 2, "div", 7),
                e.YNc(9, H, 3, 2, "div", 8),
                e.qZA(),
                e.TgZ(10, "div", 9)(11, "button", 10),
                e.NdJ("click", function () {
                  return n.addBtnClicked(n.addBtn);
                }),
                e.YNc(12, $, 1, 1, "mat-icon", 11),
                e.YNc(13, G, 2, 1, "p", 12),
                e.qZA()()()),
                2 & r &&
                  (e.xp6(5),
                  e.Q6J("element", n.closeButtonPolicy),
                  e.xp6(2),
                  e.Q6J("ngIf", n.isLoading),
                  e.xp6(1),
                  e.Q6J("ngIf", !n.isLoading),
                  e.xp6(1),
                  e.Q6J("ngIf", !n.isLoading),
                  e.xp6(2),
                  e.Q6J("customStyle", n.addBtn),
                  e.xp6(1),
                  e.Q6J("ngIf", n.addBtn.fIcon),
                  e.xp6(1),
                  e.Q6J("ngIf", void 0 !== n.addBtn.name));
            },
            dependencies: [
              L.O5,
              Z.Hw,
              v.BZ,
              v.fO,
              v.as,
              v.w1,
              v.Dz,
              v.nj,
              v.ge,
              v.ev,
              v.XQ,
              v.Gk,
              P.Wl,
              P.JJ,
              P.On,
              R.F,
              h.r,
              y.J,
              a.z,
            ],
            styles: [
              ".listViewListNormal[_ngcontent-%COMP%]{align-items:center;height:100%}.header[_ngcontent-%COMP%]{display:flex;align-items:center;height:2.5rem;background:#eaf1f8;font-family:Poppins;font-size:12px;font-weight:500;line-height:15.6px;text-align:left;box-shadow:0 0 4px #00000040;justify-content:space-between}.headingText[_ngcontent-%COMP%]{padding-left:1.5rem}.loaderContainer[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center;height:-webkit-fill-available}.body[_ngcontent-%COMP%]{height:calc(100% - 93px + .75rem);overflow-y:hidden}.pageSearchDiv[_ngcontent-%COMP%]{display:flex;flex-direction:row;padding-left:1.25rem;height:1.25rem;justify-content:space-between;padding-bottom:1.25rem;align-items:center;margin-top:1.5rem}.searchbar[_ngcontent-%COMP%]{width:12.5rem;height:1.5rem}.fullTable[_ngcontent-%COMP%]{margin:0 1rem;border:1px solid var(--Colors-Components-component-outline, #adb5bd);border-radius:4px;height:inherit;overflow:auto}.custom-table[_ngcontent-%COMP%]{width:100%}.custom-table[_ngcontent-%COMP%]   .mat-mdc-header-cell[_ngcontent-%COMP%]{border:none!important;font-size:12px!important;font-family:Poppins!important;font-weight:500!important}.custom-table[_ngcontent-%COMP%]   .mat-mdc-cell[_ngcontent-%COMP%]{border:none!important;font-size:12px!important;color:#6c757d;font-family:Poppins!important}.custom-header-row[_ngcontent-%COMP%], .custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{background-color:var(--table-header-color);height:32px;color:#fff;font-size:12px!important;font-weight:700;border:none!important;position:sticky;top:0;z-index:10000}.custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{font-size:12px!important;border:none!important;text-align:center;padding:16px}.custom-data-row[_ngcontent-%COMP%]{height:32px}.custom-data-row[_ngcontent-%COMP%]   .mat-cell[_ngcontent-%COMP%]{text-align:left;padding:16px;font-size:12px!important}th.mat-header-cell[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center}.check-column[_ngcontent-%COMP%]{width:10%;text-align:center}.name-column[_ngcontent-%COMP%]{width:90%;text-align:left}.buttonStyle[_ngcontent-%COMP%]{width:100%;height:2rem;display:flex;align-items:center;justify-content:center;background-color:var(--button-background-color);border:0;cursor:pointer;border-radius:4px;font-family:poppins}.buttonStyle[_ngcontent-%COMP%]:hover{background-color:var(--button-hover-color)}.buttonStyle[_ngcontent-%COMP%]:active{background-color:var(--button-click-color)}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.downArrow[_ngcontent-%COMP%]{stroke:red}.heightClass[_ngcontent-%COMP%]{height:200px;display:block}.labelButton[_ngcontent-%COMP%]{margin:.25rem;font-family:Poppins;color:inherit;font-size:var(--button-font-size);font-weight:var(--button-font-weight);line-height:var(--button-line-height)}.strokeClass[_ngcontent-%COMP%]{stroke:var(--primary-color);color:var(--primary-color)}.iconRegular[_ngcontent-%COMP%]{stroke:var(--body-regular)}.buttonLoader[_ngcontent-%COMP%]{width:24px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/4px 4px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 4px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}.button-text-color[_ngcontent-%COMP%]{color:#326ee9}.footer[_ngcontent-%COMP%]{height:2.5rem;width:407px;border-top:1px solid var(--Colors-Outlines-divider, #eaf1f8);box-shadow:0 4px 4px #00000040;display:flex!important;align-items:center;justify-content:flex-end;position:sticky;bottom:0;right:0;width:-webkit-fill-available;background:#ffffff;padding-right:2rem}.emptyState[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;height:inherit;font-family:Poppins;font-size:12px;font-weight:400;line-height:12px;text-align:left;color:#adb5bd}",
            ],
          }));
        }
        return o;
      })();
    },
    5013: (F, D, l) => {
      l.d(D, { L: () => R });
      var E = l(8612),
        i = l(5879),
        w = l(4658),
        B = l(1896),
        e = l(6814),
        W = l(617),
        O = l(6311);
      function U(h, y) {
        if ((1 & h && i._UZ(0, "mat-icon", 9), 2 & h)) {
          const a = i.oxw(),
            s = a.$implicit,
            c = a.index,
            _ = i.oxw();
          i.Q6J("svgIcon", _.getIcon(s, c));
        }
      }
      function L(h, y) {
        if ((1 & h && i._UZ(0, "mat-icon", 10), 2 & h)) {
          const a = i.oxw().index,
            s = i.oxw();
          i.Q6J(
            "ngClass",
            a === s.visibleCrumbs.length - 2 ? "frontArrowActive" : "",
          );
        }
      }
      function Z(h, y) {
        if (1 & h) {
          const a = i.EpF();
          i.TgZ(0, "div", 11),
            i.NdJ("click", function () {
              const c = i.CHM(a),
                _ = c.$implicit,
                C = c.index,
                x = i.oxw(2);
              return i.KtG(x.onClick(_, C, "hidden"));
            }),
            i._UZ(1, "mat-icon", 9),
            i.TgZ(2, "a", 12),
            i._uU(3),
            i.ALo(4, "slice"),
            i.qZA()();
        }
        if (2 & h) {
          const a = y.$implicit,
            s = i.oxw(2);
          i.xp6(1),
            i.Q6J("svgIcon", s.getIcon(a, 0)),
            i.xp6(2),
            i.Oqu(
              a.name && a.name.length > 25
                ? i.Dn7(4, 2, a.name, 0, 22) + "..."
                : a.name,
            );
        }
      }
      function v(h, y) {
        if (1 & h) {
          const a = i.EpF();
          i.TgZ(0, "span", 2)(1, "span", 2),
            i.YNc(2, U, 1, 1, "mat-icon", 3),
            i.TgZ(3, "a", 4),
            i.NdJ("click", function () {
              const c = i.CHM(a),
                _ = c.$implicit,
                C = c.index,
                x = i.oxw();
              return i.KtG(x.onClick(_, C, "visible"));
            }),
            i._uU(4),
            i.ALo(5, "slice"),
            i.qZA(),
            i.YNc(6, L, 1, 1, "mat-icon", 5),
            i.TgZ(7, "mat-menu", 6, 7),
            i.YNc(9, Z, 5, 6, "div", 8),
            i.qZA()()();
        }
        if (2 & h) {
          const a = y.$implicit,
            s = y.index,
            c = i.MAs(8),
            _ = i.oxw();
          i.xp6(2),
            i.Q6J("ngIf", "..." != a.name && "" != a.url),
            i.xp6(1),
            i.Q6J(
              "ngClass",
              s === _.visibleCrumbs.length - 1
                ? "leadingCrumb"
                : "" != a.url
                  ? "trailingCrumb"
                  : "accordionCrumb",
            )("matMenuTriggerFor", "..." == a.name ? c : null),
            i.xp6(1),
            i.Oqu(
              a.name && a.name.length > 25
                ? i.Dn7(5, 6, a.name, 0, 22) + "..."
                : a.name,
            ),
            i.xp6(2),
            i.Q6J("ngIf", s != _.visibleCrumbs.length - 1),
            i.xp6(3),
            i.Q6J("ngForOf", _.hiddenCrumbs);
        }
      }
      const P = function (h) {
        return { "margin-inline": h };
      };
      let R = (() => {
        class h {
          constructor(a, s) {
            (this.commonService = a),
              (this.router = s),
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
              const a = localStorage.getItem("lastBreadcrumb");
              if (this.poppedItems && 0 == this.poppedItems.length) {
                const s = localStorage.getItem("poppedItem");
                if (null != s) {
                  let c = JSON.parse(s);
                  this.poppedItems = c;
                }
              }
              if (null != a) {
                let s = JSON.parse(a);
                (this.breadcrumb = s),
                  this.commonService.setBreadcrumb(
                    this.breadcrumb,
                    this.poppedItems,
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
                .subscribe((a) => {
                  (this.breadcrumb = this.commonService.breadcrumb),
                    (this.visibleCrumbs = this.commonService.visibleCrumb),
                    (this.hiddenCrumbs = this.commonService.hiddenCrumb),
                    (this.poppedItems = this.commonService.poppedItem),
                    (this.lastCrumb =
                      this.breadcrumb[this.breadcrumb.length - 1]);
                })),
              (this.breadCrumbMarginSubscription = this.commonService
                .getBreadCrumbMarginListener()
                .subscribe((a) => {
                  setTimeout(() => {
                    this.margin = a;
                  }, 200);
                })),
              this.compareUrlAndObject(
                this.currentUrl,
                this.breadcrumb[this.breadcrumb.length - 2],
              ) &&
                structuredClone(this.poppedItems) &&
                (this.poppedItems.push(
                  this.breadcrumb[this.breadcrumb.length - 1],
                ),
                (this.breadcrumb = this.breadcrumb.slice(
                  0,
                  this.breadcrumb.length - 1,
                )),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems,
                )),
              this.poppedItems &&
                this.poppedItems.length > 0 &&
                this.compareUrlAndObject(
                  this.currentUrl,
                  this.poppedItems[this.poppedItems.length - 1],
                ))
            ) {
              let a = this.poppedItems[this.poppedItems.length - 1];
              (this.poppedItems = this.poppedItems.slice(
                0,
                this.poppedItems.length - 1,
              )),
                this.breadcrumb.push(a),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems,
                );
            }
          }
          ngOnChanges(a) {}
          getIcon(a, s) {
            let c = "";
            return (
              "list" == a.url && (c = "listBreadcrumb"),
              "list" == a.url &&
                s === this.visibleCrumbs.length - 1 &&
                (c = "listBreadcrumbBlue"),
              "detail" == a.url && (c = "detailBreadcrumb"),
              "detail" == a.url &&
                s === this.visibleCrumbs.length - 1 &&
                (c = "detailBreadcrumbBlue"),
              "graphical" == a.url && (c = "canvasBreadcrumb"),
              "graphical" == a.url &&
                s === this.visibleCrumbs.length - 1 &&
                (c = "canvasBreadcrumbBlue"),
              c
            );
          }
          onClick(a, s, c) {
            if (
              "..." != a.name &&
              (this.lastCrumb.url != a.url ||
                !(0, E.JB)(this.lastCrumb.params, a.params))
            ) {
              const _ = a.url,
                C = this.commonService.getMagicMode();
              let x = a.params;
              C && (x = { ...x, magic: !0 }),
                this.router
                  .navigateByUrl("/loader", { skipLocationChange: !0 })
                  .then(() => {
                    this.router.navigate([_], { queryParams: x });
                  }),
                "visible" == c
                  ? (this.breadcrumb = this.breadcrumb.slice(
                      0,
                      this.hiddenCrumbs.length + s + 1,
                    ))
                  : "hidden" == c &&
                    (this.breadcrumb = this.breadcrumb.slice(0, s + 2)),
                this.commonService.setBreadcrumb(this.breadcrumb);
            }
          }
          compareUrlAndObject(a, s) {
            if (null != s) {
              const c = this.extractParams(a);
              return (
                c.url === s.url &&
                c.key === s.params.key &&
                c.resourceId === s.params.resourceId &&
                c.collection === s.params.collection
              );
            }
            return !1;
          }
          extractParams(a) {
            const s = a.split("?"),
              c = s[0].slice(1),
              _ = s[1] ? s[1].split("&") : [],
              C = {};
            return (
              _.forEach((x) => {
                const [A, J] = x.split("=");
                A && (C[A] = decodeURIComponent(J || ""));
              }),
              {
                url: c,
                resourceId: C.resourceId,
                key: C.key || "",
                collection: C.collection || "",
              }
            );
          }
          static #e = (this.ɵfac = function (s) {
            return new (s || h)(i.Y36(w.v), i.Y36(B.F0));
          });
          static #t = (this.ɵcmp = i.Xpm({
            type: h,
            selectors: [["app-breadcrumb"]],
            features: [i.TTD],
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
            template: function (s, c) {
              1 & s &&
                (i.TgZ(0, "div", 0), i.YNc(1, v, 10, 10, "span", 1), i.qZA()),
                2 & s &&
                  (i.Q6J("ngStyle", i.VKq(2, P, c.margin + "px")),
                  i.xp6(1),
                  i.Q6J("ngForOf", c.visibleCrumbs));
            },
            dependencies: [e.mk, e.sg, e.O5, e.PC, W.Hw, O.VK, O.p6, e.OU],
            styles: [
              ".breadcrumb{display:flex;background-color:#fff;padding-left:24px}.breadcrumbIcon{width:14px;padding-bottom:1px;padding-right:4px}.crumbText{display:flex;align-items:center;height:2rem}.leadingCrumb{color:var(--primary-color);font-weight:500;font-size:.75rem;line-height:.975rem;cursor:default}.trailingCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem}.accordionCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem;cursor:default}.leadingCrumbicon{fill:var(--primary-color)}.trailingCrumbicon{fill:var(--text-body-5-color)}.trailingCrumb:hover{text-decoration:underline;cursor:pointer}.frontArrowActive{stroke:var(--primary-color)!important}.frontArrow{stroke:#adb5bd;height:12px;padding-bottom:12px}.hiddenCrumbs{display:block;color:var(--text-body-6-color);font-weight:400;font-size:.75rem;line-height:.975rem}.matMenu{max-height:14rem!important;width:15rem;overflow:scroll;border-radius:.25rem;box-shadow:0 0 4px #00000040}.menuItem{height:2rem;padding-left:.5rem;display:flex;align-items:center}.menuItem:hover{background-color:var(--table-row-hover);cursor:pointer}.menuItem:active{background-color:var(--table-row-active)}::-webkit-scrollbar{width:4px;flex-shrink:0}::-webkit-scrollbar-track{background:white;width:.5rem;border-radius:8px}::-webkit-scrollbar-thumb{border-right:4px white transparent;background-clip:padding-box;background:var(--text-body-5-color);border-radius:12px}\n",
            ],
            encapsulation: 2,
          }));
        }
        return h;
      })();
    },
  },
]);
