"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [423],
  {
    3423: (se, _, l) => {
      l.r(_), l.d(_, { ListViewModule: () => oe });
      var w = l(6814),
        C = l(1896),
        M = l(5024),
        f = l(8612),
        v = l(5500),
        g = l(5313),
        P = l(7700),
        t = l(5879),
        L = l(7462),
        D = l(4658),
        V = l(617),
        O = l(6223),
        F = l(3001);
      function A(o, u) {
        1 & o && t._UZ(0, "th", 15);
      }
      function T(o, u) {
        if (1 & o) {
          const e = t.EpF();
          t.TgZ(0, "td", 16)(1, "input", 17),
            t.NdJ("ngModelChange", function (s) {
              const n = t.CHM(e).$implicit;
              return t.KtG((n.check = s));
            })("click", function () {
              const r = t.CHM(e).$implicit,
                n = t.oxw(2);
              return t.KtG(n.onChecked(r));
            }),
            t.qZA()();
        }
        if (2 & o) {
          const e = u.$implicit,
            i = t.oxw(2);
          t.xp6(1),
            t.Q6J(
              "disabled",
              !(!i.singleSelected || i.singleSelectedID == e._id),
            )("ngModel", e.check);
        }
      }
      function E(o, u) {
        1 & o && (t.TgZ(0, "th", 18), t._uU(1, "Name"), t.qZA());
      }
      function G(o, u) {
        if ((1 & o && (t.TgZ(0, "td", 19), t._uU(1), t.qZA()), 2 & o)) {
          const e = u.$implicit;
          t.xp6(1), t.hij(" ", e.name, " ");
        }
      }
      function N(o, u) {
        1 & o && t._UZ(0, "tr", 20);
      }
      function U(o, u) {
        1 & o && t._UZ(0, "tr", 21);
      }
      function j(o, u) {
        if (
          (1 & o &&
            (t.TgZ(0, "table", 6),
            t.ynx(1, 7),
            t.YNc(2, A, 1, 0, "th", 8),
            t.YNc(3, T, 2, 2, "td", 9),
            t.BQk(),
            t.ynx(4, 10),
            t.YNc(5, E, 2, 0, "th", 11),
            t.YNc(6, G, 2, 1, "td", 12),
            t.BQk(),
            t.YNc(7, N, 1, 0, "tr", 13),
            t.YNc(8, U, 1, 0, "tr", 14),
            t.qZA()),
          2 & o)
        ) {
          const e = t.oxw();
          t.Q6J("dataSource", e.dataSource),
            t.xp6(7),
            t.Q6J("matHeaderRowDef", e.displayedColumns),
            t.xp6(1),
            t.Q6J("matRowDefColumns", e.displayedColumns);
        }
      }
      function K(o, u) {
        if ((1 & o && t._UZ(0, "mat-icon", 22), 2 & o)) {
          const e = t.oxw();
          t.Q6J("svgIcon", e.addBtn.fIcon);
        }
      }
      function Z(o, u) {
        if ((1 & o && (t.TgZ(0, "p", 23), t._uU(1), t.qZA()), 2 & o)) {
          const e = t.oxw();
          t.xp6(1), t.hij(" ", e.addBtn.label, " ");
        }
      }
      function $(o, u) {
        1 & o && t._UZ(0, "mat-icon", 24),
          2 & o && t.Q6J("svgIcon", "buttonLoader");
      }
      let Y = (() => {
        class o {
          constructor(e, i, s, r) {
            (this.backendService = e),
              (this.commonService = i),
              (this.dialogRef = s),
              (this.data = r),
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
              (this.singleSelected = !1),
              (this.singleSelectedID = ""),
              (this.typeCollection = ""),
              (this.dataSource = [
                { name: "ILM 2", check: !1 },
                { name: "ILM 3", check: !1 },
              ]);
          }
          ngOnInit() {
            console.log("This is the data", this.data);
            let e = this.data.collection;
            this.typeCollection = e.substring(0, e.length - 1) + "types";
            const i = this.commonService.getUserCredentials();
            let s = {
              orgs_id: i.orgId,
              users_id: i.userId,
              roles_id: i.roleId,
              fields: {
                listTable: {
                  _id: 1,
                  name: 1,
                  check: 1,
                  query: `orgs_id in ['${i.orgId}']`,
                  sort: "",
                  limit: "listTable limit 10",
                  skip: "listTable skip 0",
                },
                query: "",
              },
              fieldViews: [],
              collection: this.typeCollection,
              showHidden: !1,
            };
            (this.isLoading = !0),
              this.backendService.readv4(s).subscribe(
                (r) => {
                  console.log("!! response from read", r);
                  let n = r.result.data.listTable;
                  n.forEach((m) => {
                    m.check = !1;
                  }),
                    (this.dataSource = n),
                    (this.isLoading = !1);
                },
                (r) => {
                  console.log("!! error from read", r);
                },
              );
          }
          onChecked(e) {
            e.check
              ? ((this.singleSelected = !1),
                (this.singleSelectedID = ""),
                (e.check = !1))
              : ((this.singleSelected = !0),
                (this.singleSelectedID = e._id),
                (e.check = !0)),
              console.log("This is clicked", e);
          }
          addBtnClicked(e) {
            console.log("This is the button", e),
              this.singleSelectedID.length > 0 &&
                ((e.cta = {
                  click: {
                    type: 1,
                    detail: {
                      url: "addResource",
                      view: "detail",
                      data: {
                        params: {
                          resourceType: this.singleSelectedID,
                          resourceId: "addResource",
                          collection: this.data.collection,
                        },
                      },
                    },
                  },
                }),
                this.commonService.callCta(e),
                this.dialogRef.close());
          }
          static #e = (this.ɵfac = function (i) {
            return new (i || o)(
              t.Y36(L.v),
              t.Y36(D.v),
              t.Y36(P.so),
              t.Y36(P.WI),
            );
          });
          static #t = (this.ɵcmp = t.Xpm({
            type: o,
            selectors: [["app-add-recource-modal"]],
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
            template: function (i, s) {
              1 & i &&
                (t.TgZ(0, "div", 0),
                t.YNc(1, j, 9, 3, "table", 1),
                t.qZA(),
                t.TgZ(2, "button", 2),
                t.NdJ("click", function () {
                  return s.addBtnClicked(s.addBtn);
                }),
                t.YNc(3, K, 1, 1, "mat-icon", 3),
                t.YNc(4, Z, 2, 1, "p", 4),
                t.YNc(5, $, 1, 1, "mat-icon", 5),
                t.qZA()),
                2 & i &&
                  (t.xp6(1),
                  t.Q6J("ngIf", !s.isLoading),
                  t.xp6(1),
                  t.Q6J("customStyle", s.addBtn),
                  t.xp6(1),
                  t.Q6J("ngIf", s.addBtn.fIcon && !s.isLoading),
                  t.xp6(1),
                  t.Q6J("ngIf", void 0 !== s.addBtn.label && !s.isLoading),
                  t.xp6(1),
                  t.Q6J("ngIf", s.isLoading));
            },
            dependencies: [
              w.O5,
              V.Hw,
              g.BZ,
              g.fO,
              g.as,
              g.w1,
              g.Dz,
              g.nj,
              g.ge,
              g.ev,
              g.XQ,
              g.Gk,
              O.Wl,
              O.JJ,
              O.On,
              F.F,
            ],
            styles: [
              ".custom-table[_ngcontent-%COMP%]{width:100%}.custom-table[_ngcontent-%COMP%]   .mat-mdc-header-cell[_ngcontent-%COMP%], .custom-table[_ngcontent-%COMP%]   .mat-mdc-cell[_ngcontent-%COMP%]{border:none!important;font-size:12px!important;font-family:Poppins!important}.custom-header-row[_ngcontent-%COMP%], .custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{background-color:var(--table-header-color);height:32px;color:#fff;font-size:12px!important;font-weight:700;border:none!important}.custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{font-size:12px!important;border:none!important;text-align:center;padding:16px}.custom-data-row[_ngcontent-%COMP%]{height:32px}.custom-data-row[_ngcontent-%COMP%]   .mat-cell[_ngcontent-%COMP%]{text-align:left;padding:16px;font-size:12px!important}th.mat-header-cell[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center}.check-column[_ngcontent-%COMP%]{width:10%;text-align:center}.name-column[_ngcontent-%COMP%]{width:90%;text-align:left}.buttonStyle[_ngcontent-%COMP%]{width:100%;height:2rem;display:flex;align-items:center;justify-content:center;background-color:var(--button-background-color);border:0;cursor:pointer;border-radius:4px;font-family:poppins}.buttonStyle[_ngcontent-%COMP%]:hover{background-color:var(--button-hover-color)}.buttonStyle[_ngcontent-%COMP%]:active{background-color:var(--button-click-color)}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.downArrow[_ngcontent-%COMP%]{stroke:red}.heightClass[_ngcontent-%COMP%]{height:200px;display:block}.labelButton[_ngcontent-%COMP%]{margin:.25rem;font-family:Poppins;color:inherit;font-size:var(--button-font-size);font-weight:var(--button-font-weight);line-height:var(--button-line-height)}.strokeClass[_ngcontent-%COMP%]{stroke:var(--primary-color);color:var(--primary-color)}.iconRegular[_ngcontent-%COMP%]{stroke:var(--body-regular)}.buttonLoader[_ngcontent-%COMP%]{width:16px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/4px 4px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 4px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}.button-text-color[_ngcontent-%COMP%]{color:#326ee9}",
            ],
          }));
        }
        return o;
      })();
      var J = l(2939),
        z = l(796),
        Q = l(5013);
      function H(o, u) {
        if (
          (1 & o &&
            (t.TgZ(0, "div", 6),
            t._UZ(1, "app-breadcrumb")(2, "app-ui-builder", 7),
            t.qZA()),
          2 & o)
        ) {
          const e = t.oxw(2);
          t.xp6(2),
            t.Q6J("bgColor", "#fff")(
              "gridstackOptions",
              e.gridstackHeaderOptions,
            )("gridsterOptions", e.gridsterOptions)(
              "gridsterPolicy",
              e.gridsterPolicy.header,
            )("gridKey", "header")("viewMap", e.viewMap)(
              "viewMapId",
              e.viewMapId + "header",
            )("totalColumns", 12);
        }
      }
      function q(o, u) {
        if (
          (1 & o &&
            (t.TgZ(0, "div", 2),
            t.YNc(1, H, 3, 8, "div", 3),
            t.TgZ(2, "div", 4),
            t._UZ(3, "app-ui-builder", 5),
            t.qZA()()),
          2 & o)
        ) {
          const e = t.oxw();
          t.xp6(1),
            t.Q6J("ngIf", !e.isMagicModeEnabled),
            t.xp6(2),
            t.Q6J("bgColor", "#FFFFFF")("gridsterOptions", e.gridsterOptions)(
              "gridsterPolicy",
              e.gridsterPolicy.body,
            )("tableData", e.tableData)("gridKey", "body")(
              "viewMap",
              e.viewMap,
            )("viewMapId", e.viewMapId + "body")("totalColumns", 12)(
              "sfgData",
              e.sfgData,
            );
        }
      }
      function W(o, u) {
        1 & o && t._UZ(0, "div", 8);
      }
      const X = [
        {
          path: "",
          component: (() => {
            class o {
              constructor(e, i, s, r, n, m) {
                (this.commonService = e),
                  (this.backendService = i),
                  (this.snackBar = s),
                  (this.activatedRoute = r),
                  (this.route = n),
                  (this.dialog = m),
                  (this.tableData = {}),
                  (this.resourceCount = 150),
                  (this.resourcePerPage = 50),
                  (this.activePage = 1),
                  (this.activeGroupbyPage = 1),
                  (this.isMagicModeEnabled = !1),
                  (this.sourceCollection = ""),
                  (this.isLoading = !0),
                  (this.limitFromViewMap = 10),
                  (this.isListViewLoading = !0),
                  (this.isGroupPage = !1),
                  (this.showHiddenElement = !1),
                  (this.tableKeys = []),
                  (this.fieldViewIds = []),
                  (this.fieldProjection = {}),
                  (this.groupByElements = []),
                  (this.filterObject = {}),
                  (this.listViewData = {
                    type: "list",
                    data: [{ sId: "001", name: "DEVICE 1" }],
                  }),
                  (this.groupByData = {
                    type: "group",
                    groupId: 0,
                    data: [
                      {
                        key: "Fruit",
                        value: "Apple",
                        label: "Apple",
                        childs: {
                          type: "group",
                          groupId: 1,
                          data: [
                            {
                              key: "Location",
                              value: "Mumbai",
                              label: "Mumbai",
                              childs: {
                                type: "list",
                                data: [
                                  {
                                    Fruit: "Apple",
                                    Location: "Mumbai",
                                    COLUMN3: "R1C3",
                                    COLUMN4: "R1C4",
                                  },
                                  {
                                    Fruit: "Apple",
                                    Location: "Mumbai",
                                    COLUMN3: "R2C3",
                                    COLUMN4: "R2C4",
                                  },
                                ],
                              },
                            },
                            {
                              key: "Location",
                              value: "Delhi",
                              label: "Delhi",
                              childs: {
                                type: "list",
                                data: [
                                  {
                                    Fruit: "Apple",
                                    Location: "Delhi",
                                    COLUMN3: "R3C3",
                                    COLUMN4: "R3C4",
                                  },
                                  {
                                    Fruit: "Apple",
                                    Location: "Delhi",
                                    COLUMN3: "R4C3",
                                    COLUMN4: "R4C4",
                                  },
                                ],
                              },
                            },
                            {
                              key: "Others",
                              value: "Others",
                              label: "Others",
                              childs: {
                                type: "list",
                                data: [
                                  {
                                    Fruit: "Apple",
                                    Location: "",
                                    COLUMN3: "R5C3",
                                    COLUMN4: "R5C4",
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                      {
                        key: "Fruit",
                        value: "Mango",
                        label: "Mango",
                        childs: {
                          type: "group",
                          groupId: 1,
                          data: [
                            {
                              key: "Location",
                              value: "Mumbai",
                              label: "Mumbai",
                              childs: {
                                type: "list",
                                data: [
                                  {
                                    Fruit: "Mango",
                                    Location: "Mumbai",
                                    COLUMN3: "R6C3",
                                    COLUMN4: "R6C4",
                                  },
                                ],
                              },
                            },
                            {
                              key: "Location",
                              value: "Delhi",
                              label: "Delhi",
                              childs: {
                                type: "list",
                                data: [
                                  {
                                    Fruit: "Mango",
                                    Location: "Delhi",
                                    COLUMN3: "R7C3",
                                    COLUMN4: "R7C4",
                                  },
                                  {
                                    Fruit: "Mango",
                                    Location: "Delhi",
                                    COLUMN3: "R8C3",
                                    COLUMN4: "R8C4",
                                  },
                                ],
                              },
                            },
                            {
                              key: "Others",
                              value: "Others",
                              label: "Others",
                              childs: {
                                type: "list",
                                data: [
                                  {
                                    Fruit: "Mango",
                                    Location: "",
                                    COLUMN3: "R9C3",
                                    COLUMN4: "R9C4",
                                  },
                                  {
                                    Fruit: "Mango",
                                    Location: "",
                                    COLUMN3: "R10C3",
                                    COLUMN4: "R10C4",
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  }),
                  (this.sfgData = { type: "list" }),
                  (this.groupBy = []),
                  (this.gridsterPolicy = { header: {}, body: {} }),
                  (this.gridstackHeaderOptions = {
                    float: !0,
                    cellHeight: 16,
                    acceptWidgets: !1,
                  }),
                  (this.gridsterOptions = {
                    gridType: M.tQ.VerticalFixed,
                    compactType: M.RU.None,
                    margin: 0,
                    outerMargin: !0,
                    outerMarginTop: null,
                    outerMarginRight: null,
                    outerMarginBottom: null,
                    outerMarginLeft: null,
                    useTransformPositioning: !0,
                    mobileBreakpoint: 2,
                    minCols: 60,
                    maxCols: 60,
                    minRows: 1,
                    maxRows: 100,
                    maxItemCols: 60,
                    minItemCols: 1,
                    maxItemRows: 100,
                    minItemRows: 1,
                    maxItemArea: 5e4,
                    minItemArea: 1,
                    defaultItemCols: 1,
                    defaultItemRows: 1,
                    fixedRowHeight: 16,
                    keepFixedHeightInMobile: !1,
                    keepFixedWidthInMobile: !1,
                    scrollSensitivity: 10,
                    scrollSpeed: 20,
                    enableEmptyCellClick: !1,
                    enableOccupiedCellDrop: !1,
                    enableEmptyCellContextMenu: !0,
                    enableEmptyCellDrop: !1,
                    enableEmptyCellDrag: !1,
                    emptyCellDragMaxCols: 50,
                    emptyCellDragMaxRows: 50,
                    ignoreMarginInRow: !1,
                    draggable: { enabled: !1 },
                    resizable: { enabled: !1 },
                    swap: !0,
                    pushItems: !0,
                    disablePushOnDrag: !1,
                    disablePushOnResize: !1,
                    pushDirections: {
                      north: !0,
                      east: !0,
                      south: !0,
                      west: !0,
                    },
                    pushResizeItems: !1,
                    displayGrid: M.KY.OnDragAndResize,
                    disableWindowResize: !1,
                    disableWarnings: !1,
                    scrollToNewItems: !1,
                  }),
                  (this.isPageChange = !1),
                  (this.viewMapId = ""),
                  (this.limit = ""),
                  (this.fields = []),
                  (this.fieldViews = []),
                  (this.filterObj = { search: "", query: "", groupBy: "" }),
                  (this.groupByApplied = !1),
                  (this.grpArr = []),
                  (this.currGrp = ""),
                  (this.isFilterApply = !1),
                  (this.dataSource = new g.by([
                    {
                      label: "Group 1",
                      childs: {
                        type: "list",
                        data: [
                          { name: "Item 1.1", value: "Value 1.1" },
                          { name: "Item 1.2", value: "Value 1.2" },
                        ],
                      },
                    },
                    {
                      label: "Group 2",
                      childs: {
                        type: "list",
                        data: [
                          { name: "Item 2.1", value: "Value 2.1" },
                          { name: "Item 2.2", value: "Value 2.2" },
                        ],
                      },
                    },
                  ])),
                  (this.columnWidth = 100),
                  (this.groupId = 1),
                  (this.element = this.gridsterPolicy.body.childs);
              }
              ngOnInit() {
                (this.isMagicModeEnabled =
                  !!this.route.url.includes("magic=true")),
                  (this.activatedRouteSubscription =
                    this.activatedRoute.queryParams.subscribe((e) => {
                      null != e.collection &&
                        ((this.collection = e.collection),
                        (this.viewMapKey = e.key),
                        this.commonService.setNavigationKey(this.viewMapKey)),
                        null == e.key &&
                          this.route.navigateByUrl("noPageFound");
                    })),
                  (this.applyFilterSubscription = this.commonService
                    .getApplyFilterListener()
                    .subscribe((e) => {
                      (this.sfgData.type =
                        e.groupBy.length > 0 ? "group" : "list"),
                        (this.isListViewLoading = !0),
                        console.log("groupby check....", structuredClone(e)),
                        this.commonService.setFilter(e),
                        (this.filterObject = e),
                        (this.activePage = 1),
                        (this.resourcePerPage = this.limitFromViewMap),
                        (this.isFilterApply = !0),
                        this.applyFilter(e);
                    })),
                  this.commonService
                    .getHiddenELementListener()
                    .subscribe((e) => {
                      console.log("showHiddenElement ", e),
                        null != e &&
                          ((this.showHiddenElement = e),
                          this.getViewMap("000"));
                    }),
                  (this.magicModeToggleSubscription = this.commonService
                    .getMagicModeToggle()
                    .subscribe((e) => {
                      "boolean" == typeof e.isMagicEnabled &&
                        (this.isMagicModeEnabled = e.isMagicEnabled);
                    })),
                  (this.groupByPaginationSubscription = this.commonService
                    .getGroupbyPagination()
                    .subscribe((e) => {
                      console.log("asdasd", e),
                        (this.groupResourceCount = e.group.fValue),
                        console.log("updated fvalue", this.groupResourceCount),
                        (this.activeGroupbyPage = e.page),
                        (this.isGroupPage = !0);
                      let i = {
                        count: e.group.count,
                        value: e.group.value,
                        label: e.group.label,
                        groupby: e.group.groupby,
                        check: e.group.check,
                        paginator: e.group.paginator,
                      };
                      e.group.parent && (i.parent = e.group.parent),
                        console.log(
                          this.activeGroupbyPage,
                          "fvalueee asdasd from getgroupby",
                          i,
                        ),
                        this.commonService.setSelectedGroupBy(i),
                        this.commonService.setExpansionOpenGroupBy(i),
                        console.log(
                          "applying filter ffilterobj",
                          this.filterObject,
                        );
                    })),
                  (this.paginatorSubscription = this.commonService
                    .getPageListener()
                    .subscribe((e) => {
                      console.log("....inside page listener", e),
                        (this.activePage = e),
                        (this.isGroupPage = !1),
                        (this.isPageChange = !0),
                        this.applyFilter(this.filterObject),
                        console.log("applying filter pagelistener");
                    })),
                  (this.ctaSubscription = this.commonService
                    .getCtaListener()
                    .subscribe((e) => {
                      e.cta &&
                        0 == e.cta.click?.type &&
                        this.ctaFunctionCaller(e);
                    })),
                  (this.groupByExpansionSubscription = this.commonService
                    .getExpansionOpenGroupBy()
                    .subscribe((e) => {
                      (this.isGroupPage = !0),
                        console.log(
                          "Value in get Expansion open groupby ",
                          structuredClone(e),
                          " curr group ",
                          this.currGrp,
                        );
                      const i = this.commonService.getSelectedGroupBy();
                      console.log("Previous selected groupby ", i),
                        null != i &&
                          this.commonService.setPreviousSelectedGroupBy(i),
                        (this.gridsterPolicy.body = structuredClone(
                          this.gridsterPolicy.body,
                        )),
                        (this.filterObj = e.groupby);
                      const s = e.groupby.groupBy.split(" ");
                      0 != s.length && (this.currGrp = s[0]),
                        (this.grpArr = s.slice(1)),
                        console.log("Group array in expansion ", this.grpArr),
                        (this.resourcePerPage = e.paginator.itemPerPage),
                        (this.activePage = e.paginator.pageNumber),
                        this.commonService.setSelectedGroupBy(e),
                        this.groupByClicked(e);
                    })),
                  this.getViewMap("00000005");
              }
              ngOnChanges(e) {}
              ngOnDestroy() {
                this.activatedRouteSubscription &&
                  this.activatedRouteSubscription.unsubscribe(),
                  this.magicModeToggleSubscription &&
                    this.magicModeToggleSubscription.unsubscribe(),
                  this.paginatorSubscription &&
                    this.paginatorSubscription.unsubscribe(),
                  this.ctaSubscription && this.ctaSubscription.unsubscribe(),
                  this.applyFilterSubscription &&
                    this.applyFilterSubscription.unsubscribe(),
                  this.groupByExpansionSubscription &&
                    this.groupByExpansionSubscription.unsubscribe(),
                  this.groupByPaginationSubscription &&
                    this.groupByPaginationSubscription.unsubscribe();
              }
              getViewMap(e) {
                console.log("....getViewMap called", e);
                const i = this.commonService.getUserCredentials();
                this.backendService
                  .getViewMap({
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    key: this.viewMapKey,
                    source: this.collection,
                    viewType: 1,
                  })
                  .subscribe(
                    (r) => {
                      console.log("!! response from read", r),
                        (this.viewMap = r.result.viewmaps[0].view),
                        (this.viewMapId = r.result.viewmaps[0]._id),
                        (this.sourceCollection = r.result.viewmaps[0].source),
                        (this.limitFromViewMap =
                          r.result.viewmaps[0].limit || 10),
                        (this.resourcePerPage = this.limitFromViewMap);
                      let n = r.result.viewmaps[0].sort;
                      this.commonService.setCompleteViewMap(
                        r.result.viewmaps[0],
                      ),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId,
                        );
                      const [y, d, p, b, a] = (0, f.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let c = [],
                        h = y,
                        S = d || [];
                      (this.tableKeys = p || []),
                        (this.fieldViewIds = d || []),
                        this.commonService.setFieldViewsId(d),
                        this.commonService.setFieldProjection(h),
                        (this.fieldProjection = h);
                      let k = "",
                        R = "",
                        x = "";
                      if (void 0 !== p && p.length > 0) {
                        (c = ""),
                          console.log("tableKeystableKeystableKeys ", p);
                        let I = p.find(
                          (B) => (
                            console.log("tableKeystableKeystableKeys  ", B),
                            0 == B.elementType
                          ),
                        );
                        console.log("tableKeystableKeystableKeys  ", I),
                          (R = `${I.key} skip ${(this.activePage - 1) * this.limitFromViewMap}`),
                          (k =
                            null != this.limitFromViewMap
                              ? `${I.key} limit ${this.limitFromViewMap}`
                              : ""),
                          (x = null != n ? n : "");
                      }
                      this.getViewData(c, h, S, R, k, x);
                    },
                    (r) => {
                      console.log("!! error from read", r);
                    },
                  );
              }
              getViewData(e, i, s, r, n, m) {
                console.log(
                  "input in get view data....",
                  structuredClone(r),
                  structuredClone(n),
                  this.tableKeys,
                );
                let d = (0, f.ZN)(i, e, this.tableKeys, "", r, n, m);
                console.log(
                  "newFIELDDATA IN GETVIEWDATA",
                  d,
                  structuredClone(this.filterObj),
                );
                const p = this.commonService.getUserCredentials();
                null != this.filterObj.search &&
                  this.filterObj.search.length > 0 &&
                  this.tableKeys.forEach((a) => {
                    d[a.key].search = this.filterObj.search;
                  }),
                  null != this.filterObj.groupBy &&
                  this.filterObj.groupBy.length > 0
                    ? ((this.grpArr = this.filterObj.groupBy.split(" ")),
                      console.log(
                        "GrpArr view data",
                        structuredClone(this.grpArr),
                      ),
                      this.commonService.setGroupByArr(
                        structuredClone(this.grpArr),
                      ),
                      (this.currGrp = this.grpArr.shift()),
                      this.tableKeys.forEach((a) => {
                        d[a.key].groupBy =
                          a.key + " groupBy '" + this.currGrp + "'";
                      }),
                      console.log("group......", structuredClone(this.grpArr)))
                    : ((this.grpArr = []),
                      this.commonService.setGroupByArr(this.grpArr)),
                  this.tableKeys.forEach((a) => {
                    d[a.key] &&
                      d[a.key].query.length <= 0 &&
                      delete d[a.key].query;
                  }),
                  console.log(
                    "input for filter...",
                    structuredClone(d),
                    structuredClone(this.tableKeys),
                    "filterObj>>",
                    structuredClone(this.filterObj),
                  );
                const b = {
                  orgs_id: p.orgId,
                  users_id: p.userId,
                  roles_id: p.roleId,
                  fields: d,
                  fieldViews: s,
                  collection: this.collection,
                  showHidden: this.showHiddenElement,
                };
                console.log("input in read...", structuredClone(b)),
                  this.commonService.setTableDataLoader(!0),
                  this.backendService.readv4(b).subscribe(
                    (a) => {
                      if (
                        (console.log("!! response from read", a),
                        a.result.data &&
                          console.log(
                            "$DATA ",
                            a.result.data,
                            this.isGroupPage,
                            this.isPageChange,
                          ),
                        this.isPageChange || this.isGroupPage)
                      ) {
                        for (let c in this.gridsterPolicy.header)
                          if (
                            24 ==
                            this.gridsterPolicy.header[c][1240]
                              .valRepresentation
                          )
                            if (this.isGroupPage) {
                              let h = this.gridsterPolicy.header[c].key;
                              console.log("updated fvalue key", h),
                                console.log("keey", h),
                                (this.groupResourceCount = a.result.data[h]);
                            } else
                              console.log("heaer", c),
                                (this.gridsterPolicy.header[c][1240].itemCount =
                                  this.resourceCount),
                                (this.gridsterPolicy.header[
                                  c
                                ][1240].itemPerPage = this.resourcePerPage),
                                (this.gridsterPolicy.header[
                                  c
                                ][1240].pageNumber = this.activePage),
                                (this.gridsterPolicy.header[c] = {
                                  ...this.gridsterPolicy.header[c],
                                });
                      } else
                        (this.gridsterPolicy.header = structuredClone(
                          this.viewMap.header,
                        )),
                          (0, f.BD)(
                            this.gridsterPolicy.header,
                            a.result.fields,
                            a.result.fieldView,
                            a.result.data,
                            this.resourceCount,
                            this.resourcePerPage,
                            this.activePage,
                          );
                      (this.gridsterPolicy.body =
                        this.gridsterPolicy.body &&
                        0 != Object.keys(this.gridsterPolicy.body).length &&
                        "group" === this.sfgData.type &&
                        !this.isFilterApply &&
                        Array.isArray(a.result.data.listTable) &&
                        a.result.data.listTable.length > 0
                          ? this.gridsterPolicy.body
                          : structuredClone(this.viewMap.body)),
                        console.log(
                          "list view data...",
                          structuredClone(this.viewMap.body),
                        ),
                        "list" === this.sfgData.type &&
                          this.commonService.setTempFieldsAndFieldViews({
                            fields: a.result.fields,
                            fieldViews: a.result.fieldView,
                          }),
                        (0, f.BD)(
                          this.gridsterPolicy.body,
                          "list" == this.sfgData.type
                            ? a.result.fields
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fields,
                          "list" == this.sfgData.type
                            ? a.result.fieldView
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fieldViews,
                          a.result.data,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.type,
                          this.filterObj,
                        ),
                        this.tableKeys.forEach((c) => {
                          this.groupByElements = a.result.data[c.key];
                        }),
                        Object.keys(this.gridsterPolicy.body).forEach((c) => {
                          if (this.gridsterPolicy.body[c].groupChild) {
                            const h = (0, f.a$)(
                              this.gridsterPolicy.body[c].fValue,
                              this.commonService,
                              this.gridsterPolicy.body[c].groupChild,
                              this.sfgData.type,
                              this.filterObj,
                              this.activeGroupbyPage,
                              this.groupResourceCount,
                            );
                            console.log(
                              "Updated fValue in getViewData ",
                              h,
                              this.activeGroupbyPage,
                              this.groupResourceCount,
                            ),
                              (this.gridsterPolicy.body[c].fValue = h);
                          }
                        }),
                        (this.isFilterApply = !1),
                        (this.groupByElements = a.result.data),
                        this.grpArr.length > 0 &&
                          this.createSfgData(this.gridsterPolicy.body),
                        console.log(
                          "LIST VIEW GRIDster Policy ",
                          structuredClone(this.gridsterPolicy),
                          structuredClone(this.groupByElements),
                        ),
                        this.commonService.setMagicModeLoaderListener(!1),
                        this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1),
                        (this.isGroupPage = !1),
                        (this.activeGroupbyPage = 1);
                    },
                    (a) => {
                      this.commonService.setTableDataLoader(!1),
                        console.log("!! error from read", a);
                    },
                  );
              }
              ctaFunctionCaller(e) {
                if (e.cta && e.cta.click.detail?.url)
                  switch (e.cta.click.detail?.url) {
                    case "addResourceModal":
                      this.addResourceModal(e);
                      break;
                    case "getData":
                      this.getData(e);
                  }
              }
              createSfgData(e) {
                for (let i in e) console.log("inside createSfgData", e[i]);
              }
              onPanelOpened(e) {
                console.log("Panel opened:", e), this.groupByClicked(e);
              }
              onPanelClosed(e) {
                console.log("Panel closed:", e);
              }
              groupByClicked(e = "") {
                let i = structuredClone(this.filterObj);
                if (
                  (console.log(
                    "Apply filter in groupby clicked ",
                    this.applyFilterObj,
                    this.currGrp,
                    structuredClone(this.grpArr),
                  ),
                  void 0 !== this.currGrp)
                ) {
                  let s = i.query;
                  console.log("Query to be extended ", s, this.currGrp),
                    (s = s
                      ? "Others" == e.value
                        ? `(${s}) and ${this.currGrp} exists false`
                        : `(${s}) and ${this.currGrp} eq ${"string" == typeof e.value ? "'" + e.value + "'" : e.value}`
                      : "Others" == e.value
                        ? `${this.currGrp} exists false`
                        : `${this.currGrp} eq ${"string" == typeof e.value ? "'" + e.value + "'" : e.value}`),
                    (i = { ...i, query: s }),
                    this.grpArr && this.grpArr.length > 0
                      ? (i = { ...i, groupBy: this.grpArr.join(" ") })
                      : ((i = { ...i, groupBy: "" }),
                        (this.filterObj.groupBy = ""));
                }
                console.log("second level groupby...", structuredClone(i)),
                  this.applyFilter(i);
              }
              addResourceModal(e) {
                this.isMagicModeEnabled ||
                  ((e.collection = this.collection),
                  this.dialog.open(Y, {
                    height: "75vh",
                    width: "60vw",
                    data: e,
                  }));
              }
              getData(e) {
                this.tableData = structuredClone(this.groupByData);
              }
              applyFilter(e) {
                console.log(
                  "apply filter in list view",
                  structuredClone(e),
                  structuredClone(this.filterObj),
                ),
                  this.applyFilterObj || (this.applyFilterObj = e);
                const [i, s, r, n, m] = (0, f.BT)(
                  this.viewMap,
                  {},
                  [],
                  [],
                  [],
                  {},
                );
                let y = [],
                  d = i,
                  p = s || [];
                (this.tableKeys = r || []),
                  (this.fieldViewIds = s || []),
                  this.commonService.setFieldViewsId(s),
                  this.commonService.setFieldProjection(d),
                  (this.fieldProjection = d);
                let b = "",
                  a = "",
                  h = r.find((S) => 0 == S.elementType);
                (a = `${h.key} limit ${this.resourcePerPage}`),
                  console.log("aaactivegroupage", this.activeGroupbyPage),
                  (b = `${h.key} skip ${this.isGroupPage ? (this.activeGroupbyPage > 0 ? this.activeGroupbyPage - 1 : this.activeGroupbyPage) * this.resourcePerPage : (this.activePage > 0 ? this.activePage - 1 : this.activePage) * this.resourcePerPage}`),
                  void 0 !== r &&
                    r.length > 0 &&
                    (null != e.query && e.query?.length > 0
                      ? ((y = e.query), (this.filterObj.query = e.query))
                      : (this.filterObj.query = ""),
                    (this.filterObj.groupBy =
                      null != e.groupBy && e.groupBy?.length > 0
                        ? e.groupBy
                        : ""),
                    (this.filterObj.search =
                      null != e.searchText && e.searchText.length > 0
                        ? `${"fields" == this.collection ? "label" : "name"} regex '${e.searchText}'`
                        : null != e.search && e.search.length > 0
                          ? e.search
                          : "")),
                  this.getViewData(y, d, p, b, a, "");
              }
              createFields(e, i) {
                const s = this.commonService.getUserCredentials();
                this.backendService
                  .write({
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                    data: e,
                    viewMapId: "00000001",
                    source: "fields",
                  })
                  .subscribe(
                    (n) => {
                      console.log("!! response from write", n),
                        this.snackBar.openFromComponent(v.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: n.message },
                        }),
                        this.createFieldViews(i, n.savedData);
                    },
                    (n) => {
                      console.log("!! error from write", n),
                        this.snackBar.openFromComponent(v.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: n.error.message },
                        });
                    },
                  );
              }
              createFieldViews(e, i) {
                const s = this.commonService.getUserCredentials();
                this.backendService
                  .write({
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                    data: { name: i._id, fields_id: i._id, view: e },
                    source: "fieldviews",
                  })
                  .subscribe(
                    (n) => {
                      console.log("!! response from write", n),
                        this.snackBar.openFromComponent(v.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: n.message },
                        });
                    },
                    (n) => {
                      console.log("!! error from write", n),
                        this.snackBar.openFromComponent(v.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: n.error.message },
                        });
                    },
                  );
              }
              static #e = (this.ɵfac = function (i) {
                return new (i || o)(
                  t.Y36(D.v),
                  t.Y36(L.v),
                  t.Y36(J.ux),
                  t.Y36(C.gz),
                  t.Y36(C.F0),
                  t.Y36(P.uw),
                );
              });
              static #t = (this.ɵcmp = t.Xpm({
                type: o,
                selectors: [["app-list-view-component"]],
                features: [t.TTD],
                decls: 2,
                vars: 2,
                consts: [
                  ["class", "listViewComponent", 4, "ngIf"],
                  ["class", "overlayLoader", 4, "ngIf"],
                  [1, "listViewComponent"],
                  ["class", "headerListView", 4, "ngIf"],
                  [1, "bodyListView"],
                  [
                    3,
                    "bgColor",
                    "gridsterOptions",
                    "gridsterPolicy",
                    "tableData",
                    "gridKey",
                    "viewMap",
                    "viewMapId",
                    "totalColumns",
                    "sfgData",
                  ],
                  [1, "headerListView"],
                  [
                    2,
                    "height",
                    "97px",
                    "display",
                    "block",
                    3,
                    "bgColor",
                    "gridstackOptions",
                    "gridsterOptions",
                    "gridsterPolicy",
                    "gridKey",
                    "viewMap",
                    "viewMapId",
                    "totalColumns",
                  ],
                  [1, "overlayLoader"],
                ],
                template: function (i, s) {
                  1 & i &&
                    (t.YNc(0, q, 4, 10, "div", 0), t.YNc(1, W, 1, 0, "div", 1)),
                    2 & i &&
                      (t.Q6J("ngIf", !s.isListViewLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", s.isListViewLoading));
                },
                dependencies: [w.O5, z.q, Q.L],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:129.5px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}',
                ],
              }));
            }
            return o;
          })(),
        },
      ];
      let ee = (() => {
        class o {
          static #e = (this.ɵfac = function (i) {
            return new (i || o)();
          });
          static #t = (this.ɵmod = t.oAB({ type: o }));
          static #i = (this.ɵinj = t.cJS({
            imports: [C.Bz.forChild(X), C.Bz],
          }));
        }
        return o;
      })();
      var te = l(9615),
        ie = l(6372);
      let oe = (() => {
        class o {
          static #e = (this.ɵfac = function (i) {
            return new (i || o)();
          });
          static #t = (this.ɵmod = t.oAB({ type: o }));
          static #i = (this.ɵinj = t.cJS({
            imports: [w.ez, ee, te.h, ie.MainModule, V.Ps],
          }));
        }
        return o;
      })();
    },
  },
]);
