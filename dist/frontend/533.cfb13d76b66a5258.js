"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [533],
  {
    5533: (X, k, b) => {
      b.r(k), b.d(k, { DetailViewModule: () => Z });
      var F = b(1896),
        E = b(2181),
        B = b(8937),
        V = b(5500),
        C = b(6970),
        d = b(8612),
        O = b(268),
        h = b(5879),
        _ = b(7462),
        K = b(4658),
        G = b(2939),
        R = b(7700),
        L = b(5617),
        D = b(6814),
        A = b(796),
        x = b(5013);
      function W(f, T) {
        1 & f && h._UZ(0, "app-breadcrumb");
      }
      function $(f, T) {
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
      const j = function (f) {
        return { height: f, display: "block" };
      };
      function N(f, T) {
        if ((1 & f && h._UZ(0, "app-ui-builder", 10), 2 & f)) {
          const e = h.oxw(2);
          h.Q6J(
            "ngStyle",
            h.VKq(
              13,
              j,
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
      function H(f, T) {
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
      function U(f, T) {
        if (
          (1 & f &&
            (h.TgZ(0, "div", 3),
            h.YNc(1, $, 2, 7, "div", 4),
            h.TgZ(2, "div", 5),
            h.YNc(3, N, 1, 15, "app-ui-builder", 6),
            h.YNc(4, H, 1, 11, "app-ui-builder", 7),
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
      function q(f, T) {
        1 & f && h._UZ(0, "div", 12);
      }
      const Y = [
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
                  (this.otherViewMapsMappedAgainstFieldId = {}),
                  setTimeout(() => {
                    this.commonService.getDbConfig() &&
                      (this.collectionType =
                        this.commonService.getDbConfig().collectionType),
                      "workflows" == this.collection &&
                        (this.collectionType = !0);
                  }, 500),
                  this.route.url.includes("magic=true") &&
                    (this.isMagicModeEnabled = !0),
                  (this.pageListener = this.commonService
                    .getPageListener()
                    .pipe((0, E.h)((e) => 0 == e))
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
                          ((this.collectionType =
                            i[s].dbConfig?.collectionType),
                          "workflows" == this.collection &&
                            (this.collectionType = !0));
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
                console.log(
                  "Widgets viewmap per card in common while destroying detail view",
                  this.widgetsViewMapPerCardInCommon,
                ),
                  this.commonService.setOtherViewMaps({});
                for (let e in this.widgetsViewMapPerCardInCommon)
                  this.widgetsViewMapPerCardInCommon[e] = void 0;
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
                  this.commonService.resetGlobalFormValue(),
                  this.applyAffecteeSubscription &&
                    this.applyAffecteeSubscription.unsubscribe();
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
              constructor(e, t, i, s, n, c, g) {
                (this.backendService = e),
                  (this.commonService = t),
                  (this.route = i),
                  (this.activatedRoute = s),
                  (this.snackBar = n),
                  (this.dialog = c),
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
                  (this.otherViewMaps = []),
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
                    staticGrid: !1,
                    animate: !1,
                    handle: ".drag",
                    disableDrag: !1,
                    disableResize: !0,
                    cellHeight: 16,
                    margin: 0,
                    float: !1,
                    minRow: 10,
                    acceptWidgets: function (p) {
                      let r = p.getAttribute("id") || "0",
                        o = p.querySelector(".grid-stack-content");
                      return "components" == r && "1" == (o ? o.id : "");
                    },
                    draggable: { handle: ".drag", scroll: !0 },
                  }),
                  (this.gridstackBodyOptions = {
                    staticGrid: !1,
                    animate: !1,
                    handle: ".drag",
                    disableDrag: !1,
                    disableResize: !0,
                    cellHeight: 16,
                    margin: 0,
                    float: !1,
                    minRow: 10,
                    acceptWidgets: function (p) {
                      let r = p.getAttribute("id") || "0",
                        o = p.querySelector(".grid-stack-content");
                      return "components" == r && "1" == (o ? o.id : "");
                    },
                    draggable: { handle: ".drag", scroll: !0 },
                  }),
                  (this.otherViewMapsMappedAgainstFieldId = {}),
                  (this.widgetsViewMapPerCardInType = []),
                  (this.widgetDataPerIdInType = []),
                  (this.widgetDataPerIdInCommon = []),
                  (this.widgetCardFieldsInType = []),
                  (this.widgetsViewMapPerCardInCommon = []),
                  (this.widgetViewMapsInType = []),
                  (this.widgetViewMaps = []),
                  (this.viewMapDataArray = []),
                  (this.hardocdeLoader = !0),
                  (this.applyAffecteeSubscription = this.commonService
                    .getApplyAffectee()
                    .subscribe((p) => {
                      p &&
                        p.field &&
                        !this.isMagicModeEnabled &&
                        ((0, d.E0)(
                          p,
                          this.genericGridsterPolicy,
                          !0,
                          this.commonService,
                        ),
                        0 != Object.keys(this.gridsterPolicy).length &&
                          (0, d.E0)(
                            p,
                            this.gridsterPolicy,
                            !0,
                            this.commonService,
                          ));
                    }));
              }
              getViewMap(e, t, i, s) {
                const n = this.commonService.getUserCredentials();
                let c = {
                  orgs_id: n.orgId,
                  users_id: n.userId,
                  roles_id: n.roleId,
                  source: this.collectionId,
                  viewType: 2,
                };
                null == i && (c.resourceId = this.resourceId),
                  null != e && e.length > 0 && (c.type = e),
                  console.log("isMagicModeEnabled ", this.isMagicModeEnabled),
                  this.isMagicModeEnabled ||
                    ((this.isLoading = !0), (this.isBodyLoading = !0)),
                  (this.noViewMapFound = !1),
                  this.backendService.getViewMap(c).subscribe(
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
                let n;
                console.log("!! response from getViewMap", e),
                  (this.isLoading = !1),
                  null == this.viewMapTypes &&
                    (this.viewMapTypes.push([]), this.viewMapTypes.push([]));
                let c = 0,
                  g = {},
                  p = !1;
                if (
                  (e.result.viewmaps.forEach((r) => {
                    2 == r.viewType && (c += 1);
                  }),
                  console.log("Number of detail view map ", c),
                  (this.noViewMapFound =
                    !this.isMagicModeEnabled &&
                    "workflows" != this.collection &&
                    1 == c &&
                    null == t),
                  e.result.viewmaps.forEach((r) => {
                    console.log("$complete VIewmap ", r),
                      "00000000" !== r.vType &&
                      2 == r.viewType &&
                      null == r.resourceId
                        ? ((n = r),
                          (this.viewMapId = r._id),
                          (this.viewMapType = r.vType),
                          (this.entireTypeViewMap = structuredClone(r)),
                          (this.viewMapTypes[1] = { _id: r.vType }))
                        : "00000000" == r.vType &&
                            2 == r.viewType &&
                            (null == r.resourceId ||
                              (r.resourceId && "00000000" == r.resourceId))
                          ? (console.log("$complete VIewmap ", r),
                            (this.viewMapTypes[0] = { _id: "00000000" }),
                            (g = r),
                            (p = !0),
                            (this.entireCommonViewMap = structuredClone(r)))
                          : 4 == r.viewType
                            ? this.widgetViewMaps.push(structuredClone(r))
                            : 2 == r.viewType &&
                                r.resourceId &&
                                "00000000" != r.resourceId
                              ? ((n = r),
                                (this.viewMapId = r._id),
                                (this.entireTypeViewMap = structuredClone(r)),
                                (this.viewMapType = r.resourceId),
                                (this.viewMapTypes[1] = { _id: r.resourceId }))
                              : this.otherViewMaps.push(r);
                  }),
                  console.log("These are other viewMaps ", this.otherViewMaps),
                  null != n)
                ) {
                  if (this.widgetViewMaps.length > 0) {
                    let y = [];
                    (0, d.aH)(this.widgetViewMaps, n.view.body, y),
                      (0, d.aH)(this.widgetViewMaps, n.view.header, y),
                      y.forEach((m) => {
                        let M = this.widgetViewMaps.find((P) => P._id == m);
                        this.widgetViewMapsInType.push(structuredClone(M));
                      }),
                      this.widgetViewMapsInType.forEach((m) => {
                        if (void 0 !== a) {
                          const [M, P, S, ie, te] = (0, d.BT)(
                            m.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          I.push(...P);
                        }
                        (u = { ...u, ...r }), (this.canvasKeysInType = a);
                      });
                  }
                  console.log("$complete VIewmap ", n),
                    this.commonService.setCompleteViewMap(n),
                    (this.viewMap = structuredClone(n.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    );
                  const [r, o, l, w, a] = (0, d.BT)(
                    this.viewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                  );
                  let v = "",
                    u = r,
                    I = o || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, d.YW)(
                      n.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(v, u, I, i, s);
                }
                p &&
                  (console.log("Fetching generic view map"),
                  this.getGenericViewMap(g, s));
              }
              getGenericViewMap(e, t) {
                console.log("$getting generic view map", e),
                  this.commonService.getUserCredentials();
                let n = e;
                if (null != n) {
                  if (this.widgetViewMaps.length > 0) {
                    let v = [];
                    (0, d.aH)(this.widgetViewMaps, n.view.body, v),
                      (0, d.aH)(this.widgetViewMaps, n.view.header, v),
                      v.forEach((u) => {
                        let I = this.widgetViewMaps.find((y) => y._id == u);
                        I &&
                          this.widgetViewMapsInCommon.push(structuredClone(I));
                      }),
                      this.widgetViewMapsInCommon.forEach((u) => {
                        if (((this.getFieldViewIds = []), void 0 !== o)) {
                          const [I, y, m, M, P] = (0, d.BT)(
                            u.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          a.push(...y);
                        }
                        (w = { ...w, ...c }), (this.canvasKeysInCommon = o);
                      });
                  }
                  (this.genericViewMapId = n._id),
                    this.commonService.setCompleteViewMap(n),
                    (this.genericViewMap = structuredClone(n.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [c, g, p, r, o] = (0, d.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                  );
                  let l = "",
                    w = c,
                    a = g || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, d.YW)(
                      n.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(l, w, a, !0, t);
                }
              }
              getViewData(e, t, i, s, n) {
                console.log("$getting generic view map", s, structuredClone(n));
                let c = (0, d.ZN)(t, "", [], e, "", "", "");
                const g = this.commonService.getUserCredentials(),
                  p = (0, d.p)(n?.readSource) ? 0 : n?.readSource,
                  r = {
                    orgs_id: g.orgId,
                    users_id: g.userId,
                    roles_id: g.roleId,
                    fields: { ...c, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: i.filter((o) => null != o),
                    conditionSource: `getSource eq ${p}`,
                    collection: this.collection,
                  };
                this.isMagicModeEnabled ||
                  ((this.isLoading = !0), (this.isBodyLoading = !0)),
                  this.backendService.readv4(r).subscribe(
                    (o) => {
                      if (
                        (console.log(
                          "!! result of getViewData()",
                          this.genericViewMap,
                          this.viewMap,
                          s,
                          o,
                          r,
                        ),
                        (this.isLoading = !1),
                        "addResource" === this.resourceId)
                      ) {
                        const l =
                          this.commonService.getselectElementForAddResource();
                        null != l &&
                          null ==
                            o.result.data[
                              `${this.collection.slice(0, -1)}types_id`
                            ] &&
                          (o.result.data[
                            `${this.collection.slice(0, -1)}types_id`
                          ] = l);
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
                          const l = this.commonService.getNavbarPolicy().body,
                            w = (0, d.ln)(l, this.navigationKey);
                          console.log(
                            "NAVIGATION KEY: ",
                            w,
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
                        (0, d.fV)(this.commonService),
                        console.log(
                          "Detail view gridsterPolicy ",
                          this.gridsterPolicy,
                          " generic policy ",
                          this.genericGridsterPolicy,
                        ),
                        s)
                      ) {
                        if (
                          (console.log("This is the generic"),
                          (this.widgetFieldsInCommon = o.result.fields.filter(
                            (a) => 109 == a.fType,
                          )),
                          (this.widgetCardFieldsInCommon =
                            o.result.fields.filter((a) => 15 == a.fType)),
                          console.log(
                            "$widget Fields ",
                            this.widgetFieldsInCommon,
                            this.widgetCardFieldsInCommon,
                          ),
                          void 0 !== this.canvasKeysInCommon &&
                            this.canvasKeysInCommon.length > 0)
                        ) {
                          let a = this.getCanvasChilds(
                            this.genericGridsterPolicy.body,
                            this.canvasKeysInCommon[0],
                          );
                          this.canvasKeysInCommon.forEach((u) => {
                            (this.widgetDataPerCanvasKeyInCommon[u] = {}),
                              (this.widgetDataPerCanvasKeyInCommon[u] =
                                o.result.data[u]);
                          }),
                            Object.keys(a || {}).forEach((u) => {
                              Object.keys(this.widgetViewMapsInCommon).forEach(
                                (y) => {
                                  this.widgetViewMapsInCommon[y]._id ==
                                    a[u].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[u] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[y],
                                      ));
                                },
                              );
                            });
                        }
                        let l = Object.keys(this.widgetsViewMapPerCardInCommon),
                          w = [];
                        o.result.fields.forEach((a) => {
                          "widgets" == a.dbConfig.source && w.push(a);
                        }),
                          l.forEach((a, v) => {
                            console.log(
                              "These are the widget card fields",
                              a,
                              this.widgetCardFieldsInCommon,
                            );
                            let I = this.widgetCardFieldsInCommon.filter(
                                (M) => M._id == a,
                              )[0].value,
                              y = this.widgetsViewMapPerCardInCommon[a],
                              m = o.result.data[
                                this.canvasKeysInCommon[0]
                              ].filter((M) => M._id == I)[0];
                            (this.widgetDataPerIdInCommon[a] = m),
                              console.log(
                                "These are the viewmaps",
                                o.result.fieldView,
                                w,
                                y.view.header,
                              ),
                              (0, d.BD)(
                                y.view.header,
                                structuredClone(w),
                                o.result.fieldView,
                                structuredClone(m),
                              ),
                              (0, d.BD)(
                                y.view.body,
                                structuredClone(w),
                                o.result.fieldView,
                                m,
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
                          this.widgetReadInCommon(o.result.data);
                      } else {
                        if (
                          (console.log("This is the generic"),
                          (this.widgetFieldsInType = o.result.fields.filter(
                            (a) => 109 == a.fType,
                          )),
                          (this.widgetCardFieldsInType = o.result.fields.filter(
                            (a) => 15 == a.fType,
                          )),
                          console.log(
                            "$widget Fields ",
                            this.widgetFieldsInType,
                            this.widgetCardFieldsInType,
                          ),
                          this.canvasKeysInType &&
                            this.canvasKeysInType.length > 0)
                        ) {
                          let a = {};
                          for (let u of this.canvasKeysInType) {
                            console.log("These are the canvas keys in type", u);
                            let I = this.getCanvasChilds(
                              this.gridsterPolicy.body,
                              u,
                            );
                            a = { ...a, ...I };
                          }
                          console.log(
                            "These are the canvas keys in type",
                            a,
                            this.gridsterPolicy.body,
                          ),
                            Object.keys(a || {}).forEach((u) => {
                              Object.keys(this.widgetViewMapsInType).forEach(
                                (y) => {
                                  this.widgetViewMapsInType[y]._id ==
                                    a[u].viewMapId &&
                                    (this.widgetsViewMapPerCardInType[u] =
                                      structuredClone(
                                        this.widgetViewMapsInType[y],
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
                        let l = Object.keys(this.widgetsViewMapPerCardInType),
                          w = [];
                        o.result.fields.forEach((a) => {
                          "widgets" == a.dbConfig.source && w.push(a);
                        }),
                          l.forEach((a, v) => {
                            let I = this.widgetCardFieldsInType.filter(
                              (M) => M._id == a,
                            )[0].value;
                            Array.isArray(I) && (I = I[0]);
                            let y = this.widgetsViewMapPerCardInType[a],
                              m = {};
                            this.canvasKeysInType.forEach((M) => {
                              o.result.data[M].forEach((S) => {
                                S._id == I &&
                                  ((m = structuredClone(S)),
                                  console.log(
                                    "These are the widget card fields",
                                    m,
                                  ));
                              });
                            }),
                              (this.widgetDataPerIdInType[a] =
                                structuredClone(m)),
                              console.log(
                                "These are the viewmaps",
                                o.result.fieldView,
                                w,
                                y.view.header,
                              ),
                              (0, d.BD)(
                                y.view.header,
                                structuredClone(w),
                                structuredClone(o.result.fieldView),
                                structuredClone(m),
                              ),
                              (0, d.BD)(
                                y.view.body,
                                structuredClone(w),
                                structuredClone(o.result.fieldView),
                                structuredClone(m),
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
                  const [s, n, c, g, p] = (0, d.BT)(i.view, {}, []);
                  let r = Object.keys(s);
                  console.log("This is widget read in type"),
                    this.widgetFieldsInType.forEach((o) => {
                      if (r.includes(o.key)) {
                        console.log("This is the viewMap", o);
                        let l = t.value;
                        Array.isArray(l) && (l = l[0]);
                        let w = [];
                        this.canvasKeysInType.forEach((m) => {
                          e[m].forEach((P) => {
                            P._id == l && (w = P);
                          });
                        });
                        let a = w;
                        console.log("This is the value", a, l, w);
                        const v = this.commonService.getUserCredentials(),
                          u = {
                            orgs_id: v.orgId,
                            users_id: v.userId,
                            roles_id: v.roleId,
                            resourceId: a?._id,
                            fields: {},
                          };
                        u.fields[o.key] = 1;
                        let I = `[${a?.parameters?.map((m) => `'${m}'`).join(",")}]`,
                          y = `[${a?.resourceId.map((m) => `'${m}'`).join(",")}]`;
                        (u.fields.query = `parameters in ${I} and timeRange eq ${a?.timeRange} and resourceId in ${y} and source eq '${a?.source}' and mathOperation eq '${a?.mathOperation}'`),
                          console.log("Second Read Mock Payload", u, a),
                          this.backendService.readWidget(u).subscribe((m) => {
                            let M = a.options;
                            (M.series.data = m.body.result.data[o.key]),
                              (0, d.DG)(i.view.body, o.key, M),
                              (this.isBodyLoading = !1),
                              this.commonService.setWidgetDataListener(t._id),
                              console.log(
                                "This is output of mock second read",
                                m,
                                M,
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
                    const [s, n, c, g, p] = (0, d.BT)(i?.view, {}, []);
                    let r = Object.keys(s);
                    this.widgetFieldsInCommon.forEach((o) => {
                      if (r.includes(o.key)) {
                        console.log("This is the viewMap", o);
                        let l = t.value,
                          w = [];
                        this.canvasKeysInCommon.forEach((m) => {
                          w = e[m].filter((M) => M._id == l);
                        });
                        let a = w[0];
                        console.log("This is the value", a, l, w);
                        const v = this.commonService.getUserCredentials(),
                          u = {
                            orgs_id: v.orgId,
                            users_id: v.userId,
                            roles_id: v.roleId,
                            resourceId: a?._id,
                            fields: {},
                          };
                        u.fields[o.key] = 1;
                        let I = `[${a?.parameters?.map((m) => `'${m}'`).join(",")}]`,
                          y = `[${a?.resourceId.map((m) => `'${m}'`).join(",")}]`;
                        (u.fields.query = `parameters in ${I} and timeRange eq ${a?.timeRange} and resourceId in ${y} and source eq '${a?.source}' and mathOperation eq '${a?.mathOperation}'`),
                          console.log("Second Read Mock Payload", u, a),
                          this.backendService.readWidget(u).subscribe((m) => {
                            let M = a.options;
                            (M.series.data = m.body.result.data[o.key]),
                              (0, d.DG)(i.view.body, o.key, M),
                              (this.isBodyLoading = !1),
                              this.commonService.setWidgetDataListener(t._id),
                              console.log(
                                "This is output of mock second read",
                                m,
                                M,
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
                      !(0, d.p)(e[i].childs) &&
                      void 0 !== e[i].childs
                    )
                      return e[i].childs;
                    if (!(0, d.p)(e[i].childs) && void 0 !== e[i].childs) {
                      let s = this.getCanvasChilds(e[i].childs, t);
                      if (s) return s;
                    }
                  }
              }
              makePolicy() {
                (this.gridsterPolicy.header = structuredClone(
                  this.viewMap.header,
                )),
                  (0, d.BD)(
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
                    (0, d.BD)(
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
                const e = (0, d.qp)(this.gridsterPolicy.body, "1240", 26, []),
                  t = this.commonService.getMagicMode();
                e.forEach((i) => {
                  const s = (0, d.XK)(i[1240].childs, C.Fv, "1240", t),
                    n = Math.max(s.maxHeight[0], s.maxHeight[1]);
                  (i[1240].layout.rows = Math.ceil(1.5 * n) + 5),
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
                  (0, d.BD)(
                    this.genericGridsterPolicy.header,
                    this.genericFields,
                    this.genericFieldViews,
                    this.genericdata,
                    0,
                    0,
                    0,
                    this.commonService,
                  ),
                  ("addRecord" === this.resourceId ||
                    "addResource" === this.resourceId) &&
                    Object.keys(this.genericGridsterPolicy.header).forEach(
                      (i) => {
                        if (
                          this.genericGridsterPolicy.header[i] &&
                          "name" === this.genericGridsterPolicy.header[i].key
                        )
                          if ("addRecord" === this.resourceId)
                            (this.genericGridsterPolicy.header[i].fValue =
                              "Add Record"),
                              (this.genericGridsterPolicy.header[
                                i
                              ][1240].fValue = "Add Record");
                          else {
                            const s =
                              this.commonService.getselectElementForAddResource();
                            this.genericGridsterPolicy.header[i] &&
                              (this.genericGridsterPolicy.header[i].fValue =
                                `Add ${s?.name}`),
                              this.genericGridsterPolicy.header[i][1240] &&
                                (this.genericGridsterPolicy.header[
                                  i
                                ][1240].fValue = `Add ${s?.name}`);
                          }
                        else
                          this.genericGridsterPolicy.header[i] &&
                            "fetch" ===
                              this.genericGridsterPolicy.header[i].key &&
                            ("addRecord" === this.resourceId ||
                              "addResource" === this.resourceId) &&
                            (this.genericGridsterPolicy.header[i][1240] &&
                              ((this.genericGridsterPolicy.header[
                                i
                              ][1240].visible.isVisible = !1),
                              (this.genericGridsterPolicy.header[
                                i
                              ][1240].isVisible = !1)),
                            this.genericGridsterPolicy.header[i] &&
                              ((this.genericGridsterPolicy.header[
                                i
                              ].visible.isVisible = !1),
                              (this.genericGridsterPolicy.header[i].isVisible =
                                !1)));
                      },
                    ),
                  (this.genericGridsterPolicy.body = structuredClone(
                    this.genericViewMap.body,
                  )),
                  (0, d.BD)(
                    this.genericGridsterPolicy.body,
                    this.genericFields,
                    this.genericFieldViews,
                    this.genericdata,
                    0,
                    0,
                    0,
                    this.commonService,
                  );
                const e = (0, d.qp)(
                    this.genericGridsterPolicy.body,
                    "1240",
                    26,
                    [],
                  ),
                  t = this.commonService.getMagicMode();
                e.forEach((i) => {
                  const s = (0, d.XK)(i[1240].childs, C.Fv, "1240", t),
                    n = Math.max(s.maxHeight[0], s.maxHeight[1]);
                  (i[1240].layout.rows = Math.ceil(1.5 * n) + 3),
                    console.log("This is the container object", i),
                    (this.genericContainerHeight = 1.5 * n * 16 + 48);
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
                  const s = (0, d.zx)(i.oldValue, i.newValue, !1);
                  console.log(
                    "Form value global add record differing value ",
                    structuredClone(s),
                  );
                  let n = Object.keys(s),
                    c = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      n,
                    );
                  n.length > 0 &&
                    (c = c.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, n),
                    ));
                  let g = C.an;
                  console.log("Keys length ", n, "match fields ", c);
                  const p = Object.keys(s);
                  for (let r of p) {
                    console.log("Keys length in loop ", r);
                    const o = c.find((l) => l[r]);
                    if (
                      (console.log("Keys length Found field ", o),
                      o &&
                        ((g = (0, d.dl)(o[r], s, r, this.snackBar)),
                        g === C.an))
                    )
                      return;
                  }
                  if (g === C.MR) {
                    const r = this.commonService.getUserCredentials(),
                      o = {
                        orgs_id: r.orgId,
                        users_id: r.userId,
                        roles_id: r.roleId,
                        data: [s],
                        collection: this.collection,
                        viewMapId: this.genericViewMapId,
                        action: 1,
                      };
                    Object.keys(s).length > 0 &&
                      (console.log("updated data in global save", o),
                      (this.isBodyLoading = !0),
                      this.backendService.write(o).subscribe(
                        (l) => {
                          let w = !1;
                          if (
                            ((this.isBodyLoading = !1),
                            l.data.forEach((a) => {
                              a.status === O.WY &&
                                ((w = !0),
                                this.snackBar.openFromComponent(
                                  V.B,
                                  (0, d.Wq)([], a.message, "write"),
                                ));
                            }),
                            !w)
                          ) {
                            this.commonService.resetGlobalFormValue();
                            const a = this.activatedRoute.snapshot.queryParams;
                            this.route.navigate(["/list"], {
                              queryParams: {
                                collection: a.collection,
                                collectionId: a.collectionId,
                                tabId: a.tabId,
                              },
                            });
                          }
                        },
                        (l) => {
                          console.log("!! error from updateAPI", l),
                            (this.isBodyLoading = !1),
                            this.snackBar.openFromComponent(
                              V.B,
                              (0, d.Wq)([], l.error.message),
                            );
                        },
                      )),
                      console.log("Add Record has been called", t);
                  } else
                    this.snackBar.openFromComponent(
                      V.B,
                      (0, d.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addResource(e) {
                if ("addResource" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  console.log("Differing value is here form values ", i);
                  const s = (0, d.zx)(i.oldValue, i.newValue, !1);
                  let n = Object.keys(s),
                    c = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      n,
                    );
                  n.length > 0 &&
                    (c = c.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, n),
                    ));
                  let g = C.an;
                  const p = Object.keys(s);
                  for (let r of p) {
                    const o = c.find((l) => l[r]);
                    if (
                      (console.log("Keys length Found field ", o),
                      o &&
                        ((g = (0, d.dl)(o[r], s, r, this.snackBar)),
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
                      l = {
                        orgs_id: o.orgId,
                        users_id: o.userId,
                        roles_id: o.roleId,
                        data: [s],
                        collection: this.collection,
                        viewMapId: [this.genericViewMapId],
                        action: 1,
                        typeId: this.resourceType,
                      };
                    this.viewMapId && l.viewMapId.push(this.viewMapId),
                      Object.keys(s).length > 0 &&
                        (console.log("updated data in global save", l),
                        (this.isBodyLoading = !0),
                        this.backendService.write(l).subscribe(
                          (w) => {
                            let a = !1;
                            if (
                              ((this.isBodyLoading = !1),
                              w.data.forEach((v) => {
                                C.UP.includes(v.status) ||
                                  ((a = !0),
                                  this.snackBar.openFromComponent(
                                    V.B,
                                    (0, d.Wq)([], v.message, "write"),
                                  ));
                              }),
                              !a)
                            ) {
                              const v =
                                this.activatedRoute.snapshot.queryParams;
                              this.route.navigate(["/list"], {
                                queryParams: {
                                  collection: v.collection,
                                  collectionId: v.collectionId,
                                  tabId: v.tabId,
                                },
                              });
                            }
                          },
                          (w) => {
                            console.log("!! error from updateAPI", w),
                              (this.isBodyLoading = !1),
                              this.snackBar.openFromComponent(
                                V.B,
                                (0, d.Wq)([], w.error.message),
                              );
                          },
                        ));
                  } else
                    this.snackBar.openFromComponent(
                      V.B,
                      (0, d.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let t,
                    i,
                    s = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let c = (0, d.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== c && (t = c);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let c = (0, d.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== c && (i = c);
                  }
                  if (void 0 !== t && null == i) {
                    let c = [];
                    Object.keys(t.childs).forEach((p) => {
                      c.push(t.childs[p][1240].layout);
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
                        existingWidgetDimension: c,
                      });
                  } else if (null == t && void 0 !== i) {
                    let c = [];
                    Object.keys(i.childs).forEach((p) => {
                      c.push(i.childs[p][1240].layout);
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
                        existingWidgetDimension: c,
                      });
                  } else console.error("No Canvas Found");
                  this.dialog.open(B.I, {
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
                  i = (0, d.zx)(t.oldValue, t.newValue);
                console.log(
                  "Global Submit has been called",
                  e,
                  t,
                  i,
                  this.resourceId,
                );
                let s = Object.keys(i),
                  n = this.findMatchingFields(
                    this.genericGridsterPolicy.body,
                    s,
                  );
                s.length > 0 &&
                  (n = n.concat(
                    this.findMatchingFields(this.gridsterPolicy.body, s),
                  )),
                  console.log("foundfields", n, s, this.genericGridsterPolicy);
                let c = C.MR;
                if (!this.isMagicModeEnabled) {
                  const p = Object.keys(i);
                  for (let r of p) {
                    const o = n.find((l) => l[r]);
                    if (
                      o &&
                      ((c = (0, d.dl)(o[r], i, r, this.snackBar)), c === C.an)
                    )
                      return;
                    console.log(r, i[r]);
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
                  ((0, d.p)(e.partialEdit) || e.partialEdit
                    ? (g = i)
                    : (console.log("$partialEdit ", t, e.partialEdit),
                      (g = (0, d.cg)(t.oldValue, t.newValue))),
                  c === C.MR)
                ) {
                  const p = this.commonService.getUserCredentials();
                  i._id = this.resourceId;
                  let r = {
                    orgs_id: p.orgId,
                    users_id: p.userId,
                    roles_id: p.roleId,
                    data: [g],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId],
                    action: 1,
                  };
                  this.viewMapId && r.viewMapId.push(this.viewMapId),
                    console.log("updated data in global save", r),
                    (this.isBodyLoading = !0),
                    this.backendService.updateAPI(r).subscribe(
                      (o) => {
                        console.log("UPDATE API RESULTS ", o);
                        const l = (0, d.nO)(o.data[0].data);
                        (this.data = { ...this.data, ...l }),
                          (this.genericdata = { ...this.genericdata, ...l }),
                          console.log("$updated data ", this.data, l),
                          this.viewMap && this.makePolicy(),
                          this.makeGenericPolicy(),
                          this.commonService.resetGlobalFormValue(),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            V.B,
                            (0, d.Wq)(o.data, o.message),
                          );
                      },
                      (o) => {
                        console.log("!! error from updateAPI", o),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            V.B,
                            (0, d.Wq)([], ""),
                          );
                      },
                    );
                }
              }
              findMatchingFields(e, t) {
                let i = [];
                for (const s in e) {
                  const n = e[s];
                  let c;
                  if (
                    (console.log("currentfield", n, s),
                    n.key &&
                      ((c = t.indexOf(n.key)),
                      -1 !== c && (i.push({ [n.key]: n }), t.splice(c, 1))),
                    n.childs)
                  ) {
                    const g = this.findMatchingFields(n.childs, t);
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
                    n = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireTypeViewMap.view.body,
                      e.fieldviews_id,
                    );
                  if (
                    (s && !n
                      ? ((t = (0, d.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireCommonViewMap))
                      : !s &&
                        n &&
                        ((t = (0, d.QM)(
                          this.entireTypeViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireTypeViewMap)),
                    t)
                  ) {
                    const c = this.commonService.getUserCredentials();
                    this.backendService
                      .updateAPI({
                        orgs_id: c.orgId,
                        users_id: c.userId,
                        roles_id: c.roleId,
                        data: [{ _id: i._id, view: i.view }],
                        action: 1,
                        collection: "viewmaps",
                      })
                      .subscribe(
                        (r) => {
                          console.log("!! response from updateAPI", r),
                            this.updateResource(e, i, s, n);
                        },
                        (r) => {
                          console.log("!! error from updateAPI", r);
                        },
                      );
                  }
                }
              }
              updateResource(e, t, i, s) {
                let g,
                  n = [],
                  c = [];
                i && !s
                  ? ((c = structuredClone(this.widgetCardFieldsInCommon)),
                    (g = this.widgetDataPerCanvasKeyInCommon))
                  : !i &&
                    s &&
                    ((c = structuredClone(this.widgetCardFieldsInType)),
                    (g = this.widgetDataPerCanvasKeyInType));
                let p = {};
                void 0 !== g[e.canvasId] &&
                  g[e.canvasId].forEach((l) => {
                    l._id !== e.resourceId && n.push(l._id);
                  }),
                  (p._id = this.resourceId),
                  (p[e.canvasId] = n);
                const r = this.commonService.getUserCredentials(),
                  o = {
                    orgs_id: r.orgId,
                    users_id: r.userId,
                    roles_id: r.roleId,
                    data: [p],
                    collection: this.collection,
                    viewMapId: t._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (o.typeId = this.viewMapType),
                  this.backendService.updateAPI(o).subscribe(
                    (l) => {
                      console.log("!! response from updateAPI", l),
                        (this.isBodyLoading = !1);
                    },
                    (l) => {
                      console.log("!! error from updateAPI", l);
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
                this.snackBar.openFromComponent(V.B, (0, d.Wq)([], e));
              }
              isNumeric(e) {
                return /^\d+$/.test(e);
              }
              static #e = (this.ɵfac = function (t) {
                return new (t || f)(
                  h.Y36(_.v),
                  h.Y36(K.v),
                  h.Y36(F.F0),
                  h.Y36(F.gz),
                  h.Y36(G.ux),
                  h.Y36(R.uw),
                  h.Y36(L.$),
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
                    (h.YNc(0, W, 1, 0, "app-breadcrumb", 0),
                    h.YNc(1, U, 5, 3, "div", 1),
                    h.YNc(2, q, 1, 0, "div", 2)),
                    2 & t &&
                      (h.Q6J("ngIf", !i.isMagicModeEnabled),
                      h.xp6(1),
                      h.Q6J("ngIf", !i.isBodyLoading),
                      h.xp6(1),
                      h.Q6J("ngIf", i.isBodyLoading));
                },
                dependencies: [D.O5, D.PC, A.q, x.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}',
                ],
              }));
            }
            return f;
          })(),
        },
      ];
      let z = (() => {
        class f {
          static #e = (this.ɵfac = function (t) {
            return new (t || f)();
          });
          static #i = (this.ɵmod = h.oAB({ type: f }));
          static #t = (this.ɵinj = h.cJS({
            imports: [F.Bz.forChild(Y), F.Bz],
          }));
        }
        return f;
      })();
      var J = b(8228),
        Q = b(5253);
      let Z = (() => {
        class f {
          static #e = (this.ɵfac = function (t) {
            return new (t || f)();
          });
          static #i = (this.ɵmod = h.oAB({ type: f }));
          static #t = (this.ɵinj = h.cJS({
            imports: [D.ez, z, Q.h, J.MainModule],
          }));
        }
        return f;
      })();
    },
  },
]);
