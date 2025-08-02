"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [937],
  {
    8937: (ie, I, c) => {
      c.d(I, { I: () => ae });
      var w = c(6970),
        y = c(9347),
        f = c(8612),
        P = c(5500),
        E = c(4370),
        e = c(5879),
        k = c(4658),
        O = c(7462),
        A = c(2939),
        x = c(6814),
        D = c(617),
        p = c(5313),
        M = c(6223),
        W = c(3001),
        S = c(9206),
        B = c(4894),
        R = c(8290);
      function U(a, l) {
        1 & a && e._UZ(0, "mat-icon", 15),
          2 & a && e.Q6J("svgIcon", "buttonLoader");
      }
      function L(a, l) {
        if (
          (1 & a &&
            (e.TgZ(0, "div", 13), e.YNc(1, U, 1, 1, "mat-icon", 14), e.qZA()),
          2 & a)
        ) {
          const t = e.oxw();
          e.xp6(1), e.Q6J("ngIf", t.isLoading);
        }
      }
      function Z(a, l) {
        if ((1 & a && e._UZ(0, "app-filter", 19), 2 & a)) {
          const t = e.oxw(2);
          e.Q6J("element", t.filterElement);
        }
      }
      function N(a, l) {
        if ((1 & a && e._UZ(0, "app-paginator", 20), 2 & a)) {
          const t = e.oxw(2);
          e.Q6J("element", t.page_element);
        }
      }
      function K(a, l) {
        if (
          (1 & a &&
            (e.TgZ(0, "div", 16),
            e.YNc(1, Z, 1, 1, "app-filter", 17),
            e.YNc(2, N, 1, 1, "app-paginator", 18),
            e.qZA()),
          2 & a)
        ) {
          const t = e.oxw();
          e.xp6(1),
            e.Q6J("ngIf", !t.isLoading),
            e.xp6(1),
            e.Q6J("ngIf", !t.isLoading);
        }
      }
      function J(a, l) {
        1 & a && e._UZ(0, "th", 33);
      }
      const Q = function (a) {
        return { cursor: a };
      };
      function F(a, l) {
        if (1 & a) {
          const t = e.EpF();
          e.TgZ(0, "td", 34)(1, "input", 35),
            e.NdJ("ngModelChange", function (o) {
              const d = e.CHM(t).$implicit;
              return e.KtG((d.check = o));
            }),
            e.qZA()();
        }
        if (2 & a) {
          const t = l.$implicit,
            i = e.oxw(3);
          e.xp6(1),
            e.Q6J("disabled", i.alreadyAddedWidgets.includes(t._id))(
              "ngModel",
              t.check
            )(
              "ngStyle",
              e.VKq(
                3,
                Q,
                i.alreadyAddedWidgets.includes(t._id)
                  ? "not-allowed"
                  : "pointer"
              )
            );
        }
      }
      function V(a, l) {
        1 & a && (e.TgZ(0, "th", 36), e._uU(1, "Name"), e.qZA());
      }
      function Y(a, l) {
        if ((1 & a && (e.TgZ(0, "td", 37), e._uU(1), e.qZA()), 2 & a)) {
          const t = l.$implicit;
          e.xp6(1), e.hij(" ", t.name, " ");
        }
      }
      function H(a, l) {
        1 & a && e._UZ(0, "tr", 38);
      }
      const j = function (a, l) {
        return { "highlight-row": a, "selected-row": l };
      };
      function z(a, l) {
        if (1 & a) {
          const t = e.EpF();
          e.TgZ(0, "tr", 39),
            e.NdJ("mouseenter", function () {
              const n = e.CHM(t).$implicit,
                d = e.oxw(3);
              return e.KtG((d.hoveredRow = n));
            })("mouseleave", function () {
              e.CHM(t);
              const o = e.oxw(3);
              return e.KtG((o.hoveredRow = null));
            })("click", function () {
              const n = e.CHM(t).$implicit,
                d = e.oxw(3);
              return e.KtG(d.onChecked(n));
            }),
            e.qZA();
        }
        if (2 & a) {
          const t = l.$implicit,
            i = e.oxw(3);
          e.Q6J(
            "ngClass",
            e.WLB(1, j, i.hoveredRow === t && !t.check, t.check)
          );
        }
      }
      function G(a, l) {
        if (
          (1 & a &&
            (e.TgZ(0, "table", 24),
            e.ynx(1, 25),
            e.YNc(2, J, 1, 0, "th", 26),
            e.YNc(3, F, 2, 5, "td", 27),
            e.BQk(),
            e.ynx(4, 28),
            e.YNc(5, V, 2, 0, "th", 29),
            e.YNc(6, Y, 2, 1, "td", 30),
            e.BQk(),
            e.YNc(7, H, 1, 0, "tr", 31),
            e.YNc(8, z, 1, 4, "tr", 32),
            e.qZA()),
          2 & a)
        ) {
          const t = e.oxw(2);
          e.Q6J("dataSource", t.dataSource),
            e.xp6(7),
            e.Q6J("matHeaderRowDef", t.displayedColumns),
            e.xp6(1),
            e.Q6J("matRowDefColumns", t.displayedColumns);
        }
      }
      function $(a, l) {
        1 & a &&
          (e.TgZ(0, "div", 40), e._uU(1, " No Data in Widget List "), e.qZA());
      }
      function q(a, l) {
        if (
          (1 & a &&
            (e.TgZ(0, "div", 21),
            e.YNc(1, G, 9, 3, "table", 22),
            e.YNc(2, $, 2, 0, "div", 23),
            e.qZA()),
          2 & a)
        ) {
          const t = e.oxw();
          e.xp6(1),
            e.Q6J("ngIf", !t.isLoading),
            e.xp6(1),
            e.Q6J("ngIf", t.dataSource && 0 == t.dataSource.length);
        }
      }
      function X(a, l) {
        if ((1 & a && (e.TgZ(0, "p", 41), e._uU(1), e.qZA()), 2 & a)) {
          const t = e.oxw();
          e.xp6(1), e.hij(" ", t.createNew.name, " ");
        }
      }
      function ee(a, l) {
        if ((1 & a && e._UZ(0, "mat-icon", 42), 2 & a)) {
          const t = e.oxw();
          e.Q6J("svgIcon", t.addBtn.fIcon);
        }
      }
      function te(a, l) {
        if ((1 & a && (e.TgZ(0, "p", 41), e._uU(1), e.qZA()), 2 & a)) {
          const t = e.oxw();
          e.xp6(1), e.hij(" ", t.addBtn.name, " ");
        }
      }
      let ae = (() => {
        class a {
          constructor(t, i, o, n, d, r) {
            (this.commonService = t),
              (this.backendService = i),
              (this.snackBar = o),
              (this.dialog = n),
              (this.dialogRef = d),
              (this.data = r),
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
                  "margin-left": "24px",
                  width: "61px !important",
                  height: "32px !important",
                  "border-radius": "4px !important",
                  "font-family": "Poppins",
                  stroke: "#fff !important",
                  color: "#fff !important",
                  background: "var(--primary-color) !important",
                  "--button-hover-color": "#DEE2E6 !important",
                  "--button-click-color": "#CED4DA !important",
                },
                name: "Add",
                edit: { isEditable: !0 },
                key: "fields.addResource",
                _id: "00000000",
                fieldviews_id: "00000000",
              }),
              (this.createNew = {
                valRepresentation: 2,
                theme: {
                  width: "min-content !important",
                  height: "32px !important",
                  "border-radius": "4px !important",
                  color: "#326EE9",
                  "font-family": "Poppins",
                  stroke: "#326EE9 !important",
                },
                name: "Create New Widget",
                cta: {
                  click: {
                    type: 1,
                    detail: {
                      url: "addWidget",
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
                edit: { isEditable: !0 },
                1240: {
                  isVisible: !0,
                  theme: {
                    width: "22px !important",
                    height: "22px !important",
                    color: "#6C757D",
                    "--button-background-color": "#fff",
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
                },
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
            let i = `orgs_id in ['${t.orgId}'] and _id ne '00000000'`;
            this.alreadyAddedWidgetsInArray.length > 0 &&
              (i += `and _id nin [${this.alreadyAddedWidgets}]`);
            let o = {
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
                  query: i,
                  sort: "",
                  limit: `listTable limit ${this.itemsPerpage}`,
                  skip:
                    "listTable skip " +
                    (this.activepage > 0
                      ? this.activepage - 1
                      : this.activepage) *
                      this.itemsPerpage,
                },
                paginator: { query: i },
                query: "",
              },
              fieldViews: [],
              collection: "widgets",
              showHidden: !1,
            };
            this.searchText &&
              this.searchText.length > 0 &&
              ((o.fields.listTable.search = `name regex '${this.searchText}'`),
              (o.fields.paginator.search = o.fields.listTable.search)),
              (this.isLoading = !0),
              this.backendService.readv4(o).subscribe(
                (n) => {
                  console.log("!! response from read");
                  let d = n.result.data.listTable;
                  (this.dataSource = []),
                    (this.page_element = {
                      fValue: n.result.data.paginator,
                      itemPerPage: this.itemsPerpage,
                      pageNumber: this.activepage,
                      page_type: "modal",
                    }),
                    d &&
                      d.length > 0 &&
                      d.forEach((r) => {
                        this.dataSource.push(r);
                      }),
                    (this.isLoading = !1);
                },
                (n) => {}
              );
          }
          close() {
            this.dialogRef.close();
          }
          onChecked(t) {
            const i = this.selectedWidgets.findIndex((o) => o == t._id);
            -1 == i
              ? ((t.check = !0), this.selectedWidgets.push(t._id))
              : ((t.check = !1), this.selectedWidgets.splice(i, 1)),
              (this.selectedWidgetsTypeId[t._id] = t.widgettypes_id.key);
          }
          addBtnClicked(t) {
            if (this.selectedWidgets.length > 0) {
              let i = this.data.dashboard,
                o = {};
              o[i.canvasKey] = this.alreadyAddedWidgetsInArray.concat(
                this.selectedWidgets
              );
              let n = [];
              o[i.canvasKey].forEach((s) => {
                "string" == typeof s
                  ? n.push(s)
                  : Array.isArray(s) &&
                    s.forEach((h) => {
                      n.push(h);
                    });
              }),
                (o[i.canvasKey] = n),
                (o._id = i._id),
                (this.dataToBeUpdated.resource = o);
              const d = this.commonService.getUserCredentials(),
                r = {
                  orgs_id: d.orgId,
                  users_id: d.userId,
                  roles_id: d.roleId,
                  data: [o],
                  collection: this.collection,
                  viewMapId: i.viewMapId,
                  action: 1,
                };
              void 0 !== this.data.typeId &&
                "" !== this.data.typeId &&
                (r.typeId = this.data.typeId),
                this.backendService.updateAPI(r).subscribe(
                  (s) => {
                    let h = (0, f.wI)(s.data);
                    h.success
                      ? this.callGetViewMaps(this.selectedWidgets)
                      : this.showToaster(
                          { isError: !0 },
                          s.data[h.failedIndex || 0].message
                        );
                  },
                  (s) => {
                    401 == s.status && this.dialogRef.close(),
                      this.showToaster(
                        { isError: !0 },
                        "Failed to add widget. Please try again."
                      );
                  }
                );
            } else
              this.snackBar.openFromComponent(P.B, {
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
          addResourceModal(t) {
            (t.collection = "widgets"),
              (t.openInModal = !0),
              (t.useImport = !0),
              (t.addWidgetData = this.data);
            const i = window.innerWidth <= w.$j;
            this.dialog
              .open(E.B, {
                height: "80vh",
                width: i ? "100%" : "60vw",
                maxWidth: "100vw",
                maxHeight: "90vh",
                hasBackdrop: !0,
                autoFocus: !1,
                position: i ? { bottom: "0" } : void 0,
                panelClass: i ? "mobile-dialog" : "desktop-dialog",
                data: t,
              })
              .afterOpened()
              .subscribe(() => {
                this.dialogRef.close();
              });
          }
          callGetViewMaps(t) {
            let i = {},
              o = -1;
            this.commonService.setGraphicData({ isLoading: !0, data: null });
            const n = this.commonService.getNavbarFields(),
              d = this.commonService.getClickedNavbarField();
            console.log("These are selected widgets", t, this.collection, d, n);
            let r = "";
            for (const s in n) "widgets" == s && (r = n[s]);
            this.dialogRef.close(),
              t.forEach((s, h) => {
                const b = this.commonService.getUserCredentials();
                this.backendService
                  .getViewMap({
                    orgs_id: b.orgId,
                    users_id: b.userId,
                    roles_id: b.roleId,
                    source: r,
                    resourceId: s,
                    viewType: 4,
                  })
                  .subscribe(
                    (v) => {
                      o++,
                        (i[s] = v.result.viewmaps[0]),
                        this.dataToBeUpdated.widgetViewMaps.push(i[s]),
                        o == t.length - 1 && this.createFields(i);
                    },
                    (v) => {
                      (this.isLoading = !1),
                        this.showToaster(
                          { isError: !0 },
                          "Failed to add widget. Please try again."
                        );
                    }
                  );
              });
          }
          createFields(t) {
            const i = this.commonService.getUserCredentials();
            let o = {
              fType: 15,
              dbConfig: {
                source: this.collection,
                idex: !1,
                dbType: 0,
                primaryKey: "_id",
              },
            };
            const n = {
              orgs_id: i.orgId,
              users_id: i.userId,
              roles_id: i.roleId,
              data: [],
              collection: "fields",
              action: 1,
            };
            Object.keys(t).forEach((s) => {
              let h = structuredClone(o);
              (h.value = [s]), n.data.push(h);
            });
            let r = {};
            this.backendService.write(n).subscribe(
              (s) => {
                (0, f.wI)(s.data).success
                  ? (s.data.forEach((g) => {
                      t[g.data.value] && (r[g.data._id] = t[g.data.value]);
                      const v = this.commonService.getCanvasState("canvas");
                      this.commonService.setCanvasState(g.data.key, v),
                        this.dataToBeUpdated.fields.push(g.data);
                    }),
                    this.createFieldViews(t, s.data, r))
                  : (this.showToaster({ isError: !0 }, s.data[0].message),
                    this.commonService.setGraphicData({
                      isLoading: !1,
                      data: null,
                    }));
              },
              (s) => {
                this.showToaster(
                  { isError: !0 },
                  "Failed to add widget. Please try again."
                ),
                  this.commonService.setGraphicData({
                    isLoading: !1,
                    data: null,
                  });
              }
            );
          }
          createFieldViews(t, i, o) {
            const n = this.commonService.getUserCredentials();
            let d = {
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
              r = {
                orgs_id: n.orgId,
                users_id: n.userId,
                roles_id: n.roleId,
                data: [],
                collection: "fieldviews",
                action: 1,
              },
              s = [],
              h = Object.keys(t),
              b = [],
              g = {},
              v = this.data.existingWidgetDimension;
            h.forEach((u) => {
              b.push(w.aE[this.selectedWidgetsTypeId[u]] || w.aE.default);
            });
            let T = (0, f.UN)(12, 100, v, b);
            h.forEach((u, m) => {
              if (i[m] && T[m]) {
                let _ = i[m].data,
                  oe = T[m],
                  C = structuredClone(d);
                (C.name = _._id),
                  (C.fields_id = _._id),
                  (C.view[1240].layout = oe),
                  s.push(C),
                  (g[_._id] = { key: _.key });
              }
            }),
              (r.data = s),
              this.backendService.write(r).subscribe(
                (u) => {
                  let m = (0, f.wI)(u.data);
                  m.success
                    ? (u.data.forEach((_) => {
                        this.dataToBeUpdated.fieldViews.push(_.data),
                          g[_.data.fields_id] &&
                            ((g[_.data.fields_id].fieldviews_id = _.data._id),
                            o[_.data.fields_id] &&
                              (g[_.data.fields_id].viewMapId =
                                o[_.data.fields_id]._id));
                      }),
                      this.insertWidgetsIntoViewMap(g))
                    : this.showToaster(
                        { isError: !0 },
                        u.data[m.failedIndex || 0].message
                      );
                },
                (u) => {
                  this.showToaster(
                    { isError: !0 },
                    "Failed to add widget. Please try again."
                  ),
                    this.commonService.setGraphicData({
                      isLoading: !1,
                      data: null,
                    }),
                    console.log("!! error from write", u);
                }
              );
          }
          insertWidgetsIntoViewMap(t) {
            let i = structuredClone(this.data.dashboard.viewMap.view);
            this.viewMapHelperFunction(
              i.body,
              this.data.dashboard.canvasKey,
              t
            );
            const o = this.commonService.getUserCredentials();
            this.backendService
              .updateAPI({
                orgs_id: o.orgId,
                users_id: o.userId,
                roles_id: o.roleId,
                data: [{ view: i, _id: this.data.dashboard.viewMap._id }],
                collection: "viewmaps",
                viewMapId: this.data.dashboard.viewMap._id,
                action: 1,
              })
              .subscribe(
                (d) => {
                  let r = (0, f.wI)(d.data);
                  r.success
                    ? ((this.dataToBeUpdated.resourceViewMapView = i),
                      this.commonService.setGraphicData({
                        isLoading: !1,
                        data: this.dataToBeUpdated,
                      }),
                      this.showToaster(
                        { isSuccess: !0 },
                        "Widget added successfully!"
                      ))
                    : this.showToaster(
                        { isError: !0 },
                        d.data[r.failedIndex || 0].message
                      );
                },
                (d) => {
                  this.showToaster(
                    { isError: !0 },
                    "Failed to add widget. Please try again."
                  );
                }
              );
          }
          showToaster(t, i) {
            this.snackBar.openFromComponent(P.B, {
              duration: 5e3,
              horizontalPosition: "start",
              verticalPosition: "bottom",
              data: { title: i, ...t },
            });
          }
          viewMapHelperFunction(t, i, o) {
            if (void 0 !== t)
              for (let n in t)
                t[n].key == i &&
                  ((0, f.p)(t[n].childs) || void 0 === t[n].childs
                    ? ((t[n].childs = {}),
                      Object.keys(o).forEach((r) => {
                        t[n].childs[r] = o[r];
                      }))
                    : Object.keys(o).forEach((r) => {
                        t[n].childs[r] = o[r];
                      })),
                  !(0, f.p)(t[n].childs) &&
                    void 0 !== t[n].childs &&
                    this.viewMapHelperFunction(t[n].childs, i, o);
          }
          ngOnDestroy() {
            this.groupByPaginationSubscription &&
              this.groupByPaginationSubscription.unsubscribe(),
              this.getSearchTextSubscription &&
                this.getSearchTextSubscription.unsubscribe();
          }
          static #e = (this.ɵfac = function (i) {
            return new (i || a)(
              e.Y36(k.v),
              e.Y36(O.v),
              e.Y36(A.ux),
              e.Y36(y.uw),
              e.Y36(y.so),
              e.Y36(y.WI)
            );
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: a,
            selectors: [["app-add-widget-modal"]],
            decls: 16,
            vars: 9,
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
              ["class", "labelButton", 4, "ngIf"],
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
                3,
                "ngClass",
                "mouseenter",
                "mouseleave",
                "click",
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
              ],
              ["mat-header-cell", "", 1, "name-column"],
              ["mat-cell", "", 1, "name-column"],
              ["mat-header-row", "", 1, "custom-header-row"],
              [
                "mat-row",
                "",
                1,
                "custom-data-row",
                3,
                "ngClass",
                "mouseenter",
                "mouseleave",
                "click",
              ],
              [1, "emptyState"],
              [1, "labelButton"],
              ["mat-icon-button", "", 1, "iconStyle", 3, "svgIcon"],
            ],
            template: function (i, o) {
              1 & i &&
                (e.TgZ(0, "div", 0)(1, "div", 1)(2, "span", 2),
                e._uU(3, " Select Widget"),
                e.qZA(),
                e._UZ(4, "div", 3),
                e.TgZ(5, "app-button", 4),
                e.NdJ("click", function () {
                  return o.close();
                }),
                e.qZA()(),
                e.TgZ(6, "div", 5),
                e.YNc(7, L, 2, 1, "div", 6),
                e.YNc(8, K, 3, 2, "div", 7),
                e.YNc(9, q, 3, 2, "div", 8),
                e.qZA(),
                e.TgZ(10, "div", 9)(11, "button", 10),
                e.NdJ("click", function () {
                  return o.addResourceModal(o.createNew);
                }),
                e.YNc(12, X, 2, 1, "p", 11),
                e.qZA(),
                e.TgZ(13, "button", 10),
                e.NdJ("click", function () {
                  return o.addBtnClicked(o.addBtn);
                }),
                e.YNc(14, ee, 1, 1, "mat-icon", 12),
                e.YNc(15, te, 2, 1, "p", 11),
                e.qZA()()()),
                2 & i &&
                  (e.xp6(5),
                  e.Q6J("element", o.closeButtonPolicy),
                  e.xp6(2),
                  e.Q6J("ngIf", o.isLoading),
                  e.xp6(1),
                  e.Q6J("ngIf", !o.isLoading),
                  e.xp6(1),
                  e.Q6J("ngIf", !o.isLoading),
                  e.xp6(2),
                  e.Q6J("customStyle", o.createNew),
                  e.xp6(1),
                  e.Q6J("ngIf", void 0 !== o.createNew.name),
                  e.xp6(1),
                  e.Q6J("customStyle", o.addBtn),
                  e.xp6(1),
                  e.Q6J("ngIf", o.addBtn.fIcon),
                  e.xp6(1),
                  e.Q6J("ngIf", void 0 !== o.addBtn.name));
            },
            dependencies: [
              x.mk,
              x.O5,
              x.PC,
              D.Hw,
              p.BZ,
              p.fO,
              p.as,
              p.w1,
              p.Dz,
              p.nj,
              p.ge,
              p.ev,
              p.XQ,
              p.Gk,
              M.Wl,
              M.JJ,
              M.On,
              W.F,
              S.r,
              B.J,
              R.z,
            ],
            styles: [
              ".listViewListNormal[_ngcontent-%COMP%]{align-items:center;height:100%}.header[_ngcontent-%COMP%]{display:flex;align-items:center;height:2.5rem;background:var(--modal-header-color);font-family:Poppins;font-size:var(--H2);font-weight:500;line-height:15.6px;text-align:left;box-shadow:0 0 4px #00000040;justify-content:space-between;position:relative}.headingText[_ngcontent-%COMP%]{line-height:130%;padding-left:1.5rem;margin-top:4px;color:var(--global-header-text-color)}.fullTable[_ngcontent-%COMP%]::-webkit-scrollbar{width:12px}.fullTable[_ngcontent-%COMP%]::-webkit-scrollbar-track{background:var(--global-scroll-background);border-radius:12px}.fullTable[_ngcontent-%COMP%]::-webkit-scrollbar-thumb{background-color:var(--global-scroll-thumb-color);width:4px;border-radius:12px;border:4px solid transparent;background-clip:padding-box}.fullTable[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover{background-color:var(--global-scroll-thumb-color)}.loaderContainer[_ngcontent-%COMP%]{margin-top:2px;display:flex;justify-content:center;align-items:center;height:fill-available;height:-webkit-fill-available}.body[_ngcontent-%COMP%]{height:calc(100% - 92px + .75rem);overflow-y:hidden;background-color:var(--modal-body-color)}.pageSearchDiv[_ngcontent-%COMP%]{display:flex;flex-direction:row;padding-left:1.25rem;height:1.25rem;justify-content:space-between;padding-bottom:1.25rem;align-items:center;padding-top:1.5rem;background-color:var(--modal-body-color)}.searchbar[_ngcontent-%COMP%]{width:12.5rem;height:1.5rem}.fullTable[_ngcontent-%COMP%]{border-radius:4px;height:calc(100% - 64px);overflow:auto}.custom-table[_ngcontent-%COMP%]{width:100%;background-color:var(--table-body-bg-color)}.custom-table[_ngcontent-%COMP%]   .mat-mdc-header-cell[_ngcontent-%COMP%]{border:none!important;font-size:var(--H3)!important;font-family:Poppins!important;font-weight:500!important}.custom-table[_ngcontent-%COMP%]   .mat-mdc-cell[_ngcontent-%COMP%]{border:none!important;font-size:var(--H3)!important;color:var(--global-value-color);font-family:Poppins!important}.custom-header-row[_ngcontent-%COMP%], .custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{background-color:var(--table-header-color);height:32px;color:#fff;font-size:var(--H3)!important;font-weight:700;border:none!important;position:sticky;top:0;z-index:10000}.custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{font-size:var(--H3)!important;border:none!important;text-align:center;padding:16px}.custom-data-row[_ngcontent-%COMP%]{height:32px;background:var(--table-body-bg-color)}.custom-data-row[_ngcontent-%COMP%]   .mat-cell[_ngcontent-%COMP%]{text-align:left;padding:16px;font-size:var(--H3)!important}.custom-data-row[_ngcontent-%COMP%]:hover, .highlight-row[_ngcontent-%COMP%]{background-color:var(--table-row-hover);cursor:pointer}.selected-row[_ngcontent-%COMP%]{background-color:var(--table-row-active)!important}th.mat-header-cell[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center}.check-column[_ngcontent-%COMP%]{width:10%;text-align:center}.name-column[_ngcontent-%COMP%]{width:90%;text-align:left}.buttonStyle[_ngcontent-%COMP%]{width:100%;height:2rem;display:flex;align-items:center;justify-content:center;margin-left:1.5rem;background-color:var(--button-background-color);border:0;cursor:pointer;border-radius:4px;font-family:poppins}.buttonStyle[_ngcontent-%COMP%]:hover{background-color:var(--button-hover-color)}.buttonStyle[_ngcontent-%COMP%]:active{background-color:var(--button-click-color)}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.downArrow[_ngcontent-%COMP%]{stroke:red}.heightClass[_ngcontent-%COMP%]{height:200px;display:block}.labelButton[_ngcontent-%COMP%]{margin:.25rem;font-family:Poppins;color:inherit;display:flex;white-space:nowrap;font-size:var(--button-font-size);font-weight:var(--button-font-weight);line-height:var(--button-line-height)}.strokeClass[_ngcontent-%COMP%]{stroke:var(--primary-color);color:var(--primary-color)}.iconRegular[_ngcontent-%COMP%]{stroke:var(--body-regular)}.buttonLoader[_ngcontent-%COMP%]{width:24px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/4px 4px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 4px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}.button-text-color[_ngcontent-%COMP%]{color:#326ee9}.footer[_ngcontent-%COMP%]{height:2.5rem;box-shadow:0 0 6px #00000040;display:flex!important;align-items:center;justify-content:flex-end;position:sticky;bottom:0;right:0;width:-webkit-fill-available;width:fill-available;background:var(--modal-footer-color);padding-right:1.5rem}.emptyState[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;height:inherit;font-family:Poppins;font-size:var(--H3);font-weight:400;line-height:12px;text-align:left;color:#adb5bd}",
            ],
          }));
        }
        return a;
      })();
    },
  },
]);
