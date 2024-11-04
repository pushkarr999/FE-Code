"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [533],
  {
    5533: (le, x, b) => {
      b.r(x), b.d(x, { DetailViewModule: () => ne });
      var k = b(1896),
        N = b(8937),
        P = b(5500),
        V = b(6970),
        h = b(8612),
        G = b(268),
        g = b(5879),
        A = b(7462),
        W = b(4658),
        H = b(2939),
        j = b(7700),
        U = b(5617),
        L = b(6814),
        Y = b(796),
        J = b(5013);
      function q(v, S) {
        1 & v && g._UZ(0, "app-breadcrumb");
      }
      function z(v, S) {
        if (
          (1 & v &&
            (g.TgZ(0, "div", 8), g._UZ(1, "app-ui-builder", 9), g.qZA()),
          2 & v)
        ) {
          const e = g.oxw(2);
          g.xp6(1),
            g.Q6J("bgColor", "#fff")(
              "gridstackOptions",
              e.gridstackHeaderOptions,
            )("gridsterPolicy", e.genericGridsterPolicy.header)(
              "gridKey",
              "header",
            )("viewMap", e.viewMap)("viewMapId", e.genericViewMapId)(
              "totalColumns",
              12,
            );
        }
      }
      const Q = function (v) {
        return { height: v, display: "block" };
      };
      function Z(v, S) {
        if ((1 & v && g._UZ(0, "app-ui-builder", 10), 2 & v)) {
          const e = g.oxw(2);
          g.Q6J(
            "ngStyle",
            g.VKq(
              13,
              Q,
              e.isMagicModeEnabled ? "auto" : e.genericContainerHeight + "px",
            ),
          )("autoHeight", !0)("bgColor", "#FFFFFF")("tabContainer", !0)(
            "gridsterPolicy",
            e.genericGridsterPolicy.body,
          )("gridKey", "genericBody")("viewMap", e.genericViewMap)(
            "viewMapType",
            e.viewMapType,
          )("viewMapId", e.genericViewMapId + "genericHeader")(
            "totalColumns",
            12,
          )("gridstackOptions", e.gridstackOptions)("sfgData", e.sfgData)(
            "tableData",
            e.tableData,
          );
        }
      }
      function X(v, S) {
        if ((1 & v && g._UZ(0, "app-ui-builder", 11), 2 & v)) {
          const e = g.oxw(2);
          g.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
            "gridKey",
            "body",
          )("viewMap", e.viewMap)("tabContainer", !0)(
            "viewMapType",
            e.viewMapType,
          )("viewMapId", e.viewMapId + "header")("totalColumns", 12)(
            "gridstackOptions",
            e.gridstackBodyOptions,
          )("autoHeight", !1)("isMagic", e.isMagicModeEnabled);
        }
      }
      function ee(v, S) {
        if (
          (1 & v &&
            (g.TgZ(0, "div", 3),
            g.YNc(1, z, 2, 7, "div", 4),
            g.TgZ(2, "div", 5),
            g.YNc(3, Z, 1, 15, "app-ui-builder", 6),
            g.YNc(4, X, 1, 11, "app-ui-builder", 7),
            g.qZA()()),
          2 & v)
        ) {
          const e = g.oxw();
          g.xp6(1),
            g.Q6J("ngIf", !e.isMagicModeEnabled),
            g.xp6(2),
            g.Q6J("ngIf", !e.isBodyLoading && e.genericGridsterPolicy.body),
            g.xp6(1),
            g.Q6J("ngIf", !e.isBodyLoading && !e.noViewMapFound);
        }
      }
      function ie(v, S) {
        1 & v && g._UZ(0, "div", 12);
      }
      const te = [
        {
          path: "",
          component: (() => {
            class v {
              sendMsg() {
                console.log("RECEIVED MSG send"),
                  this.socketService.sendMessage(
                    this.resourceId,
                    this.resourceId,
                    this.socketConnected,
                  );
              }
              ngOnInit() {
                console.log(
                  "Detail View is not init ",
                  this.commonService.getDbConfig(),
                ),
                  setTimeout(() => {
                    this.commonService.getDbConfig() &&
                      (this.collectionType =
                        this.commonService.getDbConfig().collectionType);
                  }, 500),
                  this.route.url.includes("magic=true") &&
                    (this.isMagicModeEnabled = !0),
                  (this.pageListener = this.commonService
                    .getPageListener()
                    .subscribe((e) => {
                      (this.viewMap =
                        this.commonService.getViewDetails().viewMap),
                        (this.viewMapId =
                          this.commonService.getViewDetails().viewMapId),
                        console.log("get page listener ", e, this.viewMapTypes),
                        this.viewMapTypes.length > 0 &&
                          (this.getViewMap(this.viewMapTypes[0]._id, !0, !1),
                          void 0 !== this.viewMapTypes[1] &&
                            this.getViewMap(this.viewMapTypes[1]._id, !1, !1));
                    })),
                  (this.subscription = this.commonService
                    .getCtaListener()
                    .subscribe((e) => {
                      e.cta &&
                        0 == e.cta.click?.type &&
                        this.ctaFunctionCaller(e);
                    })),
                  (this.commonViewMapSubscription = this.commonService
                    .getCommonViewMapSubscription()
                    .subscribe((e) => {
                      console.log("calling viewMapSubscription ", e),
                        e.hasOwnProperty("isCommon") &&
                          (null == this.viewMapTypes &&
                            (this.viewMapTypes.push([]),
                            this.viewMapTypes.push([])),
                          (this.viewMapTypes[0] = { _id: "00000000" }),
                          (this.isGenericSelected = e.isCommon)),
                        e.hasOwnProperty("id") &&
                          null != e.id &&
                          (null == this.viewMapTypes &&
                            (this.viewMapTypes.push([]),
                            this.viewMapTypes.push([])),
                          (this.viewMapTypes[1] = { _id: e.id }),
                          this.getViewMap(e.id, !1, !0));
                    })),
                  this.activatedRoute.queryParams.subscribe((e) => {
                    if (
                      (this.commonService.resetGlobalFormValue(),
                      null != e.resourceType &&
                        (this.resourceType = e.resourceType),
                      null != e.resourceId)
                    )
                      console.log(" $this.resourceId ", this.resourceId),
                        this.resourceId &&
                          this.socketService.leaveRoom(
                            this.collection + this.resourceId,
                            this.socketConnected,
                          ),
                        (this.resourceId = e.resourceId),
                        this.commonService.setResourceID(this.resourceId);
                    else if ("true" != e.magic) {
                      const s = this.route.url.replace("detail", "list");
                      this.route.navigateByUrl(s);
                    }
                    null != e.collection &&
                      ((this.collection = e.collection),
                      "workflows" == this.collection && (this.isWorkflow = !0)),
                      this.isMagicModeEnabled ||
                        (this.socketConnected = this.socketService.connect(
                          this.commonService,
                          this.collection,
                          this.resourceId,
                        )),
                      null != e.magic && (this.isMagicModeEnabled = e.magic),
                      void 0 !== e.key &&
                        ((this.navigationKey = e.key),
                        this.commonService.setNavigationKey(e.key)),
                      (!this.isMagicModeEnabled || null != this.resourceId) &&
                        ("addRecord" == this.resourceId
                          ? this.getViewMap("00000000", !0, !1)
                          : "addResource" == this.resourceId
                            ? (this.getViewMap("00000000", !0, !1, !0),
                              this.getViewMap(this.resourceType, !1, !1, !0))
                            : this.getViewMap());
                  }),
                  (this.getTriggerGetViewMapSubscription = this.commonService
                    .getTriggerGetViewMap()
                    .subscribe((e) => {
                      if (e.length > 0) {
                        this.viewMapTypes = e;
                        let s = [];
                        e.forEach((t) => {
                          s.push(t._id);
                        }),
                          JSON.stringify(s) !=
                          JSON.stringify(this.viewMapDataArray)
                            ? (console.log(
                                "trgigger getViewMap",
                                s,
                                this.viewMapDataArray,
                              ),
                              (this.viewMapDataArray = s),
                              null == this.resourceId &&
                                (this.getViewMap(e[0]._id, !0),
                                void 0 !== e[1] &&
                                  this.getViewMap(e[1]._id, !1),
                                1 == e.length &&
                                  "workflows" != this.collection &&
                                  (console.log("Setting noviewmapfound"),
                                  (this.noViewMapFound = !0))))
                            : console.log(
                                "trgigger getViewMap in else",
                                s,
                                this.viewMapDataArray,
                              );
                      }
                    })),
                  (this.magicListener = this.commonService
                    .getMagicModeToggle()
                    .subscribe((e) => {
                      console.log("Got to magic mode", e),
                        "boolean" == typeof e.isMagicEnabled &&
                          (this.isMagicModeEnabled = e.isMagicEnabled);
                    }));
              }
              ngOnDestroy() {
                this.socketConnected &&
                  this.socketService.leaveRoom(
                    this.collection + this.resourceId,
                    this.socketConnected,
                  ),
                  this.subscription && this.subscription.unsubscribe(),
                  this.widgetDeleteSubscription &&
                    this.widgetDeleteSubscription.unsubscribe(),
                  this.pageListener && this.pageListener.unsubscribe(),
                  this.magicListener && this.magicListener.unsubscribe(),
                  console.log("trgigger getViewMap destory before"),
                  this.getTriggerGetViewMapSubscription &&
                    (console.log("trgigger getViewMap destory after"),
                    this.getTriggerGetViewMapSubscription.unsubscribe(),
                    this.commonService.setTriggerGetViewMap([])),
                  this.commonViewMapSubscription &&
                    this.commonViewMapSubscription.unsubscribe(),
                  this.commonService.resetGlobalFormValue();
              }
              ctaFunctionCaller(e) {
                if (e.cta && e.cta.click.detail?.url)
                  switch (e.cta.click.detail?.url) {
                    case "addWidgetModalInDetail":
                      this.addWidgetModal(e);
                      break;
                    case "addResource":
                      this.addResource(e);
                      break;
                    case "addRecord":
                      this.addRecord(e);
                      break;
                    case "globalSubmit":
                      this.globalSubmit(e);
                      break;
                    case "globalFetch":
                      this.globalFetch(e);
                  }
              }
              constructor(e, s, t, d, l, o, u) {
                (this.backendService = e),
                  (this.commonService = s),
                  (this.route = t),
                  (this.activatedRoute = d),
                  (this.snackBar = l),
                  (this.dialog = o),
                  (this.socketService = u),
                  (this.tableData = {}),
                  (this.sfgData = { sfg_type: "list" }),
                  (this.viewMapId = ""),
                  (this.genericViewMapId = ""),
                  (this.viewMapTypes = []),
                  (this.collectionType = !1),
                  (this.isGenericSelected = !0),
                  (this.genericContainerHeight = 0),
                  (this.isMagicModeEnabled = !1),
                  (this.isBodyLoading = !1),
                  (this.noViewMapFound = !1),
                  (this.gridsterPolicy = { header: {}, body: {}, footer: {} }),
                  (this.genericGridsterPolicy = {
                    header: {},
                    body: {},
                    footer: {},
                  }),
                  (this.gridstackHeaderOptions = {
                    staticGrid: !0,
                    animate: !1,
                    handle: ".drag",
                    disableDrag: !1,
                    disableResize: !0,
                    cellHeight: 16,
                    margin: 0,
                    float: !0,
                    minRow: 10,
                    acceptWidgets: !1,
                    draggable: { handle: ".drag", scroll: !0 },
                  }),
                  (this.isLoading = !0),
                  (this.isWorkflow = !1),
                  (this.widgetViewMapsInCommon = []),
                  (this.widgetDataPerCanvasKeyInCommon = {}),
                  (this.widgetDataPerCanvasKeyInType = {}),
                  (this.gridstackOptions = {
                    staticGrid: !0,
                    animate: !1,
                    handle: ".drag",
                    disableDrag: !1,
                    disableResize: !0,
                    cellHeight: 16,
                    margin: 0,
                    float: !1,
                    minRow: 10,
                    acceptWidgets: !0,
                    draggable: { handle: ".drag", scroll: !0 },
                  }),
                  (this.gridstackBodyOptions = {
                    staticGrid: !0,
                    animate: !1,
                    handle: ".drag",
                    disableDrag: !1,
                    disableResize: !0,
                    cellHeight: 16,
                    margin: 0,
                    float: !1,
                    minRow: 10,
                    acceptWidgets: !0,
                    draggable: { handle: ".drag", scroll: !0 },
                  }),
                  (this.widgetsViewMapPerCardInType = []),
                  (this.widgetDataPerIdInType = []),
                  (this.widgetDataPerIdInCommon = []),
                  (this.widgetCardFieldsInType = []),
                  (this.widgetsViewMapPerCardInCommon = []),
                  (this.widgetViewMapsInType = []),
                  (this.widgetViewMaps = []),
                  (this.viewMapDataArray = []),
                  (this.hardocdeLoader = !0);
              }
              getViewMap(e, s, t, d) {
                const l = this.commonService.getUserCredentials();
                let o = {
                  orgs_id: l.orgId,
                  users_id: l.userId,
                  roles_id: l.roleId,
                  actionType: 2,
                  source: this.collection,
                  viewType: 2,
                };
                null == t && (o.resourceId = this.resourceId),
                  null != e &&
                    e.length > 0 &&
                    ((o.actionType = 3), (o.type = e)),
                  console.log("isMagicModeEnabled ", this.isMagicModeEnabled),
                  (this.isLoading = !0),
                  (this.isBodyLoading = !0),
                  (this.noViewMapFound = !1),
                  this.backendService.getViewMap(o).subscribe(
                    (u) => {
                      (this.getViewMapResult = u),
                        (this.isBodyLoading = !1),
                        this.processViewMapResponse(u, d, s),
                        (this.noViewMapFound = !1);
                    },
                    (u) => {
                      console.log("!! error from read", u),
                        (this.isLoading = !1),
                        (this.isBodyLoading = !1),
                        (this.noViewMapFound = !0);
                    },
                  );
              }
              processViewMapResponse(e, s, t, d) {
                let l;
                console.log("!! response from getViewMap", e),
                  (this.isLoading = !1),
                  null == this.viewMapTypes &&
                    (this.viewMapTypes.push([]), this.viewMapTypes.push([]));
                let o = 0,
                  u = {},
                  c = !1;
                if (
                  (e.result.viewmaps.forEach((n) => {
                    "widgets" != n.source && (o += 1);
                  }),
                  console.log("Number of detail view map ", o),
                  (this.noViewMapFound =
                    !this.isMagicModeEnabled &&
                    "workflows" != this.collection &&
                    1 == o &&
                    null == s),
                  e.result.viewmaps.forEach((n) => {
                    console.log("$complete VIewmap ", n),
                      "00000000" !== n.type &&
                      4 != n.viewType &&
                      null == n.resourceId
                        ? ((l = n),
                          (this.viewMapId = n._id),
                          (this.viewMapType = n.type),
                          (this.entireTypeViewMap = structuredClone(n)),
                          (this.viewMapTypes[1] = { _id: n.type }))
                        : "00000000" == n.type &&
                            4 != n.viewType &&
                            (null == n.resourceId ||
                              (n.resourceId && "00000000" == n.resourceId))
                          ? (console.log("$complete VIewmap ", n),
                            (this.viewMapTypes[0] = { _id: "00000000" }),
                            (u = n),
                            (c = !0),
                            (this.entireCommonViewMap = structuredClone(n)))
                          : 4 == n.viewType
                            ? this.widgetViewMaps.push(structuredClone(n))
                            : 2 == n.viewType &&
                              n.resourceId &&
                              "00000000" != n.resourceId &&
                              ((l = n),
                              (this.viewMapId = n._id),
                              (this.entireTypeViewMap = structuredClone(n)),
                              (this.viewMapType = n.resourceId),
                              (this.viewMapTypes[1] = { _id: n.resourceId }));
                  }),
                  console.log("$complete VIewmap ", l),
                  null != l)
                ) {
                  let n = [];
                  (0, h.aH)(this.widgetViewMaps, l.view.body, n),
                    (0, h.aH)(this.widgetViewMaps, l.view.header, n),
                    n.forEach((p) => {
                      let w = this.widgetViewMaps.find((C) => C._id == p);
                      this.widgetViewMapsInType.push(structuredClone(w));
                    }),
                    console.log("$complete VIewmap ", l),
                    this.commonService.setCompleteViewMap(l),
                    (this.viewMap = structuredClone(l.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    );
                  const [i, a, M, r, I] = (0, h.BT)(
                    this.viewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                  );
                  let f = "",
                    y = i,
                    m = a || [];
                  this.widgetViewMapsInType.forEach((p) => {
                    if (void 0 !== I) {
                      const [w, C, T, D, E] = (0, h.BT)(
                        p.view,
                        {},
                        [],
                        [],
                        [],
                        {},
                        [],
                      );
                      m.push(...C);
                    }
                    (y = { ...y, ...i }),
                      (this.canvasKeysInType = I),
                      console.log("These are canvas keys", i, I, p.view);
                  }),
                    this.getViewData(f, y, m, t, d);
                }
                c &&
                  (console.log("Fetching generic view map"),
                  this.getGenericViewMap(u, d));
              }
              getGenericViewMap(e, s) {
                console.log("$getting generic view map", e),
                  this.commonService.getUserCredentials();
                let l = e;
                if (null != l) {
                  let o = [];
                  (0, h.aH)(this.widgetViewMaps, l.view.body, o),
                    (0, h.aH)(this.widgetViewMaps, l.view.header, o),
                    o.forEach((f) => {
                      let y = this.widgetViewMaps.find((m) => m._id == f);
                      this.widgetViewMapsInCommon.push(structuredClone(y));
                    }),
                    (this.genericViewMapId = l._id),
                    this.commonService.setCompleteViewMap(l),
                    (this.genericViewMap = structuredClone(l.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [u, c, n, i, a] = (0, h.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                  );
                  let M = "",
                    r = u,
                    I = c || [];
                  console.log("These are canvas keys", this.genericViewMap, a),
                    this.widgetViewMapsInCommon.forEach((f) => {
                      if (((this.getFieldViewIds = []), void 0 !== a)) {
                        const [y, m, p, w, C] = (0, h.BT)(
                          f.view,
                          {},
                          [],
                          [],
                          [],
                          {},
                          [],
                        );
                        I.push(...m);
                      }
                      (r = { ...r, ...u }),
                        (this.canvasKeysInCommon = a),
                        console.log("These are canvas keys", u, a, f.view);
                    }),
                    this.getViewData(M, r, I, !0, s);
                }
              }
              getViewData(e, s, t, d, l) {
                console.log("$getting generic view map", d, structuredClone(l));
                let o = (0, h.ZN)(s, "", [], e, "", "", "");
                const u = this.commonService.getUserCredentials(),
                  c = (0, h.p)(l?.readSource) ? 0 : l?.readSource,
                  n = {
                    orgs_id: u.orgId,
                    users_id: u.userId,
                    roles_id: u.roleId,
                    fields: { ...o, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: t,
                    conditionSource: `getSource eq ${c}`,
                    collection: this.collection,
                  };
                (this.isLoading = !0),
                  (this.isBodyLoading = !0),
                  this.backendService.readv4(n).subscribe(
                    (i) => {
                      if (
                        (console.log(
                          "!! result of getViewData()",
                          this.genericViewMap,
                          this.viewMap,
                          d,
                          i,
                          n,
                        ),
                        (this.isLoading = !1),
                        d
                          ? ((this.genericFields = i.result.fields),
                            (this.genericFieldViews = i.result.fieldView),
                            (this.genericdata = i.result.data || {}),
                            this.commonService.setViewInformation(
                              this.genericFields,
                              this.genericFieldViews,
                              this.genericdata,
                              !0,
                            ))
                          : ((this.fields = i.result.fields),
                            (this.fieldViews = i.result.fieldView),
                            (this.data = i.result.data || {}),
                            this.commonService.setViewInformation(
                              this.fields,
                              this.fieldViews,
                              this.data,
                              !1,
                            )),
                        d
                          ? (this.genericGridsterPolicy.header =
                              structuredClone(this.genericViewMap.header))
                          : (this.gridsterPolicy.header = structuredClone(
                              this.viewMap.header,
                            )),
                        d
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              this.genericViewMap.body,
                            ))
                          : (this.gridsterPolicy.body = structuredClone(
                              this.viewMap.body,
                            )),
                        this.viewMap &&
                          (this.gridsterPolicy.footer = structuredClone(
                            this.viewMap.footer,
                          )),
                        console.log(
                          "New gridster after footer",
                          structuredClone(this.gridsterPolicy),
                        ),
                        d)
                      ) {
                        if ("addRecord" == this.resourceId) {
                          const a = this.commonService.getNavbarPolicy().body,
                            M = (0, h.ln)(a, this.navigationKey);
                          console.log(
                            "NAVIGATION KEY: ",
                            M,
                            this.resourceId,
                            this.genericdata,
                          );
                        }
                        this.makeGenericPolicy(),
                          this.commonService.emitGenericGridster(
                            this.genericGridsterPolicy,
                          ),
                          this.viewMapType ||
                            (this.commonService.emitGridster(
                              this.genericGridsterPolicy,
                            ),
                            (this.isBodyLoading = !1),
                            this.commonService.setMagicModeLoaderListener(!1));
                      } else
                        console.log("$IS GENERIC ", d, this.viewMap),
                          this.makePolicy(),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          (this.isBodyLoading = !1),
                          this.commonService.setMagicModeLoaderListener(!1);
                      if ((console.log(""), (0, h.fV)(this.commonService), d)) {
                        if (
                          (console.log("This is the generic"),
                          (this.widgetFieldsInCommon = i.result.fields.filter(
                            (r) => 109 == r.type,
                          )),
                          (this.widgetCardFieldsInCommon =
                            i.result.fields.filter((r) => 15 == r.type)),
                          console.log(
                            "$widget Fields ",
                            this.widgetFieldsInCommon,
                            this.widgetCardFieldsInCommon,
                          ),
                          void 0 !== this.canvasKeysInCommon &&
                            this.canvasKeysInCommon.length > 0)
                        ) {
                          let r = this.getCanvasChilds(
                            this.genericGridsterPolicy.body,
                            this.canvasKeysInCommon[0],
                          );
                          this.canvasKeysInCommon.forEach((f) => {
                            (this.widgetDataPerCanvasKeyInCommon[f] = {}),
                              (this.widgetDataPerCanvasKeyInCommon[f] =
                                i.result.data[f]);
                          }),
                            Object.keys(r || {}).forEach((f) => {
                              Object.keys(this.widgetViewMapsInCommon).forEach(
                                (m) => {
                                  this.widgetViewMapsInCommon[m]._id ==
                                    r[f].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[f] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[m],
                                      ));
                                },
                              );
                            });
                        }
                        let a = Object.keys(this.widgetsViewMapPerCardInCommon),
                          M = [];
                        i.result.fields.forEach((r) => {
                          "widgets" == r.dbConfig.source && M.push(r);
                        }),
                          a.forEach((r, I) => {
                            console.log(
                              "These are the widget card fields",
                              r,
                              this.widgetCardFieldsInCommon,
                            );
                            let y = this.widgetCardFieldsInCommon.filter(
                                (w) => w._id == r,
                              )[0].value,
                              m = this.widgetsViewMapPerCardInCommon[r],
                              p = i.result.data[
                                this.canvasKeysInCommon[0]
                              ].filter((w) => w._id == y)[0];
                            (this.widgetDataPerIdInCommon[r] = p),
                              console.log(
                                "These are the viewmaps",
                                i.result.fieldView,
                                M,
                                m.view.header,
                              ),
                              (0, h.BD)(
                                m.view.header,
                                structuredClone(M),
                                i.result.fieldView,
                                structuredClone(p),
                              ),
                              (0, h.BD)(
                                m.view.body,
                                structuredClone(M),
                                i.result.fieldView,
                                p,
                              );
                          }),
                          console.log(
                            "These are the viewmaps",
                            this.widgetDataPerIdInCommon,
                            this.widgetsViewMapPerCardInCommon,
                          ),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInCommon,
                          ),
                          this.commonService.setWidgetPolicies(
                            this.widgetsViewMapPerCardInCommon,
                          ),
                          this.widgetReadInCommon(i.result.data);
                      } else {
                        if (
                          (console.log("This is the generic"),
                          (this.widgetFieldsInType = i.result.fields.filter(
                            (r) => 109 == r.type,
                          )),
                          (this.widgetCardFieldsInType = i.result.fields.filter(
                            (r) => 15 == r.type,
                          )),
                          console.log(
                            "$widget Fields ",
                            this.widgetFieldsInType,
                            this.widgetCardFieldsInType,
                          ),
                          this.canvasKeysInType &&
                            this.canvasKeysInType.length > 0)
                        ) {
                          let r = {};
                          for (let f of this.canvasKeysInType) {
                            console.log("These are the canvas keys in type", f);
                            let y = this.getCanvasChilds(
                              this.gridsterPolicy.body,
                              f,
                            );
                            r = { ...r, ...y };
                          }
                          console.log(
                            "These are the canvas keys in type",
                            r,
                            this.gridsterPolicy.body,
                          ),
                            Object.keys(r || {}).forEach((f) => {
                              Object.keys(this.widgetViewMapsInType).forEach(
                                (m) => {
                                  this.widgetViewMapsInType[m]._id ==
                                    r[f].viewMapId &&
                                    (this.widgetsViewMapPerCardInType[f] =
                                      structuredClone(
                                        this.widgetViewMapsInType[m],
                                      ));
                                },
                              );
                            }),
                            this.canvasKeysInType.forEach((f) => {
                              (this.widgetDataPerCanvasKeyInType[f] = {}),
                                (this.widgetDataPerCanvasKeyInType[f] =
                                  i.result.data[f]);
                            });
                        }
                        let a = Object.keys(this.widgetsViewMapPerCardInType),
                          M = [];
                        i.result.fields.forEach((r) => {
                          "widgets" == r.dbConfig.source && M.push(r);
                        }),
                          a.forEach((r, I) => {
                            let y = this.widgetCardFieldsInType.filter(
                              (w) => w._id == r,
                            )[0].value;
                            Array.isArray(y) && (y = y[0]);
                            let m = this.widgetsViewMapPerCardInType[r],
                              p = {};
                            this.canvasKeysInType.forEach((w) => {
                              i.result.data[w].forEach((T) => {
                                T._id == y &&
                                  ((p = structuredClone(T)),
                                  console.log(
                                    "These are the widget card fields",
                                    p,
                                  ));
                              });
                            }),
                              (this.widgetDataPerIdInType[r] =
                                structuredClone(p)),
                              console.log(
                                "These are the viewmaps",
                                i.result.fieldView,
                                M,
                                m.view.header,
                              ),
                              (0, h.BD)(
                                m.view.header,
                                structuredClone(M),
                                structuredClone(i.result.fieldView),
                                structuredClone(p),
                              ),
                              (0, h.BD)(
                                m.view.body,
                                structuredClone(M),
                                structuredClone(i.result.fieldView),
                                structuredClone(p),
                              );
                          }),
                          console.log(
                            "These are the viewmaps",
                            this.widgetDataPerIdInType,
                            this.widgetsViewMapPerCardInType,
                          ),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInType,
                          ),
                          this.commonService.setWidgetPolicies(
                            this.widgetsViewMapPerCardInType,
                          ),
                          this.widgetReadInType(i.result.data);
                      }
                    },
                    (i) => {
                      console.log("!! error from read", i),
                        this.commonService.setMagicModeLoaderListener(!1),
                        (this.isBodyLoading = !1),
                        (this.isLoading = !1);
                    },
                  );
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((s) => {
                  let t = this.widgetsViewMapPerCardInType[s._id];
                  const [d, l, o, u, c] = (0, h.BT)(t.view, {}, []);
                  let n = Object.keys(d);
                  console.log("This is widget read in type"),
                    this.widgetFieldsInType.forEach((i) => {
                      if (n.includes(i.key)) {
                        console.log("This is the viewMap", i);
                        let a = s.value;
                        Array.isArray(a) && (a = a[0]);
                        let M = [];
                        this.canvasKeysInType.forEach((p) => {
                          e[p].forEach((C) => {
                            C._id == a && (M = C);
                          });
                        });
                        let r = M;
                        console.log("This is the value", r, a, M);
                        const I = this.commonService.getUserCredentials(),
                          f = {
                            orgs_id: I.orgId,
                            users_id: I.userId,
                            roles_id: I.roleId,
                            resourceId: r?._id,
                            fields: {},
                          };
                        f.fields[i.key] = 1;
                        let y = `[${r?.parameters?.map((p) => `'${p}'`).join(",")}]`,
                          m = `[${r?.resourceId.map((p) => `'${p}'`).join(",")}]`;
                        (f.fields.query = `parameters in ${y} and timeRange eq ${r?.timeRange} and resourceId in ${m} and source eq '${r?.source}' and mathOperation eq '${r?.mathOperation}'`),
                          console.log("Second Read Mock Payload", f, r),
                          this.backendService.readWidget(f).subscribe((p) => {
                            let w = r.options;
                            (w.series.data = p.body.result.data[i.key]),
                              (0, h.DG)(t.view.body, i.key, w),
                              (this.isBodyLoading = !1),
                              this.commonService.setWidgetDataListener(s._id),
                              console.log(
                                "This is output of mock second read",
                                p,
                                w,
                              );
                          });
                      }
                    });
                });
              }
              widgetReadInCommon(e) {
                console.log(
                  "These are the viewMap ID",
                  e,
                  this.widgetCardFieldsInCommon,
                  this.widgetFieldsInCommon,
                ),
                  this.widgetCardFieldsInCommon.forEach((s) => {
                    let t = this.widgetsViewMapPerCardInCommon[s._id];
                    const [d, l, o, u, c] = (0, h.BT)(t.view, {}, []);
                    let n = Object.keys(d);
                    this.widgetFieldsInCommon.forEach((i) => {
                      if (n.includes(i.key)) {
                        console.log("This is the viewMap", i);
                        let a = s.value,
                          M = [];
                        this.canvasKeysInCommon.forEach((p) => {
                          M = e[p].filter((w) => w._id == a);
                        });
                        let r = M[0];
                        console.log("This is the value", r, a, M);
                        const I = this.commonService.getUserCredentials(),
                          f = {
                            orgs_id: I.orgId,
                            users_id: I.userId,
                            roles_id: I.roleId,
                            resourceId: r?._id,
                            fields: {},
                          };
                        f.fields[i.key] = 1;
                        let y = `[${r?.parameters?.map((p) => `'${p}'`).join(",")}]`,
                          m = `[${r?.resourceId.map((p) => `'${p}'`).join(",")}]`;
                        (f.fields.query = `parameters in ${y} and timeRange eq ${r?.timeRange} and resourceId in ${m} and source eq '${r?.source}' and mathOperation eq '${r?.mathOperation}'`),
                          console.log("Second Read Mock Payload", f, r),
                          this.backendService.readWidget(f).subscribe((p) => {
                            let w = r.options;
                            (w.series.data = p.body.result.data[i.key]),
                              (0, h.DG)(t.view.body, i.key, w),
                              (this.isBodyLoading = !1),
                              this.commonService.setWidgetDataListener(s._id),
                              console.log(
                                "This is output of mock second read",
                                p,
                                w,
                              );
                          });
                      }
                    });
                  });
              }
              getCanvasChilds(e, s) {
                if (void 0 !== e)
                  for (let t in e) {
                    if (
                      e[t].key == s &&
                      !(0, h.p)(e[t].childs) &&
                      void 0 !== e[t].childs
                    )
                      return e[t].childs;
                    if (!(0, h.p)(e[t].childs) && void 0 !== e[t].childs) {
                      let d = this.getCanvasChilds(e[t].childs, s);
                      if (d) return d;
                    }
                  }
              }
              makePolicy() {
                (this.gridsterPolicy.header = structuredClone(
                  this.viewMap.header,
                )),
                  (0, h.BD)(
                    this.gridsterPolicy.header,
                    this.fields,
                    this.fieldViews,
                    this.data,
                    0,
                    0,
                    0,
                    this.commonService,
                  ),
                  (this.gridsterPolicy.body = structuredClone(
                    this.viewMap.body,
                  )),
                  this.gridsterPolicy.body &&
                    (0, h.BD)(
                      this.gridsterPolicy.body,
                      this.fields,
                      this.fieldViews,
                      this.data,
                      0,
                      0,
                      0,
                      this.commonService,
                      null,
                      null,
                      null,
                      "body",
                    );
                const e = (0, h.qp)(this.gridsterPolicy.body, "1240", 26, []),
                  s = this.commonService.getMagicMode();
                e.forEach((t) => {
                  const d = (0, h.XK)(t[1240].childs, V.Fv, "1240", s),
                    l = Math.max(d.maxHeight[0], d.maxHeight[1]);
                  t[1240].layout.rows = Math.ceil(1.5 * l) + 5;
                });
              }
              returnChilds(e) {
                return Object.keys(e || {});
              }
              makeGenericPolicy() {
                (this.genericGridsterPolicy.header = structuredClone(
                  this.genericViewMap.header,
                )),
                  (0, h.BD)(
                    this.genericGridsterPolicy.header,
                    this.genericFields,
                    this.genericFieldViews,
                    this.genericdata,
                    0,
                    0,
                    0,
                    this.commonService,
                  ),
                  (this.genericGridsterPolicy.body = structuredClone(
                    this.genericViewMap.body,
                  )),
                  (0, h.BD)(
                    this.genericGridsterPolicy.body,
                    this.genericFields,
                    this.genericFieldViews,
                    this.genericdata,
                    0,
                    0,
                    0,
                    this.commonService,
                  );
                const e = (0, h.qp)(
                    this.genericGridsterPolicy.body,
                    "1240",
                    26,
                    [],
                  ),
                  s = this.commonService.getMagicMode();
                e.forEach((t) => {
                  const d = (0, h.XK)(t[1240].childs, V.Fv, "1240", s),
                    l = Math.max(d.maxHeight[0], d.maxHeight[1]);
                  (t[1240].layout.rows = Math.ceil(1.5 * l) + 3),
                    (this.genericContainerHeight = 1.5 * l * 16 + 32);
                });
              }
              addRecord(e) {
                if ("addRecord" == this.resourceId) {
                  let s = {},
                    t = this.commonService.getGlobalSave();
                  console.log("Form value global ", t);
                  let d = Object.keys(t);
                  if (d.length > 0)
                    for (let u of d) {
                      let c = (0, h.xV)(t[u]);
                      s = (0, h.RH)(c, s);
                    }
                  const l = this.commonService.getUserCredentials(),
                    o = {
                      orgs_id: l.orgId,
                      users_id: l.userId,
                      roles_id: l.roleId,
                      data: [s],
                      collection: this.collection,
                      viewMapId: this.genericViewMapId,
                      action: 1,
                    };
                  Object.keys(s).length > 0 &&
                    (console.log("updated data in global save", o),
                    (this.isBodyLoading = !0),
                    this.backendService.write(o).subscribe(
                      (u) => {
                        let c = !1;
                        if (
                          ((this.isBodyLoading = !1),
                          u.data.forEach((n) => {
                            n.status === G.WY &&
                              ((c = !0),
                              this.snackBar.openFromComponent(
                                P.B,
                                (0, h.Wq)([], n.error.message, "write"),
                              ));
                          }),
                          !c)
                        ) {
                          this.commonService.clearGlobalSave();
                          const n = this.activatedRoute.snapshot.queryParams;
                          this.route.navigate(["/list"], {
                            queryParams: {
                              collection: n.collection,
                              key: n.key,
                            },
                          });
                        }
                      },
                      (u) => {
                        console.log("!! error from updateAPI", u),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            P.B,
                            (0, h.Wq)([], ""),
                          );
                      },
                    )),
                    console.log("Add Record has been called", s);
                } else this.globalSubmit(e);
              }
              addResource(e) {
                if ("addResource" == this.resourceId) {
                  let s = {},
                    t = this.commonService.getGlobalSave(),
                    d = Object.keys(t);
                  if (d.length > 0)
                    for (let c of d) {
                      let n = (0, h.xV)(t[c]);
                      (s = (0, h.RH)(n, s)),
                        console.log("Add resource has been called", n);
                    }
                  (s[
                    this.collection.substring(0, this.collection.length - 1) +
                      "types_id"
                  ] = this.resourceType),
                    console.log("Add resource has been called", s);
                  const o = this.commonService.getUserCredentials(),
                    u = {
                      orgs_id: o.orgId,
                      users_id: o.userId,
                      roles_id: o.roleId,
                      data: [s],
                      collection: this.collection,
                      viewMapId: [this.genericViewMapId],
                      action: 1,
                    };
                  this.viewMapId && u.viewMapId.push(this.viewMapId),
                    Object.keys(s).length > 0 &&
                      (console.log("updated data in global save", u),
                      (this.isBodyLoading = !0),
                      this.backendService.write(u).subscribe(
                        (c) => {
                          this.isBodyLoading = !1;
                          const n = this.activatedRoute.snapshot.queryParams;
                          this.route.navigate(["/list"], {
                            queryParams: {
                              collection: n.collection,
                              key: n.key,
                            },
                          });
                        },
                        (c) => {
                          console.log("!! error from updateAPI", c),
                            (this.isBodyLoading = !1),
                            this.snackBar.openFromComponent(
                              P.B,
                              (0, h.Wq)([], ""),
                            );
                        },
                      ));
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let s,
                    t,
                    d = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let o = (0, h.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== o && (s = o);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let o = (0, h.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== o && (t = o);
                  }
                  if (void 0 !== s && null == t) {
                    let o = [];
                    Object.keys(s.childs).forEach((c) => {
                      o.push(s.childs[c][1240].layout);
                    }),
                      (d = {
                        widgets: structuredClone(Object.values(s.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: s.key,
                          viewMapId: this.entireCommonViewMap._id,
                          viewMap: this.entireCommonViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: o,
                      });
                  } else if (null == s && void 0 !== t) {
                    let o = [];
                    Object.keys(t.childs).forEach((c) => {
                      o.push(t.childs[c][1240].layout);
                    }),
                      (d = {
                        widgets: structuredClone(Object.values(t.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: t.key,
                          viewMapId: this.entireTypeViewMap._id,
                          viewMap: this.entireTypeViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: o,
                      });
                  } else console.error("No Canvas Found");
                  this.dialog.open(N.I, {
                    height: "75vh",
                    width: "60vw",
                    data: d,
                  });
                }
              }
              globalFetch(e) {
                (this.isBodyLoading = !0),
                  this.processViewMapResponse(this.getViewMapResult, !1, !1, e);
              }
              globalSubmit(e) {
                const s = this.commonService.getGlobalFormValue(),
                  t = (0, h.zx)(s.oldValue, s.newValue);
                console.log(
                  "Global Submit has been called",
                  e,
                  s,
                  t,
                  this.resourceId,
                );
                let d = Object.keys(t),
                  l = this.findMatchingFields(
                    this.genericGridsterPolicy.body,
                    d,
                  );
                d.length > 0 &&
                  (l = l.concat(
                    this.findMatchingFields(this.gridsterPolicy.body, d),
                  )),
                  console.log("foundfields", l, d, this.genericGridsterPolicy);
                let o = "";
                if (
                  (this.isMagicModeEnabled ||
                    Object.keys(t).forEach((c) => {
                      const n = l.find((i) => i[c]);
                      if (n) {
                        let i = n[c];
                        if (null != i.valueType) {
                          let a = t[c];
                          if ("integer" == V.un[i.valueType] && a.length > 0) {
                            if (
                              (console.log(
                                "in validation of integer",
                                a.includes("."),
                              ),
                              i.type == V.Pf.DATETIME)
                            ) {
                              if (
                                i[1240].valRepresentation ==
                                V.HJ.DATE_TIME_PICKER
                              ) {
                                if (
                                  (console.log(
                                    "in validation of DateTime",
                                    i[1240].valRepresentation,
                                  ),
                                  /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}, (0[1-9]|1[0-2]):[0-5]\d:[0-5]\d ([Aa][Mm]|[Pp][Mm])$/.test(
                                    a,
                                  ))
                                ) {
                                  const [r, I] = a.split(", ");
                                  (!r || !I) &&
                                    (o = `${i.label}: Invalid format`);
                                  const [f, y, m] = r.split("/"),
                                    [p, w] = I.split(" "),
                                    [C, T, D] = p.split(":");
                                  (!f || !y || !m || !C || !T || !D || !w) &&
                                    (o = `${i.label}: Incomplete/Invalid date or time values`);
                                  const E = parseInt(f, 10),
                                    _ = parseInt(y, 10),
                                    O = parseInt(m, 10),
                                    F = parseInt(C, 10),
                                    R = parseInt(T, 10),
                                    $ = parseInt(D, 10);
                                  (_ < 1 || _ > 12) &&
                                    (o = `${i.label}: Invalid Date and Time`);
                                  const re = [
                                    31,
                                    ((K = O),
                                    (K % 4 == 0 && K % 100 != 0) || K % 400 == 0
                                      ? 29
                                      : 28),
                                    31,
                                    30,
                                    31,
                                    30,
                                    31,
                                    31,
                                    30,
                                    31,
                                    30,
                                    31,
                                  ];
                                  (E < 1 || E > re[_ - 1]) &&
                                    (o = `${i.label}: Invalid Date and Time`),
                                    (O < 1e3 || O > 3500) &&
                                      (o = `${i.label}: Invalid Date`),
                                    (F < 1 || F > 12) &&
                                      (o = `${i.label}: Invalid Time`),
                                    (R < 0 || R >= 60) &&
                                      (o = `${i.label}: Invalid Time`),
                                    ($ < 0 || $ >= 60) &&
                                      (o = `${i.label}: Invalid Time`),
                                    "am" !== w.toLowerCase() &&
                                      "pm" !== w.toLowerCase() &&
                                      (o = `${i.label}: Invalid Time`);
                                  let B = F;
                                  "pm" === w.toLowerCase() && F < 12
                                    ? (B += 12)
                                    : "am" === w.toLowerCase() &&
                                      12 === F &&
                                      (B = 0);
                                  let de = new Date(O, _ - 1, E, B, R, $);
                                  a = (0, h.i8)(de);
                                } else o = `${i.label}: Invalid format`;
                                null == a &&
                                  (o = `${i.label}: Invalid Date and Time`),
                                  console.log(
                                    a,
                                    "successfully changed and saved",
                                  );
                              } else if (
                                i[1240].valRepresentation == V.HJ.DATE_PICKER
                              ) {
                                if (
                                  (console.log(
                                    "in validation of Date",
                                    i[1240].valRepresentation,
                                  ),
                                  /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/.test(
                                    a,
                                  ))
                                ) {
                                  const [r, I, f] = a.split("/");
                                  (!r || !I || !f) &&
                                    (o = `${i.label}: Incomplete/Invalid Date`);
                                  const y = parseInt(r, 10),
                                    m = parseInt(I, 10),
                                    p = parseInt(f, 10);
                                  (m < 1 || m > 12) &&
                                    (o = `${i.label}: Invalid Date`);
                                  const C = [
                                    31,
                                    ((D = p),
                                    (D % 4 == 0 && D % 100 != 0) || D % 400 == 0
                                      ? 29
                                      : 28),
                                    31,
                                    30,
                                    31,
                                    30,
                                    31,
                                    31,
                                    30,
                                    31,
                                    30,
                                    31,
                                  ];
                                  (y < 1 || y > C[m - 1]) &&
                                    (o = `${i.label}: Invalid Date`),
                                    (p < 1e3 || p > 3500) &&
                                      (o = `${i.label}: Invalid year`);
                                  let T = new Date(p, m - 1, y);
                                  a = (0, h.i8)(T);
                                } else o = `${i.label}: Invalid format`;
                                null == a && (o = `${i.label}: Invalid Date`),
                                  console.log(
                                    a,
                                    this.utcToEpoch(a),
                                    "successfully changed and saved",
                                  );
                              } else if (
                                i[1240].valRepresentation == V.HJ.TIME_PICKER
                              ) {
                                console.log(
                                  "in validation of Time",
                                  i[1240].valRepresentation,
                                ),
                                  /^(0[0-9]|1[0-2]):([0-5][0-9]):([0-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/.test(
                                    a,
                                  ) || (o = `${i.label}: Invalid format`);
                                const [r, I] = a.split(" "),
                                  [f, y, m] = r.split(":");
                                (!f || !y || !m || !I) &&
                                  (o = `${i.label}: Incomplete/Invalid Time`);
                                const p = parseInt(f, 10),
                                  w = parseInt(y, 10),
                                  C = parseInt(m, 10);
                                (p < 1 || p > 12) &&
                                  (o = `${i.label}: Invalid Time`),
                                  (w < 0 || w > 59) &&
                                    (o = `${i.label}: Invalid Time`),
                                  (C < 0 || C > 59) &&
                                    (o = `${i.label}: Invalid Time`),
                                  (isNaN(p) || isNaN(w) || isNaN(C)) &&
                                    (o = `${i.label}: Invalid Time`);
                                let T = p;
                                "PM" === I.toUpperCase() && 12 !== p
                                  ? (T = p + 12)
                                  : "AM" === I.toUpperCase() &&
                                    12 === p &&
                                    (T = 0),
                                  o
                                    ? console.error(o)
                                    : ((a = 3600 * T + 60 * w + C),
                                      console.log(
                                        a,
                                        "successfully changed and saved",
                                      ));
                              }
                              (i[1240].valRepresentation == V.HJ.DATE_PICKER ||
                                i[1240].valRepresentation ==
                                  V.HJ.DATE_TIME_PICKER) &&
                                (a = this.utcToEpoch(a)),
                                (t[c] = a),
                                console.log(
                                  "inside epoch conversion",
                                  typeof a,
                                  a,
                                  t[c],
                                );
                            }
                            this.isNumeric(a)
                              ? ((t[c] = parseInt(t[c])),
                                console.log("epoch valid integer ", a, t[c]))
                              : Number.isNaN(a) ||
                                (5 != i.type &&
                                  a.includes(".") &&
                                  (o +=
                                    o.length > 0
                                      ? `, ${i.label} , should be an integer`
                                      : `${i.label} should be an integer`));
                          } else
                            "float" == V.un[i.valueType] &&
                            null !== a &&
                            a?.length > 0
                              ? (console.log("floasr"),
                                this.isNumeric(a) && (t[c] = parseFloat(a)),
                                Number.isInteger(parseFloat(a))
                                  ? ((t[c] = parseFloat(t[c])),
                                    console.log(
                                      "converting to float",
                                      typeof t[c],
                                      t[c],
                                    ))
                                  : ("boolean" == typeof a ||
                                      "string" == typeof a) &&
                                    (console.log(
                                      "entered value is a string/boolean",
                                      typeof +a,
                                    ),
                                    "string" == typeof a
                                      ? isNaN(+a)
                                        ? (o +=
                                            o.length > 0
                                              ? `, ${i.label} should be a float`
                                              : `${i.label} should be a float`)
                                        : (t[c] = +a)
                                      : (o +=
                                          o.length > 0
                                            ? `, ${i.label} should be a float`
                                            : `${i.label} should be a float`)))
                              : "boolean" == V.un[i.valueType] &&
                                  null !== a &&
                                  a.length > 0
                                ? (console.log(
                                    "in validation of boolean",
                                    typeof a,
                                  ),
                                  "true" !== a &&
                                    "false" !== a &&
                                    (o +=
                                      o.length > 0
                                        ? `, ${i.label} should be a boolean`
                                        : `${i.label} should be a boolean`))
                                : "string" == V.un[i.valueType] &&
                                  a?.length > 0 &&
                                  (console.log(
                                    "in validation of string",
                                    typeof a,
                                  ),
                                  (t[c] = a));
                          if (o && o.length > 0) return void this.throwError(o);
                          console.log("matching value type...", typeof a, t[c]);
                        }
                      }
                      var D, K;
                      console.log(c, t[c]);
                    }),
                  0 == Object.keys(t).length)
                )
                  return void this.snackBar.openFromComponent(P.B, {
                    duration: 2e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "No changes to save" },
                  });
                let u = {};
                if (
                  ((0, h.p)(e.partialEdit) || e.partialEdit
                    ? (u = t)
                    : (console.log("$partialEdit ", s, e.partialEdit),
                      (u = (0, h.cg)(s.oldValue, s.newValue))),
                  !o)
                ) {
                  const c = this.commonService.getUserCredentials();
                  t._id = this.resourceId;
                  let n = {
                    orgs_id: c.orgId,
                    users_id: c.userId,
                    roles_id: c.roleId,
                    data: [u],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId],
                    action: 1,
                  };
                  this.viewMapId && n.viewMapId.push(this.viewMapId),
                    console.log("updated data in global save", n),
                    (this.isBodyLoading = !0),
                    this.backendService.updateAPI(n).subscribe(
                      (i) => {
                        console.log("UPDATE API RESULTS ", i);
                        const a = (0, h.nO)(i.data[0].data);
                        (this.data = { ...this.data, ...a }),
                          (this.genericdata = { ...this.genericdata, ...a }),
                          console.log("$updated data ", this.data, a),
                          this.viewMap && this.makePolicy(),
                          this.makeGenericPolicy(),
                          this.commonService.resetGlobalFormValue(),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            P.B,
                            (0, h.Wq)(i.data, i.message),
                          );
                      },
                      (i) => {
                        console.log("!! error from updateAPI", i),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            P.B,
                            (0, h.Wq)([], ""),
                          );
                      },
                    );
                }
              }
              findMatchingFields(e, s) {
                let t = [];
                for (const d in e) {
                  const l = e[d];
                  let o;
                  if (
                    (console.log("currentfield", l, d),
                    l.key &&
                      ((o = s.indexOf(l.key)),
                      -1 !== o && (t.push({ [l.key]: l }), s.splice(o, 1))),
                    l.childs)
                  ) {
                    const u = this.findMatchingFields(l.childs, s);
                    t = t.concat(u);
                  }
                  if (0 === s.length) break;
                }
                return t;
              }
              deleteWidgetField(e) {
                const s = this.commonService.getUserCredentials(),
                  t = {
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                    collection: "fields",
                    resourceIds: [e._id],
                  };
                (this.isBodyLoading = !0),
                  this.backendService.delete(t).subscribe(
                    (d) => {
                      console.log("!! response from delete", d),
                        this.deleteWidgetFieldView(e);
                    },
                    (d) => {
                      console.log("!! error from delete", d);
                    },
                  );
              }
              deleteWidgetFieldView(e) {
                const s = this.commonService.getUserCredentials();
                this.backendService
                  .delete({
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                    collection: "fieldviews",
                    resourceIds: [e.fieldviews_id],
                  })
                  .subscribe(
                    (d) => {
                      console.log("!! response from delete", d),
                        this.removeWidgetFromViewMap(e);
                    },
                    (d) => {
                      console.log("!! error from delete", d);
                    },
                  );
              }
              removeWidgetFromViewMap(e) {
                let t,
                  s = !1;
                if (e.fieldviews_id) {
                  let d = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireCommonViewMap.view.body,
                      e.fieldviews_id,
                    ),
                    l = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireTypeViewMap.view.body,
                      e.fieldviews_id,
                    );
                  if (
                    (d && !l
                      ? ((s = (0, h.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (t = this.entireCommonViewMap))
                      : !d &&
                        l &&
                        ((s = (0, h.QM)(
                          this.entireTypeViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (t = this.entireTypeViewMap)),
                    s)
                  ) {
                    const o = this.commonService.getUserCredentials();
                    this.backendService
                      .updateAPI({
                        orgs_id: o.orgId,
                        users_id: o.userId,
                        roles_id: o.roleId,
                        data: [{ _id: t._id, view: t.view }],
                        action: 1,
                        collection: "viewmaps",
                      })
                      .subscribe(
                        (n) => {
                          console.log("!! response from updateAPI", n),
                            this.updateResource(e, t, d, l);
                        },
                        (n) => {
                          console.log("!! error from updateAPI", n);
                        },
                      );
                  }
                }
              }
              updateResource(e, s, t, d) {
                let u,
                  l = [],
                  o = [];
                t && !d
                  ? ((o = structuredClone(this.widgetCardFieldsInCommon)),
                    (u = this.widgetDataPerCanvasKeyInCommon))
                  : !t &&
                    d &&
                    ((o = structuredClone(this.widgetCardFieldsInType)),
                    (u = this.widgetDataPerCanvasKeyInType));
                let c = {};
                void 0 !== u[e.canvasId] &&
                  u[e.canvasId].forEach((a) => {
                    a._id !== e.resourceId && l.push(a._id);
                  }),
                  (c._id = this.resourceId),
                  (c[e.canvasId] = l);
                const n = this.commonService.getUserCredentials(),
                  i = {
                    orgs_id: n.orgId,
                    users_id: n.userId,
                    roles_id: n.roleId,
                    data: [c],
                    collection: this.collection,
                    viewMapId: s._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (i.typeId = this.viewMapType),
                  this.backendService.updateAPI(i).subscribe(
                    (a) => {
                      console.log("!! response from updateAPI", a),
                        (this.isBodyLoading = !1);
                    },
                    (a) => {
                      console.log("!! error from updateAPI", a);
                    },
                  );
              }
              checkIfFieldViewIsPresentInViewMap(e, s) {
                for (let t in e)
                  if (
                    e.hasOwnProperty(t) &&
                    (e[t].fieldviews_id === s ||
                      (e[t].childs &&
                        this.checkIfFieldViewIsPresentInViewMap(
                          e[t].childs,
                          s,
                        )))
                  )
                    return !0;
                return !1;
              }
              utcToEpoch(e) {
                const s = new Date(e);
                return Math.floor(s.getTime() / 1e3);
              }
              throwError(e) {
                this.snackBar.openFromComponent(P.B, (0, h.Wq)([], e));
              }
              isNumeric(e) {
                return /^\d+$/.test(e);
              }
              static #e = (this.ɵfac = function (s) {
                return new (s || v)(
                  g.Y36(A.v),
                  g.Y36(W.v),
                  g.Y36(k.F0),
                  g.Y36(k.gz),
                  g.Y36(H.ux),
                  g.Y36(j.uw),
                  g.Y36(U.$),
                );
              });
              static #i = (this.ɵcmp = g.Xpm({
                type: v,
                selectors: [["app-detail-view"]],
                decls: 3,
                vars: 3,
                consts: [
                  [4, "ngIf"],
                  ["class", "detailViewComponent", 4, "ngIf"],
                  ["class", "overlayDetailLoader", 4, "ngIf"],
                  [1, "detailViewComponent"],
                  ["class", "headerdetailView", 4, "ngIf"],
                  [1, "bodydetailView"],
                  [
                    "class",
                    "unselectedOverlay",
                    3,
                    "ngStyle",
                    "autoHeight",
                    "bgColor",
                    "tabContainer",
                    "gridsterPolicy",
                    "gridKey",
                    "viewMap",
                    "viewMapType",
                    "viewMapId",
                    "totalColumns",
                    "gridstackOptions",
                    "sfgData",
                    "tableData",
                    4,
                    "ngIf",
                  ],
                  [
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "gridKey",
                    "viewMap",
                    "tabContainer",
                    "viewMapType",
                    "viewMapId",
                    "totalColumns",
                    "gridstackOptions",
                    "autoHeight",
                    "isMagic",
                    4,
                    "ngIf",
                  ],
                  [1, "headerdetailView"],
                  [
                    3,
                    "bgColor",
                    "gridstackOptions",
                    "gridsterPolicy",
                    "gridKey",
                    "viewMap",
                    "viewMapId",
                    "totalColumns",
                  ],
                  [
                    1,
                    "unselectedOverlay",
                    3,
                    "ngStyle",
                    "autoHeight",
                    "bgColor",
                    "tabContainer",
                    "gridsterPolicy",
                    "gridKey",
                    "viewMap",
                    "viewMapType",
                    "viewMapId",
                    "totalColumns",
                    "gridstackOptions",
                    "sfgData",
                    "tableData",
                  ],
                  [
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "gridKey",
                    "viewMap",
                    "tabContainer",
                    "viewMapType",
                    "viewMapId",
                    "totalColumns",
                    "gridstackOptions",
                    "autoHeight",
                    "isMagic",
                  ],
                  [1, "overlayDetailLoader"],
                ],
                template: function (s, t) {
                  1 & s &&
                    (g.YNc(0, q, 1, 0, "app-breadcrumb", 0),
                    g.YNc(1, ee, 5, 3, "div", 1),
                    g.YNc(2, ie, 1, 0, "div", 2)),
                    2 & s &&
                      (g.Q6J("ngIf", !t.isMagicModeEnabled),
                      g.xp6(1),
                      g.Q6J("ngIf", !t.isBodyLoading),
                      g.xp6(1),
                      g.Q6J("ngIf", t.isBodyLoading));
                },
                dependencies: [L.O5, L.PC, Y.q, J.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}',
                ],
              }));
            }
            return v;
          })(),
        },
      ];
      let se = (() => {
        class v {
          static #e = (this.ɵfac = function (s) {
            return new (s || v)();
          });
          static #i = (this.ɵmod = g.oAB({ type: v }));
          static #t = (this.ɵinj = g.cJS({
            imports: [k.Bz.forChild(te), k.Bz],
          }));
        }
        return v;
      })();
      var oe = b(6372),
        ae = b(512);
      let ne = (() => {
        class v {
          static #e = (this.ɵfac = function (s) {
            return new (s || v)();
          });
          static #i = (this.ɵmod = g.oAB({ type: v }));
          static #t = (this.ɵinj = g.cJS({
            imports: [L.ez, se, ae.h, oe.MainModule],
          }));
        }
        return v;
      })();
    },
  },
]);
