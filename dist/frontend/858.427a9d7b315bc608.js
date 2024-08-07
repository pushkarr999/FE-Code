"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [858],
  {
    3858: (x, f, n) => {
      n.r(f), n.d(f, { ListViewModule: () => T });
      var M = n(6814),
        g = n(1896),
        b = n(5024),
        u = n(8612),
        p = n(5500),
        i = n(5879),
        L = n(4658),
        I = n(7462),
        P = n(2939),
        O = n(796),
        V = n(5013),
        D = n(7228);
      function R(a, E) {
        if (
          (1 & a &&
            (i.TgZ(0, "div", 5),
            i._UZ(1, "app-breadcrumb")(2, "app-ui-builder", 6),
            i.qZA()),
          2 & a)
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
      function F(a, E) {
        1 & a && (i.TgZ(0, "div", 7), i._UZ(1, "app-loader", 8), i.qZA());
      }
      const S = [
        {
          path: "",
          component: (() => {
            class a {
              constructor(e, s, t, o, r) {
                (this.commonService = e),
                  (this.backendService = s),
                  (this.snackBar = t),
                  (this.activatedRoute = o),
                  (this.route = r),
                  (this.tableData = {}),
                  (this.resourceCount = 150),
                  (this.resourcePerPage = 50),
                  (this.activePage = 1),
                  (this.isMagicModeEnabled = !1),
                  (this.sourceCollection = ""),
                  (this.isLoading = !0),
                  (this.showHiddenElement = !1),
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
                    gridType: b.tQ.VerticalFixed,
                    compactType: b.RU.None,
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
                    displayGrid: b.KY.OnDragAndResize,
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
                        null == e.key &&
                          this.route.navigateByUrl("noPageFound");
                    })),
                  this.commonService.getApplyFilterListener().subscribe((e) => {
                    console.log("apply filter in list view", e.completeQuery);
                    const [s, t, o, r, m] = (0, u.BT)(
                      this.viewMap,
                      {},
                      [],
                      [],
                      [],
                      {},
                    );
                    let c = [],
                      d = s,
                      v = t || [];
                    (this.tableKeys = o || []),
                      (this.fieldViewIds = t || []),
                      this.commonService.setFieldViewsId(t),
                      this.commonService.setFieldProjection(d),
                      (this.fieldProjection = d);
                    let l = "",
                      h = "";
                    void 0 !== o &&
                      o.length > 0 &&
                      ((c = e.completeQuery),
                      (l = `${o[0]} limit ${this.resourcePerPage}`),
                      (h = `${o[0]} skip ${this.activePage - 1}`)),
                      this.getViewData(c, d, v, h, l);
                  }),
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
                  (this.paginatorSubscription = this.commonService
                    .getPageListener()
                    .subscribe((e) => {
                      this.getViewMap("0");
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
                const s = this.commonService.getUserCredentials(),
                  t = {
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                    key: this.viewMapKey,
                    source: this.collection,
                    viewType: 1,
                  };
                (this.isLoading = !0),
                  this.backendService.getViewMap(t).subscribe(
                    (o) => {
                      console.log("!! response from read", o),
                        (this.isLoading = !1),
                        (this.viewMap = o.result.viewmaps[0].view),
                        (this.viewMapId = o.result.viewmaps[0]._id),
                        (this.sourceCollection = o.result.viewmaps[0].source),
                        this.commonService.setCompleteViewMap(
                          o.result.viewmaps[0],
                        ),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId,
                        ),
                        this.commonService.setMagicModeToggle({
                          isMagicEnabled: this.isMagicModeEnabled,
                          source: this.sourceCollection,
                        });
                      const [m, c, d, v, l] = (0, u.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let h = [],
                        C = m,
                        B = c || [];
                      (this.tableKeys = d || []),
                        (this.fieldViewIds = c || []),
                        this.commonService.setFieldViewsId(c),
                        this.commonService.setFieldProjection(C),
                        (this.fieldProjection = C);
                      let w = "",
                        y = "";
                      void 0 !== d &&
                        d.length > 0 &&
                        ((h = "state eq 0"),
                        (w = `${d[0]} limit ${this.resourcePerPage}`),
                        (y = `${d[0]} skip ${this.activePage - 1}`)),
                        this.getViewData(h, C, B, y, w);
                    },
                    (o) => {
                      console.log("!! error from read", o);
                    },
                  );
              }
              getViewData(e, s, t, o, r) {
                let c = (0, u.ZN)(s, e, this.tableKeys[0], "", o, r);
                console.log("newFIELDDATA IN GETVIEWDATA", c);
                const d = this.commonService.getUserCredentials(),
                  v = {
                    orgs_id: d.orgId,
                    users_id: d.userId,
                    roles_id: d.roleId,
                    fields: c,
                    fieldViews: t,
                    collection: this.collection,
                    showHidden: this.showHiddenElement,
                  };
                (this.isLoading = !0),
                  this.backendService.readv4(v).subscribe(
                    (l) => {
                      console.log("!! response from read", l),
                        (this.isLoading = !1),
                        l.result.data &&
                          (this.resourceCount = l.result.data.deviceCount
                            ? l.result.data.deviceCount
                            : l.result.data.fieldsCount),
                        (this.gridsterPolicy.header = structuredClone(
                          this.viewMap.header,
                        )),
                        (0, u.BD)(
                          this.gridsterPolicy.header,
                          l.result.fields,
                          l.result.fieldView,
                          l.result.data,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                        ),
                        (this.gridsterPolicy.body = structuredClone(
                          this.viewMap.body,
                        )),
                        (0, u.BD)(
                          this.gridsterPolicy.body,
                          l.result.fields,
                          l.result.fieldView,
                          l.result.data,
                        ),
                        console.log(
                          "LIST VIEW GRIDster Policy ",
                          structuredClone(this.gridsterPolicy),
                        );
                    },
                    (l) => {
                      console.log("!! error from read", l);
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
              createFields(e, s) {
                const t = this.commonService.getUserCredentials();
                this.backendService
                  .write({
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
                    data: e,
                    viewMapId: "00000001",
                    source: "fields",
                  })
                  .subscribe(
                    (r) => {
                      console.log("!! response from write", r),
                        this.snackBar.openFromComponent(p.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: r.message },
                        }),
                        this.createFieldViews(s, r.savedData);
                    },
                    (r) => {
                      console.log("!! error from write", r),
                        this.snackBar.openFromComponent(p.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: r.error.message },
                        });
                    },
                  );
              }
              createFieldViews(e, s) {
                const t = this.commonService.getUserCredentials();
                this.backendService
                  .write({
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
                    data: { name: s._id, fields_id: s._id, view: e },
                    source: "fieldviews",
                  })
                  .subscribe(
                    (r) => {
                      console.log("!! response from write", r),
                        this.snackBar.openFromComponent(p.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: r.message },
                        });
                    },
                    (r) => {
                      console.log("!! error from write", r),
                        this.snackBar.openFromComponent(p.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: r.error.message },
                        });
                    },
                  );
              }
              static #e = (this.ɵfac = function (s) {
                return new (s || a)(
                  i.Y36(L.v),
                  i.Y36(I.v),
                  i.Y36(P.ux),
                  i.Y36(g.gz),
                  i.Y36(g.F0),
                );
              });
              static #i = (this.ɵcmp = i.Xpm({
                type: a,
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
                template: function (s, t) {
                  1 & s &&
                    (i.TgZ(0, "div", 0),
                    i.YNc(1, R, 3, 7, "div", 1),
                    i.TgZ(2, "div", 2),
                    i.YNc(3, F, 2, 0, "div", 3),
                    i._UZ(4, "app-ui-builder", 4),
                    i.qZA()()),
                    2 & s &&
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
                dependencies: [M.O5, O.q, V.L, D.R],
                styles: [
                  ".listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:15%;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:85%;display:block;overflow-x:hidden;overflow-y:scroll}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}",
                ],
              }));
            }
            return a;
          })(),
        },
      ];
      let k = (() => {
        class a {
          static #e = (this.ɵfac = function (s) {
            return new (s || a)();
          });
          static #i = (this.ɵmod = i.oAB({ type: a }));
          static #t = (this.ɵinj = i.cJS({
            imports: [g.Bz.forChild(S), g.Bz],
          }));
        }
        return a;
      })();
      var N = n(3023),
        U = n(2124);
      let T = (() => {
        class a {
          static #e = (this.ɵfac = function (s) {
            return new (s || a)();
          });
          static #i = (this.ɵmod = i.oAB({ type: a }));
          static #t = (this.ɵinj = i.cJS({
            imports: [M.ez, k, N.h, U.MainModule],
          }));
        }
        return a;
      })();
    },
  },
]);
