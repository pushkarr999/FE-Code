"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [698],
  {
    8937: (K, D, c) => {
      c.d(D, { I: () => ee });
      var O = c(6970),
        o = c(7700),
        w = c(8612),
        e = c(5879),
        M = c(4658),
        B = c(7462),
        A = c(6814),
        S = c(617),
        C = c(5313),
        I = c(6223),
        W = c(3001),
        Z = c(9206),
        U = c(4894),
        _ = c(4669);
      function v(n, u) {
        1 & n && e._UZ(0, "mat-icon", 15),
          2 & n && e.Q6J("svgIcon", "buttonLoader");
      }
      function a(n, u) {
        if (
          (1 & n &&
            (e.TgZ(0, "div", 14), e.YNc(1, v, 1, 1, "mat-icon", 13), e.qZA()),
          2 & n)
        ) {
          const t = e.oxw();
          e.xp6(1), e.Q6J("ngIf", t.isLoading);
        }
      }
      function l(n, u) {
        if ((1 & n && e._UZ(0, "app-filter", 18), 2 & n)) {
          const t = e.oxw(2);
          e.Q6J("element", t.filterElement);
        }
      }
      function g(n, u) {
        if ((1 & n && e._UZ(0, "app-paginator", 18), 2 & n)) {
          const t = e.oxw(2);
          e.Q6J("element", t.page_element);
        }
      }
      function b(n, u) {
        if (
          (1 & n &&
            (e.TgZ(0, "div", 16),
            e.YNc(1, l, 1, 1, "app-filter", 17),
            e.YNc(2, g, 1, 1, "app-paginator", 17),
            e.qZA()),
          2 & n)
        ) {
          const t = e.oxw();
          e.xp6(1),
            e.Q6J("ngIf", !t.isLoading),
            e.xp6(1),
            e.Q6J("ngIf", !t.isLoading);
        }
      }
      function T(n, u) {
        1 & n && e._UZ(0, "th", 31);
      }
      function Q(n, u) {
        if (1 & n) {
          const t = e.EpF();
          e.TgZ(0, "td", 32)(1, "input", 33),
            e.NdJ("ngModelChange", function (i) {
              const m = e.CHM(t).$implicit;
              return e.KtG((m.check = i));
            })("click", function () {
              const s = e.CHM(t).$implicit,
                m = e.oxw(3);
              return e.KtG(m.onChecked(s));
            }),
            e.qZA()();
        }
        if (2 & n) {
          const t = u.$implicit,
            r = e.oxw(3);
          e.xp6(1),
            e.Q6J("disabled", r.alreadyAddedWidgets.includes(t._id))(
              "ngModel",
              t.check,
            );
        }
      }
      function R(n, u) {
        1 & n && (e.TgZ(0, "th", 34), e._uU(1, "Name"), e.qZA());
      }
      function N(n, u) {
        if ((1 & n && (e.TgZ(0, "td", 35), e._uU(1), e.qZA()), 2 & n)) {
          const t = u.$implicit;
          e.xp6(1), e.hij(" ", t.name, " ");
        }
      }
      function F(n, u) {
        1 & n && e._UZ(0, "tr", 36);
      }
      function Y(n, u) {
        1 & n && e._UZ(0, "tr", 37);
      }
      function j(n, u) {
        if (
          (1 & n &&
            (e.TgZ(0, "table", 22),
            e.ynx(1, 23),
            e.YNc(2, T, 1, 0, "th", 24),
            e.YNc(3, Q, 2, 2, "td", 25),
            e.BQk(),
            e.ynx(4, 26),
            e.YNc(5, R, 2, 0, "th", 27),
            e.YNc(6, N, 2, 1, "td", 28),
            e.BQk(),
            e.YNc(7, F, 1, 0, "tr", 29),
            e.YNc(8, Y, 1, 0, "tr", 30),
            e.qZA()),
          2 & n)
        ) {
          const t = e.oxw(2);
          e.Q6J("dataSource", t.dataSource),
            e.xp6(7),
            e.Q6J("matHeaderRowDef", t.displayedColumns),
            e.xp6(1),
            e.Q6J("matRowDefColumns", t.displayedColumns);
        }
      }
      function z(n, u) {
        1 & n &&
          (e.TgZ(0, "div", 38), e._uU(1, " No Data in Widget List "), e.qZA());
      }
      function H(n, u) {
        if (
          (1 & n &&
            (e.TgZ(0, "div", 19),
            e.YNc(1, j, 9, 3, "table", 20),
            e.YNc(2, z, 2, 0, "div", 21),
            e.qZA()),
          2 & n)
        ) {
          const t = e.oxw();
          e.xp6(1),
            e.Q6J("ngIf", !t.isLoading),
            e.xp6(1),
            e.Q6J("ngIf", t.dataSource && 0 == t.dataSource.length);
        }
      }
      function V(n, u) {
        if ((1 & n && e._UZ(0, "mat-icon", 39), 2 & n)) {
          const t = e.oxw();
          e.Q6J("svgIcon", t.addBtn.fIcon);
        }
      }
      function $(n, u) {
        if ((1 & n && (e.TgZ(0, "p", 40), e._uU(1), e.qZA()), 2 & n)) {
          const t = e.oxw();
          e.xp6(1), e.hij(" ", t.addBtn.label, " ");
        }
      }
      function G(n, u) {
        if ((1 & n && e._UZ(0, "mat-icon", 39), 2 & n)) {
          const t = e.oxw();
          e.Q6J("svgIcon", t.addBtn.fIcon);
        }
      }
      function q(n, u) {
        if ((1 & n && (e.TgZ(0, "p", 40), e._uU(1), e.qZA()), 2 & n)) {
          const t = e.oxw();
          e.xp6(1), e.hij(" ", t.addBtn.label, " ");
        }
      }
      function X(n, u) {
        1 & n && e._UZ(0, "mat-icon", 15),
          2 & n && e.Q6J("svgIcon", "buttonLoader");
      }
      let ee = (() => {
        class n {
          constructor(t, r, i, s) {
            (this.commonService = t),
              (this.backendService = r),
              (this.dialogRef = i),
              (this.data = s),
              (this.activepage = 1),
              (this.searchText = ""),
              (this.itemsPerpage = 12),
              (this.filterElement = {
                valRepresentation: 10,
                placeHolder: "Fields",
                page_type: "modal",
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
                label: "Add",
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
                  "--button-hover-color": "#F8F9FA",
                  "--button-click-color": "#E9ECEF",
                },
                valRepresentation: 2,
                fIcon: "modalcross",
                label: "",
                visibility: 1,
                canEdit: !1,
                stroke: !1,
                white: !0,
                elementType: 11,
              }),
              (this.isLoading = !0),
              (this.alreadyAddedWidgets = []),
              (this.selectedWidgets = []),
              (this.selectedWidgetsTypeId = {}),
              (this.dataSource = []);
          }
          ngOnInit() {
            console.log("This is the data", this.data),
              this.data.widgets.forEach((i) => {
                this.alreadyAddedWidgets.push(i.value);
              });
            const t = this.commonService.getUserCredentials();
            let r = {
              orgs_id: t.orgId,
              users_id: t.userId,
              roles_id: t.roleId,
              fields: {
                listTable: {
                  _id: 1,
                  name: 1,
                  check: 1,
                  widgettypes_id: 1,
                  query: `orgs_id in ['${t.orgId}']`,
                  sort: "",
                  limit: "listTable limit 10",
                  skip: "listTable skip 0",
                },
                query: "",
              },
              fieldViews: [],
              collection: "widgets",
              showHidden: !1,
            };
            (this.isLoading = !0),
              this.backendService.readv4(r).subscribe(
                (i) => {
                  console.log("!! response from read", i);
                  let s = i.result.data.listTable;
                  s.forEach((m) => {
                    m.check = !!this.alreadyAddedWidgets.includes(m._id);
                  }),
                    (this.dataSource = s),
                    console.log("This is the dataSource", this.dataSource),
                    (this.isLoading = !1);
                },
                (i) => {
                  console.log("!! error from read", i);
                },
              );
          }
          close() {
            this.dialogRef.close();
          }
          onChecked(t) {
            this.selectedWidgets.push(t._id),
              (this.selectedWidgetsTypeId[t._id] = t.widgettypes_id.key);
          }
          addBtnClicked(t) {
            if (this.selectedWidgets.length > 0) {
              let r = this.data.dashboard,
                i = {};
              i[r.canvasKey] = this.alreadyAddedWidgets.concat(
                this.selectedWidgets,
              );
              let s = [];
              i[r.canvasKey].forEach((d) => {
                "string" == typeof d
                  ? s.push(d)
                  : Array.isArray(d) &&
                    d.forEach((p) => {
                      s.push(p);
                    });
              }),
                (i[r.canvasKey] = s),
                (i._id = r._id),
                console.log("This is the button", i, r);
              const m = this.commonService.getUserCredentials();
              this.backendService
                .updateAPI({
                  orgs_id: m.orgId,
                  users_id: m.userId,
                  roles_id: m.roleId,
                  data: [i],
                  collection: "dashboards",
                  viewMapId: r.viewMapId,
                  action: 1,
                })
                .subscribe(
                  (d) => {
                    console.log("!! response from updateAPI", d),
                      this.callGetViewMaps(this.selectedWidgets);
                  },
                  (d) => {
                    console.log("!! error from updateAPI", d);
                  },
                );
            }
          }
          callGetViewMaps(t) {
            console.log("These are selected widgets", t);
            let r = {},
              i = -1;
            t.forEach((s, m) => {
              const h = this.commonService.getUserCredentials();
              this.backendService
                .getViewMap({
                  orgs_id: h.orgId,
                  users_id: h.userId,
                  roles_id: h.roleId,
                  source: "widgets",
                  resourceId: s,
                  viewType: 4,
                })
                .subscribe(
                  (p) => {
                    console.log(
                      "!! response from getView",
                      p,
                      this.alreadyAddedWidgets,
                    ),
                      i++,
                      (r[s] = p.result.viewmaps[0]),
                      console.log("These are the total viewMaps", r, t, m),
                      i == t.length - 1 && this.createFields(r);
                  },
                  (p) => {
                    (this.isLoading = !1),
                      console.log("!! error from getViewMap", p);
                  },
                );
            });
          }
          createFields(t) {
            const r = this.commonService.getUserCredentials();
            let i = {
              type: 15,
              dbConfig: {
                source: "dashboards",
                index: !1,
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
            Object.keys(t).forEach((d) => {
              let p = structuredClone(i);
              (p.value = d),
                s.data.push(p),
                console.log("These are fields data", d, p, s.data, t);
            });
            let h = {};
            this.backendService.write(s).subscribe(
              (d) => {
                console.log("!! response from write", d.data),
                  d.data.forEach((p) => {
                    t[p.data.value] && (h[p.data._id] = t[p.data.value]);
                  }),
                  this.createFieldViews(t, d.data, h);
              },
              (d) => {
                console.log("!! error from write", d);
              },
            );
          }
          createFieldViews(t, r, i) {
            const s = this.commonService.getUserCredentials();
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
              h = {
                orgs_id: s.orgId,
                users_id: s.userId,
                roles_id: s.roleId,
                data: [],
                collection: "fieldviews",
                action: 1,
              },
              d = [],
              p = Object.keys(t),
              L = [],
              y = {},
              J = this.data.existingWidgetDimension;
            p.forEach((x) => {
              L.push(O.aE[this.selectedWidgetsTypeId[x]]);
            }),
              console.log("These are the new positions", J, L);
            let E = (0, w.UN)(12, 100, J, L);
            p.forEach((x, f) => {
              if (
                (console.log(
                  "These are the object keys",
                  p,
                  x,
                  f,
                  r[f],
                  r,
                  E[f],
                ),
                r[f] && E[f])
              ) {
                let k = r[f].data,
                  te = E[f],
                  P = structuredClone(m);
                (P.name = k._id),
                  (P.fields_id = k._id),
                  (P.view[1240].layout = te),
                  d.push(P),
                  console.log("These are the fieldViewsData", P),
                  (y[k._id] = { key: k.key });
              }
            }),
              console.log("These are the fieldViewsData", d),
              (h.data = d),
              this.backendService.write(h).subscribe(
                (x) => {
                  x.data.forEach((f) => {
                    console.log("These are the result", y, f.data),
                      y[f.data.fields_id] &&
                        ((y[f.data.fields_id].fieldviews_id = f.data._id),
                        i[f.data.fields_id] &&
                          (y[f.data.fields_id].viewMapId =
                            i[f.data.fields_id]._id));
                  }),
                    this.insertWidgetsIntoViewMap(y),
                    console.log("!! response from write", x.data, y);
                },
                (x) => {
                  console.log("!! error from write", x);
                },
              ),
              console.log("These are the new positions", E);
          }
          insertWidgetsIntoViewMap(t) {
            let r = structuredClone(this.data.dashboard.viewMap.view);
            this.viewMapHelperFunction(
              r.body,
              this.data.dashboard.canvasKey,
              t,
            );
            const i = this.commonService.getUserCredentials();
            this.backendService
              .updateAPI({
                orgs_id: i.orgId,
                users_id: i.userId,
                roles_id: i.roleId,
                data: [{ view: r, _id: this.data.dashboard.viewMap._id }],
                collection: "viewmaps",
                viewMapId: this.data.dashboard.viewMap._id,
                action: 1,
              })
              .subscribe(
                (m) => {
                  console.log("!! response from updateAPI", m),
                    this.dialogRef.close();
                },
                (m) => {
                  console.log("!! error from updateAPI", m);
                },
              );
          }
          viewMapHelperFunction(t, r, i) {
            if (void 0 !== t)
              for (let s in t)
                t[s].key == r &&
                  ((0, w.p)(t[s].childs) || void 0 === t[s].childs
                    ? ((t[s].childs = {}),
                      Object.keys(i).forEach((h) => {
                        t[s].childs[h] = i[h];
                      }))
                    : Object.keys(i).forEach((h) => {
                        t[s].childs[h] = i[h];
                      })),
                  !(0, w.p)(t[s].childs) &&
                    void 0 !== t[s].childs &&
                    this.viewMapHelperFunction(t[s].childs, r, s);
          }
          ngonDestroy() {
            this.groupByPaginationSubscription &&
              this.groupByPaginationSubscription.unsubscribe(),
              this.getSearchTextSubscription &&
                this.getSearchTextSubscription.unsubscribe();
          }
          static #e = (this.ɵfac = function (r) {
            return new (r || n)(
              e.Y36(M.v),
              e.Y36(B.v),
              e.Y36(o.so),
              e.Y36(o.WI),
            );
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: n,
            selectors: [["app-add-widget-modal"]],
            decls: 18,
            vars: 11,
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
              ["class", "iconStyle buttonLoader", 3, "svgIcon", 4, "ngIf"],
              [1, "loaderContainer"],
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
            template: function (r, i) {
              1 & r &&
                (e.TgZ(0, "div", 0)(1, "div", 1)(2, "span", 2),
                e._uU(3, " Select Widget"),
                e.qZA(),
                e._UZ(4, "div", 3),
                e.TgZ(5, "app-button", 4),
                e.NdJ("click", function () {
                  return i.close();
                }),
                e.qZA()(),
                e.TgZ(6, "div", 5),
                e.YNc(7, a, 2, 1, "div", 6),
                e.YNc(8, b, 3, 2, "div", 7),
                e.YNc(9, H, 3, 2, "div", 8),
                e.qZA(),
                e.TgZ(10, "div", 9)(11, "button", 10),
                e.NdJ("click", function () {
                  return i.addBtnClicked(i.addBtn);
                }),
                e.YNc(12, V, 1, 1, "mat-icon", 11),
                e.YNc(13, $, 2, 1, "p", 12),
                e.qZA()()(),
                e.TgZ(14, "button", 10),
                e.NdJ("click", function () {
                  return i.addBtnClicked(i.addBtn);
                }),
                e.YNc(15, G, 1, 1, "mat-icon", 11),
                e.YNc(16, q, 2, 1, "p", 12),
                e.YNc(17, X, 1, 1, "mat-icon", 13),
                e.qZA()),
                2 & r &&
                  (e.xp6(5),
                  e.Q6J("element", i.closeButtonPolicy),
                  e.xp6(2),
                  e.Q6J("ngIf", i.isLoading),
                  e.xp6(1),
                  e.Q6J("ngIf", !i.isLoading),
                  e.xp6(1),
                  e.Q6J("ngIf", !i.isLoading),
                  e.xp6(2),
                  e.Q6J("customStyle", i.addBtn),
                  e.xp6(1),
                  e.Q6J("ngIf", i.addBtn.fIcon),
                  e.xp6(1),
                  e.Q6J("ngIf", void 0 !== i.addBtn.label),
                  e.xp6(1),
                  e.Q6J("customStyle", i.addBtn),
                  e.xp6(1),
                  e.Q6J("ngIf", i.addBtn.fIcon && !i.isLoading),
                  e.xp6(1),
                  e.Q6J("ngIf", void 0 !== i.addBtn.label && !i.isLoading),
                  e.xp6(1),
                  e.Q6J("ngIf", i.isLoading));
            },
            dependencies: [
              A.O5,
              S.Hw,
              C.BZ,
              C.fO,
              C.as,
              C.w1,
              C.Dz,
              C.nj,
              C.ge,
              C.ev,
              C.XQ,
              C.Gk,
              I.Wl,
              I.JJ,
              I.On,
              W.F,
              Z.r,
              U.J,
              _.z,
            ],
            styles: [
              ".listViewListNormal[_ngcontent-%COMP%]{align-items:center;height:100%}.header[_ngcontent-%COMP%]{display:flex;align-items:center;height:2.5rem;background:#eaf1f8;font-family:Poppins;font-size:12px;font-weight:500;line-height:15.6px;text-align:left;box-shadow:0 0 4px #00000040;justify-content:space-between}.headingText[_ngcontent-%COMP%]{padding-left:1.5rem}.loaderContainer[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center;height:-webkit-fill-available}.body[_ngcontent-%COMP%]{height:calc(100% - 93px + .75rem);overflow-y:hidden}.pageSearchDiv[_ngcontent-%COMP%]{display:flex;flex-direction:row;padding-left:1.25rem;height:1.25rem;justify-content:space-between;padding-bottom:1.25rem;align-items:center;margin-top:1.5rem}.searchbar[_ngcontent-%COMP%]{width:12.5rem;height:1.5rem}.fullTable[_ngcontent-%COMP%]{margin:0 1rem;border:1px solid var(--Colors-Components-component-outline, #adb5bd);border-radius:4px;height:inherit;overflow:auto}.custom-table[_ngcontent-%COMP%]{width:100%}.custom-table[_ngcontent-%COMP%]   .mat-mdc-header-cell[_ngcontent-%COMP%]{border:none!important;font-size:12px!important;font-family:Poppins!important;font-weight:500!important}.custom-table[_ngcontent-%COMP%]   .mat-mdc-cell[_ngcontent-%COMP%]{border:none!important;font-size:12px!important;color:#6c757d;font-family:Poppins!important}.custom-header-row[_ngcontent-%COMP%], .custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{background-color:var(--table-header-color);height:32px;color:#fff;font-size:12px!important;font-weight:700;border:none!important;position:sticky;top:0;z-index:10000}.custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{font-size:12px!important;border:none!important;text-align:center;padding:16px}.custom-data-row[_ngcontent-%COMP%]{height:32px}.custom-data-row[_ngcontent-%COMP%]   .mat-cell[_ngcontent-%COMP%]{text-align:left;padding:16px;font-size:12px!important}th.mat-header-cell[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center}.check-column[_ngcontent-%COMP%]{width:10%;text-align:center}.name-column[_ngcontent-%COMP%]{width:90%;text-align:left}.buttonStyle[_ngcontent-%COMP%]{width:100%;height:2rem;display:flex;align-items:center;justify-content:center;background-color:var(--button-background-color);border:0;cursor:pointer;border-radius:4px;font-family:poppins}.buttonStyle[_ngcontent-%COMP%]:hover{background-color:var(--button-hover-color)}.buttonStyle[_ngcontent-%COMP%]:active{background-color:var(--button-click-color)}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.downArrow[_ngcontent-%COMP%]{stroke:red}.heightClass[_ngcontent-%COMP%]{height:200px;display:block}.labelButton[_ngcontent-%COMP%]{margin:.25rem;font-family:Poppins;color:inherit;font-size:var(--button-font-size);font-weight:var(--button-font-weight);line-height:var(--button-line-height)}.strokeClass[_ngcontent-%COMP%]{stroke:var(--primary-color);color:var(--primary-color)}.iconRegular[_ngcontent-%COMP%]{stroke:var(--body-regular)}.buttonLoader[_ngcontent-%COMP%]{width:24px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/4px 4px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 4px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}.button-text-color[_ngcontent-%COMP%]{color:#326ee9}.footer[_ngcontent-%COMP%]{height:2.5rem;width:407px;border-top:1px solid var(--Colors-Outlines-divider, #eaf1f8);box-shadow:0 4px 4px #00000040;display:flex!important;align-items:center;justify-content:flex-end;position:sticky;bottom:0;right:0;width:-webkit-fill-available;background:#ffffff;padding-right:2rem}.emptyState[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;height:inherit;font-family:Poppins;font-size:12px;font-weight:400;line-height:12px;text-align:left;color:#adb5bd}",
            ],
          }));
        }
        return n;
      })();
    },
    5013: (K, D, c) => {
      c.d(D, { L: () => U });
      var O = c(8612),
        o = c(5879),
        w = c(4658),
        e = c(1896),
        M = c(6814),
        B = c(617),
        A = c(6311);
      function S(_, v) {
        if ((1 & _ && o._UZ(0, "mat-icon", 9), 2 & _)) {
          const a = o.oxw(),
            l = a.$implicit,
            g = a.index,
            b = o.oxw();
          o.Q6J("svgIcon", b.getIcon(l, g));
        }
      }
      function C(_, v) {
        if ((1 & _ && o._UZ(0, "mat-icon", 10), 2 & _)) {
          const a = o.oxw().index,
            l = o.oxw();
          o.Q6J(
            "ngClass",
            a === l.visibleCrumbs.length - 2 ? "frontArrowActive" : "",
          );
        }
      }
      function I(_, v) {
        if (1 & _) {
          const a = o.EpF();
          o.TgZ(0, "div", 11),
            o.NdJ("click", function () {
              const b = o.CHM(a).$implicit,
                T = o.oxw(2);
              return o.KtG(T.onClick(b));
            }),
            o.TgZ(1, "a", 12),
            o._uU(2),
            o.ALo(3, "slice"),
            o.qZA()();
        }
        if (2 & _) {
          const a = v.$implicit;
          o.xp6(2),
            o.Oqu(
              a.label && a.label.length > 25
                ? o.Dn7(3, 1, a.label, 0, 22) + "..."
                : a.label,
            );
        }
      }
      function W(_, v) {
        if (1 & _) {
          const a = o.EpF();
          o.TgZ(0, "span", 2)(1, "span", 2),
            o.YNc(2, S, 1, 1, "mat-icon", 3),
            o.TgZ(3, "a", 4),
            o.NdJ("click", function () {
              const b = o.CHM(a).$implicit,
                T = o.oxw();
              return o.KtG(T.onClick(b));
            }),
            o._uU(4),
            o.ALo(5, "slice"),
            o.qZA(),
            o.YNc(6, C, 1, 1, "mat-icon", 5),
            o.TgZ(7, "mat-menu", 6, 7),
            o.YNc(9, I, 4, 5, "div", 8),
            o.qZA()()();
        }
        if (2 & _) {
          const a = v.$implicit,
            l = v.index,
            g = o.MAs(8),
            b = o.oxw();
          o.xp6(2),
            o.Q6J("ngIf", "..." != a.label && "" != a.url),
            o.xp6(1),
            o.Q6J(
              "ngClass",
              l === b.visibleCrumbs.length - 1
                ? "leadingCrumb"
                : "trailingCrumb",
            )("matMenuTriggerFor", "..." == a.label ? g : null),
            o.xp6(1),
            o.Oqu(
              a.label && a.label.length > 25
                ? o.Dn7(5, 6, a.label, 0, 22) + "..."
                : a.label,
            ),
            o.xp6(2),
            o.Q6J("ngIf", l != b.visibleCrumbs.length - 1),
            o.xp6(3),
            o.Q6J("ngForOf", b.hiddenCrumbs);
        }
      }
      const Z = function (_) {
        return { "margin-inline": _ };
      };
      let U = (() => {
        class _ {
          constructor(a, l) {
            (this.commonService = a),
              (this.router = l),
              (this.currentUrl = this.router.url),
              (this.margin = 0),
              console.log("breadcrumb constructor");
          }
          ngOnInit() {
            if (
              ((this.breadcrumb = this.commonService.breadcrumb),
              (this.visibleCrumbs = this.commonService.visibleCrumb),
              (this.hiddenCrumbs = this.commonService.hiddenCrumb),
              console.log(
                "breadcrumb init",
                this.breadcrumb,
                this.visibleCrumbs,
                this.hiddenCrumbs,
                this.router.url,
              ),
              this.breadcrumb && 0 == this.breadcrumb.length)
            ) {
              const a = localStorage.getItem("lastElement");
              if (null != a) {
                console.log("localstorage", a, this.visibleCrumbs);
                let l = JSON.parse(a);
                this.visibleCrumbs.push(l);
              }
            }
            (this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1]),
              this.commonService.getBreadcrumbListener().subscribe((a) => {
                (this.breadcrumb = this.commonService.breadcrumb),
                  (this.visibleCrumbs = this.commonService.visibleCrumb),
                  (this.hiddenCrumbs = this.commonService.hiddenCrumb),
                  (this.lastCrumb =
                    this.breadcrumb[this.breadcrumb.length - 1]);
              }),
              this.commonService
                .getBreadCrumbMarginListener()
                .subscribe((a) => {
                  console.log("Margin Loaded", a),
                    setTimeout(() => {
                      this.margin = a;
                    }, 200);
                });
          }
          ngOnChanges(a) {
            console.log("changed...");
          }
          getIcon(a, l) {
            let g = "";
            return (
              "list" == a.url && (g = "listBreadcrumb"),
              "list" == a.url &&
                l === this.visibleCrumbs.length - 1 &&
                (g = "listBreadcrumbBlue"),
              "detail" == a.url && (g = "detailBreadcrumb"),
              "detail" == a.url &&
                l === this.visibleCrumbs.length - 1 &&
                (g = "detailBreadcrumbBlue"),
              "graphical" == a.url && (g = "canvasBreadcrumb"),
              "graphical" == a.url &&
                l === this.visibleCrumbs.length - 1 &&
                (g = "canvasBreadcrumbBlue"),
              g
            );
          }
          onClick(a) {
            if (
              (console.log("onclick...", this.lastCrumb, ">>>>", a),
              console.log(
                "current url:",
                a.url,
                !(0, O.JB)(this.lastCrumb.params, a.params),
              ),
              "..." != a.label &&
                (this.lastCrumb.url != a.url ||
                  !(0, O.JB)(this.lastCrumb.params, a.params)))
            ) {
              const l = a.url,
                g = this.commonService.getMagicMode();
              let b = a.params;
              g && (b = { ...b, magic: !0 }),
                this.router
                  .navigateByUrl("/loader", { skipLocationChange: !0 })
                  .then(() => {
                    this.router.navigate([l], { queryParams: b });
                  }),
                this.breadcrumb.push(a),
                this.commonService.setBreadcrumb(this.breadcrumb);
            }
          }
          static #e = (this.ɵfac = function (l) {
            return new (l || _)(o.Y36(w.v), o.Y36(e.F0));
          });
          static #t = (this.ɵcmp = o.Xpm({
            type: _,
            selectors: [["app-breadcrumb"]],
            features: [o.TTD],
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
            template: function (l, g) {
              1 & l &&
                (o.TgZ(0, "div", 0), o.YNc(1, W, 10, 10, "span", 1), o.qZA()),
                2 & l &&
                  (o.Q6J("ngStyle", o.VKq(2, Z, g.margin + "px")),
                  o.xp6(1),
                  o.Q6J("ngForOf", g.visibleCrumbs));
            },
            dependencies: [M.mk, M.sg, M.O5, M.PC, B.Hw, A.VK, A.p6, M.OU],
            styles: [
              ".breadcrumb{display:flex;background-color:#fff;padding-left:24px}.breadcrumbIcon{width:14px;padding-bottom:1px;padding-right:4px}.crumbText{display:flex;align-items:center;height:2rem}.leadingCrumb{color:var(--primary-color);font-weight:500;font-size:.75rem;line-height:.975rem}.trailingCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem}.leadingCrumbicon{fill:var(--primary-color)}.trailingCrumbicon{fill:var(--text-body-5-color)}.trailingCrumb:hover{text-decoration:underline;cursor:pointer}.frontArrowActive{stroke:var(--primary-color)!important}.frontArrow{stroke:#adb5bd;height:12px;padding-bottom:12px}.hiddenCrumbs{margin-left:.5rem;display:block;color:var(--text-body-6-color);font-weight:400;font-size:.75rem;line-height:.975rem}.matMenu{max-height:14rem!important;width:15rem;overflow:scroll;border-radius:.25rem;box-shadow:0 0 4px #00000040}.menuItem{height:2rem;display:flex;align-items:center}.menuItem:hover{background-color:var(--table-row-hover);cursor:pointer}.menuItem:active{background-color:var(--table-row-active)}::-webkit-scrollbar{width:4px;flex-shrink:0}::-webkit-scrollbar-track{background:white;width:.5rem;border-radius:8px}::-webkit-scrollbar-thumb{border-right:4px white transparent;background-clip:padding-box;background:var(--text-body-5-color);border-radius:12px}\n",
            ],
            encapsulation: 2,
          }));
        }
        return _;
      })();
    },
  },
]);
