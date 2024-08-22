"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [858],
  {
    3858: (z, O, n) => {
      n.r(O), n.d(O, { ListViewModule: () => $ });
      var L = n(6814),
        y = n(1896),
        b = n(5024),
        p = n(8612),
        f = n(5500),
        I = n(5313),
        i = n(5879),
        D = n(4658),
        B = n(7462),
        A = n(2939),
        k = n(796),
        x = n(5013);
      function E(l, V) {
        if (
          (1 & l &&
            (i.TgZ(0, "div", 6),
            i._UZ(1, "app-breadcrumb")(2, "app-ui-builder", 7),
            i.qZA()),
          2 & l)
        ) {
          const e = i.oxw(2);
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
      function R(l, V) {
        if (
          (1 & l &&
            (i.TgZ(0, "div", 2),
            i.YNc(1, E, 3, 7, "div", 3),
            i.TgZ(2, "div", 4),
            i._UZ(3, "app-ui-builder", 5),
            i.qZA()()),
          2 & l)
        ) {
          const e = i.oxw();
          i.xp6(1),
            i.Q6J("ngIf", !e.isMagicModeEnabled),
            i.xp6(2),
            i.Q6J("bgColor", "#FFFFFF")("gridsterOptions", e.gridsterOptions)(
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
      function T(l, V) {
        1 & l && i._UZ(0, "div", 8);
      }
      const N = [
        {
          path: "",
          component: (() => {
            class l {
              constructor(e, t, s, r, a) {
                (this.commonService = e),
                  (this.backendService = t),
                  (this.snackBar = s),
                  (this.activatedRoute = r),
                  (this.route = a),
                  (this.tableData = {}),
                  (this.resourceCount = 150),
                  (this.resourcePerPage = 50),
                  (this.activePage = 1),
                  (this.isMagicModeEnabled = !1),
                  (this.sourceCollection = ""),
                  (this.isLoading = !0),
                  (this.limitFromViewMap = 10),
                  (this.isListViewLoading = !0),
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
                  (this.limit = ""),
                  (this.fields = []),
                  (this.fieldViews = []),
                  (this.filterObj = { search: "", query: "", groupBy: "" }),
                  (this.groupByApplied = !1),
                  (this.grpArr = []),
                  (this.currGrp = ""),
                  (this.isFilterApply = !1),
                  (this.dataSource = new I.by([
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
                  (this.groupByExpansionSubscription = this.commonService
                    .getExpansionOpenGroupBy()
                    .subscribe((e) => {
                      console.log(
                        "Value in get Expansion open groupby ",
                        e,
                        " curr group ",
                        this.currGrp,
                      );
                      const t = this.commonService.getSelectedGroupBy();
                      console.log("Previous selected groupby ", t),
                        null != t &&
                          this.commonService.setPreviousSelectedGroupBy(t),
                        (this.gridsterPolicy.body = structuredClone(
                          this.gridsterPolicy.body,
                        )),
                        (this.filterObj = e.group);
                      const s = e.group.groupBy.split(" ");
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
                    this.groupByExpansionSubscription.unsubscribe();
              }
              getViewMap(e) {
                console.log("....getViewMap called", e);
                const t = this.commonService.getUserCredentials();
                this.backendService
                  .getViewMap({
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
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
                      let a = r.result.viewmaps[0].sort;
                      this.commonService.setCompleteViewMap(
                        r.result.viewmaps[0],
                      ),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId,
                        );
                      const [g, c, d, m, o] = (0, p.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let h = [],
                        u = g,
                        C = c || [];
                      (this.tableKeys = d || []),
                        (this.fieldViewIds = c || []),
                        this.commonService.setFieldViewsId(c),
                        this.commonService.setFieldProjection(u),
                        (this.fieldProjection = u);
                      let w = "",
                        F = "",
                        M = "";
                      if (void 0 !== d && d.length > 0) {
                        (h = ""),
                          console.log("tableKeystableKeystableKeys ", d);
                        let P = d.find(
                          (S) => (
                            console.log("tableKeystableKeystableKeys  ", S),
                            0 == S.elementType
                          ),
                        );
                        console.log("tableKeystableKeystableKeys  ", P),
                          (F = `${P.key} skip ${(this.activePage - 1) * this.limitFromViewMap}`),
                          (w =
                            null != this.limitFromViewMap
                              ? `${P.key} limit ${this.limitFromViewMap}`
                              : ""),
                          (M = null != a ? a : "");
                      }
                      this.getViewData(h, u, C, F, w, M);
                    },
                    (r) => {
                      console.log("!! error from read", r);
                    },
                  );
              }
              getViewData(e, t, s, r, a, v) {
                console.log(
                  "input in get view data....",
                  structuredClone(r),
                  structuredClone(a),
                  this.tableKeys,
                );
                let c = (0, p.ZN)(t, e, this.tableKeys, "", r, a, v);
                console.log(
                  "newFIELDDATA IN GETVIEWDATA",
                  c,
                  structuredClone(this.filterObj),
                );
                const d = this.commonService.getUserCredentials();
                null != this.filterObj.search &&
                  this.filterObj.search.length > 0 &&
                  this.tableKeys.forEach((o) => {
                    c[o.key].search = this.filterObj.search;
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
                      this.tableKeys.forEach((o) => {
                        c[o.key].groupBy =
                          o.key + " groupBy '" + this.currGrp + "'";
                      }),
                      console.log("group......", structuredClone(this.grpArr)))
                    : ((this.grpArr = []),
                      this.commonService.setGroupByArr(this.grpArr)),
                  this.tableKeys.forEach((o) => {
                    c[o.key] &&
                      c[o.key].query.length <= 0 &&
                      delete c[o.key].query;
                  }),
                  console.log(
                    "input for filter...",
                    structuredClone(c),
                    structuredClone(this.tableKeys),
                    "filterObj>>",
                    structuredClone(this.filterObj),
                  );
                const m = {
                  orgs_id: d.orgId,
                  users_id: d.userId,
                  roles_id: d.roleId,
                  fields: c,
                  fieldViews: s,
                  collection: this.collection,
                  showHidden: this.showHiddenElement,
                };
                console.log("input in read...", structuredClone(m)),
                  this.commonService.setTableDataLoader(!0),
                  this.backendService.readv4(m).subscribe(
                    (o) => {
                      console.log("!! response from read", o),
                        o.result.data && console.log("$DATA ", o.result.data),
                        (this.gridsterPolicy.header = structuredClone(
                          this.viewMap.header,
                        )),
                        (0, p.BD)(
                          this.gridsterPolicy.header,
                          o.result.fields,
                          o.result.fieldView,
                          o.result.data,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                        ),
                        (this.gridsterPolicy.body =
                          this.gridsterPolicy.body &&
                          0 != Object.keys(this.gridsterPolicy.body).length &&
                          "group" === this.sfgData.type &&
                          !this.isFilterApply
                            ? this.gridsterPolicy.body
                            : structuredClone(this.viewMap.body)),
                        console.log(
                          "list view data...",
                          structuredClone(this.viewMap.body),
                        ),
                        "list" === this.sfgData.type &&
                          this.commonService.setTempFieldsAndFieldViews({
                            fields: o.result.fields,
                            fieldViews: o.result.fieldView,
                          }),
                        (0, p.BD)(
                          this.gridsterPolicy.body,
                          "list" == this.sfgData.type
                            ? o.result.fields
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fields,
                          "list" == this.sfgData.type
                            ? o.result.fieldView
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fieldViews,
                          o.result.data,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.type,
                          this.filterObj,
                        ),
                        this.tableKeys.forEach((h) => {
                          this.groupByElements = o.result.data[h.key];
                        }),
                        Object.keys(this.gridsterPolicy.body).forEach((h) => {
                          if (this.gridsterPolicy.body[h].groupChild) {
                            const u = (0, p.a$)(
                              this.gridsterPolicy.body[h].fValue,
                              this.commonService,
                              this.gridsterPolicy.body[h].groupChild,
                              this.sfgData.type,
                              this.filterObj,
                            );
                            console.log("Updated fValue in getViewData ", u),
                              (this.gridsterPolicy.body[h].fValue = u);
                          }
                        }),
                        (this.isFilterApply = !1),
                        (this.groupByElements = o.result.data),
                        this.grpArr.length > 0 &&
                          this.createSfgData(this.gridsterPolicy.body),
                        console.log(
                          "LIST VIEW GRIDster Policy ",
                          structuredClone(this.gridsterPolicy),
                          structuredClone(this.groupByElements),
                        ),
                        this.commonService.setMagicModeLoaderListener(!1),
                        this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1);
                    },
                    (o) => {
                      this.commonService.setTableDataLoader(!1),
                        console.log("!! error from read", o);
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
                for (let t in e) console.log("inside createSfgData", e[t]);
              }
              onPanelOpened(e) {
                console.log("Panel opened:", e), this.groupByClicked(e);
              }
              onPanelClosed(e) {
                console.log("Panel closed:", e);
              }
              groupByClicked(e = "") {
                let t = structuredClone(this.filterObj);
                if (
                  (console.log(
                    "Apply filter in groupby clicked ",
                    this.applyFilterObj,
                    this.currGrp,
                    structuredClone(this.grpArr),
                  ),
                  void 0 !== this.currGrp)
                ) {
                  let s = t.query;
                  console.log("Query to be extended ", s),
                    (s =
                      s && null != e.parent
                        ? `${s} and ${this.currGrp} eq ${Number.isInteger(e.value) ? e.value : "'" + e.value + "'"}`
                        : `${this.currGrp} eq ${Number.isInteger(e.value) ? e.value : "'" + e.value + "'"}`),
                    (t = { ...t, query: s }),
                    this.grpArr && this.grpArr.length > 0
                      ? (t = { ...t, groupBy: this.grpArr.join(" ") })
                      : ((t = { ...t, groupBy: "" }),
                        (this.filterObj.groupBy = ""));
                }
                console.log("second level groupby...", structuredClone(t)),
                  this.applyFilter(t);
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
                const [t, s, r, a, v] = (0, p.BT)(
                  this.viewMap,
                  {},
                  [],
                  [],
                  [],
                  {},
                );
                let g = [],
                  c = t,
                  d = s || [];
                (this.tableKeys = r || []),
                  (this.fieldViewIds = s || []),
                  this.commonService.setFieldViewsId(s),
                  this.commonService.setFieldProjection(c),
                  (this.fieldProjection = c);
                let m = "",
                  o = "",
                  u = r.find((C) => 0 == C.elementType);
                (o = `${u.key} limit ${this.resourcePerPage}`),
                  (m = `${u.key} skip ${(this.activePage > 0 ? this.activePage - 1 : this.activePage) * this.resourcePerPage}`),
                  void 0 !== r &&
                    r.length > 0 &&
                    (null != e.query &&
                      e.query?.length > 0 &&
                      ((g = e.query), (this.filterObj.query = e.query)),
                    (this.filterObj.groupBy =
                      null != e.groupBy && e.groupBy?.length > 0
                        ? e.groupBy
                        : ""),
                    (this.filterObj.search =
                      null != e.searchText && e.searchText.length > 0
                        ? "name regex '" + e.searchText + "'"
                        : "")),
                  this.getViewData(g, c, d, m, o, "");
              }
              createFields(e, t) {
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
                    (a) => {
                      console.log("!! response from write", a),
                        this.snackBar.openFromComponent(f.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: a.message },
                        }),
                        this.createFieldViews(t, a.savedData);
                    },
                    (a) => {
                      console.log("!! error from write", a),
                        this.snackBar.openFromComponent(f.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: a.error.message },
                        });
                    },
                  );
              }
              createFieldViews(e, t) {
                const s = this.commonService.getUserCredentials();
                this.backendService
                  .write({
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                    data: { name: t._id, fields_id: t._id, view: e },
                    source: "fieldviews",
                  })
                  .subscribe(
                    (a) => {
                      console.log("!! response from write", a),
                        this.snackBar.openFromComponent(f.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: a.message },
                        });
                    },
                    (a) => {
                      console.log("!! error from write", a),
                        this.snackBar.openFromComponent(f.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: a.error.message },
                        });
                    },
                  );
              }
              static #e = (this.ɵfac = function (t) {
                return new (t || l)(
                  i.Y36(D.v),
                  i.Y36(B.v),
                  i.Y36(A.ux),
                  i.Y36(y.gz),
                  i.Y36(y.F0),
                );
              });
              static #t = (this.ɵcmp = i.Xpm({
                type: l,
                selectors: [["app-list-view-component"]],
                features: [i.TTD],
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
                ],
                template: function (t, s) {
                  1 & t &&
                    (i.YNc(0, R, 4, 10, "div", 0), i.YNc(1, T, 1, 0, "div", 1)),
                    2 & t &&
                      (i.Q6J("ngIf", !s.isListViewLoading),
                      i.xp6(1),
                      i.Q6J("ngIf", s.isListViewLoading));
                },
                dependencies: [L.O5, k.q, x.L],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:15%;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:100%;display:block;overflow-x:hidden;overflow-y:scroll}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}',
                ],
              }));
            }
            return l;
          })(),
        },
      ];
      let U = (() => {
        class l {
          static #e = (this.ɵfac = function (t) {
            return new (t || l)();
          });
          static #t = (this.ɵmod = i.oAB({ type: l }));
          static #i = (this.ɵinj = i.cJS({
            imports: [y.Bz.forChild(N), y.Bz],
          }));
        }
        return l;
      })();
      var j = n(9063),
        K = n(6510),
        G = n(617);
      let $ = (() => {
        class l {
          static #e = (this.ɵfac = function (t) {
            return new (t || l)();
          });
          static #t = (this.ɵmod = i.oAB({ type: l }));
          static #i = (this.ɵinj = i.cJS({
            imports: [L.ez, U, j.h, K.MainModule, G.Ps],
          }));
        }
        return l;
      })();
    },
  },
]);
