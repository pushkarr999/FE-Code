"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [698],
  {
    8937: (J, W, m) => {
      m.d(W, { I: () => ee });
      var E = m(6970),
        i = m(7700),
        x = m(8612),
        S = m(5500),
        e = m(5879),
        U = m(4658),
        k = m(7462),
        L = m(2939),
        A = m(6814),
        Z = m(617),
        b = m(5313),
        O = m(6223),
        R = m(3001),
        p = m(9206),
        I = m(4894),
        a = m(8290);
      function d(o, g) {
        1 & o && e._UZ(0, "mat-icon", 15),
          2 & o && e.Q6J("svgIcon", "buttonLoader");
      }
      function c(o, g) {
        if (
          (1 & o &&
            (e.TgZ(0, "div", 13), e.YNc(1, d, 1, 1, "mat-icon", 14), e.qZA()),
          2 & o)
        ) {
          const t = e.oxw();
          e.xp6(1), e.Q6J("ngIf", t.isLoading);
        }
      }
      function _(o, g) {
        if ((1 & o && e._UZ(0, "app-filter", 19), 2 & o)) {
          const t = e.oxw(2);
          e.Q6J("element", t.filterElement);
        }
      }
      function T(o, g) {
        if ((1 & o && e._UZ(0, "app-paginator", 20), 2 & o)) {
          const t = e.oxw(2);
          e.Q6J("element", t.page_element);
        }
      }
      function y(o, g) {
        if (
          (1 & o &&
            (e.TgZ(0, "div", 16),
            e.YNc(1, _, 1, 1, "app-filter", 17),
            e.YNc(2, T, 1, 1, "app-paginator", 18),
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
      function F(o, g) {
        1 & o && e._UZ(0, "th", 33);
      }
      const N = function (o) {
        return { cursor: o };
      };
      function Q(o, g) {
        if (1 & o) {
          const t = e.EpF();
          e.TgZ(0, "td", 34)(1, "input", 35),
            e.NdJ("ngModelChange", function (n) {
              const h = e.CHM(t).$implicit;
              return e.KtG((h.check = n));
            })("click", function () {
              const s = e.CHM(t).$implicit,
                h = e.oxw(3);
              return e.KtG(h.onChecked(s));
            }),
            e.qZA()();
        }
        if (2 & o) {
          const t = g.$implicit,
            r = e.oxw(3);
          e.xp6(1),
            e.Q6J("disabled", r.alreadyAddedWidgets.includes(t._id))(
              "ngModel",
              t.check,
            )(
              "ngStyle",
              e.VKq(
                3,
                N,
                r.alreadyAddedWidgets.includes(t._id)
                  ? "not-allowed"
                  : "pointer",
              ),
            );
        }
      }
      function Y(o, g) {
        1 & o && (e.TgZ(0, "th", 36), e._uU(1, "Name"), e.qZA());
      }
      function V(o, g) {
        if ((1 & o && (e.TgZ(0, "td", 37), e._uU(1), e.qZA()), 2 & o)) {
          const t = g.$implicit;
          e.xp6(1), e.hij(" ", t.name, " ");
        }
      }
      function j(o, g) {
        1 & o && e._UZ(0, "tr", 38);
      }
      function z(o, g) {
        1 & o && e._UZ(0, "tr", 39);
      }
      function H(o, g) {
        if (
          (1 & o &&
            (e.TgZ(0, "table", 24),
            e.ynx(1, 25),
            e.YNc(2, F, 1, 0, "th", 26),
            e.YNc(3, Q, 2, 5, "td", 27),
            e.BQk(),
            e.ynx(4, 28),
            e.YNc(5, Y, 2, 0, "th", 29),
            e.YNc(6, V, 2, 1, "td", 30),
            e.BQk(),
            e.YNc(7, j, 1, 0, "tr", 31),
            e.YNc(8, z, 1, 0, "tr", 32),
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
      function $(o, g) {
        1 & o &&
          (e.TgZ(0, "div", 40), e._uU(1, " No Data in Widget List "), e.qZA());
      }
      function G(o, g) {
        if (
          (1 & o &&
            (e.TgZ(0, "div", 21),
            e.YNc(1, H, 9, 3, "table", 22),
            e.YNc(2, $, 2, 0, "div", 23),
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
      function q(o, g) {
        if ((1 & o && e._UZ(0, "mat-icon", 41), 2 & o)) {
          const t = e.oxw();
          e.Q6J("svgIcon", t.addBtn.fIcon);
        }
      }
      function X(o, g) {
        if ((1 & o && (e.TgZ(0, "p", 42), e._uU(1), e.qZA()), 2 & o)) {
          const t = e.oxw();
          e.xp6(1), e.hij(" ", t.addBtn.name, " ");
        }
      }
      let ee = (() => {
        class o {
          constructor(t, r, n, s, h) {
            (this.commonService = t),
              (this.backendService = r),
              (this.snackBar = n),
              (this.dialogRef = s),
              (this.data = h),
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
                edit: { isEditable: !0 },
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
                edit: { isEditable: !0 },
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
                (s) => {
                  console.log("!! response from read");
                  let h = s.result.data.listTable;
                  (this.dataSource = []),
                    (this.page_element = {
                      fValue: s.result.data.paginator,
                      itemPerPage: this.itemsPerpage,
                      pageNumber: this.activepage,
                      page_type: "modal",
                    }),
                    h &&
                      h.length > 0 &&
                      h.forEach((u) => {
                        this.dataSource.push(u);
                      }),
                    (this.isLoading = !1);
                },
                (s) => {},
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
              let s = [];
              n[r.canvasKey].forEach((l) => {
                "string" == typeof l
                  ? s.push(l)
                  : Array.isArray(l) &&
                    l.forEach((f) => {
                      s.push(f);
                    });
              }),
                (n[r.canvasKey] = s),
                (n._id = r._id),
                (this.dataToBeUpdated.resource = n);
              const h = this.commonService.getUserCredentials(),
                u = {
                  orgs_id: h.orgId,
                  users_id: h.userId,
                  roles_id: h.roleId,
                  data: [n],
                  collection: this.collection,
                  viewMapId: r.viewMapId,
                  action: 1,
                };
              void 0 !== this.data.typeId &&
                "" !== this.data.typeId &&
                (u.typeId = this.data.typeId),
                this.backendService.updateAPI(u).subscribe(
                  (l) => {
                    let f = (0, x.wI)(l.data);
                    f.success
                      ? this.callGetViewMaps(this.selectedWidgets)
                      : this.showToaster(
                          { isError: !0 },
                          l.data[f.failedIndex || 0].message,
                        );
                  },
                  (l) => {
                    401 == l.status && this.dialogRef.close(),
                      this.showToaster(
                        { isError: !0 },
                        "Failed to add widget. Please try again.",
                      );
                  },
                );
            } else
              this.snackBar.openFromComponent(S.B, {
                duration: 5e3,
                horizontalPosition: "start",
                verticalPosition: "bottom",
                data: {
                  isError: !0,
                  title: "Error",
                  message: "Please select one widget",
                },
              });
          }
          callGetViewMaps(t) {
            let r = {},
              n = -1;
            this.commonService.setGraphicData({ isLoading: !0, data: null });
            const s = this.commonService.getNavbarFields(),
              h = this.commonService.getClickedNavbarField();
            console.log("These are selected widgets", t, this.collection, h, s);
            let u = "";
            for (const l in s) "widgets" == l && (u = s[l]);
            this.dialogRef.close(),
              t.forEach((l, f) => {
                const P = this.commonService.getUserCredentials();
                this.backendService
                  .getViewMap({
                    orgs_id: P.orgId,
                    users_id: P.userId,
                    roles_id: P.roleId,
                    source: u,
                    resourceId: l,
                    viewType: 4,
                  })
                  .subscribe(
                    (D) => {
                      n++,
                        (r[l] = D.result.viewmaps[0]),
                        this.dataToBeUpdated.widgetViewMaps.push(r[l]),
                        n == t.length - 1 && this.createFields(r);
                    },
                    (D) => {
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
            const s = {
              orgs_id: r.orgId,
              users_id: r.userId,
              roles_id: r.roleId,
              data: [],
              collection: "fields",
              action: 1,
            };
            Object.keys(t).forEach((l) => {
              let f = structuredClone(n);
              (f.value = [l]), s.data.push(f);
            });
            let u = {};
            this.backendService.write(s).subscribe(
              (l) => {
                (0, x.wI)(l.data).success
                  ? (l.data.forEach((v) => {
                      t[v.data.value] && (u[v.data._id] = t[v.data.value]),
                        this.dataToBeUpdated.fields.push(v.data);
                    }),
                    this.createFieldViews(t, l.data, u))
                  : (this.showToaster({ isError: !0 }, l.data[0].message),
                    this.commonService.setGraphicData({
                      isLoading: !1,
                      data: null,
                    }));
              },
              (l) => {
                this.showToaster(
                  { isError: !0 },
                  "Failed to add widget. Please try again.",
                ),
                  this.commonService.setGraphicData({
                    isLoading: !1,
                    data: null,
                  });
              },
            );
          }
          createFieldViews(t, r, n) {
            const s = this.commonService.getUserCredentials();
            let h = {
                name: "",
                fields_id: "",
                view: {
                  1240: {
                    valRepresentation: 35,
                    layout: { rows: 1, cols: 1, x: 0, y: 0 },
                    isVisible: !0,
                  },
                },
              },
              u = {
                orgs_id: s.orgId,
                users_id: s.userId,
                roles_id: s.roleId,
                data: [],
                collection: "fieldviews",
                action: 1,
              },
              l = [],
              f = Object.keys(t),
              P = [],
              v = {},
              D = this.data.existingWidgetDimension;
            f.forEach((M) => {
              P.push(E.aE[this.selectedWidgetsTypeId[M]] || E.aE.default);
            });
            let K = (0, x.UN)(12, 100, D, P);
            f.forEach((M, w) => {
              if (r[w] && K[w]) {
                let C = r[w].data,
                  te = K[w],
                  B = structuredClone(h);
                (B.name = C._id),
                  (B.fields_id = C._id),
                  (B.view[1240].layout = te),
                  l.push(B),
                  (v[C._id] = { key: C.key });
              }
            }),
              (u.data = l),
              this.backendService.write(u).subscribe(
                (M) => {
                  let w = (0, x.wI)(M.data);
                  w.success
                    ? (M.data.forEach((C) => {
                        this.dataToBeUpdated.fieldViews.push(C.data),
                          v[C.data.fields_id] &&
                            ((v[C.data.fields_id].fieldviews_id = C.data._id),
                            n[C.data.fields_id] &&
                              (v[C.data.fields_id].viewMapId =
                                n[C.data.fields_id]._id));
                      }),
                      this.insertWidgetsIntoViewMap(v))
                    : this.showToaster(
                        { isError: !0 },
                        M.data[w.failedIndex || 0].message,
                      );
                },
                (M) => {
                  this.showToaster(
                    { isError: !0 },
                    "Failed to add widget. Please try again.",
                  ),
                    this.commonService.setGraphicData({
                      isLoading: !1,
                      data: null,
                    }),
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
                (h) => {
                  let u = (0, x.wI)(h.data);
                  u.success
                    ? ((this.dataToBeUpdated.resourceViewMapView = r),
                      this.commonService.setGraphicData({
                        isLoading: !1,
                        data: this.dataToBeUpdated,
                      }),
                      this.showToaster(
                        { isSuccess: !0 },
                        "Widget added successfully!",
                      ))
                    : this.showToaster(
                        { isError: !0 },
                        h.data[u.failedIndex || 0].message,
                      );
                },
                (h) => {
                  this.showToaster(
                    { isError: !0 },
                    "Failed to add widget. Please try again.",
                  );
                },
              );
          }
          showToaster(t, r) {
            this.snackBar.openFromComponent(S.B, {
              duration: 5e3,
              horizontalPosition: "start",
              verticalPosition: "bottom",
              data: { title: r, ...t },
            });
          }
          viewMapHelperFunction(t, r, n) {
            if (void 0 !== t)
              for (let s in t)
                t[s].key == r &&
                  ((0, x.p)(t[s].childs) || void 0 === t[s].childs
                    ? ((t[s].childs = {}),
                      Object.keys(n).forEach((u) => {
                        t[s].childs[u] = n[u];
                      }))
                    : Object.keys(n).forEach((u) => {
                        t[s].childs[u] = n[u];
                      })),
                  !(0, x.p)(t[s].childs) &&
                    void 0 !== t[s].childs &&
                    this.viewMapHelperFunction(t[s].childs, r, n);
          }
          ngOnDestroy() {
            this.groupByPaginationSubscription &&
              this.groupByPaginationSubscription.unsubscribe(),
              this.getSearchTextSubscription &&
                this.getSearchTextSubscription.unsubscribe();
          }
          static #e = (this.ɵfac = function (r) {
            return new (r || o)(
              e.Y36(U.v),
              e.Y36(k.v),
              e.Y36(L.ux),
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
              [2, "padding-right", "1.5rem", 3, "element", "click"],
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
              ["style", "height: 1.25rem", 3, "element", 4, "ngIf"],
              [3, "element", 4, "ngIf"],
              [2, "height", "1.25rem", 3, "element"],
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
                "ngStyle",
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
                e.YNc(8, y, 3, 2, "div", 7),
                e.YNc(9, G, 3, 2, "div", 8),
                e.qZA(),
                e.TgZ(10, "div", 9)(11, "button", 10),
                e.NdJ("click", function () {
                  return n.addBtnClicked(n.addBtn);
                }),
                e.YNc(12, q, 1, 1, "mat-icon", 11),
                e.YNc(13, X, 2, 1, "p", 12),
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
              A.O5,
              A.PC,
              Z.Hw,
              b.BZ,
              b.fO,
              b.as,
              b.w1,
              b.Dz,
              b.nj,
              b.ge,
              b.ev,
              b.XQ,
              b.Gk,
              O.Wl,
              O.JJ,
              O.On,
              R.F,
              p.r,
              I.J,
              a.z,
            ],
            styles: [
              ".listViewListNormal[_ngcontent-%COMP%]{align-items:center;height:100%}.header[_ngcontent-%COMP%]{display:flex;align-items:center;height:2.5rem;background:#eaf1f8;font-family:Poppins;font-size:12px;font-weight:500;line-height:15.6px;text-align:left;box-shadow:0 0 4px #00000040;justify-content:space-between}.headingText[_ngcontent-%COMP%]{padding-left:1.5rem}.fullTable[_ngcontent-%COMP%]::-webkit-scrollbar{width:12px}.fullTable[_ngcontent-%COMP%]::-webkit-scrollbar-track{background:rgba(255,255,255,.5);border-radius:12px}.fullTable[_ngcontent-%COMP%]::-webkit-scrollbar-thumb{background-color:#adb5bd;width:4px;border-radius:12px;border:4px solid transparent;background-clip:padding-box}.fullTable[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover{background-color:#adb5bd}.loaderContainer[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center;height:fill-available;height:-webkit-fill-available}.body[_ngcontent-%COMP%]{height:calc(100% - 93px + .75rem);overflow-y:hidden}.pageSearchDiv[_ngcontent-%COMP%]{display:flex;flex-direction:row;padding-left:1.25rem;height:1.25rem;justify-content:space-between;padding-bottom:1.25rem;align-items:center;margin-top:1.5rem}.searchbar[_ngcontent-%COMP%]{width:12.5rem;height:1.5rem}.fullTable[_ngcontent-%COMP%]{margin:0 1rem;border:1px solid var(--Colors-Components-component-outline, #adb5bd);border-radius:4px;height:inherit;overflow:auto}.custom-table[_ngcontent-%COMP%]{width:100%}.custom-table[_ngcontent-%COMP%]   .mat-mdc-header-cell[_ngcontent-%COMP%]{border:none!important;font-size:12px!important;font-family:Poppins!important;font-weight:500!important}.custom-table[_ngcontent-%COMP%]   .mat-mdc-cell[_ngcontent-%COMP%]{border:none!important;font-size:12px!important;color:#6c757d;font-family:Poppins!important}.custom-header-row[_ngcontent-%COMP%], .custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{background-color:var(--table-header-color);height:32px;color:#fff;font-size:12px!important;font-weight:700;border:none!important;position:sticky;top:0;z-index:10000}.custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{font-size:12px!important;border:none!important;text-align:center;padding:16px}.custom-data-row[_ngcontent-%COMP%]{height:32px}.custom-data-row[_ngcontent-%COMP%]   .mat-cell[_ngcontent-%COMP%]{text-align:left;padding:16px;font-size:12px!important}th.mat-header-cell[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center}.check-column[_ngcontent-%COMP%]{width:10%;text-align:center}.name-column[_ngcontent-%COMP%]{width:90%;text-align:left}.buttonStyle[_ngcontent-%COMP%]{width:100%;height:2rem;display:flex;align-items:center;justify-content:center;background-color:var(--button-background-color);border:0;cursor:pointer;border-radius:4px;font-family:poppins}.buttonStyle[_ngcontent-%COMP%]:hover{background-color:var(--button-hover-color)}.buttonStyle[_ngcontent-%COMP%]:active{background-color:var(--button-click-color)}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.downArrow[_ngcontent-%COMP%]{stroke:red}.heightClass[_ngcontent-%COMP%]{height:200px;display:block}.labelButton[_ngcontent-%COMP%]{margin:.25rem;font-family:Poppins;color:inherit;font-size:var(--button-font-size);font-weight:var(--button-font-weight);line-height:var(--button-line-height)}.strokeClass[_ngcontent-%COMP%]{stroke:var(--primary-color);color:var(--primary-color)}.iconRegular[_ngcontent-%COMP%]{stroke:var(--body-regular)}.buttonLoader[_ngcontent-%COMP%]{width:24px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/4px 4px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 4px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}.button-text-color[_ngcontent-%COMP%]{color:#326ee9}.footer[_ngcontent-%COMP%]{height:2.5rem;border-top:1px solid var(--Colors-Outlines-divider, #eaf1f8);box-shadow:0 4px 4px #00000040;display:flex!important;align-items:center;justify-content:flex-end;position:sticky;bottom:0;right:0;width:-webkit-fill-available;width:fill-available;background:#ffffff;padding-right:1.5rem}.emptyState[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;height:inherit;font-family:Poppins;font-size:12px;font-weight:400;line-height:12px;text-align:left;color:#adb5bd}",
            ],
          }));
        }
        return o;
      })();
    },
    5013: (J, W, m) => {
      m.d(W, { L: () => R });
      var E = m(8612),
        i = m(5879),
        x = m(4658),
        S = m(1896),
        e = m(6814),
        U = m(617),
        k = m(6311);
      function L(p, I) {
        if ((1 & p && i._UZ(0, "mat-icon", 9), 2 & p)) {
          const a = i.oxw(),
            d = a.$implicit,
            c = a.index,
            _ = i.oxw();
          i.Q6J("svgIcon", _.getIcon(d, c));
        }
      }
      function A(p, I) {
        if ((1 & p && i._UZ(0, "mat-icon", 10), 2 & p)) {
          const a = i.oxw().index,
            d = i.oxw();
          i.Q6J(
            "ngClass",
            a === d.visibleCrumbs.length - 2 ? "frontArrowActive" : "",
          );
        }
      }
      function Z(p, I) {
        if (1 & p) {
          const a = i.EpF();
          i.TgZ(0, "div", 11),
            i.NdJ("click", function () {
              const c = i.CHM(a),
                _ = c.$implicit,
                T = c.index,
                y = i.oxw(2);
              return i.KtG(y.onClick(_, T, "hidden"));
            }),
            i._UZ(1, "mat-icon", 9),
            i.TgZ(2, "a", 12),
            i._uU(3),
            i.ALo(4, "slice"),
            i.qZA()();
        }
        if (2 & p) {
          const a = I.$implicit,
            d = i.oxw(2);
          i.xp6(1),
            i.Q6J("svgIcon", d.getIcon(a, 0)),
            i.xp6(2),
            i.Oqu(
              a.name && a.name.length > 25
                ? i.Dn7(4, 2, a.name, 0, 22) + "..."
                : a.name,
            );
        }
      }
      function b(p, I) {
        if (1 & p) {
          const a = i.EpF();
          i.TgZ(0, "span", 2)(1, "span", 2),
            i.YNc(2, L, 1, 1, "mat-icon", 3),
            i.TgZ(3, "a", 4),
            i.NdJ("click", function () {
              const c = i.CHM(a),
                _ = c.$implicit,
                T = c.index,
                y = i.oxw();
              return i.KtG(y.onClick(_, T, "visible"));
            }),
            i._uU(4),
            i.ALo(5, "slice"),
            i.qZA(),
            i.YNc(6, A, 1, 1, "mat-icon", 5),
            i.TgZ(7, "mat-menu", 6, 7),
            i.YNc(9, Z, 5, 6, "div", 8),
            i.qZA()()();
        }
        if (2 & p) {
          const a = I.$implicit,
            d = I.index,
            c = i.MAs(8),
            _ = i.oxw();
          i.xp6(2),
            i.Q6J("ngIf", "..." != a.name && "" != a.url),
            i.xp6(1),
            i.Q6J(
              "ngClass",
              d === _.visibleCrumbs.length - 1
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
            i.Q6J("ngIf", d != _.visibleCrumbs.length - 1),
            i.xp6(3),
            i.Q6J("ngForOf", _.hiddenCrumbs);
        }
      }
      const O = function (p) {
        return { "margin-inline": p };
      };
      let R = (() => {
        class p {
          constructor(a, d) {
            (this.commonService = a),
              (this.router = d),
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
              let a = sessionStorage.getItem("lastBreadcrumb");
              if (this.poppedItems && 0 == this.poppedItems.length) {
                let d = sessionStorage.getItem("poppedItem");
                if (null != d) {
                  let c = JSON.parse(d);
                  this.poppedItems = c;
                }
              }
              if (null != a) {
                let d = JSON.parse(a);
                (this.breadcrumb = d),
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
                      this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.wholeBreadcrumb = this.commonService.wholeBreadcrumb);
                })),
              (this.breadCrumbMarginSubscription = this.commonService
                .getBreadCrumbMarginListener()
                .subscribe((a) => {
                  setTimeout(() => {
                    this.margin = a;
                  }, 200);
                })),
              (0, E.kT)(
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
                (0, E.kT)(
                  this.currentUrl,
                  this.poppedItems[this.poppedItems.length - 1],
                ) &&
                ((this.poppedItems = this.poppedItems.slice(
                  0,
                  this.poppedItems.length - 1,
                )),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems,
                )),
              2 == this.breadcrumb.length)
            ) {
              const a = this.breadcrumb[0],
                d = this.breadcrumb[1];
              a &&
                d &&
                a.params.tabId !== d.params.tabId &&
                ((this.breadcrumb = this.breadcrumb.slice(1)),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems,
                ));
            }
          }
          ngOnChanges(a) {}
          getIcon(a, d) {
            let c = "";
            return (
              "list" == a.url && (c = "listBreadcrumb"),
              "list" == a.url &&
                d === this.visibleCrumbs.length - 1 &&
                (c = "listBreadcrumbBlue"),
              "detail" == a.url && (c = "detailBreadcrumb"),
              "detail" == a.url &&
                d === this.visibleCrumbs.length - 1 &&
                (c = "detailBreadcrumbBlue"),
              "graphical" == a.url && (c = "canvasBreadcrumb"),
              "graphical" == a.url &&
                d === this.visibleCrumbs.length - 1 &&
                (c = "canvasBreadcrumbBlue"),
              c
            );
          }
          onClick(a, d, c) {
            if (
              "..." != a.name &&
              (this.lastCrumb.url != a.url ||
                !(0, E.JB)(this.lastCrumb.params, a.params))
            ) {
              const _ = a.url,
                T = this.commonService.getMagicMode();
              let y = a.params;
              T && (y = { ...y, magic: !0 }),
                this.router
                  .navigateByUrl("/loader", { skipLocationChange: !0 })
                  .then(() => {
                    this.router.navigate([_], { queryParams: y });
                  }),
                "visible" == c
                  ? (this.breadcrumb = this.breadcrumb.slice(
                      0,
                      this.hiddenCrumbs.length + d + 1,
                    ))
                  : "hidden" == c &&
                    (this.breadcrumb = this.breadcrumb.slice(0, d + 2)),
                this.commonService.setBreadcrumb(this.breadcrumb);
            }
          }
          static #e = (this.ɵfac = function (d) {
            return new (d || p)(i.Y36(x.v), i.Y36(S.F0));
          });
          static #t = (this.ɵcmp = i.Xpm({
            type: p,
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
            template: function (d, c) {
              1 & d &&
                (i.TgZ(0, "div", 0), i.YNc(1, b, 10, 10, "span", 1), i.qZA()),
                2 & d &&
                  (i.Q6J("ngStyle", i.VKq(2, O, c.margin + "px")),
                  i.xp6(1),
                  i.Q6J("ngForOf", c.visibleCrumbs));
            },
            dependencies: [e.mk, e.sg, e.O5, e.PC, U.Hw, k.VK, k.p6, e.OU],
            styles: [
              ".breadcrumb{display:flex;background-color:#fff;padding-left:24px}.breadcrumbIcon{width:14px;padding-bottom:1px;padding-right:4px}.crumbText{display:flex;align-items:center;height:2rem}.leadingCrumb{color:var(--primary-color);font-weight:500;font-size:.75rem;line-height:.975rem;cursor:default}.trailingCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem}.accordionCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem;cursor:default}.leadingCrumbicon{fill:var(--primary-color)}.trailingCrumbicon{fill:var(--text-body-5-color)}.trailingCrumb:hover{text-decoration:underline;cursor:pointer}.frontArrowActive{stroke:var(--primary-color)!important}.frontArrow{stroke:#adb5bd;height:12px;padding-bottom:12px}.hiddenCrumbs{display:block;color:var(--text-body-6-color);font-weight:400;font-size:.75rem;line-height:.975rem}.matMenu{max-height:14rem!important;width:15rem;overflow:scroll;border-radius:.25rem;box-shadow:0 0 4px #00000040}.menuItem{height:2rem;padding-left:.5rem;display:flex;align-items:center}.menuItem:hover{background-color:var(--table-row-hover);cursor:pointer}.menuItem:active{background-color:var(--table-row-active)}::-webkit-scrollbar{width:4px;height:4px;flex-shrink:0}::-webkit-scrollbar-track{background:white;width:.5rem;border-radius:8px}::-webkit-scrollbar-thumb{border-right:4px white transparent;background-clip:padding-box;background:var(--text-body-5-color);border-radius:12px}\n",
            ],
            encapsulation: 2,
          }));
        }
        return p;
      })();
    },
  },
]);
