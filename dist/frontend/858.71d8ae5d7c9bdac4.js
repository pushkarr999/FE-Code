"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [858],
  {
    3858: (x, f, l) => {
      l.r(f), l.d(f, { ListViewModule: () => N });
      var y = l(6814),
        g = l(1896),
        v = l(5024),
        d = l(8612),
        p = l(5500),
        i = l(5879),
        C = l(4658),
        w = l(7462),
        P = l(2939),
        L = l(796),
        O = l(5013),
        V = l(7228);
      function I(r, B) {
        if (
          (1 & r &&
            (i.TgZ(0, "div", 5),
            i._UZ(1, "app-breadcrumb")(2, "app-ui-builder", 6),
            i.qZA()),
          2 & r)
        ) {
          const e = i.oxw();
          i.xp6(2),
            i.Q6J("bgColor", "#fff")("gridsterOptions", e.gridsterOptions)(
              "gridsterPolicy",
              e.gridsterPolicy.header,
            )("gridKey", "header")("viewMap", e.viewMap)(
              "viewMapId",
              e.viewMapId + "header",
            )("totalColumns", 12);
        }
      }
      function D(r, B) {
        1 & r && (i.TgZ(0, "div", 7), i._UZ(1, "app-loader", 8), i.qZA());
      }
      const F = [
        {
          path: "",
          component: (() => {
            class r {
              constructor(e, o, t, s, h) {
                (this.commonService = e),
                  (this.backendService = o),
                  (this.snackBar = t),
                  (this.activatedRoute = s),
                  (this.route = h),
                  (this.tableData = {}),
                  (this.resourceCount = 150),
                  (this.resourcePerPage = 50),
                  (this.activePage = 1),
                  (this.isMagicModeEnabled = !1),
                  (this.sourceCollection = ""),
                  (this.isLoading = !0),
                  (this.tableKeys = []),
                  (this.fieldViewIds = []),
                  (this.fieldProjection = {}),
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
                  (this.groupBy = []),
                  (this.gridsterPolicy = { header: {}, body: {} }),
                  (this.gridsterOptions = {
                    gridType: v.tQ.VerticalFixed,
                    compactType: v.RU.None,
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
                    displayGrid: v.KY.OnDragAndResize,
                    disableWindowResize: !1,
                    disableWarnings: !1,
                    scrollToNewItems: !1,
                  }),
                  (this.viewMapId = ""),
                  (this.fields = []),
                  (this.fieldViews = []);
              }
              ngOnInit() {
                this.route.url.includes("magic=true") &&
                  (this.isMagicModeEnabled = !0),
                  (this.activatedRouteSubscription =
                    this.activatedRoute.queryParams.subscribe((e) => {
                      null != e.collection &&
                        ((this.collection = e.collection),
                        (this.viewMapKey = e.key),
                        this.commonService.setNavigationKey(this.viewMapKey)),
                        null == e.key && this.route.navigateByUrl("noPageFoun");
                    })),
                  (this.magicModeToggleSubscription = this.commonService
                    .getMagicModeToggle()
                    .subscribe((e) => {
                      "boolean" == typeof e.isMagicEnabled &&
                        (this.isMagicModeEnabled = e.isMagicEnabled);
                    })),
                  (this.paginatorSubscription = this.commonService
                    .getPageListener()
                    .subscribe((e) => {
                      (this.viewMap =
                        this.commonService.getViewDetails().viewMap),
                        (this.viewMapId =
                          this.commonService.getViewDetails().viewMapId);
                      const [o, t, s, h, c] = (0, d.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let b = o;
                      (this.tableKeys = s || []),
                        (this.fieldViewIds = t || []),
                        this.commonService.setFieldViewsId(t),
                        this.commonService.setFieldProjection(b),
                        (this.fieldProjection = b),
                        (this.activePage += e);
                      let m = this.commonService.getFieldProjection();
                      (0, d.ZN)(
                        m,
                        [
                          [
                            this.tableKeys[0],
                            "skip",
                            this.resourcePerPage * (this.activePage - 1),
                          ],
                          [this.tableKeys[0], "limit", this.resourcePerPage],
                        ],
                        this.tableKeys[0],
                        [],
                      );
                      const T = {
                        orgs_id: "00000002",
                        departments_id: "00000001",
                        users_id: "00000001",
                        roles_id: "00000001",
                        fields: {
                          projection: this.commonService.getFieldProjection(),
                          query: [
                            [
                              this.tableKeys[0],
                              "skip",
                              this.resourcePerPage * (this.activePage - 1),
                            ],
                            [this.tableKeys[0], "limit", this.resourcePerPage],
                          ],
                          fieldViews: this.commonService.getFieldViewsId(),
                        },
                        collection: this.collection,
                      };
                      (this.isLoading = !0),
                        this.backendService.read(T).subscribe(
                          (n) => {
                            console.log("!! response from read", n),
                              (this.isLoading = !1),
                              (this.gridsterPolicy.header = structuredClone(
                                this.viewMap.header,
                              )),
                              (0, d.BD)(
                                this.gridsterPolicy.header,
                                n.result.fields,
                                n.result.fieldView,
                                n.result.data,
                                this.resourceCount,
                                this.resourcePerPage,
                                this.activePage,
                              ),
                              (this.gridsterPolicy.body = structuredClone(
                                this.viewMap.body,
                              )),
                              (0, d.BD)(
                                this.gridsterPolicy.body,
                                n.result.fields,
                                n.result.fieldView,
                                n.result.data,
                              );
                          },
                          (n) => {
                            console.log("!! error from read", n);
                          },
                        );
                    })),
                  (this.ctaSubscription = this.commonService
                    .getCtaListener()
                    .subscribe((e) => {
                      e.cta &&
                        0 == e.cta.click?.type &&
                        this.ctaFunctionCaller(e);
                    })),
                  this.getViewMap("00000005");
              }
              ngOnChanges(e) {}
              ngOnDestroy() {
                this.activatedRouteSubscription.unsubscribe(),
                  this.magicModeToggleSubscription.unsubscribe(),
                  this.paginatorSubscription.unsubscribe(),
                  this.ctaSubscription.unsubscribe();
              }
              getViewMap(e) {
                const o = {
                  orgs_id: "00000002",
                  users_id: "00000001",
                  roles_id: "00000001",
                  actionType: 1,
                  key: this.viewMapKey,
                  source: this.collection,
                  viewType: 1,
                };
                (this.isLoading = !0),
                  this.backendService.getViewMap(o).subscribe(
                    (t) => {
                      console.log("!! response from read", t),
                        (this.isLoading = !1),
                        (this.viewMap = t.data[0].view),
                        (this.viewMapId = t.data[0]._id),
                        (this.sourceCollection = t.data[0].source),
                        this.commonService.setCompleteViewMap(t.data[0]),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId,
                        ),
                        this.commonService.setMagicModeToggle({
                          isMagicEnabled: this.isMagicModeEnabled,
                          source: this.sourceCollection,
                        });
                      const [h, c, a, b, U] = (0, d.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let m = [],
                        u = h,
                        M = c || [];
                      (this.tableKeys = a || []),
                        (this.fieldViewIds = c || []),
                        this.commonService.setFieldViewsId(c),
                        this.commonService.setFieldProjection(u),
                        (this.fieldProjection = u),
                        void 0 !== a &&
                          a.length > 0 &&
                          (m = [
                            [a[0], "skip", this.activePage - 1],
                            [a[0], "limit", this.resourcePerPage],
                          ]),
                        this.getViewData(m, u, M);
                    },
                    (t) => {
                      console.log("!! error from read", t);
                    },
                  );
              }
              getViewData(e, o, t) {
                (0, d.ZN)(o, e, this.tableKeys[0], [[]]);
                const c = {
                  orgs_id: "00000002",
                  departments_id: "00000001",
                  users_id: "00000001",
                  roles_id: "00000001",
                  fields: { projection: o, query: e, fieldViews: t },
                  collection: this.collection,
                };
                (this.isLoading = !0),
                  this.backendService.read(c).subscribe(
                    (a) => {
                      console.log("!! response from read", a),
                        (this.isLoading = !1),
                        a.result.data &&
                          (this.resourceCount = a.result.data.deviceCount
                            ? a.result.data.deviceCount
                            : a.result.data.fieldsCount),
                        (this.gridsterPolicy.header = structuredClone(
                          this.viewMap.header,
                        )),
                        (0, d.BD)(
                          this.gridsterPolicy.header,
                          a.result.fields,
                          a.result.fieldView,
                          a.result.data,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                        ),
                        (this.gridsterPolicy.body = structuredClone(
                          this.viewMap.body,
                        )),
                        (0, d.BD)(
                          this.gridsterPolicy.body,
                          a.result.fields,
                          a.result.fieldView,
                          a.result.data,
                        ),
                        console.log(
                          "Gridster policy in list view ",
                          structuredClone(this.gridsterPolicy),
                        );
                    },
                    (a) => {
                      console.log("!! error from read", a);
                    },
                  );
              }
              ctaFunctionCaller(e) {
                e.cta &&
                  e.cta.click.detail?.url &&
                  "getData" === e.cta.click.detail?.url &&
                  this.getData(e);
              }
              getData(e) {
                this.tableData = structuredClone(this.groupByData);
              }
              createFields(e, o) {
                this.backendService
                  .write({
                    orgs_id: "00000001",
                    departments_id: "00000002",
                    users_id: "00000001",
                    roles_id: "00000001",
                    data: e,
                    viewMapId: "00000001",
                    source: "fields",
                  })
                  .subscribe(
                    (s) => {
                      console.log("!! response from write", s),
                        this.snackBar.openFromComponent(p.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: s.message },
                        }),
                        this.createFieldViews(o, s.savedData);
                    },
                    (s) => {
                      console.log("!! error from write", s),
                        this.snackBar.openFromComponent(p.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: s.error.message },
                        });
                    },
                  );
              }
              createFieldViews(e, o) {
                this.backendService
                  .write({
                    orgs_id: "00000001",
                    departments_id: "00000002",
                    users_id: "00000001",
                    roles_id: "00000001",
                    data: { name: o._id, fields_id: o._id, view: e },
                    source: "fieldviews",
                  })
                  .subscribe(
                    (s) => {
                      console.log("!! response from write", s),
                        this.snackBar.openFromComponent(p.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: s.message },
                        });
                    },
                    (s) => {
                      console.log("!! error from write", s),
                        this.snackBar.openFromComponent(p.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: s.error.message },
                        });
                    },
                  );
              }
              static #e = (this.ɵfac = function (o) {
                return new (o || r)(
                  i.Y36(C.v),
                  i.Y36(w.v),
                  i.Y36(P.ux),
                  i.Y36(g.gz),
                  i.Y36(g.F0),
                );
              });
              static #i = (this.ɵcmp = i.Xpm({
                type: r,
                selectors: [["app-list-view-component"]],
                features: [i.TTD],
                decls: 5,
                vars: 10,
                consts: [
                  [1, "listViewComponent"],
                  ["class", "headerListView", 4, "ngIf"],
                  [1, "bodyListView"],
                  ["class", "overlayLoader", 4, "ngIf"],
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
                  ],
                  [1, "headerListView"],
                  [
                    3,
                    "bgColor",
                    "gridsterOptions",
                    "gridsterPolicy",
                    "gridKey",
                    "viewMap",
                    "viewMapId",
                    "totalColumns",
                  ],
                  [1, "overlayLoader"],
                  [1, "loader"],
                ],
                template: function (o, t) {
                  1 & o &&
                    (i.TgZ(0, "div", 0),
                    i.YNc(1, I, 3, 7, "div", 1),
                    i.TgZ(2, "div", 2),
                    i.YNc(3, D, 2, 0, "div", 3),
                    i._UZ(4, "app-ui-builder", 4),
                    i.qZA()()),
                    2 & o &&
                      (i.xp6(1),
                      i.Q6J("ngIf", !t.isMagicModeEnabled),
                      i.xp6(2),
                      i.Q6J("ngIf", t.isLoading),
                      i.xp6(1),
                      i.Q6J("bgColor", "#F9FAFA")(
                        "gridsterOptions",
                        t.gridsterOptions,
                      )("gridsterPolicy", t.gridsterPolicy.body)(
                        "tableData",
                        t.tableData,
                      )("gridKey", "body")("viewMap", t.viewMap)(
                        "viewMapId",
                        t.viewMapId + "body",
                      )("totalColumns", 12));
                },
                dependencies: [y.O5, L.q, O.L, V.R],
                styles: [
                  ".listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:15%;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:85%;display:block;overflow-x:hidden;overflow-y:scroll}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}",
                ],
              }));
            }
            return r;
          })(),
        },
      ];
      let R = (() => {
        class r {
          static #e = (this.ɵfac = function (o) {
            return new (o || r)();
          });
          static #i = (this.ɵmod = i.oAB({ type: r }));
          static #t = (this.ɵinj = i.cJS({
            imports: [g.Bz.forChild(F), g.Bz],
          }));
        }
        return r;
      })();
      var S = l(5763),
        k = l(2124);
      let N = (() => {
        class r {
          static #e = (this.ɵfac = function (o) {
            return new (o || r)();
          });
          static #i = (this.ɵmod = i.oAB({ type: r }));
          static #t = (this.ɵinj = i.cJS({
            imports: [y.ez, R, S.h, k.MainModule],
          }));
        }
        return r;
      })();
    },
  },
]);
