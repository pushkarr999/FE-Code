"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [533],
  {
    5533: (Z, S, b) => {
      b.r(S), b.d(S, { DetailViewModule: () => Q });
      var D = b(1896),
        _ = b(8937),
        V = b(5500),
        C = b(6970),
        c = b(8612),
        E = b(268),
        h = b(5879),
        B = b(7462),
        K = b(4658),
        O = b(2939),
        L = b(7700),
        R = b(5617),
        F = b(6814),
        x = b(796),
        G = b(5013);
      function A(f, P) {
        1 & f && h._UZ(0, "app-breadcrumb");
      }
      function W(f, P) {
        if (
          (1 & f &&
            (h.TgZ(0, "div", 8), h._UZ(1, "app-ui-builder", 9), h.qZA()),
          2 & f)
        ) {
          const e = h.oxw(2);
          h.xp6(1),
            h.Q6J("bgColor", "#fff")(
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
      const $ = function (f) {
        return { height: f, display: "block" };
      };
      function j(f, P) {
        if ((1 & f && h._UZ(0, "app-ui-builder", 10), 2 & f)) {
          const e = h.oxw(2);
          h.Q6J(
            "ngStyle",
            h.VKq(
              13,
              $,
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
      function N(f, P) {
        if ((1 & f && h._UZ(0, "app-ui-builder", 11), 2 & f)) {
          const e = h.oxw(2);
          h.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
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
      function H(f, P) {
        if (
          (1 & f &&
            (h.TgZ(0, "div", 3),
            h.YNc(1, W, 2, 7, "div", 4),
            h.TgZ(2, "div", 5),
            h.YNc(3, j, 1, 15, "app-ui-builder", 6),
            h.YNc(4, N, 1, 11, "app-ui-builder", 7),
            h.qZA()()),
          2 & f)
        ) {
          const e = h.oxw();
          h.xp6(1),
            h.Q6J("ngIf", !e.isMagicModeEnabled),
            h.xp6(2),
            h.Q6J("ngIf", !e.isBodyLoading && e.genericGridsterPolicy.body),
            h.xp6(1),
            h.Q6J(
              "ngIf",
              !e.isBodyLoading && !e.noViewMapFound && e.collectionType,
            );
        }
      }
      function U(f, P) {
        1 & f && h._UZ(0, "div", 12);
      }
      const q = [
        {
          path: "",
          component: (() => {
            class f {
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
                      const i = this.route.url.replace("detail", "list");
                      this.route.navigateByUrl(i);
                    }
                    if (
                      (null != e.collection &&
                        ((this.collection = e.collection),
                        "workflows" == this.collection &&
                          (this.isWorkflow = !0)),
                      null != e.collectionId &&
                        (this.collectionId = e.collectionId),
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
                      !this.isMagicModeEnabled || null != this.resourceId)
                    )
                      if ("addRecord" == this.resourceId)
                        this.getViewMap("00000000", !0, !1);
                      else if ("addResource" == this.resourceId)
                        if (
                          null !=
                          this.commonService.getselectElementForAddResource()
                        )
                          this.getViewMap("00000000", !0, !1, !0),
                            this.getViewMap(this.resourceType, !1, !1, !0);
                        else {
                          const s = this.activatedRoute.snapshot.queryParams;
                          this.route.navigate(["list"], {
                            queryParams: {
                              key: this.navigationKey,
                              collection: s.collection,
                              collectionId: s.collectionId,
                              tabId: s.tabId,
                            },
                          });
                        }
                      else this.getViewMap();
                    const t = this.commonService.getNavbarPolicy();
                    if (
                      (console.log("Nav bar policy in detail view", t),
                      t && t.body)
                    ) {
                      const i = t.body;
                      Object.keys(i).forEach((s) => {
                        i[s].key == this.navigationKey &&
                          (this.collectionType = i[s].dbConfig?.collectionType);
                      });
                    }
                  }),
                  (this.getTriggerGetViewMapSubscription = this.commonService
                    .getTriggerGetViewMap()
                    .subscribe((e) => {
                      if (e.length > 0) {
                        this.viewMapTypes = e;
                        let t = [];
                        e.forEach((i) => {
                          t.push(i._id);
                        }),
                          JSON.stringify(t) !=
                          JSON.stringify(this.viewMapDataArray)
                            ? (console.log(
                                "trgigger getViewMap",
                                t,
                                this.viewMapDataArray,
                              ),
                              (this.viewMapDataArray = t),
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
                                t,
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
              constructor(e, t, i, s, d, l, g) {
                (this.backendService = e),
                  (this.commonService = t),
                  (this.route = i),
                  (this.activatedRoute = s),
                  (this.snackBar = d),
                  (this.dialog = l),
                  (this.socketService = g),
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
                    float: !0,
                    minRow: 10,
                    acceptWidgets: function (w) {
                      let a = w.getAttribute("id") || "0",
                        o = w.querySelector(".grid-stack-content");
                      return "components" == a && "1" == (o ? o.id : "");
                    },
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
              getViewMap(e, t, i, s) {
                const d = this.commonService.getUserCredentials();
                let l = {
                  orgs_id: d.orgId,
                  users_id: d.userId,
                  roles_id: d.roleId,
                  source: this.collectionId,
                  viewType: 2,
                };
                null == i && (l.resourceId = this.resourceId),
                  null != e && e.length > 0 && (l.type = e),
                  console.log("isMagicModeEnabled ", this.isMagicModeEnabled),
                  (this.isLoading = !0),
                  (this.isBodyLoading = !0),
                  (this.noViewMapFound = !1),
                  this.backendService.getViewMap(l).subscribe(
                    (g) => {
                      (this.getViewMapResult = g),
                        (this.isBodyLoading = !1),
                        this.processViewMapResponse(g, s, t),
                        (this.noViewMapFound = !1);
                    },
                    (g) => {
                      console.log("!! error from read", g),
                        (this.isLoading = !1),
                        (this.isBodyLoading = !1),
                        (this.noViewMapFound = !0);
                    },
                  );
              }
              processViewMapResponse(e, t, i, s) {
                let d;
                console.log("!! response from getViewMap", e),
                  (this.isLoading = !1),
                  null == this.viewMapTypes &&
                    (this.viewMapTypes.push([]), this.viewMapTypes.push([]));
                let l = 0,
                  g = {},
                  w = !1;
                if (
                  (e.result.viewmaps.forEach((a) => {
                    4 != a.viewType && (l += 1);
                  }),
                  console.log("Number of detail view map ", l),
                  (this.noViewMapFound =
                    !this.isMagicModeEnabled &&
                    "workflows" != this.collection &&
                    1 == l &&
                    null == t),
                  e.result.viewmaps.forEach((a) => {
                    console.log("$complete VIewmap ", a),
                      "00000000" !== a.vType &&
                      4 != a.viewType &&
                      null == a.resourceId
                        ? ((d = a),
                          (this.viewMapId = a._id),
                          (this.viewMapType = a.vType),
                          (this.entireTypeViewMap = structuredClone(a)),
                          (this.viewMapTypes[1] = { _id: a.vType }))
                        : "00000000" == a.vType &&
                            4 != a.viewType &&
                            (null == a.resourceId ||
                              (a.resourceId && "00000000" == a.resourceId))
                          ? (console.log("$complete VIewmap ", a),
                            (this.viewMapTypes[0] = { _id: "00000000" }),
                            (g = a),
                            (w = !0),
                            (this.entireCommonViewMap = structuredClone(a)))
                          : 4 == a.viewType
                            ? this.widgetViewMaps.push(structuredClone(a))
                            : 2 == a.viewType &&
                              a.resourceId &&
                              "00000000" != a.resourceId &&
                              ((d = a),
                              (this.viewMapId = a._id),
                              (this.entireTypeViewMap = structuredClone(a)),
                              (this.viewMapType = a.resourceId),
                              (this.viewMapTypes[1] = { _id: a.resourceId }));
                  }),
                  console.log("$complete VIewmap ", d),
                  null != d)
                ) {
                  let a = [];
                  (0, c.aH)(this.widgetViewMaps, d.view.body, a),
                    (0, c.aH)(this.widgetViewMaps, d.view.header, a),
                    a.forEach((p) => {
                      let I = this.widgetViewMaps.find((T) => T._id == p);
                      this.widgetViewMapsInType.push(structuredClone(I));
                    }),
                    console.log("$complete VIewmap ", d),
                    this.commonService.setCompleteViewMap(d),
                    (this.viewMap = structuredClone(d.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    );
                  const [o, r, m, n, y] = (0, c.BT)(
                    this.viewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                  );
                  let u = "",
                    M = o,
                    v = r || [];
                  this.widgetViewMapsInType.forEach((p) => {
                    if (void 0 !== y) {
                      const [I, T, k, ee, ie] = (0, c.BT)(
                        p.view,
                        {},
                        [],
                        [],
                        [],
                        {},
                        [],
                      );
                      v.push(...T);
                    }
                    (M = { ...M, ...o }),
                      (this.canvasKeysInType = y),
                      console.log("These are canvas keys", o, y, p.view);
                  }),
                    this.getViewData(u, M, v, i, s);
                }
                w &&
                  (console.log("Fetching generic view map"),
                  this.getGenericViewMap(g, s));
              }
              getGenericViewMap(e, t) {
                console.log("$getting generic view map", e),
                  this.commonService.getUserCredentials();
                let d = e;
                if (null != d) {
                  let l = [];
                  (0, c.aH)(this.widgetViewMaps, d.view.body, l),
                    (0, c.aH)(this.widgetViewMaps, d.view.header, l),
                    l.forEach((u) => {
                      let M = this.widgetViewMaps.find((v) => v._id == u);
                      this.widgetViewMapsInCommon.push(structuredClone(M));
                    }),
                    (this.genericViewMapId = d._id),
                    this.commonService.setCompleteViewMap(d),
                    (this.genericViewMap = structuredClone(d.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [g, w, a, o, r] = (0, c.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                  );
                  let m = "",
                    n = g,
                    y = w || [];
                  console.log("These are canvas keys", this.genericViewMap, r),
                    this.widgetViewMapsInCommon.forEach((u) => {
                      if (((this.getFieldViewIds = []), void 0 !== r)) {
                        const [M, v, p, I, T] = (0, c.BT)(
                          u.view,
                          {},
                          [],
                          [],
                          [],
                          {},
                          [],
                        );
                        y.push(...v);
                      }
                      (n = { ...n, ...g }),
                        (this.canvasKeysInCommon = r),
                        console.log("These are canvas keys", g, r, u.view);
                    }),
                    this.getViewData(m, n, y, !0, t);
                }
              }
              getViewData(e, t, i, s, d) {
                console.log("$getting generic view map", s, structuredClone(d));
                let l = (0, c.ZN)(t, "", [], e, "", "", "");
                const g = this.commonService.getUserCredentials(),
                  w = (0, c.p)(d?.readSource) ? 0 : d?.readSource,
                  a = {
                    orgs_id: g.orgId,
                    users_id: g.userId,
                    roles_id: g.roleId,
                    fields: { ...l, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: i,
                    conditionSource: `getSource eq ${w}`,
                    collection: this.collection,
                  };
                (this.isLoading = !0),
                  (this.isBodyLoading = !0),
                  this.backendService.readv4(a).subscribe(
                    (o) => {
                      if (
                        (console.log(
                          "!! result of getViewData()",
                          this.genericViewMap,
                          this.viewMap,
                          s,
                          o,
                          a,
                        ),
                        (this.isLoading = !1),
                        "addResource" === this.resourceId)
                      ) {
                        const r =
                          this.commonService.getselectElementForAddResource();
                        null != r &&
                          null ==
                            o.result.data[
                              `${this.collection.slice(0, -1)}types_id`
                            ] &&
                          (o.result.data[
                            `${this.collection.slice(0, -1)}types_id`
                          ] = r);
                      }
                      if (
                        (s
                          ? ((this.genericFields = o.result.fields),
                            (this.genericFieldViews = o.result.fieldView),
                            (this.genericdata = o.result.data || {}),
                            this.commonService.setViewInformation(
                              this.genericFields,
                              this.genericFieldViews,
                              this.genericdata,
                              !0,
                            ))
                          : ((this.fields = o.result.fields),
                            (this.fieldViews = o.result.fieldView),
                            (this.data = o.result.data || {}),
                            this.commonService.setViewInformation(
                              this.fields,
                              this.fieldViews,
                              this.data,
                              !1,
                            )),
                        s
                          ? (this.genericGridsterPolicy.header =
                              structuredClone(this.genericViewMap.header))
                          : (this.gridsterPolicy.header = structuredClone(
                              this.viewMap.header,
                            )),
                        s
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
                        s)
                      ) {
                        if ("addRecord" == this.resourceId) {
                          const r = this.commonService.getNavbarPolicy().body,
                            m = (0, c.ln)(r, this.navigationKey);
                          console.log(
                            "NAVIGATION KEY: ",
                            m,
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
                        console.log("$IS GENERIC ", s, this.viewMap),
                          this.makePolicy(),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          (this.isBodyLoading = !1),
                          this.commonService.setMagicModeLoaderListener(!1);
                      if (
                        (console.log("ADDINGAFECTE"),
                        (0, c.fV)(this.commonService),
                        s)
                      ) {
                        if (
                          (console.log("This is the generic"),
                          (this.widgetFieldsInCommon = o.result.fields.filter(
                            (n) => 109 == n.fType,
                          )),
                          (this.widgetCardFieldsInCommon =
                            o.result.fields.filter((n) => 15 == n.fType)),
                          console.log(
                            "$widget Fields ",
                            this.widgetFieldsInCommon,
                            this.widgetCardFieldsInCommon,
                          ),
                          void 0 !== this.canvasKeysInCommon &&
                            this.canvasKeysInCommon.length > 0)
                        ) {
                          let n = this.getCanvasChilds(
                            this.genericGridsterPolicy.body,
                            this.canvasKeysInCommon[0],
                          );
                          this.canvasKeysInCommon.forEach((u) => {
                            (this.widgetDataPerCanvasKeyInCommon[u] = {}),
                              (this.widgetDataPerCanvasKeyInCommon[u] =
                                o.result.data[u]);
                          }),
                            Object.keys(n || {}).forEach((u) => {
                              Object.keys(this.widgetViewMapsInCommon).forEach(
                                (v) => {
                                  this.widgetViewMapsInCommon[v]._id ==
                                    n[u].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[u] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[v],
                                      ));
                                },
                              );
                            });
                        }
                        let r = Object.keys(this.widgetsViewMapPerCardInCommon),
                          m = [];
                        o.result.fields.forEach((n) => {
                          "widgets" == n.dbConfig.source && m.push(n);
                        }),
                          r.forEach((n, y) => {
                            console.log(
                              "These are the widget card fields",
                              n,
                              this.widgetCardFieldsInCommon,
                            );
                            let M = this.widgetCardFieldsInCommon.filter(
                                (I) => I._id == n,
                              )[0].value,
                              v = this.widgetsViewMapPerCardInCommon[n],
                              p = o.result.data[
                                this.canvasKeysInCommon[0]
                              ].filter((I) => I._id == M)[0];
                            (this.widgetDataPerIdInCommon[n] = p),
                              console.log(
                                "These are the viewmaps",
                                o.result.fieldView,
                                m,
                                v.view.header,
                              ),
                              (0, c.BD)(
                                v.view.header,
                                structuredClone(m),
                                o.result.fieldView,
                                structuredClone(p),
                              ),
                              (0, c.BD)(
                                v.view.body,
                                structuredClone(m),
                                o.result.fieldView,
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
                          this.widgetReadInCommon(o.result.data);
                      } else {
                        if (
                          (console.log("This is the generic"),
                          (this.widgetFieldsInType = o.result.fields.filter(
                            (n) => 109 == n.fType,
                          )),
                          (this.widgetCardFieldsInType = o.result.fields.filter(
                            (n) => 15 == n.fType,
                          )),
                          console.log(
                            "$widget Fields ",
                            this.widgetFieldsInType,
                            this.widgetCardFieldsInType,
                          ),
                          this.canvasKeysInType &&
                            this.canvasKeysInType.length > 0)
                        ) {
                          let n = {};
                          for (let u of this.canvasKeysInType) {
                            console.log("These are the canvas keys in type", u);
                            let M = this.getCanvasChilds(
                              this.gridsterPolicy.body,
                              u,
                            );
                            n = { ...n, ...M };
                          }
                          console.log(
                            "These are the canvas keys in type",
                            n,
                            this.gridsterPolicy.body,
                          ),
                            Object.keys(n || {}).forEach((u) => {
                              Object.keys(this.widgetViewMapsInType).forEach(
                                (v) => {
                                  this.widgetViewMapsInType[v]._id ==
                                    n[u].viewMapId &&
                                    (this.widgetsViewMapPerCardInType[u] =
                                      structuredClone(
                                        this.widgetViewMapsInType[v],
                                      ));
                                },
                              );
                            }),
                            this.canvasKeysInType.forEach((u) => {
                              (this.widgetDataPerCanvasKeyInType[u] = {}),
                                (this.widgetDataPerCanvasKeyInType[u] =
                                  o.result.data[u]);
                            });
                        }
                        let r = Object.keys(this.widgetsViewMapPerCardInType),
                          m = [];
                        o.result.fields.forEach((n) => {
                          "widgets" == n.dbConfig.source && m.push(n);
                        }),
                          r.forEach((n, y) => {
                            let M = this.widgetCardFieldsInType.filter(
                              (I) => I._id == n,
                            )[0].value;
                            Array.isArray(M) && (M = M[0]);
                            let v = this.widgetsViewMapPerCardInType[n],
                              p = {};
                            this.canvasKeysInType.forEach((I) => {
                              o.result.data[I].forEach((k) => {
                                k._id == M &&
                                  ((p = structuredClone(k)),
                                  console.log(
                                    "These are the widget card fields",
                                    p,
                                  ));
                              });
                            }),
                              (this.widgetDataPerIdInType[n] =
                                structuredClone(p)),
                              console.log(
                                "These are the viewmaps",
                                o.result.fieldView,
                                m,
                                v.view.header,
                              ),
                              (0, c.BD)(
                                v.view.header,
                                structuredClone(m),
                                structuredClone(o.result.fieldView),
                                structuredClone(p),
                              ),
                              (0, c.BD)(
                                v.view.body,
                                structuredClone(m),
                                structuredClone(o.result.fieldView),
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
                          this.widgetReadInType(o.result.data);
                      }
                    },
                    (o) => {
                      console.log("!! error from read", o),
                        this.commonService.setMagicModeLoaderListener(!1),
                        (this.isBodyLoading = !1),
                        (this.isLoading = !1);
                    },
                  );
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((t) => {
                  let i = this.widgetsViewMapPerCardInType[t._id];
                  const [s, d, l, g, w] = (0, c.BT)(i.view, {}, []);
                  let a = Object.keys(s);
                  console.log("This is widget read in type"),
                    this.widgetFieldsInType.forEach((o) => {
                      if (a.includes(o.key)) {
                        console.log("This is the viewMap", o);
                        let r = t.value;
                        Array.isArray(r) && (r = r[0]);
                        let m = [];
                        this.canvasKeysInType.forEach((p) => {
                          e[p].forEach((T) => {
                            T._id == r && (m = T);
                          });
                        });
                        let n = m;
                        console.log("This is the value", n, r, m);
                        const y = this.commonService.getUserCredentials(),
                          u = {
                            orgs_id: y.orgId,
                            users_id: y.userId,
                            roles_id: y.roleId,
                            resourceId: n?._id,
                            fields: {},
                          };
                        u.fields[o.key] = 1;
                        let M = `[${n?.parameters?.map((p) => `'${p}'`).join(",")}]`,
                          v = `[${n?.resourceId.map((p) => `'${p}'`).join(",")}]`;
                        (u.fields.query = `parameters in ${M} and timeRange eq ${n?.timeRange} and resourceId in ${v} and source eq '${n?.source}' and mathOperation eq '${n?.mathOperation}'`),
                          console.log("Second Read Mock Payload", u, n),
                          this.backendService.readWidget(u).subscribe((p) => {
                            let I = n.options;
                            (I.series.data = p.body.result.data[o.key]),
                              (0, c.DG)(i.view.body, o.key, I),
                              (this.isBodyLoading = !1),
                              this.commonService.setWidgetDataListener(t._id),
                              console.log(
                                "This is output of mock second read",
                                p,
                                I,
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
                  this.widgetCardFieldsInCommon.forEach((t) => {
                    let i = this.widgetsViewMapPerCardInCommon[t._id];
                    const [s, d, l, g, w] = (0, c.BT)(i.view, {}, []);
                    let a = Object.keys(s);
                    this.widgetFieldsInCommon.forEach((o) => {
                      if (a.includes(o.key)) {
                        console.log("This is the viewMap", o);
                        let r = t.value,
                          m = [];
                        this.canvasKeysInCommon.forEach((p) => {
                          m = e[p].filter((I) => I._id == r);
                        });
                        let n = m[0];
                        console.log("This is the value", n, r, m);
                        const y = this.commonService.getUserCredentials(),
                          u = {
                            orgs_id: y.orgId,
                            users_id: y.userId,
                            roles_id: y.roleId,
                            resourceId: n?._id,
                            fields: {},
                          };
                        u.fields[o.key] = 1;
                        let M = `[${n?.parameters?.map((p) => `'${p}'`).join(",")}]`,
                          v = `[${n?.resourceId.map((p) => `'${p}'`).join(",")}]`;
                        (u.fields.query = `parameters in ${M} and timeRange eq ${n?.timeRange} and resourceId in ${v} and source eq '${n?.source}' and mathOperation eq '${n?.mathOperation}'`),
                          console.log("Second Read Mock Payload", u, n),
                          this.backendService.readWidget(u).subscribe((p) => {
                            let I = n.options;
                            (I.series.data = p.body.result.data[o.key]),
                              (0, c.DG)(i.view.body, o.key, I),
                              (this.isBodyLoading = !1),
                              this.commonService.setWidgetDataListener(t._id),
                              console.log(
                                "This is output of mock second read",
                                p,
                                I,
                              );
                          });
                      }
                    });
                  });
              }
              getCanvasChilds(e, t) {
                if (void 0 !== e)
                  for (let i in e) {
                    if (
                      e[i].key == t &&
                      !(0, c.p)(e[i].childs) &&
                      void 0 !== e[i].childs
                    )
                      return e[i].childs;
                    if (!(0, c.p)(e[i].childs) && void 0 !== e[i].childs) {
                      let s = this.getCanvasChilds(e[i].childs, t);
                      if (s) return s;
                    }
                  }
              }
              makePolicy() {
                (this.gridsterPolicy.header = structuredClone(
                  this.viewMap.header,
                )),
                  (0, c.BD)(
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
                    (0, c.BD)(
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
                const e = (0, c.qp)(this.gridsterPolicy.body, "1240", 26, []),
                  t = this.commonService.getMagicMode();
                e.forEach((i) => {
                  const s = (0, c.XK)(i[1240].childs, C.Fv, "1240", t),
                    d = Math.max(s.maxHeight[0], s.maxHeight[1]);
                  (i[1240].layout.rows = Math.ceil(1.5 * d) + 5),
                    console.log("This is the container object", i);
                });
              }
              returnChilds(e) {
                return Object.keys(e || {});
              }
              makeGenericPolicy() {
                (this.genericGridsterPolicy.header = structuredClone(
                  this.genericViewMap.header,
                )),
                  (0, c.BD)(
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
                  (0, c.BD)(
                    this.genericGridsterPolicy.body,
                    this.genericFields,
                    this.genericFieldViews,
                    this.genericdata,
                    0,
                    0,
                    0,
                    this.commonService,
                  );
                const e = (0, c.qp)(
                    this.genericGridsterPolicy.body,
                    "1240",
                    26,
                    [],
                  ),
                  t = this.commonService.getMagicMode();
                e.forEach((i) => {
                  const s = (0, c.XK)(i[1240].childs, C.Fv, "1240", t),
                    d = Math.max(s.maxHeight[0], s.maxHeight[1]);
                  (i[1240].layout.rows = Math.ceil(1.5 * d) + 3),
                    console.log("This is the container object", i),
                    (this.genericContainerHeight = 1.5 * d * 16 + 48);
                });
              }
              addRecord(e) {
                if ("addRecord" == this.resourceId) {
                  let t = {},
                    i = this.commonService.getGlobalFormValue();
                  console.log(
                    "Form value global add record ",
                    structuredClone(i),
                  );
                  const s = (0, c.zx)(i.oldValue, i.newValue, !1);
                  console.log(
                    "Form value global add record differing value ",
                    structuredClone(s),
                  );
                  let d = Object.keys(s),
                    l = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      d,
                    );
                  d.length > 0 &&
                    (l = l.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, d),
                    ));
                  let g = C.an;
                  console.log("Keys length ", d, "match fields ", l);
                  const w = Object.keys(s);
                  for (let a of w) {
                    console.log("Keys length in loop ", a);
                    const o = l.find((r) => r[a]);
                    if (
                      (console.log("Keys length Found field ", o),
                      o &&
                        ((g = (0, c.dl)(o[a], s, a, this.snackBar)),
                        g === C.an))
                    )
                      return;
                  }
                  if (g === C.MR) {
                    const a = this.commonService.getUserCredentials(),
                      o = {
                        orgs_id: a.orgId,
                        users_id: a.userId,
                        roles_id: a.roleId,
                        data: [s],
                        collection: this.collection,
                        viewMapId: this.genericViewMapId,
                        action: 1,
                      };
                    Object.keys(s).length > 0 &&
                      (console.log("updated data in global save", o),
                      (this.isBodyLoading = !0),
                      this.backendService.write(o).subscribe(
                        (r) => {
                          let m = !1;
                          if (
                            ((this.isBodyLoading = !1),
                            r.data.forEach((n) => {
                              n.status === E.WY &&
                                ((m = !0),
                                this.snackBar.openFromComponent(
                                  V.B,
                                  (0, c.Wq)([], n.message, "write"),
                                ));
                            }),
                            !m)
                          ) {
                            this.commonService.resetGlobalFormValue();
                            const n = this.activatedRoute.snapshot.queryParams;
                            this.route.navigate(["/list"], {
                              queryParams: {
                                collection: n.collection,
                                collectionId: n.collectionId,
                                tabId: n.tabId,
                              },
                            });
                          }
                        },
                        (r) => {
                          console.log("!! error from updateAPI", r),
                            (this.isBodyLoading = !1),
                            this.snackBar.openFromComponent(
                              V.B,
                              (0, c.Wq)([], r.error.message),
                            );
                        },
                      )),
                      console.log("Add Record has been called", t);
                  }
                } else this.globalSubmit(e);
              }
              addResource(e) {
                if ("addResource" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  console.log("Differing value is here form values ", i);
                  const s = (0, c.zx)(i.oldValue, i.newValue, !1);
                  let d = Object.keys(s),
                    l = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      d,
                    );
                  d.length > 0 &&
                    (l = l.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, d),
                    ));
                  let g = C.an;
                  const w = Object.keys(s);
                  for (let a of w) {
                    const o = l.find((r) => r[a]);
                    if (
                      (console.log("Keys length Found field ", o),
                      o &&
                        ((g = (0, c.dl)(o[a], s, a, this.snackBar)),
                        g === C.an))
                    )
                      return;
                  }
                  if (g === C.MR) {
                    (s[
                      this.collection.substring(0, this.collection.length - 1) +
                        "types_id"
                    ] = this.resourceType),
                      console.log("Differing value is here ", s);
                    const o = this.commonService.getUserCredentials(),
                      r = {
                        orgs_id: o.orgId,
                        users_id: o.userId,
                        roles_id: o.roleId,
                        data: [s],
                        collection: this.collection,
                        viewMapId: [this.genericViewMapId],
                        action: 1,
                        typeId: this.resourceType,
                      };
                    this.viewMapId && r.viewMapId.push(this.viewMapId),
                      Object.keys(s).length > 0 &&
                        (console.log("updated data in global save", r),
                        (this.isBodyLoading = !0),
                        this.backendService.write(r).subscribe(
                          (m) => {
                            let n = !1;
                            if (
                              ((this.isBodyLoading = !1),
                              m.data.forEach((y) => {
                                C.UP.includes(y.status) ||
                                  ((n = !0),
                                  this.snackBar.openFromComponent(
                                    V.B,
                                    (0, c.Wq)([], y.message, "write"),
                                  ));
                              }),
                              !n)
                            ) {
                              const y =
                                this.activatedRoute.snapshot.queryParams;
                              this.route.navigate(["/list"], {
                                queryParams: {
                                  collection: y.collection,
                                  collectionId: y.collectionId,
                                  tabId: y.tabId,
                                },
                              });
                            }
                          },
                          (m) => {
                            console.log("!! error from updateAPI", m),
                              (this.isBodyLoading = !1),
                              this.snackBar.openFromComponent(
                                V.B,
                                (0, c.Wq)([], m.error.message),
                              );
                          },
                        ));
                  }
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let t,
                    i,
                    s = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let l = (0, c.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== l && (t = l);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let l = (0, c.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== l && (i = l);
                  }
                  if (void 0 !== t && null == i) {
                    let l = [];
                    Object.keys(t.childs).forEach((w) => {
                      l.push(t.childs[w][1240].layout);
                    }),
                      (s = {
                        widgets: structuredClone(Object.values(t.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: t.key,
                          viewMapId: this.entireCommonViewMap._id,
                          viewMap: this.entireCommonViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: l,
                      });
                  } else if (null == t && void 0 !== i) {
                    let l = [];
                    Object.keys(i.childs).forEach((w) => {
                      l.push(i.childs[w][1240].layout);
                    }),
                      (s = {
                        widgets: structuredClone(Object.values(i.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: i.key,
                          viewMapId: this.entireTypeViewMap._id,
                          viewMap: this.entireTypeViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: l,
                      });
                  } else console.error("No Canvas Found");
                  this.dialog.open(_.I, {
                    height: "75vh",
                    width: "60vw",
                    data: s,
                  });
                }
              }
              globalFetch(e) {
                (this.isBodyLoading = !0),
                  this.processViewMapResponse(this.getViewMapResult, !1, !1, e);
              }
              globalSubmit(e) {
                const t = this.commonService.getGlobalFormValue(),
                  i = (0, c.zx)(t.oldValue, t.newValue);
                console.log(
                  "Global Submit has been called",
                  e,
                  t,
                  i,
                  this.resourceId,
                );
                let s = Object.keys(i),
                  d = this.findMatchingFields(
                    this.genericGridsterPolicy.body,
                    s,
                  );
                s.length > 0 &&
                  (d = d.concat(
                    this.findMatchingFields(this.gridsterPolicy.body, s),
                  )),
                  console.log("foundfields", d, s, this.genericGridsterPolicy);
                let l = C.MR;
                if (!this.isMagicModeEnabled) {
                  const w = Object.keys(i);
                  for (let a of w) {
                    const o = d.find((r) => r[a]);
                    if (
                      o &&
                      ((l = (0, c.dl)(o[a], i, a, this.snackBar)), l === C.an)
                    )
                      return;
                    console.log(a, i[a]);
                  }
                }
                if (0 == Object.keys(i).length)
                  return void this.snackBar.openFromComponent(V.B, {
                    duration: 2e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "No changes to save" },
                  });
                let g = {};
                if (
                  ((0, c.p)(e.partialEdit) || e.partialEdit
                    ? (g = i)
                    : (console.log("$partialEdit ", t, e.partialEdit),
                      (g = (0, c.cg)(t.oldValue, t.newValue))),
                  l === C.MR)
                ) {
                  const w = this.commonService.getUserCredentials();
                  i._id = this.resourceId;
                  let a = {
                    orgs_id: w.orgId,
                    users_id: w.userId,
                    roles_id: w.roleId,
                    data: [g],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId],
                    action: 1,
                  };
                  this.viewMapId && a.viewMapId.push(this.viewMapId),
                    console.log("updated data in global save", a),
                    (this.isBodyLoading = !0),
                    this.backendService.updateAPI(a).subscribe(
                      (o) => {
                        console.log("UPDATE API RESULTS ", o);
                        const r = (0, c.nO)(o.data[0].data);
                        (this.data = { ...this.data, ...r }),
                          (this.genericdata = { ...this.genericdata, ...r }),
                          console.log("$updated data ", this.data, r),
                          this.viewMap && this.makePolicy(),
                          this.makeGenericPolicy(),
                          this.commonService.resetGlobalFormValue(),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            V.B,
                            (0, c.Wq)(o.data, o.message),
                          );
                      },
                      (o) => {
                        console.log("!! error from updateAPI", o),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            V.B,
                            (0, c.Wq)([], ""),
                          );
                      },
                    );
                }
              }
              findMatchingFields(e, t) {
                let i = [];
                for (const s in e) {
                  const d = e[s];
                  let l;
                  if (
                    (console.log("currentfield", d, s),
                    d.key &&
                      ((l = t.indexOf(d.key)),
                      -1 !== l && (i.push({ [d.key]: d }), t.splice(l, 1))),
                    d.childs)
                  ) {
                    const g = this.findMatchingFields(d.childs, t);
                    i = i.concat(g);
                  }
                  if (0 === t.length) break;
                }
                return i;
              }
              deleteWidgetField(e) {
                const t = this.commonService.getUserCredentials(),
                  i = {
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
                    collection: "fields",
                    resourceIds: [e._id],
                  };
                (this.isBodyLoading = !0),
                  this.backendService.delete(i).subscribe(
                    (s) => {
                      console.log("!! response from delete", s),
                        this.deleteWidgetFieldView(e);
                    },
                    (s) => {
                      console.log("!! error from delete", s);
                    },
                  );
              }
              deleteWidgetFieldView(e) {
                const t = this.commonService.getUserCredentials();
                this.backendService
                  .delete({
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
                    collection: "fieldviews",
                    resourceIds: [e.fieldviews_id],
                  })
                  .subscribe(
                    (s) => {
                      console.log("!! response from delete", s),
                        this.removeWidgetFromViewMap(e);
                    },
                    (s) => {
                      console.log("!! error from delete", s);
                    },
                  );
              }
              removeWidgetFromViewMap(e) {
                let i,
                  t = !1;
                if (e.fieldviews_id) {
                  let s = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireCommonViewMap.view.body,
                      e.fieldviews_id,
                    ),
                    d = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireTypeViewMap.view.body,
                      e.fieldviews_id,
                    );
                  if (
                    (s && !d
                      ? ((t = (0, c.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireCommonViewMap))
                      : !s &&
                        d &&
                        ((t = (0, c.QM)(
                          this.entireTypeViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireTypeViewMap)),
                    t)
                  ) {
                    const l = this.commonService.getUserCredentials();
                    this.backendService
                      .updateAPI({
                        orgs_id: l.orgId,
                        users_id: l.userId,
                        roles_id: l.roleId,
                        data: [{ _id: i._id, view: i.view }],
                        action: 1,
                        collection: "viewmaps",
                      })
                      .subscribe(
                        (a) => {
                          console.log("!! response from updateAPI", a),
                            this.updateResource(e, i, s, d);
                        },
                        (a) => {
                          console.log("!! error from updateAPI", a);
                        },
                      );
                  }
                }
              }
              updateResource(e, t, i, s) {
                let g,
                  d = [],
                  l = [];
                i && !s
                  ? ((l = structuredClone(this.widgetCardFieldsInCommon)),
                    (g = this.widgetDataPerCanvasKeyInCommon))
                  : !i &&
                    s &&
                    ((l = structuredClone(this.widgetCardFieldsInType)),
                    (g = this.widgetDataPerCanvasKeyInType));
                let w = {};
                void 0 !== g[e.canvasId] &&
                  g[e.canvasId].forEach((r) => {
                    r._id !== e.resourceId && d.push(r._id);
                  }),
                  (w._id = this.resourceId),
                  (w[e.canvasId] = d);
                const a = this.commonService.getUserCredentials(),
                  o = {
                    orgs_id: a.orgId,
                    users_id: a.userId,
                    roles_id: a.roleId,
                    data: [w],
                    collection: this.collection,
                    viewMapId: t._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (o.typeId = this.viewMapType),
                  this.backendService.updateAPI(o).subscribe(
                    (r) => {
                      console.log("!! response from updateAPI", r),
                        (this.isBodyLoading = !1);
                    },
                    (r) => {
                      console.log("!! error from updateAPI", r);
                    },
                  );
              }
              checkIfFieldViewIsPresentInViewMap(e, t) {
                for (let i in e)
                  if (
                    e.hasOwnProperty(i) &&
                    (e[i].fieldviews_id === t ||
                      (e[i].childs &&
                        this.checkIfFieldViewIsPresentInViewMap(
                          e[i].childs,
                          t,
                        )))
                  )
                    return !0;
                return !1;
              }
              utcToEpoch(e) {
                const t = new Date(e);
                return Math.floor(t.getTime() / 1e3);
              }
              throwError(e) {
                this.snackBar.openFromComponent(V.B, (0, c.Wq)([], e));
              }
              isNumeric(e) {
                return /^\d+$/.test(e);
              }
              static #e = (this.ɵfac = function (t) {
                return new (t || f)(
                  h.Y36(B.v),
                  h.Y36(K.v),
                  h.Y36(D.F0),
                  h.Y36(D.gz),
                  h.Y36(O.ux),
                  h.Y36(L.uw),
                  h.Y36(R.$),
                );
              });
              static #i = (this.ɵcmp = h.Xpm({
                type: f,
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
                template: function (t, i) {
                  1 & t &&
                    (h.YNc(0, A, 1, 0, "app-breadcrumb", 0),
                    h.YNc(1, H, 5, 3, "div", 1),
                    h.YNc(2, U, 1, 0, "div", 2)),
                    2 & t &&
                      (h.Q6J("ngIf", !i.isMagicModeEnabled),
                      h.xp6(1),
                      h.Q6J("ngIf", !i.isBodyLoading),
                      h.xp6(1),
                      h.Q6J("ngIf", i.isBodyLoading));
                },
                dependencies: [F.O5, F.PC, x.q, G.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}',
                ],
              }));
            }
            return f;
          })(),
        },
      ];
      let Y = (() => {
        class f {
          static #e = (this.ɵfac = function (t) {
            return new (t || f)();
          });
          static #i = (this.ɵmod = h.oAB({ type: f }));
          static #t = (this.ɵinj = h.cJS({
            imports: [D.Bz.forChild(q), D.Bz],
          }));
        }
        return f;
      })();
      var z = b(6372),
        J = b(512);
      let Q = (() => {
        class f {
          static #e = (this.ɵfac = function (t) {
            return new (t || f)();
          });
          static #i = (this.ɵmod = h.oAB({ type: f }));
          static #t = (this.ɵinj = h.cJS({
            imports: [F.ez, Y, J.h, z.MainModule],
          }));
        }
        return f;
      })();
    },
  },
]);
