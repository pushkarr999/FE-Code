"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [858],
  {
    3858: (Y, O, n) => {
      n.r(O), n.d(O, { ListViewModule: () => z });
      var L = n(6814),
        y = n(1896),
        C = n(5024),
        u = n(8612),
        b = n(5500),
        V = n(5313),
        t = n(5879),
        D = n(4658),
        B = n(7462),
        S = n(2939),
        k = n(796),
        R = n(5013),
        A = n(7228);
      function T(a, I) {
        if (
          (1 & a &&
            (t.TgZ(0, "div", 5),
            t._UZ(1, "app-breadcrumb")(2, "app-ui-builder", 6),
            t.qZA()),
          2 & a)
        ) {
          const e = t.oxw();
          t.xp6(2),
            t.Q6J("bgColor", "#fff")("gridsterOptions", e.gridsterOptions)(
              "gridsterPolicy",
              e.gridsterPolicy.header,
            )("gridKey", "header")("viewMap", e.viewMap)(
              "viewMapId",
              e.viewMapId + "header",
            )("totalColumns", 12);
        }
      }
      function x(a, I) {
        1 & a && (t.TgZ(0, "div", 7), t._UZ(1, "app-loader", 8), t.qZA());
      }
      function E(a, I) {
        if ((1 & a && t._UZ(0, "app-ui-builder", 9), 2 & a)) {
          const e = t.oxw();
          t.Q6J("bgColor", "#F9FAFA")("gridsterOptions", e.gridsterOptions)(
            "gridsterPolicy",
            e.gridsterPolicy.body,
          )("tableData", e.tableData)("gridKey", "body")("viewMap", e.viewMap)(
            "viewMapId",
            e.viewMapId + "body",
          )("totalColumns", 12)("sfgData", e.sfgData);
        }
      }
      const N = [
        {
          path: "",
          component: (() => {
            class a {
              constructor(e, i, o, r, l) {
                (this.commonService = e),
                  (this.backendService = i),
                  (this.snackBar = o),
                  (this.activatedRoute = r),
                  (this.route = l),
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
                  (this.gridsterOptions = {
                    gridType: C.tQ.VerticalFixed,
                    compactType: C.RU.None,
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
                    displayGrid: C.KY.OnDragAndResize,
                    disableWindowResize: !1,
                    disableWarnings: !1,
                    scrollToNewItems: !1,
                  }),
                  (this.viewMapId = ""),
                  (this.limit = ""),
                  (this.fields = []),
                  (this.fieldViews = []),
                  (this.filterObj = { search: "", query: "", groupBy: "" }),
                  (this.groupByApplied = !1),
                  (this.grpArr = []),
                  (this.currGrp = void 0),
                  (this.dataSource = new V.by([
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
                    (this.sfgData.type =
                      e.groupBy.length > 0 ? "group" : "list"),
                      console.log("groupby check....", structuredClone(e)),
                      (this.filterObject = e),
                      (this.activePage = 1),
                      this.applyFilter(e);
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
                      console.log("....inside page listener", e),
                        (this.activePage = e),
                        this.applyFilter(this.filterObject);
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
                console.log("....getViewMap called", e);
                const i = this.commonService.getUserCredentials(),
                  o = {
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    key: this.viewMapKey,
                    source: this.collection,
                    viewType: 1,
                  };
                (this.isLoading = !0),
                  this.backendService.getViewMap(o).subscribe(
                    (r) => {
                      console.log("!! response from read", r),
                        (this.isLoading = !1),
                        (this.viewMap = r.result.viewmaps[0].view),
                        (this.viewMapId = r.result.viewmaps[0]._id),
                        (this.sourceCollection = r.result.viewmaps[0].source);
                      let l = r.result.viewmaps[0].limit || 10;
                      this.resourcePerPage = l;
                      let p = r.result.viewmaps[0].sort;
                      this.commonService.setCompleteViewMap(
                        r.result.viewmaps[0],
                      ),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId,
                        );
                      const [d, h, c, s, v] = (0, u.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let m = [],
                        f = d,
                        G = h || [];
                      (this.tableKeys = c || []),
                        (this.fieldViewIds = h || []),
                        this.commonService.setFieldViewsId(h),
                        this.commonService.setFieldProjection(f),
                        (this.fieldProjection = f);
                      let w = "",
                        P = "",
                        M = "";
                      if (void 0 !== c && c.length > 0) {
                        m = "state eq 0";
                        let F = c.filter((Z) => 0 == Z.elementType);
                        (P = `${F[0].key} skip ${(this.activePage > 0 ? this.activePage - 1 : this.activePage) * l}`),
                          (w = null != l ? `${F[0].key} limit ${l}` : ""),
                          (M = null != p ? p : "");
                      }
                      this.getViewData(m, f, G, P, w, M);
                    },
                    (r) => {
                      (this.isLoading = !1),
                        console.log("!! error from read", r);
                    },
                  );
              }
              getViewData(e, i, o, r, l, p) {
                console.log(
                  "input in get view data....",
                  structuredClone(r),
                  structuredClone(l),
                  this.tableKeys,
                );
                let d = (0, u.ZN)(i, e, this.tableKeys, "", r, l, p);
                console.log(
                  "newFIELDDATA IN GETVIEWDATA",
                  d,
                  structuredClone(this.filterObj),
                );
                const h = this.commonService.getUserCredentials();
                null != this.filterObj.search &&
                  this.filterObj.search.length > 0 &&
                  this.tableKeys.forEach((s) => {
                    d[s.key].search = this.filterObj.search;
                  }),
                  null != this.filterObj.groupBy &&
                  this.filterObj.groupBy.length > 0
                    ? ((this.grpArr = this.filterObj.groupBy.split(" ")),
                      (this.currGrp = this.grpArr[0]),
                      this.tableKeys.forEach((s) => {
                        d[s.key].groupBy =
                          s.key + " groupBy '" + this.currGrp + "'";
                      }),
                      console.log("group......", structuredClone(this.grpArr)))
                    : ((this.grpArr = []), (this.currGrp = "")),
                  this.tableKeys.forEach((s) => {
                    d[s.key] &&
                      d[s.key].query.length <= 0 &&
                      delete d[s.key].query;
                  }),
                  console.log(
                    "input for filter...",
                    structuredClone(d),
                    structuredClone(this.tableKeys),
                    "filterObj>>",
                    structuredClone(this.filterObj),
                  );
                const c = {
                  orgs_id: h.orgId,
                  users_id: h.userId,
                  roles_id: h.roleId,
                  fields: d,
                  fieldViews: o,
                  collection: this.collection,
                  showHidden: this.showHiddenElement,
                };
                console.log("input in read...", structuredClone(c)),
                  (this.isLoading = !0),
                  this.backendService.readv4(c).subscribe(
                    (s) => {
                      console.log("!! response from read", s),
                        (this.isLoading = !1),
                        s.result.data && console.log("$DATA ", s.result.data),
                        (this.gridsterPolicy.header = structuredClone(
                          this.viewMap.header,
                        )),
                        (0, u.BD)(
                          this.gridsterPolicy.header,
                          s.result.fields,
                          s.result.fieldView,
                          s.result.data,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                        ),
                        (this.gridsterPolicy.body = structuredClone(
                          this.viewMap.body,
                        )),
                        console.log(
                          "list view data...",
                          structuredClone(this.viewMap.body),
                        ),
                        "list" === this.sfgData.type &&
                          this.commonService.setTempFieldsAndFieldViews({
                            fields: s.result.fields,
                            fieldViews: s.result.fieldView,
                          }),
                        (0, u.BD)(
                          this.gridsterPolicy.body,
                          "list" == this.sfgData.type
                            ? s.result.fields
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fields,
                          "list" == this.sfgData.type
                            ? s.result.fieldView
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fieldViews,
                          s.result.data,
                        ),
                        this.tableKeys.forEach((v) => {
                          this.groupByElements = s.result.data[v.key];
                        }),
                        this.grpArr.length > 0 &&
                          this.createSfgData(this.gridsterPolicy.body),
                        console.log(
                          "LIST VIEW GRIDster Policy ",
                          structuredClone(this.gridsterPolicy),
                          structuredClone(this.groupByElements),
                        );
                    },
                    (s) => {
                      (this.isLoading = !1),
                        console.log("!! error from read", s);
                    },
                  );
              }
              ctaFunctionCaller(e) {
                e.cta &&
                  e.cta.click.detail?.url &&
                  "getData" === e.cta.click.detail?.url &&
                  this.getData(e);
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
                if (void 0 !== this.currGrp) {
                  let o = this.applyFilterObj.query;
                  (o = o + " and " + this.currGrp + " eq '" + e.value + "'"),
                    (this.applyFilterObj = {
                      ...this.applyFilterObj,
                      query: o,
                    }),
                    this.grpArr && this.grpArr.length > 0
                      ? (this.applyFilterObj = {
                          ...this.applyFilterObj,
                          groupBy: this.grpArr.join(" "),
                        })
                      : ((this.applyFilterObj = {
                          ...this.applyFilterObj,
                          groupBy: "",
                        }),
                        (this.filterObj.groupBy = ""));
                }
                let i = structuredClone(this.applyFilterObj);
                console.log("second level groupby...", i), this.applyFilter(i);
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
                  (this.applyFilterObj = e);
                const [i, o, r, l, p] = (0, u.BT)(
                  this.viewMap,
                  {},
                  [],
                  [],
                  [],
                  {},
                );
                let g = [],
                  d = i,
                  h = o || [];
                (this.tableKeys = r || []),
                  (this.fieldViewIds = o || []),
                  this.commonService.setFieldViewsId(o),
                  this.commonService.setFieldProjection(d),
                  (this.fieldProjection = d);
                let c = "",
                  s = "",
                  m = r.filter((f) => 0 == f.elementType);
                (s = `${m[0].key} limit ${this.resourcePerPage}`),
                  (c = `${m[0].key} skip ${(this.activePage > 0 ? this.activePage - 1 : this.activePage) * this.resourcePerPage}`),
                  void 0 !== r &&
                    r.length > 0 &&
                    (null != e.query &&
                      e.query?.length > 0 &&
                      ((g = e.query), (this.filterObj.query = e.query)),
                    (this.filterObj.groupBy =
                      null != e.groupBy && e.groupBy?.length > 0
                        ? e.groupBy
                        : ""),
                    null != e.searchText &&
                      e.searchText.length > 0 &&
                      (this.filterObj.search =
                        "name regex '" + e.searchText + "'")),
                  this.getViewData(g, d, h, c, s, "");
              }
              createFields(e, i) {
                const o = this.commonService.getUserCredentials();
                this.backendService
                  .write({
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
                    data: e,
                    viewMapId: "00000001",
                    source: "fields",
                  })
                  .subscribe(
                    (l) => {
                      console.log("!! response from write", l),
                        this.snackBar.openFromComponent(b.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: l.message },
                        }),
                        this.createFieldViews(i, l.savedData);
                    },
                    (l) => {
                      console.log("!! error from write", l),
                        this.snackBar.openFromComponent(b.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: l.error.message },
                        });
                    },
                  );
              }
              createFieldViews(e, i) {
                const o = this.commonService.getUserCredentials();
                this.backendService
                  .write({
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
                    data: { name: i._id, fields_id: i._id, view: e },
                    source: "fieldviews",
                  })
                  .subscribe(
                    (l) => {
                      console.log("!! response from write", l),
                        this.snackBar.openFromComponent(b.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: l.message },
                        });
                    },
                    (l) => {
                      console.log("!! error from write", l),
                        this.snackBar.openFromComponent(b.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: l.error.message },
                        });
                    },
                  );
              }
              static #e = (this.ɵfac = function (i) {
                return new (i || a)(
                  t.Y36(D.v),
                  t.Y36(B.v),
                  t.Y36(S.ux),
                  t.Y36(y.gz),
                  t.Y36(y.F0),
                );
              });
              static #t = (this.ɵcmp = t.Xpm({
                type: a,
                selectors: [["app-list-view-component"]],
                features: [t.TTD],
                decls: 5,
                vars: 3,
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
                    "sfgData",
                    4,
                    "ngIf",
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
                ],
                template: function (i, o) {
                  1 & i &&
                    (t.TgZ(0, "div", 0),
                    t.YNc(1, T, 3, 7, "div", 1),
                    t.TgZ(2, "div", 2),
                    t.YNc(3, x, 2, 0, "div", 3),
                    t.YNc(4, E, 1, 9, "app-ui-builder", 4),
                    t.qZA()()),
                    2 & i &&
                      (t.xp6(1),
                      t.Q6J("ngIf", !o.isMagicModeEnabled),
                      t.xp6(2),
                      t.Q6J("ngIf", o.isLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", !o.isLoading));
                },
                dependencies: [L.O5, k.q, R.L, A.R],
                styles: [
                  ".listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:15%;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:85%;display:block;overflow-x:hidden;overflow-y:scroll}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}",
                ],
              }));
            }
            return a;
          })(),
        },
      ];
      let j = (() => {
        class a {
          static #e = (this.ɵfac = function (i) {
            return new (i || a)();
          });
          static #t = (this.ɵmod = t.oAB({ type: a }));
          static #i = (this.ɵinj = t.cJS({
            imports: [y.Bz.forChild(N), y.Bz],
          }));
        }
        return a;
      })();
      var U = n(3281),
        K = n(2124);
      let z = (() => {
        class a {
          static #e = (this.ɵfac = function (i) {
            return new (i || a)();
          });
          static #t = (this.ɵmod = t.oAB({ type: a }));
          static #i = (this.ɵinj = t.cJS({
            imports: [L.ez, j, U.h, K.MainModule],
          }));
        }
        return a;
      })();
    },
  },
]);
