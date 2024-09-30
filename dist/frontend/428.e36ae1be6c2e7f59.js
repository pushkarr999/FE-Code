"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [428],
  {
    4428: (oe, T, h) => {
      h.r(T), h.d(T, { GraphicalViewModule: () => de });
      var I = h(6814),
        V = h(1896),
        f = h(8612),
        P = h(8645),
        O = h(6970),
        k = h(7700),
        i = h(5879),
        D = h(4658),
        S = h(7462),
        A = h(617),
        _ = h(5313),
        M = h(6223),
        W = h(3001);
      function E(s, m) {
        1 & s && i._UZ(0, "th", 15);
      }
      function K(s, m) {
        if (1 & s) {
          const e = i.EpF();
          i.TgZ(0, "td", 16)(1, "input", 17),
            i.NdJ("ngModelChange", function (d) {
              const n = i.CHM(e).$implicit;
              return i.KtG((n.check = d));
            })("click", function () {
              const o = i.CHM(e).$implicit,
                n = i.oxw(2);
              return i.KtG(n.onChecked(o));
            }),
            i.qZA()();
        }
        if (2 & s) {
          const e = m.$implicit,
            t = i.oxw(2);
          i.xp6(1),
            i.Q6J("disabled", t.alreadyAddedWidgets.includes(e._id))(
              "ngModel",
              e.check,
            );
        }
      }
      function B(s, m) {
        1 & s && (i.TgZ(0, "th", 18), i._uU(1, "Name"), i.qZA());
      }
      function q(s, m) {
        if ((1 & s && (i.TgZ(0, "td", 19), i._uU(1), i.qZA()), 2 & s)) {
          const e = m.$implicit;
          i.xp6(1), i.hij(" ", e.name, " ");
        }
      }
      function R(s, m) {
        1 & s && i._UZ(0, "tr", 20);
      }
      function U(s, m) {
        1 & s && i._UZ(0, "tr", 21);
      }
      function L(s, m) {
        if (
          (1 & s &&
            (i.TgZ(0, "table", 6),
            i.ynx(1, 7),
            i.YNc(2, E, 1, 0, "th", 8),
            i.YNc(3, K, 2, 2, "td", 9),
            i.BQk(),
            i.ynx(4, 10),
            i.YNc(5, B, 2, 0, "th", 11),
            i.YNc(6, q, 2, 1, "td", 12),
            i.BQk(),
            i.YNc(7, R, 1, 0, "tr", 13),
            i.YNc(8, U, 1, 0, "tr", 14),
            i.qZA()),
          2 & s)
        ) {
          const e = i.oxw();
          i.Q6J("dataSource", e.dataSource),
            i.xp6(7),
            i.Q6J("matHeaderRowDef", e.displayedColumns),
            i.xp6(1),
            i.Q6J("matRowDefColumns", e.displayedColumns);
        }
      }
      function Q(s, m) {
        if ((1 & s && i._UZ(0, "mat-icon", 22), 2 & s)) {
          const e = i.oxw();
          i.Q6J("svgIcon", e.addBtn.fIcon);
        }
      }
      function j(s, m) {
        if ((1 & s && (i.TgZ(0, "p", 23), i._uU(1), i.qZA()), 2 & s)) {
          const e = i.oxw();
          i.xp6(1), i.hij(" ", e.addBtn.label, " ");
        }
      }
      function Z(s, m) {
        1 & s && i._UZ(0, "mat-icon", 24),
          2 & s && i.Q6J("svgIcon", "buttonLoader");
      }
      let N = (() => {
        class s {
          constructor(e, t, d, o) {
            (this.commonService = e),
              (this.backendService = t),
              (this.dialogRef = d),
              (this.data = o),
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
              (this.isLoading = !0),
              (this.alreadyAddedWidgets = []),
              (this.selectedWidgets = []),
              (this.selectedWidgetsTypeId = {}),
              (this.dataSource = []);
          }
          ngOnInit() {
            console.log("This is the data", this.data),
              this.data.widgets.forEach((d) => {
                this.alreadyAddedWidgets.push(d.value);
              });
            const e = this.commonService.getUserCredentials();
            let t = {
              orgs_id: e.orgId,
              users_id: e.userId,
              roles_id: e.roleId,
              fields: {
                listTable: {
                  _id: 1,
                  name: 1,
                  check: 1,
                  widgettypes_id: 1,
                  query: `orgs_id in ['${e.orgId}']`,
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
              this.backendService.readv4(t).subscribe(
                (d) => {
                  console.log("!! response from read", d);
                  let o = d.result.data.listTable;
                  o.forEach((n) => {
                    n.check = !!this.alreadyAddedWidgets.includes(n._id);
                  }),
                    (this.dataSource = o),
                    console.log("This is the dataSource", this.dataSource),
                    (this.isLoading = !1);
                },
                (d) => {
                  console.log("!! error from read", d);
                },
              );
          }
          onChecked(e) {
            this.selectedWidgets.push(e._id),
              (this.selectedWidgetsTypeId[e._id] = e.widgettypes_id.key);
          }
          addBtnClicked(e) {
            if (this.selectedWidgets.length > 0) {
              let t = this.data.dashboard,
                d = {};
              d[t.canvasKey] = this.alreadyAddedWidgets.concat(
                this.selectedWidgets,
              );
              let o = [];
              d[t.canvasKey].forEach((c) => {
                "string" == typeof c
                  ? o.push(c)
                  : Array.isArray(c) &&
                    c.forEach((l) => {
                      o.push(l);
                    });
              }),
                (d[t.canvasKey] = o),
                (d._id = t._id),
                console.log("This is the button", d, t);
              const n = this.commonService.getUserCredentials();
              this.backendService
                .updateAPI({
                  orgs_id: n.orgId,
                  users_id: n.userId,
                  roles_id: n.roleId,
                  data: [d],
                  collection: "dashboards",
                  viewMapId: t.viewMapId,
                  action: 1,
                })
                .subscribe(
                  (c) => {
                    console.log("!! response from updateAPI", c),
                      this.callGetViewMaps(this.selectedWidgets);
                  },
                  (c) => {
                    console.log("!! error from updateAPI", c);
                  },
                );
            }
          }
          callGetViewMaps(e) {
            console.log("These are selected widgets", e);
            let t = {},
              d = -1;
            e.forEach((o, n) => {
              const r = this.commonService.getUserCredentials();
              this.backendService
                .getViewMap({
                  orgs_id: r.orgId,
                  users_id: r.userId,
                  roles_id: r.roleId,
                  source: "widgets",
                  resourceId: o,
                  viewType: 4,
                })
                .subscribe(
                  (l) => {
                    console.log(
                      "!! response from getView",
                      l,
                      this.alreadyAddedWidgets,
                    ),
                      d++,
                      (t[o] = l.result.viewmaps[0]),
                      console.log("These are the total viewMaps", t, e, n),
                      d == e.length - 1 && this.createFields(t);
                  },
                  (l) => {
                    (this.isLoading = !1),
                      console.log("!! error from getViewMap", l);
                  },
                );
            });
          }
          createFields(e) {
            const t = this.commonService.getUserCredentials();
            let d = {
              type: 15,
              dbConfig: {
                source: "dashboards",
                index: !1,
                dbType: 0,
                primaryKey: "_id",
              },
            };
            const o = {
              orgs_id: t.orgId,
              users_id: t.userId,
              roles_id: t.roleId,
              data: [],
              collection: "fields",
              action: 1,
            };
            Object.keys(e).forEach((c) => {
              let l = structuredClone(d);
              (l.value = c),
                o.data.push(l),
                console.log("These are fields data", c, l, o.data, e);
            });
            let r = {};
            this.backendService.write(o).subscribe(
              (c) => {
                console.log("!! response from write", c.data),
                  c.data.forEach((l) => {
                    e[l.data.value] && (r[l.data._id] = e[l.data.value]);
                  }),
                  this.createFieldViews(e, c.data, r);
              },
              (c) => {
                console.log("!! error from write", c);
              },
            );
          }
          createFieldViews(e, t, d) {
            const o = this.commonService.getUserCredentials();
            let n = {
                name: "",
                fields_id: "",
                view: {
                  1240: {
                    valRepresentation: 35,
                    layout: { rows: 1, cols: 1, x: 0, y: 0 },
                  },
                },
              },
              r = {
                orgs_id: o.orgId,
                users_id: o.userId,
                roles_id: o.roleId,
                data: [],
                collection: "fieldviews",
                action: 1,
              },
              c = [],
              l = Object.keys(e),
              v = [],
              g = {},
              a = this.data.existingWidgetDimension;
            l.forEach((p) => {
              v.push(O.aE[this.selectedWidgetsTypeId[p]]);
            }),
              console.log("These are the new positions", a, v);
            let y = (0, f.UN)(12, 100, a, v);
            l.forEach((p, u) => {
              if (
                (console.log(
                  "These are the object keys",
                  l,
                  p,
                  u,
                  t[u],
                  t,
                  y[u],
                ),
                t[u] && y[u])
              ) {
                let b = t[u].data,
                  C = y[u],
                  w = structuredClone(n);
                (w.name = b._id),
                  (w.fields_id = b._id),
                  (w.view[1240].layout = C),
                  c.push(w),
                  console.log("These are the fieldViewsData", w),
                  (g[b._id] = { key: b.key });
              }
            }),
              console.log("These are the fieldViewsData", c),
              (r.data = c),
              this.backendService.write(r).subscribe(
                (p) => {
                  p.data.forEach((u) => {
                    console.log("These are the result", g, u.data),
                      g[u.data.fields_id] &&
                        ((g[u.data.fields_id].fieldviews_id = u.data._id),
                        d[u.data.fields_id] &&
                          (g[u.data.fields_id].viewMapId =
                            d[u.data.fields_id]._id));
                  }),
                    this.insertWidgetsIntoViewMap(g),
                    console.log("!! response from write", p.data, g);
                },
                (p) => {
                  console.log("!! error from write", p);
                },
              ),
              console.log("These are the new positions", y);
          }
          insertWidgetsIntoViewMap(e) {
            let t = structuredClone(this.data.dashboard.viewMap.view);
            this.viewMapHelperFunction(
              t.body,
              this.data.dashboard.canvasKey,
              e,
            );
            const d = this.commonService.getUserCredentials();
            this.backendService
              .updateAPI({
                orgs_id: d.orgId,
                users_id: d.userId,
                roles_id: d.roleId,
                data: [{ view: t, _id: this.data.dashboard.viewMap._id }],
                collection: "viewmaps",
                viewMapId: this.data.dashboard.viewMap._id,
                action: 1,
              })
              .subscribe(
                (n) => {
                  console.log("!! response from updateAPI", n),
                    this.dialogRef.close();
                },
                (n) => {
                  console.log("!! error from updateAPI", n);
                },
              );
          }
          viewMapHelperFunction(e, t, d) {
            if (void 0 !== e)
              for (let o in e)
                e[o].key == t &&
                  ((0, f.p)(e[o].childs) || void 0 === e[o].childs
                    ? ((e[o].childs = {}),
                      Object.keys(d).forEach((r) => {
                        e[o].childs[r] = d[r];
                      }))
                    : Object.keys(d).forEach((r) => {
                        e[o].childs[r] = d[r];
                      })),
                  !(0, f.p)(e[o].childs) &&
                    void 0 !== e[o].childs &&
                    this.viewMapHelperFunction(e[o].childs, t, o);
          }
          static #e = (this.ɵfac = function (t) {
            return new (t || s)(
              i.Y36(D.v),
              i.Y36(S.v),
              i.Y36(k.so),
              i.Y36(k.WI),
            );
          });
          static #i = (this.ɵcmp = i.Xpm({
            type: s,
            selectors: [["app-add-widget-modal"]],
            decls: 6,
            vars: 5,
            consts: [
              ["Class", "listViewListNormal"],
              [
                "mat-table",
                "",
                "class",
                "custom-table",
                3,
                "dataSource",
                4,
                "ngIf",
              ],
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
              ["mat-table", "", 1, "custom-table", 3, "dataSource"],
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
              ["mat-icon-button", "", 1, "iconStyle", 3, "svgIcon"],
              [1, "labelButton"],
              [1, "iconStyle", "buttonLoader", 3, "svgIcon"],
            ],
            template: function (t, d) {
              1 & t &&
                (i.TgZ(0, "div", 0),
                i.YNc(1, L, 9, 3, "table", 1),
                i.qZA(),
                i.TgZ(2, "button", 2),
                i.NdJ("click", function () {
                  return d.addBtnClicked(d.addBtn);
                }),
                i.YNc(3, Q, 1, 1, "mat-icon", 3),
                i.YNc(4, j, 2, 1, "p", 4),
                i.YNc(5, Z, 1, 1, "mat-icon", 5),
                i.qZA()),
                2 & t &&
                  (i.xp6(1),
                  i.Q6J("ngIf", !d.isLoading),
                  i.xp6(1),
                  i.Q6J("customStyle", d.addBtn),
                  i.xp6(1),
                  i.Q6J("ngIf", d.addBtn.fIcon && !d.isLoading),
                  i.xp6(1),
                  i.Q6J("ngIf", void 0 !== d.addBtn.label && !d.isLoading),
                  i.xp6(1),
                  i.Q6J("ngIf", d.isLoading));
            },
            dependencies: [
              I.O5,
              A.Hw,
              _.BZ,
              _.fO,
              _.as,
              _.w1,
              _.Dz,
              _.nj,
              _.ge,
              _.ev,
              _.XQ,
              _.Gk,
              M.Wl,
              M.JJ,
              M.On,
              W.F,
            ],
            styles: [
              ".custom-table[_ngcontent-%COMP%]{width:100%}.custom-table[_ngcontent-%COMP%]   .mat-mdc-header-cell[_ngcontent-%COMP%], .custom-table[_ngcontent-%COMP%]   .mat-mdc-cell[_ngcontent-%COMP%]{border:none!important;font-size:12px!important;font-family:Poppins!important}.custom-header-row[_ngcontent-%COMP%], .custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{background-color:var(--table-header-color);height:32px;color:#fff;font-size:12px!important;font-weight:700;border:none!important}.custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{font-size:12px!important;border:none!important;text-align:center;padding:16px}.custom-data-row[_ngcontent-%COMP%]{height:32px}.custom-data-row[_ngcontent-%COMP%]   .mat-cell[_ngcontent-%COMP%]{text-align:left;padding:16px;font-size:12px!important}th.mat-header-cell[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center}.check-column[_ngcontent-%COMP%]{width:10%;text-align:center}.name-column[_ngcontent-%COMP%]{width:90%;text-align:left}.buttonStyle[_ngcontent-%COMP%]{width:100%;height:2rem;display:flex;align-items:center;justify-content:center;background-color:var(--button-background-color);border:0;cursor:pointer;border-radius:4px;font-family:poppins}.buttonStyle[_ngcontent-%COMP%]:hover{background-color:var(--button-hover-color)}.buttonStyle[_ngcontent-%COMP%]:active{background-color:var(--button-click-color)}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.downArrow[_ngcontent-%COMP%]{stroke:red}.heightClass[_ngcontent-%COMP%]{height:200px;display:block}.labelButton[_ngcontent-%COMP%]{margin:.25rem;font-family:Poppins;color:inherit;font-size:var(--button-font-size);font-weight:var(--button-font-weight);line-height:var(--button-line-height)}.strokeClass[_ngcontent-%COMP%]{stroke:var(--primary-color);color:var(--primary-color)}.iconRegular[_ngcontent-%COMP%]{stroke:var(--body-regular)}.buttonLoader[_ngcontent-%COMP%]{width:16px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/4px 4px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 4px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}.button-text-color[_ngcontent-%COMP%]{color:#326ee9}",
            ],
          }));
        }
        return s;
      })();
      var H = h(796),
        J = h(5013);
      function Y(s, m) {
        if ((1 & s && i._UZ(0, "app-ui-builder", 7), 2 & s)) {
          const e = i.oxw(2);
          i.Q6J("bgColor", "#fff")(
            "gridsterPolicy",
            e.dashBoardViewMap.view.header,
          )("unitOptions", e.gridOptions)("gridKey", "canvasHeader")(
            "totalColumns",
            12,
          );
        }
      }
      function G(s, m) {
        if (
          (1 & s &&
            (i.TgZ(0, "div", 4),
            i._UZ(1, "app-breadcrumb", 5),
            i.YNc(2, Y, 1, 5, "app-ui-builder", 6),
            i.qZA()),
          2 & s)
        ) {
          const e = i.oxw();
          i.xp6(2),
            i.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view);
        }
      }
      function $(s, m) {
        if ((1 & s && i._UZ(0, "app-ui-builder", 10), 2 & s)) {
          const e = i.oxw(2);
          i.Q6J("bgColor", "#fff")(
            "gridsterPolicy",
            e.dashBoardViewMap.view.body,
          )("unitOptions", e.gridOptions)("gridKey", "canvasBody")(
            "totalColumns",
            1,
          );
        }
      }
      function z(s, m) {
        if (
          (1 & s &&
            (i.TgZ(0, "div", 8),
            i.YNc(1, $, 1, 5, "app-ui-builder", 9),
            i.qZA()),
          2 & s)
        ) {
          const e = i.oxw();
          i.xp6(1),
            i.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view);
        }
      }
      function X(s, m) {
        1 & s && (i.TgZ(0, "div", 11), i._UZ(1, "div", 12), i.qZA());
      }
      const ee = [
        {
          path: "",
          component: (() => {
            class s {
              constructor(e, t, d, o) {
                (this.commonService = e),
                  (this._backendService = t),
                  (this.activatedRoute = d),
                  (this.dialog = o),
                  (this.collection = ""),
                  (this.resourceId = ""),
                  (this.isHeaderLoading = !0),
                  (this.isBodyLoading = !0),
                  (this.isMagicModeEnabled = !1),
                  (this.getWidgetDimensions = []),
                  (this.widgetsViewMap = {}),
                  (this.widgetsViewMapPerCard = {}),
                  (this.widgetValuesAgainstCard = {}),
                  (this.widgetDataPerId = {}),
                  (this.gridOptions = {
                    animate: !0,
                    handle: ".drag",
                    disableDrag: !0,
                    disableResize: !0,
                    cellHeight: 32,
                    margin: 0,
                    float: !0,
                    minRow: 9,
                    maxRow: 1e3,
                    acceptWidgets: !0,
                    draggable: { handle: ".drag", scroll: !0 },
                  }),
                  (this.gridstackPolicy = {
                    header: {
                      "00015245": {
                        1240: {
                          valRepresentation: 2,
                          fIcon: "fetch",
                          visible: {
                            isVisible: !0,
                            condition: { dependentField: [], expr: "" },
                          },
                          layout: { x: 2, y: 2, rows: 2, cols: 1 },
                          theme: {
                            width: "72px !important",
                            height: "32px !important",
                            color: "#326EE9",
                            "font-family": "Poppins",
                            stroke: "#326EE9 !important",
                            "margin-left": "12px",
                            gap: "3px",
                          },
                          label: "Add",
                          cta: {
                            click: { type: 0, detail: { url: "addWidget" } },
                          },
                          canEdit: !1,
                          key: "fetch",
                          _id: "00015245",
                          fieldviews_id: "00011338",
                        },
                        key: "fetch",
                        fieldviews_id: "00011338",
                        cta: {
                          click: { type: 0, detail: { url: "addRecord" } },
                        },
                        allowedView: [0, 1, 2],
                        _id: "00015245",
                        label: "Add",
                        valueType: 3,
                        valueOptions: [{}],
                        create: {
                          canStore: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        edit: {
                          isEditable: !1,
                          condition: { dependentField: [], expr: "" },
                        },
                        visible: {
                          isVisible: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        update: {
                          updateSource: 1,
                          sendToDevice: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        onDelete: { type: 0, value: null },
                        parsing: {
                          ui2db: { dependentField: [], parsing: "" },
                          db2ui: { dependentField: [], parsing: "" },
                          device2db: { dependentField: [], parsing: "" },
                          db2device: { dependentField: [], parsing: "" },
                        },
                        validation: [],
                        query: { userQuery: [], defaultQuery: [] },
                        expr: { user: "", default: "" },
                        realTimeUpdate: !0,
                        read: {
                          getSource: 0,
                          condition: { dependentField: [], expr: "" },
                        },
                        type: 0,
                        copyValue: !0,
                        help: "fetch",
                        typeId: ["00000000"],
                        relation: {
                          source: "",
                          localKey: "",
                          queryKey: "",
                          projectionKey: "",
                        },
                        dbConfig: {
                          dbType: 0,
                          source: "devicetypes",
                          index: !0,
                          primaryKey: "_id",
                          collectionType: !1,
                        },
                        orgs_id: ["00000002"],
                        orgs: [],
                        group: [],
                        systemField: !0,
                        placeHolder: null,
                        logChanges: !0,
                        createdAt: "123456789",
                        createdBy: "00000001",
                        state: 0,
                        accessControl: !1,
                        access: { view: [], control: [] },
                        parentId: [],
                        value: null,
                        isDefault: !1,
                        default: {
                          isDefault: !1,
                          value: 0,
                          condition: { dependentField: [], expr: "" },
                        },
                        required: {
                          isRequired: !1,
                          condition: { dependentField: [], expr: "" },
                        },
                        check: { isValueCheck: !1 },
                        unique: {
                          isUnique: !1,
                          condition: { dependentField: [], expr: "" },
                        },
                        updatedAt: "1970-01-02T10:17:36.789Z",
                        __v: 0,
                        canEdit: !1,
                        isVisible: !0,
                      },
                      "00002110": {
                        1240: {
                          defaultView: 1,
                          valRepresentation: 0,
                          layout: { x: 0, y: 0, rows: 2, cols: 3 },
                          canEdit: !0,
                          visibility: 1,
                          theme: {
                            "font-size": "16px !important",
                            "font-weight": "500 !important",
                            "line-height": "20.8px !important",
                            color: "#212529 !important",
                            "margin-right": "1.5rem !important",
                            "margin-left": "1.5rem !important",
                          },
                          visible: {
                            isVisible: !0,
                            condition: { dependentField: [], expr: "" },
                          },
                          fValue: "New Dashboard",
                          key: "name",
                          _id: "00002110",
                          fieldviews_id: "00011339",
                        },
                        key: "name",
                        fieldviews_id: "00011339",
                        allowedView: [0, 1, 2],
                        _id: "00002110",
                        label: "",
                        valueType: 3,
                        valueOptions: [{}],
                        create: {
                          canStore: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        edit: {
                          isEditable: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        visible: {
                          isVisible: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        update: {
                          updateSource: 1,
                          sendToDevice: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        onDelete: { type: 0, value: null },
                        parsing: {
                          ui2db: { dependentField: [], parsing: "" },
                          db2ui: { dependentField: [], parsing: "" },
                          device2db: { dependentField: [], parsing: "" },
                          db2device: { dependentField: [], parsing: "" },
                        },
                        query: { userQuery: [], defaultQuery: [] },
                        expr: { user: "", default: "" },
                        realTimeUpdate: !0,
                        read: {
                          getSource: 0,
                          condition: { dependentField: [], expr: "" },
                        },
                        type: 3,
                        copyValue: !0,
                        help: "Id",
                        relation: {
                          source: null,
                          localKey: null,
                          queryKey: null,
                          projectionKey: null,
                        },
                        typeId: ["00000000"],
                        dbConfig: {
                          dbType: 0,
                          source: "devicetypes",
                          index: !1,
                          primaryKey: "_id",
                        },
                        orgs_id: [
                          "00000002",
                          "00000001",
                          "00000003",
                          "00000004",
                          "00000005",
                          "00000006",
                          "00000007",
                        ],
                        group: [],
                        systemField: !1,
                        placeHolder: null,
                        logChanges: !0,
                        accessControl: !1,
                        access: {
                          view: [
                            "00000001",
                            "00000002",
                            "00000003",
                            "00000004",
                            "00000005",
                            "00000006",
                            "00000007",
                          ],
                          control: [
                            "00000001",
                            "00000002",
                            "00000003",
                            "00000004",
                            "00000005",
                            "00000006",
                            "00000007",
                          ],
                        },
                        parentId: [],
                        createdAt: "123456789",
                        createdBy: "00000002",
                        state: 0,
                        visibility: 1,
                        isDefault: !1,
                        default: { isDefault: !1 },
                        required: { isRequired: !1 },
                        check: { isValueCheck: !1 },
                        unique: { isUnique: !1 },
                        updatedAt: "1970-01-02T10:17:36.789Z",
                        __v: 0,
                        canEdit: !0,
                        isVisible: !0,
                        fValue: "ILM",
                      },
                      "00015242": {
                        1240: {
                          valRepresentation: 2,
                          fIcon: "saveBlue",
                          visible: {
                            isVisible: !0,
                            condition: { dependentField: [], expr: "" },
                          },
                          layout: { x: 0, y: 2, rows: 2, cols: 1 },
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
                          label: "Save",
                          canEdit: !1,
                          key: "save",
                          _id: "00015247",
                          fieldviews_id: "00011340",
                        },
                        key: "save",
                        fieldviews_id: "00011340",
                        allowedView: [0, 1, 2],
                        _id: "00015247",
                        label: "Save",
                        valueType: 3,
                        valueOptions: [{}],
                        create: {
                          canStore: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        edit: {
                          isEditable: !1,
                          condition: { dependentField: [], expr: "" },
                        },
                        visible: {
                          isVisible: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        update: {
                          updateSource: 1,
                          sendToDevice: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        onDelete: { type: 0, value: null },
                        parsing: {
                          ui2db: { dependentField: [], parsing: "" },
                          db2ui: { dependentField: [], parsing: "" },
                          device2db: { dependentField: [], parsing: "" },
                          db2device: { dependentField: [], parsing: "" },
                        },
                        validation: [],
                        query: { userQuery: [], defaultQuery: [] },
                        expr: { user: "", default: "" },
                        realTimeUpdate: !0,
                        read: {
                          getSource: 0,
                          condition: { dependentField: [], expr: "" },
                        },
                        type: 0,
                        copyValue: !0,
                        help: "save",
                        typeId: ["00000000"],
                        relation: {
                          source: "",
                          localKey: "",
                          queryKey: "",
                          projectionKey: "",
                        },
                        dbConfig: {
                          dbType: 0,
                          source: "devicetypes",
                          index: !0,
                          primaryKey: "_id",
                          collectionType: !1,
                        },
                        orgs_id: ["00000002"],
                        orgs: [],
                        group: [],
                        systemField: !0,
                        placeHolder: null,
                        logChanges: !0,
                        createdAt: "123456789",
                        createdBy: "00000001",
                        state: 0,
                        accessControl: !1,
                        access: { view: [], control: [] },
                        parentId: [],
                        value: null,
                        isDefault: !1,
                        default: {
                          isDefault: !1,
                          value: 0,
                          condition: { dependentField: [], expr: "" },
                        },
                        required: {
                          isRequired: !1,
                          condition: { dependentField: [], expr: "" },
                        },
                        check: { isValueCheck: !1 },
                        unique: {
                          isUnique: !1,
                          condition: { dependentField: [], expr: "" },
                        },
                        updatedAt: "1970-01-02T10:17:36.789Z",
                        __v: 0,
                        canEdit: !1,
                        isVisible: !0,
                      },
                    },
                    body: {
                      graphicalComponent: {
                        valRepresentation: 33,
                        label: "Graphical Component",
                        key: "dashboardCanvas",
                        isVisible: !0,
                        1240: {
                          valRepresentation: 33,
                          visibility: 1,
                          visible: { isVisible: !0 },
                          layout: { x: 0, y: 0, rows: 10, cols: 2 },
                        },
                        childs: {
                          abcd: {
                            _id: "00009902",
                            valRepresentation: 33,
                            key: "graphical",
                            label: "Graphical Component",
                            isVisible: !0,
                            header: {
                              abcd2: {
                                _id: "000099902",
                                key: "abcd23easas",
                                valRepresentation: 0,
                                label: "Line Chart of Device 1",
                                isVisible: !0,
                                1240: {
                                  valRepresentation: 0,
                                  visibility: 1,
                                  label: "Line Chart of Device 1",
                                  visible: { isVisible: !0 },
                                  layout: { x: 0, y: 0, rows: 1, cols: 4 },
                                },
                              },
                              abcd4: {
                                _id: "001299902",
                                key: "abcd23easas2",
                                valRepresentation: 7,
                                fValue: "kebab",
                                isVisible: !0,
                                1240: {
                                  valRepresentation: 7,
                                  fValue: "kebab",
                                  visibility: 1,
                                  visible: { isVisible: !0 },
                                  layout: { x: 8, y: 0, rows: 1, cols: 4 },
                                },
                              },
                            },
                            body: {
                              abcd2: {
                                _id: "00009901",
                                widgetId: "00009902",
                                key: "abcd23easas",
                                valRepresentation: 34,
                                label: "Line Chart of Device 1",
                                isVisible: !0,
                                1240: {
                                  valRepresentation: 34,
                                  visibility: 1,
                                  visible: { isVisible: !0 },
                                  layout: { x: 0, y: 0, rows: 5, cols: 12 },
                                },
                                options: {
                                  xAxis: { type: "time", name: "a" },
                                  yAxis: { type: "value", name: "b" },
                                  tooltip: { show: !0 },
                                  dataZoom: [
                                    {
                                      type: "slider",
                                      xAxisIndex: 0,
                                      filterMode: "none",
                                    },
                                    {
                                      type: "slider",
                                      yAxisIndex: 0,
                                      filterMode: "none",
                                    },
                                    {
                                      type: "inside",
                                      xAxisIndex: 0,
                                      filterMode: "none",
                                    },
                                    {
                                      type: "inside",
                                      yAxisIndex: 0,
                                      filterMode: "none",
                                    },
                                  ],
                                  series: [
                                    {
                                      data: [
                                        [2, 1725345350],
                                        [3, 2],
                                        [4, 1725345249],
                                        [6, 1725e7],
                                        [7, 1025345249],
                                        [9, 1025345249],
                                        [10, 1225345249],
                                      ],
                                      type: "line",
                                    },
                                  ],
                                },
                              },
                            },
                            1240: {
                              valRepresentation: 33,
                              visibility: 1,
                              visible: { isVisible: !0 },
                              layout: { x: 1, y: 3, rows: 7, cols: 5 },
                            },
                          },
                        },
                      },
                    },
                  }),
                  (this.canvasKeys = []),
                  (this.hardcodedWidgetsFields = [
                    {
                      _id: "00016910",
                      label: "Card Chart",
                      key: "cardChart",
                      valueType: 3,
                      valueOptions: [{}],
                      create: {
                        canStore: !0,
                        condition: { dependentField: [], expr: "" },
                      },
                      edit: {
                        isEditable: !0,
                        condition: { dependentField: [], expr: "" },
                      },
                      visible: {
                        isVisible: !0,
                        condition: { dependentField: [], expr: "" },
                      },
                      update: {
                        updateSource: 1,
                        sendToDevice: !0,
                        condition: { dependentField: [], expr: "" },
                      },
                      onDelete: { type: 0, value: null },
                      parsing: {
                        ui2db: { dependentField: [], parsing: "" },
                        db2ui: { dependentField: [], parsing: "" },
                        device2db: { dependentField: [], parsing: "" },
                        db2device: { dependentField: [], parsing: "" },
                      },
                      validation: [],
                      query: { userQuery: [], defaultQuery: [] },
                      expr: { user: "", default: "" },
                      realTimeUpdate: !0,
                      read: {
                        getSource: 0,
                        condition: { dependentField: [], expr: "" },
                      },
                      type: 109,
                      copyValue: !0,
                      help: "Widget Title",
                      typeId: ["00000000", "00000001"],
                      relation: {
                        source: "",
                        localKey: "",
                        queryKey: "",
                        projectionKey: "",
                      },
                      dbConfig: {
                        dbType: 0,
                        source: "widgets",
                        index: !0,
                        primaryKey: "_id",
                        collectionType: !1,
                      },
                      orgs_id: ["00000002"],
                      orgs: [],
                      group: [],
                      systemField: !0,
                      placeHolder: null,
                      logChanges: !0,
                      createdAt: "123456789",
                      createdBy: "00000001",
                      state: 0,
                      accessControl: !1,
                      access: { view: [], control: [] },
                      parentId: [],
                      value: "",
                      isDefault: !1,
                      default: {
                        isDefault: !1,
                        value: 0,
                        condition: { dependentField: [], expr: "" },
                      },
                      required: {
                        isRequired: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      check: { isValueCheck: !1 },
                      unique: {
                        isUnique: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      updatedAt: "1970-01-02T10:17:36.789+0000",
                      __v: 0,
                    },
                    ,
                    {
                      _id: "00015338",
                      label: "Widgets Name",
                      key: "name",
                      valueType: 3,
                      valueOptions: [{}],
                      create: {
                        canStore: !0,
                        condition: { dependentField: [], expr: "" },
                      },
                      edit: {
                        isEditable: !0,
                        condition: { dependentField: [], expr: "" },
                      },
                      visible: {
                        isVisible: !0,
                        condition: { dependentField: [], expr: "" },
                      },
                      update: {
                        updateSource: 1,
                        sendToDevice: !0,
                        condition: { dependentField: [], expr: "" },
                      },
                      onDelete: { type: 0, value: null },
                      parsing: {
                        ui2db: { dependentField: [], parsing: "" },
                        db2ui: { dependentField: [], parsing: "" },
                        device2db: { dependentField: [], parsing: "" },
                        db2device: { dependentField: [], parsing: "" },
                      },
                      validation: [],
                      query: { userQuery: [], defaultQuery: [] },
                      expr: { user: "", default: "" },
                      realTimeUpdate: !0,
                      read: {
                        getSource: 0,
                        condition: { dependentField: [], expr: "" },
                      },
                      type: 3,
                      copyValue: !0,
                      help: "Id",
                      typeId: ["00000000"],
                      relation: {
                        source: null,
                        localKey: "",
                        queryKey: null,
                        projectionKey: null,
                      },
                      dbConfig: {
                        dbType: 0,
                        source: "widgets",
                        index: !1,
                        primaryKey: "_id",
                        collectionType: !1,
                      },
                      orgs_id: ["00000002"],
                      orgs: [],
                      group: [],
                      systemField: !1,
                      placeHolder: null,
                      logChanges: !0,
                      createdAt: "123456789",
                      createdBy: "00000001",
                      state: 0,
                      accessControl: !1,
                      access: {
                        view: [
                          "00000001",
                          "00000002",
                          "00000003",
                          "00000004",
                          "00000005",
                          "00000006",
                          "00000007",
                        ],
                        control: [
                          "00000001",
                          "00000002",
                          "00000003",
                          "00000004",
                          "00000005",
                          "00000006",
                          "00000007",
                        ],
                      },
                      parentId: [],
                      value: null,
                      isDefault: !1,
                      default: { isDefault: !1 },
                      required: { isRequired: !1 },
                      check: { isValueCheck: !1 },
                      unique: { isUnique: !1 },
                      updatedAt: "1970-01-02T10:17:36.789+0000",
                      __v: 0,
                    },
                    {
                      _id: "00016293",
                      label: "Line Chart",
                      key: "lineChart",
                      valueType: 3,
                      valueOptions: [{}],
                      create: {
                        canStore: !0,
                        condition: { dependentField: [], expr: "" },
                      },
                      edit: {
                        isEditable: !0,
                        condition: { dependentField: [], expr: "" },
                      },
                      visible: {
                        isVisible: !0,
                        condition: { dependentField: [], expr: "" },
                      },
                      update: {
                        updateSource: 1,
                        sendToDevice: !0,
                        condition: { dependentField: [], expr: "" },
                      },
                      onDelete: { type: 0, value: null },
                      parsing: {
                        ui2db: { dependentField: [], parsing: "" },
                        db2ui: { dependentField: [], parsing: "" },
                        device2db: { dependentField: [], parsing: "" },
                        db2device: { dependentField: [], parsing: "" },
                      },
                      validation: [],
                      query: { userQuery: [], defaultQuery: [] },
                      expr: { user: "", default: "" },
                      realTimeUpdate: !0,
                      read: {
                        getSource: 0,
                        condition: { dependentField: [], expr: "" },
                      },
                      type: 109,
                      copyValue: !0,
                      help: "Widget Title",
                      typeId: ["00000000", "00000001"],
                      relation: {
                        source: "",
                        localKey: "",
                        queryKey: "",
                        projectionKey: "",
                      },
                      dbConfig: {
                        dbType: 0,
                        source: "widgets",
                        index: !0,
                        primaryKey: "_id",
                        collectionType: !1,
                      },
                      orgs_id: ["00000002"],
                      orgs: [],
                      group: [],
                      systemField: !0,
                      placeHolder: null,
                      logChanges: !0,
                      createdAt: "123456789",
                      createdBy: "00000001",
                      state: 0,
                      accessControl: !1,
                      access: { view: [], control: [] },
                      parentId: [],
                      value: "",
                      isDefault: !1,
                      default: {
                        isDefault: !1,
                        value: 0,
                        condition: { dependentField: [], expr: "" },
                      },
                      required: {
                        isRequired: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      check: { isValueCheck: !1 },
                      unique: {
                        isUnique: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      updatedAt: "1970-01-02T10:17:36.789+0000",
                      __v: 0,
                    },
                    {
                      _id: "00016911",
                      label: "",
                      key: "widgetKebab",
                      placeholder: "",
                      valueType: 0,
                      valueOptions: [{}],
                      create: {
                        canStore: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      default: {
                        isDefault: !1,
                        value: 0,
                        condition: { dependentField: [], expr: "" },
                      },
                      required: {
                        isRequired: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      check: {
                        isValueCheck: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      unique: {
                        isUnique: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      edit: {
                        condition: { dependentField: [], expr: "" },
                        isEditable: !1,
                      },
                      visible: {
                        isVisible: !0,
                        condition: { dependentField: [], expr: "" },
                      },
                      update: {
                        updateSource: 0,
                        sendToDevice: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      onDelete: { type: 0, value: null },
                      parsing: {
                        db2ui: { dependentField: [], parsing: "" },
                        ui2db: { dependentField: [], parsing: "" },
                        device2db: { dependentField: [], parsing: "" },
                        db2device: { dependentField: [], parsing: "" },
                      },
                      validation: [],
                      query: { userQuery: [], defaultQuery: [] },
                      realTimeUpdate: !0,
                      getSource: 0,
                      type: 107,
                      copyValue: !0,
                      help: "This is settings",
                      relation: {},
                      dbConfig: { dbType: 0, source: "widgets", index: !1 },
                      orgs: [
                        { orgs_id: "00000002", departments_id: "00000001" },
                      ],
                      group: [],
                      systemField: !0,
                      logChanges: !0,
                      createdBy: "00000001",
                      modifiedBy: "00000002",
                      state: 0,
                      accessControl: !0,
                      access: {
                        view: [
                          "00000001",
                          "00000002",
                          "00000003",
                          "00000004",
                          "00000005",
                          "00000006",
                          "00000007",
                        ],
                        control: [
                          "00000001",
                          "00000002",
                          "00000003",
                          "00000004",
                          "00000005",
                          "00000006",
                          "00000007",
                        ],
                      },
                      dependent: [],
                      parentId: [],
                      visibility: 1,
                      orgs_id: [
                        "00000002",
                        "00000001",
                        "00000003",
                        "00000004",
                        "00000005",
                        "00000006",
                        "00000007",
                      ],
                      read: {
                        getSource: 0,
                        condition: { dependentField: [], expr: "" },
                      },
                    },
                    {
                      _id: "00016994",
                      label: "Detail",
                      key: "widgetDetail",
                      placeholder: "",
                      valueType: 0,
                      valueOptions: [{}],
                      create: {
                        canStore: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      default: {
                        isDefault: !1,
                        value: 0,
                        condition: { dependentField: [], expr: "" },
                      },
                      required: {
                        isRequired: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      check: {
                        isValueCheck: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      unique: {
                        isUnique: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      edit: {
                        condition: { dependentField: [], expr: "" },
                        isEditable: !1,
                      },
                      visible: {
                        isVisible: !0,
                        condition: { dependentField: [], expr: "" },
                      },
                      update: {
                        updateSource: 0,
                        sendToDevice: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      onDelete: { type: 0, value: null },
                      parsing: {
                        db2ui: { dependentField: [], parsing: "" },
                        ui2db: { dependentField: [], parsing: "" },
                        device2db: { dependentField: [], parsing: "" },
                        db2device: { dependentField: [], parsing: "" },
                      },
                      validation: [],
                      query: { userQuery: [], defaultQuery: [] },
                      realTimeUpdate: !0,
                      getSource: 0,
                      type: 106,
                      copyValue: !0,
                      help: "This is magic mode",
                      relation: {},
                      dbConfig: { dbType: 0, source: "widgets", index: !1 },
                      orgs: [
                        { orgs_id: "00000002", departments_id: "00000001" },
                      ],
                      group: [],
                      systemField: !0,
                      logChanges: !0,
                      createdBy: "00000001",
                      modifiedBy: "00000002",
                      state: 0,
                      accessControl: !0,
                      access: {
                        view: [
                          "00000001",
                          "00000002",
                          "00000003",
                          "00000004",
                          "00000005",
                          "00000006",
                          "00000007",
                        ],
                        control: [
                          "00000001",
                          "00000002",
                          "00000003",
                          "00000004",
                          "00000005",
                          "00000006",
                          "00000007",
                        ],
                      },
                      dependent: [],
                      parentId: [],
                      visibility: 1,
                      orgs_id: [
                        "00000002",
                        "00000001",
                        "00000003",
                        "00000004",
                        "00000005",
                        "00000006",
                        "00000007",
                      ],
                      read: {
                        getSource: 0,
                        condition: { dependentField: [], expr: "" },
                      },
                    },
                    {
                      _id: "00016912",
                      label: "Remove",
                      key: "widgetRemove",
                      placeholder: "",
                      valueType: 0,
                      valueOptions: [{}],
                      create: {
                        canStore: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      default: {
                        isDefault: !1,
                        value: 0,
                        condition: { dependentField: [], expr: "" },
                      },
                      required: {
                        isRequired: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      check: {
                        isValueCheck: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      unique: {
                        isUnique: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      edit: {
                        condition: { dependentField: [], expr: "" },
                        isEditable: !1,
                      },
                      visible: {
                        isVisible: !0,
                        condition: { dependentField: [], expr: "" },
                      },
                      update: {
                        updateSource: 0,
                        sendToDevice: !1,
                        condition: { dependentField: [], expr: "" },
                      },
                      onDelete: { type: 0, value: null },
                      parsing: {
                        db2ui: { dependentField: [], parsing: "" },
                        ui2db: { dependentField: [], parsing: "" },
                        device2db: { dependentField: [], parsing: "" },
                        db2device: { dependentField: [], parsing: "" },
                      },
                      validation: [],
                      query: { userQuery: [], defaultQuery: [] },
                      realTimeUpdate: !0,
                      getSource: 0,
                      type: 0,
                      copyValue: !0,
                      help: "This is magic mode",
                      relation: {},
                      dbConfig: { dbType: 0, source: "widgets", index: !1 },
                      orgs: [
                        { orgs_id: "00000002", departments_id: "00000001" },
                      ],
                      group: [],
                      systemField: !0,
                      logChanges: !0,
                      createdBy: "00000001",
                      modifiedBy: "00000002",
                      state: 0,
                      accessControl: !0,
                      access: {
                        view: [
                          "00000001",
                          "00000002",
                          "00000003",
                          "00000004",
                          "00000005",
                          "00000006",
                          "00000007",
                        ],
                        control: [
                          "00000001",
                          "00000002",
                          "00000003",
                          "00000004",
                          "00000005",
                          "00000006",
                          "00000007",
                        ],
                      },
                      dependent: [],
                      parentId: [],
                      visibility: 1,
                      orgs_id: [
                        "00000002",
                        "00000001",
                        "00000003",
                        "00000004",
                        "00000005",
                        "00000006",
                        "00000007",
                      ],
                      read: {
                        getSource: 0,
                        condition: { dependentField: [], expr: "" },
                      },
                    },
                  ]),
                  (this.viewMapListener = new P.x());
              }
              ngOnInit() {
                (this.widgetDeleteSubscription = this.commonService
                  .getWidgetDeleteListener()
                  .subscribe((e) => {
                    console.log("Delete this widget ", e),
                      this.deleteWidgetField(e);
                  })),
                  (this.ctaListener = this.commonService
                    .getCtaListener()
                    .subscribe((e) => {
                      console.log("CTA DATA ", e),
                        e.cta &&
                          0 == e.cta.click?.type &&
                          this.ctaFunctionCaller(e);
                    })),
                  this.activatedRoute.queryParams.subscribe((e) => {
                    null != e.collection &&
                      ((this.collection = e.collection),
                      (this.resourceId = e.resourceId));
                  }),
                  this.mockGetViewMap();
              }
              ngOnDestroy() {
                this.ctaListener?.unsubscribe(),
                  this.widgetDeleteSubscription?.unsubscribe();
              }
              ctaFunctionCaller(e) {
                if (e.cta && e.cta.click.detail?.url) {
                  const t = e.cta.click.detail?.url;
                  switch ((console.log("FUNCTION: ", t), t)) {
                    case "addWidgetModal":
                      this.addWidgetModal(e);
                      break;
                    case "fetchWidgets":
                      this.fetchWidget();
                  }
                }
              }
              fetchWidget() {
                const e = this.commonService.getUserCredentials(),
                  t = {
                    orgs_id: e.orgId,
                    users_id: e.userId,
                    roles_id: e.roleId,
                    collection: this.collection,
                    fieldViews: this.firstReadFieldViews,
                    fields: {
                      ...this.firstReadProjection,
                      query: `_id eq '${this.resourceId}'`,
                    },
                  };
                (this.isBodyLoading = !0), this.mockFirstRead(t);
              }
              deleteWidgetField(e) {
                const t = this.commonService.getUserCredentials();
                this._backendService
                  .delete({
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
                    collection: "fields",
                    query: [["_id", "in", [e._id]]],
                  })
                  .subscribe(
                    (o) => {
                      console.log("!! response from delete", o),
                        this.deleteWidgetFieldView(e);
                    },
                    (o) => {
                      console.log("!! error from delete", o);
                    },
                  );
              }
              deleteWidgetFieldView(e) {
                const t = this.commonService.getUserCredentials();
                this._backendService
                  .delete({
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
                    collection: "fieldviews",
                    query: [["_id", "in", [e.fieldviews_id]]],
                  })
                  .subscribe(
                    (o) => {
                      console.log("!! response from delete", o),
                        this.removeWidgetFromViewMap(e);
                    },
                    (o) => {
                      console.log("!! error from delete", o);
                    },
                  );
              }
              removeWidgetFromViewMap(e) {
                let t = !1;
                if (
                  (null != this.viewMap &&
                    (t = (0, f.QM)(this.viewMap.view.body, e.fieldviews_id)),
                  t)
                ) {
                  const d = this.commonService.getUserCredentials();
                  this._backendService
                    .updateAPI({
                      orgs_id: d.orgId,
                      users_id: d.userId,
                      roles_id: d.roleId,
                      data: [
                        { _id: this.viewMap._id, view: this.viewMap.view },
                      ],
                      action: 1,
                      collection: "viewmaps",
                    })
                    .subscribe(
                      (r) => {
                        console.log("!! response from updateAPI", r),
                          this.updateDashboard(e);
                      },
                      (r) => {
                        console.log("!! error from updateAPI", r);
                      },
                    );
                }
              }
              updateDashboard(e) {
                let t = [];
                this.widgetCardFields.forEach((a) => {
                  console.log("Widgets Deleting", a.value, t),
                    a.value !== e.value &&
                      (Array.isArray(a.value)
                        ? a.value.forEach((y) => {
                            t.push(y);
                          })
                        : t.push(a.value));
                });
                let d = {};
                (d[this.canvasKeys[0]] = t),
                  console.log("Widgets Deleting", d),
                  (d._id = this.resourceId);
                const o = this.commonService.getUserCredentials(),
                  n = {
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
                    data: [d],
                    collection: "dashboards",
                    viewMapId: this.dashBoardViewMap._id,
                    action: 1,
                  },
                  [r, c, l, v, g] = (0, f.BT)(
                    this.viewMap.view,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                  );
                (this.firstReadProjection = r),
                  (this.firstReadFieldViews = c),
                  this._backendService.updateAPI(n).subscribe(
                    (a) => {
                      console.log("!! response from updateAPI", a),
                        this.fetchWidget();
                    },
                    (a) => {
                      console.log("!! error from updateAPI", a);
                    },
                  );
              }
              addWidgetModal(e) {
                this.isMagicModeEnabled ||
                  this.dialog.open(N, {
                    height: "75vh",
                    width: "60vw",
                    data: {
                      widgets: this.widgetCardFields,
                      dashboard: {
                        _id: this.resourceId,
                        canvasKey: this.canvasKeys[0],
                        viewMapId: this.dashBoardViewMap._id,
                        viewMap: this.viewMap,
                      },
                      existingWidgetDimension: this.getWidgetDimensions,
                    },
                  });
              }
              mockGetViewMap() {
                const e = this.commonService.getUserCredentials();
                let t = {
                  orgs_id: e.orgId,
                  users_id: e.userId,
                  roles_id: e.roleId,
                  source: this.collection,
                  resourceId: this.resourceId,
                  viewType: 4,
                };
                (this.isHeaderLoading = !0),
                  (this.isBodyLoading = !0),
                  this._backendService.getViewMap(t).subscribe((d) => {
                    let o = [],
                      n = {};
                    d.result.viewmaps.forEach((l) => {
                      if ((0, f.p)(l.resourceId)) {
                        this.widgetsViewMap[l._id] = l;
                        const [v, g] = (0, f.BT)(
                          l.view,
                          {},
                          [],
                          [],
                          [],
                          {},
                          [],
                        );
                        o.push(...g);
                      } else {
                        const [v, g, a, y, p] = (0, f.BT)(
                          l.view,
                          {},
                          [],
                          [],
                          [],
                          {},
                          [],
                        );
                        (this.getFieldViewIds = []),
                          (0, f.tk)(l.view.body, p[0], this.getFieldViewIds),
                          console.log(
                            "These are fieldViews inside canvas",
                            this.getFieldViewIds,
                          ),
                          (n = v),
                          (this.canvasKeys = p),
                          o.push(...g),
                          (this.dashBoardViewMap = l),
                          (this.viewMap = structuredClone(l)),
                          console.log("These are the canvas keys", p);
                      }
                    }),
                      console.log("These are the projection", n, o);
                    const r = this.commonService.getUserCredentials(),
                      c = {
                        orgs_id: r.orgId,
                        users_id: r.userId,
                        roles_id: r.roleId,
                        collection: this.collection,
                        fieldViews: o,
                        fields: { ...n, query: `_id eq '${this.resourceId}'` },
                      };
                    (this.firstReadFieldViews = o),
                      (this.firstReadProjection = n),
                      this.mockFirstRead(c),
                      console.log("This is the read of second mock", c);
                  });
              }
              mockFirstRead(e) {
                this._backendService.readv4(e).subscribe((t) => {
                  console.log("This is the result of first read", t);
                  let d = t.result.data,
                    o = t.result.fields;
                  o = o.concat(this.hardcodedWidgetsFields);
                  let n = t.result.fieldView;
                  this.getFieldViewIds.forEach((a) => {
                    let y = n.filter((p) => p._id == a)[0];
                    console.log("This is the required fieldView", y),
                      this.getWidgetDimensions.push(y.view[1240].layout);
                  }),
                    (this.widgetFields = o.filter((a) => 109 == a.type)),
                    (this.widgetCardFields = o.filter((a) => 15 == a.type)),
                    console.log(
                      "$widget Fields ",
                      this.widgetFields,
                      this.widgetCardFields,
                    );
                  let r = this.getCanvasChilds(
                    this.dashBoardViewMap.view.body,
                    this.canvasKeys[0],
                  );
                  console.log("These are canvas childs", r),
                    Object.keys(r || {}).forEach((a) => {
                      Object.keys(this.widgetsViewMap).forEach((p) => {
                        this.widgetsViewMap[p]._id == r[a].viewMapId &&
                          (this.widgetsViewMapPerCard[a] = structuredClone(
                            this.widgetsViewMap[p],
                          ));
                      });
                    }),
                    console.log(
                      "These are the widgets field",
                      this.widgetFields,
                    );
                  let l = [];
                  o.forEach((a) => {
                    "widgets" != a.dbConfig.source && l.push(a);
                  }),
                    (0, f.BD)(this.dashBoardViewMap.view.header, l, n, d),
                    (0, f.BD)(this.dashBoardViewMap.view.body, l, n, d),
                    (this.isHeaderLoading = !1);
                  let v = Object.keys(this.widgetsViewMapPerCard),
                    g = [];
                  o.forEach((a) => {
                    "widgets" == a.dbConfig.source && g.push(a);
                  }),
                    console.log("$WIDGET FIELDVIEWS ", n),
                    v.forEach((a, y) => {
                      let p = this.widgetCardFields.filter(
                        (w) => w._id == a,
                      )[0];
                      console.log(
                        "These are the viewMaps",
                        p,
                        a,
                        this.widgetCardFields,
                      );
                      let u = p.value,
                        b = this.widgetsViewMapPerCard[a],
                        C = d[this.canvasKeys[0]].filter((w) => w._id == u)[0];
                      (this.widgetDataPerId[a] = C),
                        console.log(
                          "These are the values",
                          a,
                          this.widgetsViewMapPerCard[a],
                          C,
                        ),
                        (0, f.BD)(
                          b.view.header,
                          structuredClone(g),
                          structuredClone(n),
                          structuredClone(C),
                        ),
                        (0, f.BD)(b.view.body, g, n, C);
                    }),
                    this.commonService.setWidgetData(this.widgetDataPerId),
                    this.commonService.setWidgetPolicies(
                      this.widgetsViewMapPerCard,
                    ),
                    this.mockSecondRead(d);
                });
              }
              mockSecondRead(e) {
                console.log(
                  "These are the viewMap ID",
                  e,
                  this.widgetCardFields,
                  this.widgetFields,
                ),
                  this.widgetCardFields.forEach((t) => {
                    let d = this.widgetsViewMapPerCard[t._id];
                    const [o, n, r, c, l] = (0, f.BT)(d.view, {}, []);
                    let v = Object.keys(o);
                    this.widgetFields.forEach((g) => {
                      if (v.includes(g.key)) {
                        console.log("This is the viewMap", g);
                        let a = t.value,
                          y = [];
                        this.canvasKeys.forEach((x) => {
                          y = e[x].filter((F) => F._id == a);
                        });
                        let p = y[0];
                        console.log(
                          "This is the value",
                          this.widgetValuesAgainstCard,
                          p,
                          a,
                          y,
                        );
                        const u = this.commonService.getUserCredentials(),
                          b = {
                            orgs_id: u.orgId,
                            users_id: u.userId,
                            roles_id: u.roleId,
                            resourceId: p?._id,
                            fields: {},
                          };
                        b.fields[g.key] = 1;
                        let C = `[${p?.parameters?.map((x) => `'${x}'`).join(",")}]`,
                          w = `[${p?.resourceId.map((x) => `'${x}'`).join(",")}]`;
                        (b.fields.query = `parameters in ${C} and timeRange eq ${p?.timeRange} and resourceId in ${w} and source eq '${p?.source}' and mathOperation eq '${p?.mathOperation}'`),
                          console.log("Second Read Mock Payload", b, p),
                          this._backendService.readWidget(b).subscribe((x) => {
                            let F = p.options;
                            (F.series.data = x.body.result.data[g.key]),
                              (0, f.DG)(d.view.body, g.key, F),
                              (this.isBodyLoading = !1),
                              console.log(
                                "This is output of mock second read",
                                x,
                                F,
                              );
                          });
                      }
                    });
                  });
              }
              getCanvasChilds(e, t) {
                if (void 0 !== e)
                  for (let d in e) {
                    if (
                      e[d].key == t &&
                      !(0, f.p)(e[d].childs) &&
                      void 0 !== e[d].childs
                    )
                      return e[d].childs;
                    !(0, f.p)(e[d].childs) &&
                      void 0 !== e[d].childs &&
                      this.getCanvasChilds(e[d].childs, t);
                  }
              }
              static #e = (this.ɵfac = function (t) {
                return new (t || s)(
                  i.Y36(D.v),
                  i.Y36(S.v),
                  i.Y36(V.gz),
                  i.Y36(k.uw),
                );
              });
              static #i = (this.ɵcmp = i.Xpm({
                type: s,
                selectors: [["app-graphical-view-component"]],
                decls: 4,
                vars: 3,
                consts: [
                  [1, "graphicalViewComponent"],
                  ["class", "headerListView", 4, "ngIf"],
                  ["class", "bodyListView", 4, "ngIf"],
                  ["class", "overlayContainer", 4, "ngIf"],
                  [1, "headerListView"],
                  [2, "display", "block", "height", "3.5rem"],
                  [
                    "style",
                    "height: 97px; display: block",
                    "class",
                    "header",
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "unitOptions",
                    "gridKey",
                    "totalColumns",
                    4,
                    "ngIf",
                  ],
                  [
                    1,
                    "header",
                    2,
                    "height",
                    "97px",
                    "display",
                    "block",
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "unitOptions",
                    "gridKey",
                    "totalColumns",
                  ],
                  [1, "bodyListView"],
                  [
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "unitOptions",
                    "gridKey",
                    "totalColumns",
                    4,
                    "ngIf",
                  ],
                  [
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "unitOptions",
                    "gridKey",
                    "totalColumns",
                  ],
                  [1, "overlayContainer"],
                  [1, "overlayLoader"],
                ],
                template: function (t, d) {
                  1 & t &&
                    (i.TgZ(0, "div", 0),
                    i.YNc(1, G, 3, 1, "div", 1),
                    i.YNc(2, z, 2, 1, "div", 2),
                    i.YNc(3, X, 2, 0, "div", 3),
                    i.qZA()),
                    2 & t &&
                      (i.xp6(1),
                      i.Q6J(
                        "ngIf",
                        !d.isHeaderLoading && !d.isMagicModeEnabled,
                      ),
                      i.xp6(1),
                      i.Q6J("ngIf", !d.isBodyLoading),
                      i.xp6(1),
                      i.Q6J("ngIf", d.isHeaderLoading || d.isBodyLoading));
                },
                dependencies: [I.O5, H.q, J.L],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.graphicalViewComponent[_ngcontent-%COMP%]{height:100%;display:block;position:relative}.graphicalViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:140px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.graphicalViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.overlayContainer[_ngcontent-%COMP%]{position:absolute;top:0;left:0;width:100%;height:100%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}',
                ],
              }));
            }
            return s;
          })(),
        },
      ];
      let ie = (() => {
        class s {
          static #e = (this.ɵfac = function (t) {
            return new (t || s)();
          });
          static #i = (this.ɵmod = i.oAB({ type: s }));
          static #t = (this.ɵinj = i.cJS({
            imports: [V.Bz.forChild(ee), V.Bz],
          }));
        }
        return s;
      })();
      var te = h(9615);
      let de = (() => {
        class s {
          static #e = (this.ɵfac = function (t) {
            return new (t || s)();
          });
          static #i = (this.ɵmod = i.oAB({ type: s }));
          static #t = (this.ɵinj = i.cJS({ imports: [I.ez, te.h, ie] }));
        }
        return s;
      })();
    },
  },
]);
