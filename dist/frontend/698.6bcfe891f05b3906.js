"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [698],
  {
    8937: (N, B, l) => {
      l.d(B, { I: () => X });
      var T = l(6970),
        i = l(7700),
        P = l(8612),
        U = l(5500),
        e = l(5879),
        W = l(4658),
        E = l(7462),
        L = l(2939),
        Z = l(6814),
        R = l(617),
        v = l(5313),
        A = l(6223),
        J = l(3001),
        p = l(9206),
        I = l(4894),
        o = l(8290);
      function r(s, _) {
        1 & s && e._UZ(0, "mat-icon", 15),
          2 & s && e.Q6J("svgIcon", "buttonLoader");
      }
      function d(s, _) {
        if (
          (1 & s &&
            (e.TgZ(0, "div", 13), e.YNc(1, r, 1, 1, "mat-icon", 14), e.qZA()),
          2 & s)
        ) {
          const t = e.oxw();
          e.xp6(1), e.Q6J("ngIf", t.isLoading);
        }
      }
      function f(s, _) {
        if ((1 & s && e._UZ(0, "app-filter", 19), 2 & s)) {
          const t = e.oxw(2);
          e.Q6J("element", t.filterElement);
        }
      }
      function C(s, _) {
        if ((1 & s && e._UZ(0, "app-paginator", 20), 2 & s)) {
          const t = e.oxw(2);
          e.Q6J("element", t.page_element);
        }
      }
      function x(s, _) {
        if (
          (1 & s &&
            (e.TgZ(0, "div", 16),
            e.YNc(1, f, 1, 1, "app-filter", 17),
            e.YNc(2, C, 1, 1, "app-paginator", 18),
            e.qZA()),
          2 & s)
        ) {
          const t = e.oxw();
          e.xp6(1),
            e.Q6J("ngIf", !t.isLoading),
            e.xp6(1),
            e.Q6J("ngIf", !t.isLoading);
        }
      }
      function D(s, _) {
        1 & s && e._UZ(0, "th", 33);
      }
      function K(s, _) {
        if (1 & s) {
          const t = e.EpF();
          e.TgZ(0, "td", 34)(1, "input", 35),
            e.NdJ("ngModelChange", function (a) {
              const m = e.CHM(t).$implicit;
              return e.KtG((m.check = a));
            })("click", function () {
              const c = e.CHM(t).$implicit,
                m = e.oxw(3);
              return e.KtG(m.onChecked(c));
            }),
            e.qZA()();
        }
        if (2 & s) {
          const t = _.$implicit,
            n = e.oxw(3);
          e.xp6(1),
            e.Q6J("disabled", n.alreadyAddedWidgets.includes(t._id))(
              "ngModel",
              t.check,
            );
        }
      }
      function Q(s, _) {
        1 & s && (e.TgZ(0, "th", 36), e._uU(1, "Name"), e.qZA());
      }
      function Y(s, _) {
        if ((1 & s && (e.TgZ(0, "td", 37), e._uU(1), e.qZA()), 2 & s)) {
          const t = _.$implicit;
          e.xp6(1), e.hij(" ", t.name, " ");
        }
      }
      function V(s, _) {
        1 & s && e._UZ(0, "tr", 38);
      }
      function j(s, _) {
        1 & s && e._UZ(0, "tr", 39);
      }
      function z(s, _) {
        if (
          (1 & s &&
            (e.TgZ(0, "table", 24),
            e.ynx(1, 25),
            e.YNc(2, D, 1, 0, "th", 26),
            e.YNc(3, K, 2, 2, "td", 27),
            e.BQk(),
            e.ynx(4, 28),
            e.YNc(5, Q, 2, 0, "th", 29),
            e.YNc(6, Y, 2, 1, "td", 30),
            e.BQk(),
            e.YNc(7, V, 1, 0, "tr", 31),
            e.YNc(8, j, 1, 0, "tr", 32),
            e.qZA()),
          2 & s)
        ) {
          const t = e.oxw(2);
          e.Q6J("dataSource", t.dataSource),
            e.xp6(7),
            e.Q6J("matHeaderRowDef", t.displayedColumns),
            e.xp6(1),
            e.Q6J("matRowDefColumns", t.displayedColumns);
        }
      }
      function H(s, _) {
        1 & s &&
          (e.TgZ(0, "div", 40), e._uU(1, " No Data in Widget List "), e.qZA());
      }
      function $(s, _) {
        if (
          (1 & s &&
            (e.TgZ(0, "div", 21),
            e.YNc(1, z, 9, 3, "table", 22),
            e.YNc(2, H, 2, 0, "div", 23),
            e.qZA()),
          2 & s)
        ) {
          const t = e.oxw();
          e.xp6(1),
            e.Q6J("ngIf", !t.isLoading),
            e.xp6(1),
            e.Q6J("ngIf", t.dataSource && 0 == t.dataSource.length);
        }
      }
      function G(s, _) {
        if ((1 & s && e._UZ(0, "mat-icon", 41), 2 & s)) {
          const t = e.oxw();
          e.Q6J("svgIcon", t.addBtn.fIcon);
        }
      }
      function q(s, _) {
        if ((1 & s && (e.TgZ(0, "p", 42), e._uU(1), e.qZA()), 2 & s)) {
          const t = e.oxw();
          e.xp6(1), e.hij(" ", t.addBtn.name, " ");
        }
      }
      let X = (() => {
        class s {
          constructor(t, n, a, c, m) {
            (this.commonService = t),
              (this.backendService = n),
              (this.snackBar = a),
              (this.dialogRef = c),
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
            console.log("This is the data", this.data),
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
                    this.getData(),
                    console.log("searchtext", this.searchText);
                })),
              (this.groupByPaginationSubscription = this.commonService
                .getGroupbyPagination()
                .subscribe((t) => {
                  console.log("Pagination data in add widget modal ", t),
                    (this.activepage = t.page),
                    this.getData();
                }));
          }
          getData() {
            const t = this.commonService.getUserCredentials();
            console.log("ALREADY ADDEDS ", this.alreadyAddedWidgets);
            let n = `orgs_id in ['${t.orgId}'] and _id ne '00000000'`;
            this.alreadyAddedWidgetsInArray.length > 0 &&
              (n += `and _id nin [${this.alreadyAddedWidgets}]`);
            let a = {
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
                  query: n,
                  sort: "",
                  limit: `listTable limit ${this.itemsPerpage}`,
                  skip:
                    "listTable skip " +
                    (this.activepage > 0
                      ? this.activepage - 1
                      : this.activepage) *
                      this.itemsPerpage,
                },
                paginator: { query: n },
                query: "",
              },
              fieldViews: [],
              collection: "widgets",
              showHidden: !1,
            };
            this.searchText &&
              this.searchText.length > 0 &&
              ((a.fields.listTable.search = `name regex '${this.searchText}'`),
              (a.fields.paginator.search = a.fields.listTable.search)),
              (this.isLoading = !0),
              this.backendService.readv4(a).subscribe(
                (c) => {
                  console.log("!! response from read", c);
                  let m = c.result.data.listTable;
                  (this.dataSource = []),
                    (this.page_element = {
                      fValue: c.result.data.paginator,
                      itemPerPage: this.itemsPerpage,
                      pageNumber: this.activepage,
                      page_type: "modal",
                    }),
                    m &&
                      m.length > 0 &&
                      m.forEach((u) => {
                        this.dataSource.push(u);
                      }),
                    console.log("This is the dataSource", this.dataSource),
                    (this.isLoading = !1);
                },
                (c) => {
                  console.log("!! error from read", c);
                },
              );
          }
          close() {
            this.dialogRef.close();
          }
          onChecked(t) {
            const n = this.selectedWidgets.findIndex((a) => a == t._id);
            -1 == n
              ? this.selectedWidgets.push(t._id)
              : this.selectedWidgets.splice(n, 1),
              (this.selectedWidgetsTypeId[t._id] = t.widgettypes_id.key);
          }
          addBtnClicked(t) {
            if (this.selectedWidgets.length > 0) {
              let n = this.data.dashboard,
                a = {};
              a[n.canvasKey] = this.alreadyAddedWidgetsInArray.concat(
                this.selectedWidgets,
              );
              let c = [];
              console.log("DATA ", a, n.canvasKey),
                a[n.canvasKey].forEach((h) => {
                  "string" == typeof h
                    ? c.push(h)
                    : Array.isArray(h) &&
                      h.forEach((b) => {
                        c.push(b);
                      });
                }),
                (a[n.canvasKey] = c),
                (a._id = n._id),
                (this.dataToBeUpdated.resource = a),
                console.log("This is the button", a, n);
              const m = this.commonService.getUserCredentials(),
                u = {
                  orgs_id: m.orgId,
                  users_id: m.userId,
                  roles_id: m.roleId,
                  data: [a],
                  collection: this.collection,
                  viewMapId: n.viewMapId,
                  action: 1,
                };
              void 0 !== this.data.typeId &&
                "" !== this.data.typeId &&
                (u.typeId = this.data.typeId),
                this.backendService.updateAPI(u).subscribe(
                  (h) => {
                    console.log("!! response from updateAPI", h),
                      this.callGetViewMaps(this.selectedWidgets);
                  },
                  (h) => {
                    console.log("!! error from updateAPI", h),
                      this.showToaster(
                        { isError: !0 },
                        "Failed to add widget. Please try again.",
                      );
                  },
                );
            }
          }
          callGetViewMaps(t) {
            console.log("These are selected widgets", t);
            let n = {},
              a = -1;
            this.commonService.setGraphicData({ isLoading: !0, data: null }),
              this.dialogRef.close(),
              t.forEach((c, m) => {
                const u = this.commonService.getUserCredentials();
                this.backendService
                  .getViewMap({
                    orgs_id: u.orgId,
                    users_id: u.userId,
                    roles_id: u.roleId,
                    source: "00001061",
                    resourceId: c,
                    viewType: 4,
                  })
                  .subscribe(
                    (b) => {
                      console.log(
                        "!! response from getView",
                        b,
                        this.alreadyAddedWidgets,
                      ),
                        a++,
                        (n[c] = b.result.viewmaps[0]),
                        this.dataToBeUpdated.widgetViewMaps.push(n[c]),
                        console.log("These are the total viewMaps", n, t, m),
                        a == t.length - 1 && this.createFields(n);
                    },
                    (b) => {
                      (this.isLoading = !1),
                        this.showToaster(
                          { isError: !0 },
                          "Failed to add widget. Please try again.",
                        ),
                        console.log("!! error from getViewMap", b);
                    },
                  );
              });
          }
          createFields(t) {
            const n = this.commonService.getUserCredentials();
            let a = {
              fType: 15,
              dbConfig: {
                source: this.collection,
                idex: !1,
                dbType: 0,
                primaryKey: "_id",
              },
            };
            const c = {
              orgs_id: n.orgId,
              users_id: n.userId,
              roles_id: n.roleId,
              data: [],
              collection: "fields",
              action: 1,
            };
            Object.keys(t).forEach((h) => {
              let b = structuredClone(a);
              (b.value = [h]),
                c.data.push(b),
                console.log("These are fields data", h, b, c.data, t);
            });
            let u = {};
            this.backendService.write(c).subscribe(
              (h) => {
                console.log("!! response from write", h.data);
                let b = !1;
                h.data.forEach((y) => {
                  t[y.data.value] && (u[y.data._id] = t[y.data.value]),
                    y.status > 300 && (b = !0),
                    this.dataToBeUpdated.fields.push(y.data);
                }),
                  b
                    ? (this.showToaster(
                        { isError: !0 },
                        "Failed to add widget. Please try again.",
                      ),
                      this.commonService.setGraphicData({
                        isLoading: !1,
                        data: null,
                      }))
                    : this.createFieldViews(t, h.data, u);
              },
              (h) => {
                this.showToaster(
                  { isError: !0 },
                  "Failed to add widget. Please try again.",
                ),
                  console.log("!! error from write", h);
              },
            );
          }
          createFieldViews(t, n, a) {
            const c = this.commonService.getUserCredentials();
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
              u = {
                orgs_id: c.orgId,
                users_id: c.userId,
                roles_id: c.roleId,
                data: [],
                collection: "fieldviews",
                action: 1,
              },
              h = [],
              b = Object.keys(t),
              y = [],
              M = {},
              F = this.data.existingWidgetDimension;
            b.forEach((w) => {
              y.push(T.aE[this.selectedWidgetsTypeId[w]] || T.aE.default);
            }),
              console.log("These are the new positions", F, y);
            let S = (0, P.UN)(12, 100, F, y);
            b.forEach((w, g) => {
              if (
                (console.log(
                  "These are the object keys",
                  b,
                  w,
                  g,
                  n[g],
                  n,
                  S[g],
                ),
                n[g] && S[g])
              ) {
                let k = n[g].data,
                  ee = S[g],
                  O = structuredClone(m);
                (O.name = k._id),
                  (O.fields_id = k._id),
                  (O.view[1240].layout = ee),
                  h.push(O),
                  console.log("These are the fieldViewsData", O),
                  (M[k._id] = { key: k.key });
              }
            }),
              console.log("These are the fieldViewsData", h),
              (u.data = h),
              this.backendService.write(u).subscribe(
                (w) => {
                  w.data.forEach((g) => {
                    console.log("These are the result", M, g.data),
                      this.dataToBeUpdated.fieldViews.push(g.data),
                      M[g.data.fields_id] &&
                        ((M[g.data.fields_id].fieldviews_id = g.data._id),
                        a[g.data.fields_id] &&
                          (M[g.data.fields_id].viewMapId =
                            a[g.data.fields_id]._id));
                  }),
                    this.insertWidgetsIntoViewMap(M),
                    console.log("!! response from write", w.data, M);
                },
                (w) => {
                  this.showToaster(
                    { isError: !0 },
                    "Failed to add widget. Please try again.",
                  ),
                    console.log("!! error from write", w);
                },
              ),
              console.log("These are the new positions", S);
          }
          insertWidgetsIntoViewMap(t) {
            let n = structuredClone(this.data.dashboard.viewMap.view);
            this.viewMapHelperFunction(
              n.body,
              this.data.dashboard.canvasKey,
              t,
            );
            const a = this.commonService.getUserCredentials();
            this.backendService
              .updateAPI({
                orgs_id: a.orgId,
                users_id: a.userId,
                roles_id: a.roleId,
                data: [{ view: n, _id: this.data.dashboard.viewMap._id }],
                collection: "viewmaps",
                viewMapId: this.data.dashboard.viewMap._id,
                action: 1,
              })
              .subscribe(
                (m) => {
                  console.log("!! response from updateAPI", m),
                    (this.dataToBeUpdated.resourceViewMapView = n),
                    console.log(
                      "!! response from updateAPI",
                      m,
                      this.dataToBeUpdated,
                    ),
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
                  console.log("!! error from updateAPI", m),
                    this.showToaster(
                      { isError: !0 },
                      "Failed to add widget. Please try again.",
                    );
                },
              );
          }
          showToaster(t, n) {
            this.snackBar.openFromComponent(U.B, {
              duration: 5e3,
              horizontalPosition: "start",
              verticalPosition: "bottom",
              data: { title: n, ...t },
            });
          }
          viewMapHelperFunction(t, n, a) {
            if (void 0 !== t)
              for (let c in t)
                t[c].key == n &&
                  ((0, P.p)(t[c].childs) || void 0 === t[c].childs
                    ? ((t[c].childs = {}),
                      Object.keys(a).forEach((u) => {
                        t[c].childs[u] = a[u];
                      }))
                    : Object.keys(a).forEach((u) => {
                        t[c].childs[u] = a[u];
                      })),
                  !(0, P.p)(t[c].childs) &&
                    void 0 !== t[c].childs &&
                    this.viewMapHelperFunction(t[c].childs, n, a);
          }
          ngOnDestroy() {
            this.groupByPaginationSubscription &&
              this.groupByPaginationSubscription.unsubscribe(),
              this.getSearchTextSubscription &&
                this.getSearchTextSubscription.unsubscribe();
          }
          static #e = (this.ɵfac = function (n) {
            return new (n || s)(
              e.Y36(W.v),
              e.Y36(E.v),
              e.Y36(L.ux),
              e.Y36(i.so),
              e.Y36(i.WI),
            );
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: s,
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
              ["style", "height: 1.25rem;", 3, "element", 4, "ngIf"],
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
            template: function (n, a) {
              1 & n &&
                (e.TgZ(0, "div", 0)(1, "div", 1)(2, "span", 2),
                e._uU(3, " Select Widget"),
                e.qZA(),
                e._UZ(4, "div", 3),
                e.TgZ(5, "app-button", 4),
                e.NdJ("click", function () {
                  return a.close();
                }),
                e.qZA()(),
                e.TgZ(6, "div", 5),
                e.YNc(7, d, 2, 1, "div", 6),
                e.YNc(8, x, 3, 2, "div", 7),
                e.YNc(9, $, 3, 2, "div", 8),
                e.qZA(),
                e.TgZ(10, "div", 9)(11, "button", 10),
                e.NdJ("click", function () {
                  return a.addBtnClicked(a.addBtn);
                }),
                e.YNc(12, G, 1, 1, "mat-icon", 11),
                e.YNc(13, q, 2, 1, "p", 12),
                e.qZA()()()),
                2 & n &&
                  (e.xp6(5),
                  e.Q6J("element", a.closeButtonPolicy),
                  e.xp6(2),
                  e.Q6J("ngIf", a.isLoading),
                  e.xp6(1),
                  e.Q6J("ngIf", !a.isLoading),
                  e.xp6(1),
                  e.Q6J("ngIf", !a.isLoading),
                  e.xp6(2),
                  e.Q6J("customStyle", a.addBtn),
                  e.xp6(1),
                  e.Q6J("ngIf", a.addBtn.fIcon),
                  e.xp6(1),
                  e.Q6J("ngIf", void 0 !== a.addBtn.name));
            },
            dependencies: [
              Z.O5,
              R.Hw,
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
              A.Wl,
              A.JJ,
              A.On,
              J.F,
              p.r,
              I.J,
              o.z,
            ],
            styles: [
              ".listViewListNormal[_ngcontent-%COMP%]{align-items:center;height:100%}.header[_ngcontent-%COMP%]{display:flex;align-items:center;height:2.5rem;background:#eaf1f8;font-family:Poppins;font-size:12px;font-weight:500;line-height:15.6px;text-align:left;box-shadow:0 0 4px #00000040;justify-content:space-between}.headingText[_ngcontent-%COMP%]{padding-left:1.5rem}.loaderContainer[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center;height:-webkit-fill-available}.body[_ngcontent-%COMP%]{height:calc(100% - 93px + .75rem);overflow-y:hidden}.pageSearchDiv[_ngcontent-%COMP%]{display:flex;flex-direction:row;padding-left:1.25rem;height:1.25rem;justify-content:space-between;padding-bottom:1.25rem;align-items:center;margin-top:1.5rem}.searchbar[_ngcontent-%COMP%]{width:12.5rem;height:1.5rem}.fullTable[_ngcontent-%COMP%]{margin:0 1rem;border:1px solid var(--Colors-Components-component-outline, #adb5bd);border-radius:4px;height:inherit;overflow:auto}.custom-table[_ngcontent-%COMP%]{width:100%}.custom-table[_ngcontent-%COMP%]   .mat-mdc-header-cell[_ngcontent-%COMP%]{border:none!important;font-size:12px!important;font-family:Poppins!important;font-weight:500!important}.custom-table[_ngcontent-%COMP%]   .mat-mdc-cell[_ngcontent-%COMP%]{border:none!important;font-size:12px!important;color:#6c757d;font-family:Poppins!important}.custom-header-row[_ngcontent-%COMP%], .custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{background-color:var(--table-header-color);height:32px;color:#fff;font-size:12px!important;font-weight:700;border:none!important;position:sticky;top:0;z-index:10000}.custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{font-size:12px!important;border:none!important;text-align:center;padding:16px}.custom-data-row[_ngcontent-%COMP%]{height:32px}.custom-data-row[_ngcontent-%COMP%]   .mat-cell[_ngcontent-%COMP%]{text-align:left;padding:16px;font-size:12px!important}th.mat-header-cell[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center}.check-column[_ngcontent-%COMP%]{width:10%;text-align:center}.name-column[_ngcontent-%COMP%]{width:90%;text-align:left}.buttonStyle[_ngcontent-%COMP%]{width:100%;height:2rem;display:flex;align-items:center;justify-content:center;background-color:var(--button-background-color);border:0;cursor:pointer;border-radius:4px;font-family:poppins}.buttonStyle[_ngcontent-%COMP%]:hover{background-color:var(--button-hover-color)}.buttonStyle[_ngcontent-%COMP%]:active{background-color:var(--button-click-color)}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.downArrow[_ngcontent-%COMP%]{stroke:red}.heightClass[_ngcontent-%COMP%]{height:200px;display:block}.labelButton[_ngcontent-%COMP%]{margin:.25rem;font-family:Poppins;color:inherit;font-size:var(--button-font-size);font-weight:var(--button-font-weight);line-height:var(--button-line-height)}.strokeClass[_ngcontent-%COMP%]{stroke:var(--primary-color);color:var(--primary-color)}.iconRegular[_ngcontent-%COMP%]{stroke:var(--body-regular)}.buttonLoader[_ngcontent-%COMP%]{width:24px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/4px 4px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 4px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}.button-text-color[_ngcontent-%COMP%]{color:#326ee9}.footer[_ngcontent-%COMP%]{height:2.5rem;width:407px;border-top:1px solid var(--Colors-Outlines-divider, #eaf1f8);box-shadow:0 4px 4px #00000040;display:flex!important;align-items:center;justify-content:flex-end;position:sticky;bottom:0;right:0;width:-webkit-fill-available;background:#ffffff;padding-right:2rem}.emptyState[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;height:inherit;font-family:Poppins;font-size:12px;font-weight:400;line-height:12px;text-align:left;color:#adb5bd}",
            ],
          }));
        }
        return s;
      })();
    },
    5013: (N, B, l) => {
      l.d(B, { L: () => J });
      var T = l(8612),
        i = l(5879),
        P = l(4658),
        U = l(1896),
        e = l(6814),
        W = l(617),
        E = l(6311);
      function L(p, I) {
        if ((1 & p && i._UZ(0, "mat-icon", 9), 2 & p)) {
          const o = i.oxw(),
            r = o.$implicit,
            d = o.index,
            f = i.oxw();
          i.Q6J("svgIcon", f.getIcon(r, d));
        }
      }
      function Z(p, I) {
        if ((1 & p && i._UZ(0, "mat-icon", 10), 2 & p)) {
          const o = i.oxw().index,
            r = i.oxw();
          i.Q6J(
            "ngClass",
            o === r.visibleCrumbs.length - 2 ? "frontArrowActive" : "",
          );
        }
      }
      function R(p, I) {
        if (1 & p) {
          const o = i.EpF();
          i.TgZ(0, "div", 11),
            i.NdJ("click", function () {
              const d = i.CHM(o),
                f = d.$implicit,
                C = d.index,
                x = i.oxw(2);
              return i.KtG(x.onClick(f, C, "hidden"));
            }),
            i._UZ(1, "mat-icon", 9),
            i.TgZ(2, "a", 12),
            i._uU(3),
            i.ALo(4, "slice"),
            i.qZA()();
        }
        if (2 & p) {
          const o = I.$implicit,
            r = i.oxw(2);
          i.xp6(1),
            i.Q6J("svgIcon", r.getIcon(o, 0)),
            i.xp6(2),
            i.Oqu(
              o.name && o.name.length > 25
                ? i.Dn7(4, 2, o.name, 0, 22) + "..."
                : o.name,
            );
        }
      }
      function v(p, I) {
        if (1 & p) {
          const o = i.EpF();
          i.TgZ(0, "span", 2)(1, "span", 2),
            i.YNc(2, L, 1, 1, "mat-icon", 3),
            i.TgZ(3, "a", 4),
            i.NdJ("click", function () {
              const d = i.CHM(o),
                f = d.$implicit,
                C = d.index,
                x = i.oxw();
              return i.KtG(x.onClick(f, C, "visible"));
            }),
            i._uU(4),
            i.ALo(5, "slice"),
            i.qZA(),
            i.YNc(6, Z, 1, 1, "mat-icon", 5),
            i.TgZ(7, "mat-menu", 6, 7),
            i.YNc(9, R, 5, 6, "div", 8),
            i.qZA()()();
        }
        if (2 & p) {
          const o = I.$implicit,
            r = I.index,
            d = i.MAs(8),
            f = i.oxw();
          i.xp6(2),
            i.Q6J("ngIf", "..." != o.name && "" != o.url),
            i.xp6(1),
            i.Q6J(
              "ngClass",
              r === f.visibleCrumbs.length - 1
                ? "leadingCrumb"
                : "" != o.url
                  ? "trailingCrumb"
                  : "accordionCrumb",
            )("matMenuTriggerFor", "..." == o.name ? d : null),
            i.xp6(1),
            i.Oqu(
              o.name && o.name.length > 25
                ? i.Dn7(5, 6, o.name, 0, 22) + "..."
                : o.name,
            ),
            i.xp6(2),
            i.Q6J("ngIf", r != f.visibleCrumbs.length - 1),
            i.xp6(3),
            i.Q6J("ngForOf", f.hiddenCrumbs);
        }
      }
      const A = function (p) {
        return { "margin-inline": p };
      };
      let J = (() => {
        class p {
          constructor(o, r) {
            (this.commonService = o),
              (this.router = r),
              (this.currentUrl = this.router.url),
              (this.margin = 0),
              console.log("breadcrumb constructor");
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
              console.log(
                "breadcrumb init",
                this.breadcrumb,
                this.visibleCrumbs,
                this.hiddenCrumbs,
                this.router.url,
              ),
              this.breadcrumb && 0 == this.breadcrumb.length)
            ) {
              const o = localStorage.getItem("lastBreadcrumb");
              if (this.poppedItems && 0 == this.poppedItems.length) {
                const r = localStorage.getItem("poppedItem");
                if (null != r) {
                  let d = JSON.parse(r);
                  this.poppedItems = d;
                }
              }
              if (null != o) {
                console.log("localstorage", o, this.visibleCrumbs);
                let r = JSON.parse(o);
                (this.breadcrumb = r),
                  console.log(
                    "local calling from breadcrumb",
                    this.breadcrumb,
                    r,
                  ),
                  this.commonService.setBreadcrumb(
                    this.breadcrumb,
                    this.poppedItems,
                  ),
                  (this.breadcrumb = this.commonService.breadcrumb),
                  (this.visibleCrumbs = this.commonService.visibleCrumb),
                  (this.hiddenCrumbs = this.commonService.hiddenCrumb),
                  (this.poppedItems = this.commonService.poppedItem),
                  (this.lastCrumb =
                    this.breadcrumb[this.breadcrumb.length - 1]),
                  console.log(
                    "localstorage",
                    o,
                    this.poppedItems,
                    r,
                    this.visibleCrumbs,
                    this.breadcrumb,
                  );
              }
            }
            if (
              ((this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1]),
              (this.breadCrumbSubscription = this.commonService
                .getBreadcrumbListener()
                .subscribe((o) => {
                  console.log(
                    "local from listener",
                    this.breadcrumb,
                    this.visibleCrumbs,
                  ),
                    (this.breadcrumb = this.commonService.breadcrumb),
                    (this.visibleCrumbs = this.commonService.visibleCrumb),
                    (this.hiddenCrumbs = this.commonService.hiddenCrumb),
                    (this.poppedItems = this.commonService.poppedItem),
                    (this.lastCrumb =
                      this.breadcrumb[this.breadcrumb.length - 1]);
                })),
              (this.breadCrumbMarginSubscription = this.commonService
                .getBreadCrumbMarginListener()
                .subscribe((o) => {
                  console.log("Margin Loaded", o),
                    setTimeout(() => {
                      this.margin = o;
                    }, 200);
                })),
              console.log(
                "curl",
                this.currentUrl,
                this.breadcrumb[this.breadcrumb.length - 1],
              ),
              console.log(
                "curl",
                this.compareUrlAndObject(
                  this.currentUrl,
                  this.breadcrumb[this.breadcrumb.length - 2],
                ),
              ),
              this.compareUrlAndObject(
                this.currentUrl,
                this.breadcrumb[this.breadcrumb.length - 2],
              ) &&
                structuredClone(this.poppedItems) &&
                (console.log(
                  "curl back",
                  structuredClone(this.poppedItems),
                  this.compareUrlAndObject(
                    this.currentUrl,
                    this.breadcrumb[this.breadcrumb.length - 2],
                  ),
                ),
                this.poppedItems.push(
                  this.breadcrumb[this.breadcrumb.length - 1],
                ),
                console.log("curl compar back item", this.poppedItems),
                (this.breadcrumb = this.breadcrumb.slice(
                  0,
                  this.breadcrumb.length - 1,
                )),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems,
                ),
                console.log("curl back ites", this.breadcrumb)),
              console.log(
                "curl comparing up",
                this.currentUrl,
                this.poppedItems[0],
                this.poppedItems.length,
              ),
              this.poppedItems &&
                this.poppedItems.length > 0 &&
                (console.log(
                  "curl comparing",
                  this.currentUrl,
                  this.poppedItems,
                  this.poppedItems.length,
                  this.compareUrlAndObject(
                    this.currentUrl,
                    this.poppedItems[0],
                  ),
                ),
                this.compareUrlAndObject(
                  this.currentUrl,
                  this.poppedItems[this.poppedItems.length - 1],
                )))
            ) {
              console.log("curl forward");
              let o = this.poppedItems[this.poppedItems.length - 1];
              (this.poppedItems = this.poppedItems.slice(
                0,
                this.poppedItems.length - 1,
              )),
                console.log("curl forward item", this.poppedItems, o),
                this.breadcrumb.push(o),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems,
                );
            }
          }
          ngOnChanges(o) {
            console.log("changed...");
          }
          getIcon(o, r) {
            let d = "";
            return (
              "list" == o.url && (d = "listBreadcrumb"),
              "list" == o.url &&
                r === this.visibleCrumbs.length - 1 &&
                (d = "listBreadcrumbBlue"),
              "detail" == o.url && (d = "detailBreadcrumb"),
              "detail" == o.url &&
                r === this.visibleCrumbs.length - 1 &&
                (d = "detailBreadcrumbBlue"),
              "graphical" == o.url && (d = "canvasBreadcrumb"),
              "graphical" == o.url &&
                r === this.visibleCrumbs.length - 1 &&
                (d = "canvasBreadcrumbBlue"),
              d
            );
          }
          onClick(o, r, d) {
            if (
              (console.log("onclick...", this.lastCrumb, ">>>>", o),
              console.log(
                "current url:",
                o,
                r,
                d,
                this.breadcrumb,
                this.visibleCrumbs,
                this.hiddenCrumbs,
                !(0, T.JB)(this.lastCrumb.params, o.params),
              ),
              "..." != o.name &&
                (this.lastCrumb.url != o.url ||
                  !(0, T.JB)(this.lastCrumb.params, o.params)))
            ) {
              const f = o.url,
                C = this.commonService.getMagicMode();
              let x = o.params;
              C && (x = { ...x, magic: !0 }),
                this.router
                  .navigateByUrl("/loader", { skipLocationChange: !0 })
                  .then(() => {
                    this.router.navigate([f], { queryParams: x });
                  }),
                "visible" == d
                  ? (this.breadcrumb = this.breadcrumb.slice(
                      0,
                      this.hiddenCrumbs.length + r + 1,
                    ))
                  : "hidden" == d &&
                    (this.breadcrumb = this.breadcrumb.slice(0, r + 2)),
                console.log("slicing by:", this.hiddenCrumbs, r, r + 2),
                this.commonService.setBreadcrumb(this.breadcrumb);
            }
          }
          compareUrlAndObject(o, r) {
            if (null != r) {
              const d = this.extractParams(o);
              return (
                console.log("curl params", d),
                console.log("Object CURL Params:", r.params, r[0]?.params),
                d.url === r.url &&
                  d.key === r.params.key &&
                  d.resourceId === r.params.resourceId &&
                  d.collection === r.params.collection
              );
            }
            return !1;
          }
          extractParams(o) {
            const r = o.split("?"),
              d = r[0].slice(1),
              f = r[1] ? r[1].split("&") : [],
              C = {};
            return (
              f.forEach((x) => {
                const [D, K] = x.split("=");
                D && (C[D] = decodeURIComponent(K || ""));
              }),
              {
                url: d,
                resourceId: C.resourceId,
                key: C.key || "",
                collection: C.collection || "",
              }
            );
          }
          static #e = (this.ɵfac = function (r) {
            return new (r || p)(i.Y36(P.v), i.Y36(U.F0));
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
            template: function (r, d) {
              1 & r &&
                (i.TgZ(0, "div", 0), i.YNc(1, v, 10, 10, "span", 1), i.qZA()),
                2 & r &&
                  (i.Q6J("ngStyle", i.VKq(2, A, d.margin + "px")),
                  i.xp6(1),
                  i.Q6J("ngForOf", d.visibleCrumbs));
            },
            dependencies: [e.mk, e.sg, e.O5, e.PC, W.Hw, E.VK, E.p6, e.OU],
            styles: [
              ".breadcrumb{display:flex;background-color:#fff;padding-left:24px}.breadcrumbIcon{width:14px;padding-bottom:1px;padding-right:4px}.crumbText{display:flex;align-items:center;height:2rem}.leadingCrumb{color:var(--primary-color);font-weight:500;font-size:.75rem;line-height:.975rem;cursor:default}.trailingCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem}.accordionCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem;cursor:default}.leadingCrumbicon{fill:var(--primary-color)}.trailingCrumbicon{fill:var(--text-body-5-color)}.trailingCrumb:hover{text-decoration:underline;cursor:pointer}.frontArrowActive{stroke:var(--primary-color)!important}.frontArrow{stroke:#adb5bd;height:12px;padding-bottom:12px}.hiddenCrumbs{display:block;color:var(--text-body-6-color);font-weight:400;font-size:.75rem;line-height:.975rem}.matMenu{max-height:14rem!important;width:15rem;overflow:scroll;border-radius:.25rem;box-shadow:0 0 4px #00000040}.menuItem{height:2rem;padding-left:.5rem;display:flex;align-items:center}.menuItem:hover{background-color:var(--table-row-hover);cursor:pointer}.menuItem:active{background-color:var(--table-row-active)}::-webkit-scrollbar{width:4px;flex-shrink:0}::-webkit-scrollbar-track{background:white;width:.5rem;border-radius:8px}::-webkit-scrollbar-thumb{border-right:4px white transparent;background-clip:padding-box;background:var(--text-body-5-color);border-radius:12px}\n",
            ],
            encapsulation: 2,
          }));
        }
        return p;
      })();
    },
  },
]);
