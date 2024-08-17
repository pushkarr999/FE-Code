"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [858],
  {
    3858: (Z, P, n) => {
      n.r(P), n.d(P, { ListViewModule: () => z });
      var I = n(6814),
        b = n(1896),
        C = n(5024),
        g = n(8612),
        v = n(5500),
        F = n(5313),
        i = n(5879),
        S = n(4658),
        B = n(7462),
        A = n(2939),
        k = n(796),
        R = n(5013),
        x = n(7228);
      function E(a, L) {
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
      function T(a, L) {
        1 & a && (i.TgZ(0, "div", 7), i._UZ(1, "app-loader", 8), i.qZA());
      }
      function N(a, L) {
        if ((1 & a && i._UZ(0, "app-ui-builder", 9), 2 & a)) {
          const e = i.oxw();
          i.Q6J("bgColor", "#F9FAFA")("gridsterOptions", e.gridsterOptions)(
            "gridsterPolicy",
            e.gridsterPolicy.body,
          )("tableData", e.tableData)("gridKey", "body")("viewMap", e.viewMap)(
            "viewMapId",
            e.viewMapId + "body",
          )("totalColumns", 12)("sfgData", e.sfgData);
        }
      }
      const K = [
        {
          path: "",
          component: (() => {
            class a {
              constructor(e, t, s, r, l) {
                (this.commonService = e),
                  (this.backendService = t),
                  (this.snackBar = s),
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
                  (this.currGrp = ""),
                  (this.isFilterApply = !1),
                  (this.dataSource = new F.by([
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
                      (this.isFilterApply = !0),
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
                      console.log("MAHIC Toggle  in listVIEW ", e),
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
                  this.commonService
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
                        (this.filterObj = e.group);
                      const s = e.group.groupBy.split(" ");
                      0 != s.length && (this.currGrp = s[0]),
                        (this.grpArr = s.slice(1)),
                        console.log("Group array in expansion ", this.grpArr),
                        this.commonService.setSelectedGroupBy(e),
                        this.groupByClicked(e);
                    }),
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
                const t = this.commonService.getUserCredentials(),
                  s = {
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
                    key: this.viewMapKey,
                    source: this.collection,
                    viewType: 1,
                  };
                (this.isLoading = !0),
                  this.backendService.getViewMap(s).subscribe(
                    (r) => {
                      console.log("!! response from read", r),
                        (this.isLoading = !1),
                        (this.viewMap = r.result.viewmaps[0].view),
                        (this.viewMapId = r.result.viewmaps[0]._id),
                        (this.sourceCollection = r.result.viewmaps[0].source);
                      let l = r.result.viewmaps[0].limit || 10;
                      this.resourcePerPage = l;
                      let y = r.result.viewmaps[0].sort;
                      this.commonService.setCompleteViewMap(
                        r.result.viewmaps[0],
                      ),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId,
                        );
                      const [c, u, d, o, h] = (0, g.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let p = [],
                        f = c,
                        $ = u || [];
                      (this.tableKeys = d || []),
                        (this.fieldViewIds = u || []),
                        this.commonService.setFieldViewsId(u),
                        this.commonService.setFieldProjection(f),
                        (this.fieldProjection = f);
                      let w = "",
                        V = "",
                        M = "";
                      if (void 0 !== d && d.length > 0) {
                        (p = ""),
                          console.log("tableKeystableKeystableKeys ", d);
                        let O = d.find(
                          (D) => (
                            console.log("tableKeystableKeystableKeys  ", D),
                            0 == D.elementType
                          ),
                        );
                        console.log("tableKeystableKeystableKeys  ", O),
                          (V = `${O.key} skip ${(this.activePage - 1) * l}`),
                          (w = null != l ? `${O.key} limit ${l}` : ""),
                          (M = null != y ? y : "");
                      }
                      this.getViewData(p, f, $, V, w, M);
                    },
                    (r) => {
                      (this.isLoading = !1),
                        console.log("!! error from read", r);
                    },
                  );
              }
              getViewData(e, t, s, r, l, y) {
                console.log(
                  "input in get view data....",
                  structuredClone(r),
                  structuredClone(l),
                  this.tableKeys,
                );
                let c = (0, g.ZN)(t, e, this.tableKeys, "", r, l, y);
                console.log(
                  "newFIELDDATA IN GETVIEWDATA",
                  c,
                  structuredClone(this.filterObj),
                );
                const u = this.commonService.getUserCredentials();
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
                const d = {
                  orgs_id: u.orgId,
                  users_id: u.userId,
                  roles_id: u.roleId,
                  fields: c,
                  fieldViews: s,
                  collection: this.collection,
                  showHidden: this.showHiddenElement,
                };
                console.log("input in read...", structuredClone(d)),
                  (this.isLoading = !0),
                  this.backendService.readv4(d).subscribe(
                    (o) => {
                      console.log("!! response from read", o),
                        (this.isLoading = !1),
                        o.result.data && console.log("$DATA ", o.result.data),
                        (this.gridsterPolicy.header = structuredClone(
                          this.viewMap.header,
                        )),
                        (0, g.BD)(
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
                        (0, g.BD)(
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
                            const p = (0, g.a$)(
                              this.gridsterPolicy.body[h].fValue,
                              this.commonService,
                              this.gridsterPolicy.body[h].groupChild,
                              this.sfgData.type,
                              this.filterObj,
                            );
                            console.log("Updated fValue in getViewData ", p),
                              (this.gridsterPolicy.body[h].fValue = p);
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
                        );
                    },
                    (o) => {
                      (this.isLoading = !1),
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
                const [t, s, r, l, y] = (0, g.BT)(
                  this.viewMap,
                  {},
                  [],
                  [],
                  [],
                  {},
                );
                let m = [],
                  c = t,
                  u = s || [];
                (this.tableKeys = r || []),
                  (this.fieldViewIds = s || []),
                  this.commonService.setFieldViewsId(s),
                  this.commonService.setFieldProjection(c),
                  (this.fieldProjection = c);
                let d = "",
                  o = "",
                  p = r.find((f) => 0 == f.elementType);
                (o = `${p.key} limit ${this.resourcePerPage}`),
                  (d = `${p.key} skip ${(this.activePage > 0 ? this.activePage - 1 : this.activePage) * this.resourcePerPage}`),
                  void 0 !== r &&
                    r.length > 0 &&
                    (null != e.query &&
                      e.query?.length > 0 &&
                      ((m = e.query), (this.filterObj.query = e.query)),
                    (this.filterObj.groupBy =
                      null != e.groupBy && e.groupBy?.length > 0
                        ? e.groupBy
                        : ""),
                    null != e.searchText &&
                      e.searchText.length > 0 &&
                      (this.filterObj.search =
                        "name regex '" + e.searchText + "'")),
                  this.getViewData(m, c, u, d, o, "");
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
                    (l) => {
                      console.log("!! response from write", l),
                        this.snackBar.openFromComponent(v.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: l.message },
                        }),
                        this.createFieldViews(t, l.savedData);
                    },
                    (l) => {
                      console.log("!! error from write", l),
                        this.snackBar.openFromComponent(v.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: l.error.message },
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
                    (l) => {
                      console.log("!! response from write", l),
                        this.snackBar.openFromComponent(v.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: l.message },
                        });
                    },
                    (l) => {
                      console.log("!! error from write", l),
                        this.snackBar.openFromComponent(v.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: l.error.message },
                        });
                    },
                  );
              }
              static #e = (this.ɵfac = function (t) {
                return new (t || a)(
                  i.Y36(S.v),
                  i.Y36(B.v),
                  i.Y36(A.ux),
                  i.Y36(b.gz),
                  i.Y36(b.F0),
                );
              });
              static #t = (this.ɵcmp = i.Xpm({
                type: a,
                selectors: [["app-list-view-component"]],
                features: [i.TTD],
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
                template: function (t, s) {
                  1 & t &&
                    (i.TgZ(0, "div", 0),
                    i.YNc(1, E, 3, 7, "div", 1),
                    i.TgZ(2, "div", 2),
                    i.YNc(3, T, 2, 0, "div", 3),
                    i.YNc(4, N, 1, 9, "app-ui-builder", 4),
                    i.qZA()()),
                    2 & t &&
                      (i.xp6(1),
                      i.Q6J("ngIf", !s.isMagicModeEnabled),
                      i.xp6(2),
                      i.Q6J("ngIf", s.isLoading),
                      i.xp6(1),
                      i.Q6J("ngIf", !s.isLoading));
                },
                dependencies: [I.O5, k.q, R.L, x.R],
                styles: [
                  ".listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:15%;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:85%;display:block;overflow-x:hidden;overflow-y:scroll}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}",
                ],
              }));
            }
            return a;
          })(),
        },
      ];
      let U = (() => {
        class a {
          static #e = (this.ɵfac = function (t) {
            return new (t || a)();
          });
          static #t = (this.ɵmod = i.oAB({ type: a }));
          static #i = (this.ɵinj = i.cJS({
            imports: [b.Bz.forChild(K), b.Bz],
          }));
        }
        return a;
      })();
      var j = n(3281),
        G = n(2124);
      let z = (() => {
        class a {
          static #e = (this.ɵfac = function (t) {
            return new (t || a)();
          });
          static #t = (this.ɵmod = i.oAB({ type: a }));
          static #i = (this.ɵinj = i.cJS({
            imports: [I.ez, U, j.h, G.MainModule],
          }));
        }
        return a;
      })();
    },
  },
]);
