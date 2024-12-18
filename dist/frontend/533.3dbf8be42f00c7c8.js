"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [533],
  {
    5533: (X, D, I) => {
      I.r(D), I.d(D, { DetailViewModule: () => Z });
      var k = I(1896),
        B = I(2181),
        O = I(8937),
        V = I(5500),
        C = I(6970),
        n = I(8612),
        _ = I(268),
        h = I(5879),
        E = I(7462),
        K = I(4658),
        G = I(2939),
        R = I(7700),
        L = I(5617),
        S = I(6814),
        x = I(796),
        A = I(5013);
      function W(f, T) {
        1 & f && h._UZ(0, "app-breadcrumb");
      }
      function j(f, T) {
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
      function H(f, T) {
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
      function q(f, T) {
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
      function N(f, T) {
        if (
          (1 & f &&
            (h.TgZ(0, "div", 3),
            h.YNc(1, j, 2, 7, "div", 4),
            h.TgZ(2, "div", 5),
            h.YNc(3, H, 1, 15, "app-ui-builder", 6),
            h.YNc(4, q, 1, 11, "app-ui-builder", 7),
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
      function U(f, T) {
        1 & f && h._UZ(0, "div", 12);
      }
      const Y = [
        {
          path: "",
          component: (() => {
            class f {
              sendMsg() {
                this.socketService.sendMessage(
                  this.resourceId,
                  this.resourceId,
                  this.socketConnected,
                );
              }
              ngOnInit() {
                (this.otherViewMapsMappedAgainstFieldId = {}),
                  setTimeout(() => {
                    this.commonService.getDbConfig() &&
                      (this.collectionType =
                        this.commonService.getDbConfig().collectionType),
                      "workflows" == this.collection &&
                        "addRecord" != this.resourceId &&
                        (this.collectionType = !0);
                  }, 500),
                  this.route.url.includes("magic=true") &&
                    (this.isMagicModeEnabled = !0),
                  (this.pageListener = this.commonService
                    .getPageListener()
                    .pipe((0, B.h)((e) => 0 == e))
                    .subscribe((e) => {
                      (this.viewMap =
                        this.commonService.getViewDetails().viewMap),
                        (this.viewMapId =
                          this.commonService.getViewDetails().viewMapId),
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
                    if (t && t.body) {
                      const i = t.body;
                      Object.keys(i).forEach((s) => {
                        i[s].key == this.navigationKey &&
                          ((this.collectionType =
                            i[s].dbConfig?.collectionType),
                          "workflows" == this.collection &&
                            "addRecord" != this.resourceId &&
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
                            JSON.stringify(this.viewMapDataArray) &&
                            (console.log("trigger getViewMap"),
                            (this.viewMapDataArray = t),
                            null == this.resourceId &&
                              (this.getViewMap(e[0]._id, !0),
                              void 0 !== e[1] && this.getViewMap(e[1]._id, !1),
                              1 == e.length &&
                                "workflows" != this.collection &&
                                (this.noViewMapFound = !0)));
                      }
                    })),
                  (this.magicListener = this.commonService
                    .getMagicModeToggle()
                    .subscribe((e) => {
                      "boolean" == typeof e.isMagicEnabled &&
                        (this.isMagicModeEnabled = e.isMagicEnabled);
                    }));
              }
              ngOnDestroy() {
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
                  this.getTriggerGetViewMapSubscription &&
                    (this.getTriggerGetViewMapSubscription.unsubscribe(),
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
              constructor(e, t, i, s, d, c, g) {
                (this.backendService = e),
                  (this.commonService = t),
                  (this.route = i),
                  (this.activatedRoute = s),
                  (this.snackBar = d),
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
                    acceptWidgets: function (u) {
                      let r = u.getAttribute("id") || "0",
                        o = u.querySelector(".grid-stack-content");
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
                    acceptWidgets: function (u) {
                      let r = u.getAttribute("id") || "0",
                        o = u.querySelector(".grid-stack-content");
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
                    .subscribe((u) => {
                      u &&
                        u.field &&
                        ((0, n.E0)(
                          u,
                          this.genericGridsterPolicy,
                          !0,
                          this.commonService,
                        ),
                        0 != Object.keys(this.gridsterPolicy).length &&
                          (0, n.E0)(
                            u,
                            this.gridsterPolicy,
                            !0,
                            this.commonService,
                          ));
                    }));
              }
              getViewMap(e, t, i, s) {
                const d = this.commonService.getUserCredentials();
                let c = {
                  orgs_id: d.orgId,
                  users_id: d.userId,
                  roles_id: d.roleId,
                  source: this.collectionId,
                  viewType: 2,
                };
                (null == i ||
                  ("workflows" == this.collection &&
                    "addRecord" != this.resourceId)) &&
                  (c.resourceId = this.resourceId),
                  null != e &&
                    e.length > 0 &&
                    "workflows" != this.collection &&
                    (c.type = e),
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
                      (this.isLoading = !1),
                        (this.isBodyLoading = !1),
                        (this.noViewMapFound = !0);
                    },
                  );
              }
              processViewMapResponse(e, t, i, s) {
                let d;
                (this.isLoading = !1),
                  null == this.viewMapTypes &&
                    (this.viewMapTypes.push([]), this.viewMapTypes.push([]));
                let c = 0,
                  g = {},
                  u = !1;
                if (
                  (e.result.viewmaps.forEach((r) => {
                    2 == r.viewType && (c += 1);
                  }),
                  (this.noViewMapFound =
                    !this.isMagicModeEnabled &&
                    "workflows" != this.collection &&
                    1 == c &&
                    null == t),
                  e.result.viewmaps.forEach((r) => {
                    "00000000" !== r.vType &&
                    2 == r.viewType &&
                    null == r.resourceId
                      ? ((d = r),
                        (this.viewMapId = r._id),
                        (this.viewMapType = r.vType),
                        (this.entireTypeViewMap = structuredClone(r)),
                        (this.viewMapTypes[1] = { _id: r.vType }))
                      : "00000000" == r.vType &&
                          2 == r.viewType &&
                          (null == r.resourceId ||
                            (r.resourceId && "00000000" == r.resourceId))
                        ? ((this.viewMapTypes[0] = { _id: "00000000" }),
                          (g = r),
                          (u = !0),
                          (this.entireCommonViewMap = structuredClone(r)))
                        : 4 == r.viewType
                          ? this.widgetViewMaps.push(structuredClone(r))
                          : 2 == r.viewType &&
                              r.resourceId &&
                              "00000000" != r.resourceId
                            ? ((d = r),
                              (this.viewMapId = r._id),
                              (this.entireTypeViewMap = structuredClone(r)),
                              (this.viewMapType = r.resourceId),
                              (this.viewMapTypes[1] = { _id: r.resourceId }))
                            : this.otherViewMaps.push(r);
                  }),
                  null != d)
                ) {
                  if (this.widgetViewMaps.length > 0) {
                    let v = [];
                    (0, n.aH)(this.widgetViewMaps, d.view.body, v),
                      (0, n.aH)(this.widgetViewMaps, d.view.header, v),
                      v.forEach((w) => {
                        let b = this.widgetViewMaps.find((P) => P._id == w);
                        this.widgetViewMapsInType.push(structuredClone(b));
                      }),
                      this.widgetViewMapsInType.forEach((w) => {
                        if (void 0 !== a) {
                          const [b, P, F, ie, te] = (0, n.BT)(
                            w.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          M.push(...P);
                        }
                        (p = { ...p, ...r }), (this.canvasKeysInType = a);
                      });
                  }
                  this.commonService.setCompleteViewMap(d),
                    (this.viewMap = structuredClone(d.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    );
                  const [r, o, l, y, a] = (0, n.BT)(
                    this.viewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                  );
                  let m = "",
                    p = r,
                    M = o || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, n.YW)(
                      d.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(m, p, M, i, s);
                }
                u && this.getGenericViewMap(g, s);
              }
              getGenericViewMap(e, t) {
                this.commonService.getUserCredentials();
                let d = e;
                if (null != d) {
                  if (this.widgetViewMaps.length > 0) {
                    let m = [];
                    (0, n.aH)(this.widgetViewMaps, d.view.body, m),
                      (0, n.aH)(this.widgetViewMaps, d.view.header, m),
                      m.forEach((p) => {
                        let M = this.widgetViewMaps.find((v) => v._id == p);
                        M &&
                          this.widgetViewMapsInCommon.push(structuredClone(M));
                      }),
                      this.widgetViewMapsInCommon.forEach((p) => {
                        if (((this.getFieldViewIds = []), void 0 !== o)) {
                          const [M, v, w, b, P] = (0, n.BT)(
                            p.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          a.push(...v);
                        }
                        (y = { ...y, ...c }), (this.canvasKeysInCommon = o);
                      });
                  }
                  (this.genericViewMapId = d._id),
                    this.commonService.setCompleteViewMap(d),
                    (this.genericViewMap = structuredClone(d.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [c, g, u, r, o] = (0, n.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                  );
                  let l = "",
                    y = c,
                    a = g || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, n.YW)(
                      d.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(l, y, a, !0, t);
                }
              }
              getViewData(e, t, i, s, d) {
                let c = (0, n.ZN)(t, "", [], e, "", "", "");
                const g = this.commonService.getUserCredentials(),
                  u = (0, n.p)(d?.readSource) ? 0 : d?.readSource,
                  r = {
                    orgs_id: g.orgId,
                    users_id: g.userId,
                    roles_id: g.roleId,
                    fields: { ...c, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: i.filter((o) => null != o),
                    conditionSource: `getSource eq ${u}`,
                    collection: this.collection,
                  };
                this.isMagicModeEnabled ||
                  ((this.isLoading = !0), (this.isBodyLoading = !0)),
                  this.backendService.readv4(r).subscribe(
                    (o) => {
                      if (
                        ((this.isLoading = !1),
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
                        s)
                      ) {
                        if ("addRecord" == this.resourceId) {
                          const l = this.commonService.getNavbarPolicy().body;
                          (0, n.ln)(l, this.navigationKey);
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
                        this.makePolicy(),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          (this.isBodyLoading = !1),
                          this.commonService.setMagicModeLoaderListener(!1);
                      if (((0, n.fV)(this.commonService), s)) {
                        if (
                          ((this.widgetFieldsInCommon = o.result.fields.filter(
                            (a) => 109 == a.fType,
                          )),
                          (this.widgetCardFieldsInCommon =
                            o.result.fields.filter((a) => 15 == a.fType)),
                          void 0 !== this.canvasKeysInCommon &&
                            this.canvasKeysInCommon.length > 0)
                        ) {
                          let a = this.getCanvasChilds(
                            this.genericGridsterPolicy.body,
                            this.canvasKeysInCommon[0],
                          );
                          this.canvasKeysInCommon.forEach((p) => {
                            (this.widgetDataPerCanvasKeyInCommon[p] = {}),
                              (this.widgetDataPerCanvasKeyInCommon[p] =
                                o.result.data[p]);
                          }),
                            Object.keys(a || {}).forEach((p) => {
                              Object.keys(this.widgetViewMapsInCommon).forEach(
                                (v) => {
                                  this.widgetViewMapsInCommon[v]._id ==
                                    a[p].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[p] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[v],
                                      ));
                                },
                              );
                            });
                        }
                        let l = Object.keys(this.widgetsViewMapPerCardInCommon),
                          y = [];
                        o.result.fields.forEach((a) => {
                          "widgets" == a.dbConfig.source && y.push(a);
                        }),
                          l.forEach((a, m) => {
                            let M = this.widgetCardFieldsInCommon.filter(
                                (b) => b._id == a,
                              )[0].value,
                              v = this.widgetsViewMapPerCardInCommon[a],
                              w = o.result.data[
                                this.canvasKeysInCommon[0]
                              ].filter((b) => b._id == M)[0];
                            (this.widgetDataPerIdInCommon[a] = w),
                              (0, n.BD)(
                                v.view.header,
                                structuredClone(y),
                                o.result.fieldView,
                                structuredClone(w),
                              ),
                              (0, n.BD)(
                                v.view.body,
                                structuredClone(y),
                                o.result.fieldView,
                                w,
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInCommon,
                          ),
                          this.widgetReadInCommon(o.result.data);
                      } else {
                        if (
                          ((this.widgetFieldsInType = o.result.fields.filter(
                            (a) => 109 == a.fType,
                          )),
                          (this.widgetCardFieldsInType = o.result.fields.filter(
                            (a) => 15 == a.fType,
                          )),
                          this.canvasKeysInType &&
                            this.canvasKeysInType.length > 0)
                        ) {
                          let a = {};
                          for (let p of this.canvasKeysInType) {
                            let M = this.getCanvasChilds(
                              this.gridsterPolicy.body,
                              p,
                            );
                            a = { ...a, ...M };
                          }
                          Object.keys(a || {}).forEach((p) => {
                            Object.keys(this.widgetViewMapsInType).forEach(
                              (v) => {
                                this.widgetViewMapsInType[v]._id ==
                                  a[p].viewMapId &&
                                  (this.widgetsViewMapPerCardInType[p] =
                                    structuredClone(
                                      this.widgetViewMapsInType[v],
                                    ));
                              },
                            );
                          }),
                            this.canvasKeysInType.forEach((p) => {
                              (this.widgetDataPerCanvasKeyInType[p] = {}),
                                (this.widgetDataPerCanvasKeyInType[p] =
                                  o.result.data[p]);
                            });
                        }
                        let l = Object.keys(this.widgetsViewMapPerCardInType),
                          y = [];
                        o.result.fields.forEach((a) => {
                          "widgets" == a.dbConfig.source && y.push(a);
                        }),
                          l.forEach((a, m) => {
                            let M = this.widgetCardFieldsInType.filter(
                              (b) => b._id == a,
                            )[0].value;
                            Array.isArray(M) && (M = M[0]);
                            let v = this.widgetsViewMapPerCardInType[a],
                              w = {};
                            this.canvasKeysInType.forEach((b) => {
                              o.result.data[b].forEach((F) => {
                                F._id == M && (w = structuredClone(F));
                              });
                            }),
                              (this.widgetDataPerIdInType[a] =
                                structuredClone(w)),
                              (0, n.BD)(
                                v.view.header,
                                structuredClone(y),
                                structuredClone(o.result.fieldView),
                                structuredClone(w),
                              ),
                              (0, n.BD)(
                                v.view.body,
                                structuredClone(y),
                                structuredClone(o.result.fieldView),
                                structuredClone(w),
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInType,
                          ),
                          this.widgetReadInType(o.result.data);
                      }
                    },
                    (o) => {
                      console.log("!! error from read"),
                        this.commonService.setMagicModeLoaderListener(!1),
                        (this.isBodyLoading = !1),
                        (this.isLoading = !1);
                    },
                  );
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((t) => {
                  let i = this.widgetsViewMapPerCardInType[t._id];
                  const [s, d, c, g, u] = (0, n.BT)(i.view, {}, []);
                  let r = Object.keys(s);
                  this.widgetFieldsInType.forEach((o) => {
                    if (r.includes(o.key)) {
                      let l = t.value;
                      Array.isArray(l) && (l = l[0]);
                      let y = [];
                      this.canvasKeysInType.forEach((w) => {
                        e[w].forEach((P) => {
                          P._id == l && (y = P);
                        });
                      });
                      let a = y;
                      const m = this.commonService.getUserCredentials(),
                        p = {
                          orgs_id: m.orgId,
                          users_id: m.userId,
                          roles_id: m.roleId,
                          resourceId: a?._id,
                          fields: {},
                        };
                      p.fields[o.key] = 1;
                      let M = `[${a?.parameters?.map((w) => `'${w}'`).join(",")}]`,
                        v = `[${a?.resourceId.map((w) => `'${w}'`).join(",")}]`;
                      (p.fields.query = `parameters in ${M} and timeRange eq ${a?.timeRange} and resourceId in ${v} and source eq '${a?.source}' and mathOperation eq '${a?.mathOperation}'`),
                        this.backendService.readWidget(p).subscribe((w) => {
                          let b = a.options;
                          (b.series.data = w.body.result.data[o.key]),
                            (0, n.DG)(i.view.body, o.key, b),
                            (this.isBodyLoading = !1),
                            this.commonService.setWidgetDataListener(t._id);
                        });
                    }
                  });
                });
              }
              widgetReadInCommon(e) {
                this.widgetCardFieldsInCommon.forEach((t) => {
                  let i = this.widgetsViewMapPerCardInCommon[t._id];
                  const [s, d, c, g, u] = (0, n.BT)(i?.view, {}, []);
                  let r = Object.keys(s);
                  this.widgetFieldsInCommon.forEach((o) => {
                    if (r.includes(o.key)) {
                      console.log("This is the viewMap");
                      let l = t.value,
                        y = [];
                      this.canvasKeysInCommon.forEach((w) => {
                        y = e[w].filter((b) => b._id == l);
                      });
                      let a = y[0];
                      const m = this.commonService.getUserCredentials(),
                        p = {
                          orgs_id: m.orgId,
                          users_id: m.userId,
                          roles_id: m.roleId,
                          resourceId: a?._id,
                          fields: {},
                        };
                      p.fields[o.key] = 1;
                      let M = `[${a?.parameters?.map((w) => `'${w}'`).join(",")}]`,
                        v = `[${a?.resourceId.map((w) => `'${w}'`).join(",")}]`;
                      (p.fields.query = `parameters in ${M} and timeRange eq ${a?.timeRange} and resourceId in ${v} and source eq '${a?.source}' and mathOperation eq '${a?.mathOperation}'`),
                        this.backendService.readWidget(p).subscribe((w) => {
                          let b = a.options;
                          (b.series.data = w.body.result.data[o.key]),
                            (0, n.DG)(i.view.body, o.key, b),
                            (this.isBodyLoading = !1),
                            this.commonService.setWidgetDataListener(t._id);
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
                      !(0, n.p)(e[i].childs) &&
                      void 0 !== e[i].childs
                    )
                      return e[i].childs;
                    if (!(0, n.p)(e[i].childs) && void 0 !== e[i].childs) {
                      let s = this.getCanvasChilds(e[i].childs, t);
                      if (s) return s;
                    }
                  }
              }
              makePolicy() {
                (this.gridsterPolicy.header = structuredClone(
                  this.viewMap.header,
                )),
                  (0, n.BD)(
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
                    (0, n.BD)(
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
                const e = (0, n.qp)(this.gridsterPolicy.body, "1240", 26, []),
                  t = this.commonService.getMagicMode();
                e.forEach((i) => {
                  const s = (0, n.XK)(i[1240].childs, C.Fv, "1240", t),
                    d = Math.max(s.maxHeight[0], s.maxHeight[1]);
                  i[1240].layout.rows = Math.ceil(1.5 * d) + 5;
                });
              }
              returnChilds(e) {
                return Object.keys(e || {});
              }
              makeGenericPolicy() {
                (this.genericGridsterPolicy.header = structuredClone(
                  this.genericViewMap.header,
                )),
                  (0, n.BD)(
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
                  (0, n.BD)(
                    this.genericGridsterPolicy.body,
                    this.genericFields,
                    this.genericFieldViews,
                    this.genericdata,
                    0,
                    0,
                    0,
                    this.commonService,
                  );
                const e = (0, n.qp)(
                    this.genericGridsterPolicy.body,
                    "1240",
                    26,
                    [],
                  ),
                  t = this.commonService.getMagicMode();
                e.forEach((i) => {
                  const s = (0, n.XK)(i[1240].childs, C.Fv, "1240", t),
                    d = Math.max(s.maxHeight[0], s.maxHeight[1]);
                  (i[1240].layout.rows = Math.ceil(1.5 * d) + 3),
                    (this.genericContainerHeight = 1.5 * d * 16 + 48);
                });
              }
              addRecord(e) {
                if ("addRecord" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  const s = (0, n.zx)(i.oldValue, i.newValue, !1);
                  let d = Object.keys(s),
                    c = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      d,
                    );
                  d.length > 0 &&
                    (c = c.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, d),
                    ));
                  let g = C.an;
                  const u = Object.keys(s);
                  for (let r of u) {
                    const o = c.find((l) => l[r]);
                    if (
                      o &&
                      ((g = (0, n.dl)(o[r], s, r, this.snackBar)), g === C.an)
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
                      ((this.isBodyLoading = !0),
                      this.backendService.write(o).subscribe(
                        (l) => {
                          let y = !1;
                          if (
                            ((this.isBodyLoading = !1),
                            l.data.forEach((a) => {
                              a.status === _.WY &&
                                ((y = !0),
                                this.snackBar.openFromComponent(
                                  V.B,
                                  (0, n.Wq)([], a.message, "write"),
                                ));
                            }),
                            !y)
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
                          (this.isBodyLoading = !1),
                            this.snackBar.openFromComponent(
                              V.B,
                              (0, n.Wq)([], l.error.message),
                            );
                        },
                      )),
                      console.log("Add Record has been called");
                  } else
                    this.snackBar.openFromComponent(
                      V.B,
                      (0, n.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addResource(e) {
                if ("addResource" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  const s = (0, n.zx)(i.oldValue, i.newValue, !1);
                  let d = Object.keys(s),
                    c = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      d,
                    );
                  d.length > 0 &&
                    (c = c.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, d),
                    ));
                  let g = C.an;
                  const u = Object.keys(s);
                  for (let r of u) {
                    const o = c.find((l) => l[r]);
                    if (
                      o &&
                      ((g = (0, n.dl)(o[r], s, r, this.snackBar)), g === C.an)
                    )
                      return;
                  }
                  if (g === C.MR) {
                    s[
                      this.collection.substring(0, this.collection.length - 1) +
                        "types_id"
                    ] = this.resourceType;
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
                          (y) => {
                            let a = !1;
                            if (
                              ((this.isBodyLoading = !1),
                              y.data.forEach((m) => {
                                C.UP.includes(m.status) ||
                                  ((a = !0),
                                  this.snackBar.openFromComponent(
                                    V.B,
                                    (0, n.Wq)([], m.message, "write"),
                                  ));
                              }),
                              !a)
                            ) {
                              const m =
                                this.activatedRoute.snapshot.queryParams;
                              this.route.navigate(["/list"], {
                                queryParams: {
                                  collection: m.collection,
                                  collectionId: m.collectionId,
                                  tabId: m.tabId,
                                },
                              });
                            }
                          },
                          (y) => {
                            console.log("!! error from updateAPI"),
                              (this.isBodyLoading = !1),
                              this.snackBar.openFromComponent(
                                V.B,
                                (0, n.Wq)([], y.error.message),
                              );
                          },
                        ));
                  } else
                    this.snackBar.openFromComponent(
                      V.B,
                      (0, n.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let t,
                    i,
                    s = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let c = (0, n.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== c && (t = c);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let c = (0, n.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== c && (i = c);
                  }
                  if (void 0 !== t && null == i) {
                    let c = [];
                    Object.keys(t.childs).forEach((u) => {
                      c.push(t.childs[u][1240].layout);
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
                    Object.keys(i.childs).forEach((u) => {
                      c.push(i.childs[u][1240].layout);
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
                  this.dialog.open(O.I, {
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
                  i = (0, n.zx)(t.oldValue, t.newValue);
                console.log("Global Submit has been called");
                let s = Object.keys(i),
                  d = this.findMatchingFields(
                    this.genericGridsterPolicy.body,
                    s,
                  );
                s.length > 0 &&
                  (d = d.concat(
                    this.findMatchingFields(this.gridsterPolicy.body, s),
                  ));
                let c = C.MR;
                if (!this.isMagicModeEnabled) {
                  const u = Object.keys(i);
                  for (let r of u) {
                    const o = d.find((l) => l[r]);
                    if (
                      o &&
                      ((c = (0, n.dl)(o[r], i, r, this.snackBar)), c === C.an)
                    )
                      return;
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
                  ((g =
                    (0, n.p)(e.partialEdit) || e.partialEdit
                      ? i
                      : (0, n.cg)(t.oldValue, t.newValue)),
                  c === C.MR)
                ) {
                  const u = this.commonService.getUserCredentials();
                  i._id = this.resourceId;
                  let r = {
                    orgs_id: u.orgId,
                    users_id: u.userId,
                    roles_id: u.roleId,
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
                        const l = (0, n.nO)(o.data[0].data);
                        (this.data = { ...this.data, ...l }),
                          (this.genericdata = { ...this.genericdata, ...l }),
                          this.viewMap && this.makePolicy(),
                          this.makeGenericPolicy(),
                          this.commonService.resetGlobalFormValue(),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            V.B,
                            (0, n.Wq)(o.data, o.message),
                          );
                      },
                      (o) => {
                        console.log("!! error from updateAPI"),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            V.B,
                            (0, n.Wq)([], ""),
                          );
                      },
                    );
                }
              }
              findMatchingFields(e, t) {
                let i = [];
                for (const s in e) {
                  const d = e[s];
                  let c;
                  if (
                    (d.key &&
                      ((c = t.indexOf(d.key)),
                      -1 !== c && (i.push({ [d.key]: d }), t.splice(c, 1))),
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
                      console.log("!! response from delete"),
                        this.deleteWidgetFieldView(e);
                    },
                    (s) => {
                      console.log("!! error from delete");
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
                      this.removeWidgetFromViewMap(e);
                    },
                    (s) => {},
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
                      ? ((t = (0, n.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireCommonViewMap))
                      : !s &&
                        d &&
                        ((t = (0, n.QM)(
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
                          this.updateResource(e, i, s, d);
                        },
                        (r) => {},
                      );
                  }
                }
              }
              updateResource(e, t, i, s) {
                let g,
                  d = [],
                  c = [];
                i && !s
                  ? ((c = structuredClone(this.widgetCardFieldsInCommon)),
                    (g = this.widgetDataPerCanvasKeyInCommon))
                  : !i &&
                    s &&
                    ((c = structuredClone(this.widgetCardFieldsInType)),
                    (g = this.widgetDataPerCanvasKeyInType));
                let u = {};
                void 0 !== g[e.canvasId] &&
                  g[e.canvasId].forEach((l) => {
                    l._id !== e.resourceId && d.push(l._id);
                  }),
                  (u._id = this.resourceId),
                  (u[e.canvasId] = d);
                const r = this.commonService.getUserCredentials(),
                  o = {
                    orgs_id: r.orgId,
                    users_id: r.userId,
                    roles_id: r.roleId,
                    data: [u],
                    collection: this.collection,
                    viewMapId: t._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (o.typeId = this.viewMapType),
                  this.backendService.updateAPI(o).subscribe(
                    (l) => {
                      this.isBodyLoading = !1;
                    },
                    (l) => {},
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
                this.snackBar.openFromComponent(V.B, (0, n.Wq)([], e));
              }
              isNumeric(e) {
                return /^\d+$/.test(e);
              }
              static #e = (this.ɵfac = function (t) {
                return new (t || f)(
                  h.Y36(E.v),
                  h.Y36(K.v),
                  h.Y36(k.F0),
                  h.Y36(k.gz),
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
                    h.YNc(1, N, 5, 3, "div", 1),
                    h.YNc(2, U, 1, 0, "div", 2)),
                    2 & t &&
                      (h.Q6J("ngIf", !i.isMagicModeEnabled),
                      h.xp6(1),
                      h.Q6J("ngIf", !i.isBodyLoading),
                      h.xp6(1),
                      h.Q6J("ngIf", i.isBodyLoading));
                },
                dependencies: [S.O5, S.PC, x.q, A.L],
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
            imports: [k.Bz.forChild(Y), k.Bz],
          }));
        }
        return f;
      })();
      var J = I(8228),
        Q = I(5253);
      let Z = (() => {
        class f {
          static #e = (this.ɵfac = function (t) {
            return new (t || f)();
          });
          static #i = (this.ɵmod = h.oAB({ type: f }));
          static #t = (this.ɵinj = h.cJS({
            imports: [S.ez, z, Q.h, J.MainModule],
          }));
        }
        return f;
      })();
    },
  },
]);
