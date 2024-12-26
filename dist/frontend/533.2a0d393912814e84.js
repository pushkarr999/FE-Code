"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [533],
  {
    5533: (ie, _, I) => {
      I.r(_), I.d(_, { DetailViewModule: () => ee });
      var k = I(1896),
        E = I(2181),
        K = I(8937),
        T = I(5500),
        V = I(6970),
        d = I(8612),
        B = I(268),
        h = I(5879),
        G = I(7462),
        O = I(4658),
        x = I(2939),
        L = I(7700),
        R = I(5617),
        F = I(6814),
        A = I(796),
        W = I(5013);
      function j(f, P) {
        1 & f && h._UZ(0, "app-breadcrumb");
      }
      function $(f, P) {
        if ((1 & f && h._UZ(0, "app-ui-builder", 10), 2 & f)) {
          const e = h.oxw(3);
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
      function H(f, P) {
        if (
          (1 & f &&
            (h.TgZ(0, "div", 8),
            h.YNc(1, $, 1, 7, "app-ui-builder", 9),
            h.qZA()),
          2 & f)
        ) {
          const e = h.oxw(2);
          h.xp6(1), h.Q6J("ngIf", e.genericGridsterPolicy.header);
        }
      }
      const q = function (f) {
        return { height: f, display: "block" };
      };
      function N(f, P) {
        if ((1 & f && h._UZ(0, "app-ui-builder", 11), 2 & f)) {
          const e = h.oxw(2);
          h.Q6J(
            "ngStyle",
            h.VKq(
              13,
              q,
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
      function U(f, P) {
        if ((1 & f && h._UZ(0, "app-ui-builder", 12), 2 & f)) {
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
      function Y(f, P) {
        if (
          (1 & f &&
            (h.TgZ(0, "div", 3),
            h.YNc(1, H, 2, 1, "div", 4),
            h.TgZ(2, "div", 5),
            h.YNc(3, N, 1, 15, "app-ui-builder", 6),
            h.YNc(4, U, 1, 11, "app-ui-builder", 7),
            h.qZA()()),
          2 & f)
        ) {
          const e = h.oxw();
          h.xp6(1),
            h.Q6J("ngIf", !e.isMagicModeEnabled),
            h.xp6(2),
            h.Q6J(
              "ngIf",
              !e.isBodyLoading &&
                e.isPolicyPresent(e.genericGridsterPolicy.body),
            ),
            h.xp6(1),
            h.Q6J(
              "ngIf",
              !e.isBodyLoading && !e.noViewMapFound && e.collectionType,
            );
        }
      }
      function z(f, P) {
        1 & f && h._UZ(0, "div", 13);
      }
      const J = [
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
                    .pipe((0, E.h)((e) => 0 == e || "object" == typeof e))
                    .subscribe((e) => {
                      if (0 == e) {
                        (this.viewMap =
                          this.commonService.getViewDetails().viewMap),
                          (this.viewMapId =
                            this.commonService.getViewDetails().viewMapId),
                          console.log(
                            "get page listener ",
                            e,
                            this.viewMapTypes,
                          );
                        const s = this.commonService.getViewMapMode();
                        this.viewMapTypes.length > 0 && !s
                          ? (this.getViewMap(this.viewMapTypes[0]._id, !0, !1),
                            void 0 !== this.viewMapTypes[1] &&
                              this.getViewMap(this.viewMapTypes[1]._id, !1, !1))
                          : s &&
                            (console.log("$viewMapModeEnabled"),
                            this.getViewMap(
                              this.typeId,
                              "00000000" == this.typeId,
                            ));
                      } else if (e.tabKey && e.viewMapId && e.tabContainerId) {
                        let s = {},
                          i = !1;
                        this.entireTypeViewMap &&
                        this.entireTypeViewMap._id == e.viewMapId
                          ? (s = structuredClone(this.entireTypeViewMap))
                          : this.entireCommonViewMap &&
                            this.entireCommonViewMap._id == e.viewMapId &&
                            ((s = structuredClone(this.entireCommonViewMap)),
                            (i = !0));
                        let t = s.view.body[e.tabContainerId].childs;
                        if (t) {
                          let a = t[e.tabKey].childs;
                          if (a) {
                            let n = {},
                              u = [];
                            (0, d.t0)(a, n, u, "", [], []),
                              this.getTabData("", n, u, e, i),
                              console.log("These are the keys", n, u);
                          }
                        }
                      }
                    })),
                  (this.subscription = this.commonService
                    .getCtaListener()
                    .subscribe((e) => {
                      e.cta &&
                        0 == e.cta.click?.type &&
                        this.ctaFunctionCaller(e);
                    })),
                  (this.viewMapRecordSubscription = this.commonService
                    .getViewmapModeSubscription()
                    .subscribe((e) => {
                      if (!e && this.viewMapMode) {
                        console.log(
                          "$viewmapRecordSubscription url ",
                          this.route.url,
                        );
                        let s = this.route.url;
                        (s = s.replace("detail", "list")),
                          this.route.navigateByUrl(s);
                      }
                      this.viewMapMode = e;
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
                      const t = this.route.url.replace("detail", "list");
                      this.route.navigateByUrl(t);
                    }
                    null != e.collection &&
                      ((this.collection = e.collection),
                      "workflows" == this.collection && (this.isWorkflow = !0)),
                      null != e.collectionId &&
                        (this.collectionId = e.collectionId),
                      null != e.typeId && (this.typeId = e.typeId),
                      this.isMagicModeEnabled ||
                        (this.socketConnected = this.socketService.connect(
                          this.commonService,
                          this.collection,
                          this.resourceId,
                        )),
                      null != e.magic && (this.isMagicModeEnabled = e.magic),
                      void 0 !== e.key &&
                        ((this.navigationKey = e.key),
                        this.commonService.setNavigationKey(e.key));
                    const s = this.commonService.getViewMapMode();
                    if (this.isMagicModeEnabled && null == this.resourceId)
                      s &&
                        (console.log("$viewMapModeEnabled"),
                        this.getViewMap(this.typeId, !1));
                    else if ("addRecord" == this.resourceId)
                      this.getViewMap("00000000", !0, !1);
                    else if ("addResource" == this.resourceId)
                      if (
                        null !=
                        this.commonService.getselectElementForAddResource()
                      )
                        this.getViewMap("00000000", !0, !1, !0),
                          this.getViewMap(this.resourceType, !1, !1, !0);
                      else {
                        const a = this.activatedRoute.snapshot.queryParams;
                        this.route.navigate(["list"], {
                          queryParams: {
                            key: this.navigationKey,
                            collection: a.collection,
                            collectionId: a.collectionId,
                            tabId: a.tabId,
                          },
                        });
                      }
                    else this.getViewMap();
                    const i = this.commonService.getNavbarPolicy();
                    if (i && i.body) {
                      const t = i.body;
                      Object.keys(t).forEach((a) => {
                        t[a].key == this.navigationKey &&
                          ((this.collectionType =
                            t[a].dbConfig?.collectionType),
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
                        let s = [];
                        if (
                          (e.forEach((i) => {
                            s.push(i._id);
                          }),
                          JSON.stringify(s) !=
                            JSON.stringify(this.viewMapDataArray))
                        ) {
                          console.log("trigger getViewMap"),
                            (this.viewMapDataArray = s),
                            this.commonService.getDeveloperMode();
                          const t = this.commonService.getViewMapMode();
                          console.log("$viewMapModeEnabled", t),
                            null != this.resourceId || t
                              ? this.getViewMap(this.typeId, !1)
                              : (this.getViewMap(e[0]._id, !0),
                                void 0 !== e[1] &&
                                  this.getViewMap(e[1]._id, !1),
                                1 == e.length &&
                                  "workflows" != this.collection &&
                                  (this.noViewMapFound = !0));
                        }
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
                    this.applyAffecteeSubscription.unsubscribe(),
                  this.viewMapRecordSubscription &&
                    this.viewMapRecordSubscription.unsubscribe();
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
              constructor(e, s, i, t, a, n, u) {
                (this.backendService = e),
                  (this.commonService = s),
                  (this.route = i),
                  (this.activatedRoute = t),
                  (this.snackBar = a),
                  (this.dialog = n),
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
                        l = p.querySelector(".grid-stack-content");
                      return "components" == r && "1" == (l ? l.id : "");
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
                        l = p.querySelector(".grid-stack-content");
                      return "components" == r && "1" == (l ? l.id : "");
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
                  (this.viewMapMode = !1),
                  (this.developerMode = !1),
                  (this.typeId = ""),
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
              getViewMap(e, s, i, t) {
                const a = this.commonService.getUserCredentials();
                let n = {
                  orgs_id: a.orgId,
                  users_id: a.userId,
                  roles_id: a.roleId,
                  source: this.collectionId,
                  viewType: 2,
                };
                (null == i ||
                  ("workflows" == this.collection &&
                    "addRecord" != this.resourceId)) &&
                  (n.resourceId = this.resourceId),
                  null != e &&
                    e.length > 0 &&
                    "workflows" != this.collection &&
                    (n.type = e),
                  this.isMagicModeEnabled ||
                    ((this.isLoading = !0), (this.isBodyLoading = !0)),
                  (this.noViewMapFound = !1),
                  this.backendService.getViewMap(n).subscribe(
                    (u) => {
                      (this.getViewMapResult = u),
                        (this.isBodyLoading = !1),
                        this.processViewMapResponse(u, t, s),
                        (this.noViewMapFound = !1);
                    },
                    (u) => {
                      (this.isLoading = !1),
                        (this.isBodyLoading = !1),
                        (this.noViewMapFound = !0);
                    },
                  );
              }
              processViewMapResponse(e, s, i, t) {
                let a;
                (this.isLoading = !1),
                  null == this.viewMapTypes &&
                    (this.viewMapTypes.push([]), this.viewMapTypes.push([]));
                let n = 0,
                  u = {},
                  p = !1;
                if (
                  (e.result.viewmaps.forEach((r) => {
                    2 == r.viewType && (n += 1);
                  }),
                  (this.noViewMapFound =
                    !this.isMagicModeEnabled &&
                    "workflows" != this.collection &&
                    1 == n &&
                    null == s),
                  e.result.viewmaps.forEach((r) => {
                    "00000000" !== r.vType &&
                    2 == r.viewType &&
                    null == r.resourceId
                      ? ((a = r),
                        (this.viewMapId = r._id),
                        (this.viewMapType = r.vType),
                        (this.entireTypeViewMap = structuredClone(r)),
                        this.commonService.setResourceType(r.vType),
                        (this.viewMapTypes[1] = { _id: r.vType }))
                      : "00000000" == r.vType &&
                          2 == r.viewType &&
                          (null == r.resourceId ||
                            (r.resourceId && "00000000" == r.resourceId))
                        ? ((this.viewMapTypes[0] = { _id: "00000000" }),
                          (u = r),
                          (p = !0),
                          (this.entireCommonViewMap = structuredClone(r)))
                        : 4 == r.viewType
                          ? this.widgetViewMaps.push(structuredClone(r))
                          : 2 == r.viewType &&
                              r.resourceId &&
                              "00000000" != r.resourceId
                            ? ((a = r),
                              (this.viewMapId = r._id),
                              (this.entireTypeViewMap = structuredClone(r)),
                              (this.viewMapType = r.resourceId),
                              (this.viewMapTypes[1] = { _id: r.resourceId }),
                              this.commonService.setResourceType(r.vType))
                            : this.otherViewMaps.push(r);
                  }),
                  null != a)
                ) {
                  if (this.widgetViewMaps.length > 0) {
                    let w = [];
                    (0, d.aH)(this.widgetViewMaps, a.view.body, w),
                      (0, d.aH)(this.widgetViewMaps, a.view.header, w),
                      w.forEach((M) => {
                        let C = this.widgetViewMaps.find((S) => S._id == M);
                        this.widgetViewMapsInType.push(structuredClone(C));
                      }),
                      this.widgetViewMapsInType.forEach((M) => {
                        if (void 0 !== g) {
                          const [C, S, D, se, oe] = (0, d.BT)(
                            M.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          b.push(...S);
                        }
                        (y = { ...y, ...r }), (this.canvasKeysInType = g);
                      });
                  }
                  this.commonService.setCompleteViewMap(a),
                    (this.viewMap = structuredClone(a.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    );
                  const [r, l, o, m, g, c] = (0, d.BT)(
                    this.viewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                    {},
                  );
                  console.log("These are the tab Keys", c);
                  let v = "",
                    y = r,
                    b = l || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, d.YW)(
                      a.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(v, y, b, i, t, c);
                }
                p && this.getGenericViewMap(u, t);
              }
              getGenericViewMap(e, s) {
                this.commonService.getUserCredentials();
                let a = e;
                if (null != a) {
                  if (this.widgetViewMaps.length > 0) {
                    let v = [];
                    (0, d.aH)(this.widgetViewMaps, a.view.body, v),
                      (0, d.aH)(this.widgetViewMaps, a.view.header, v),
                      v.forEach((y) => {
                        let b = this.widgetViewMaps.find((w) => w._id == y);
                        b &&
                          this.widgetViewMapsInCommon.push(structuredClone(b));
                      }),
                      this.widgetViewMapsInCommon.forEach((y) => {
                        if (((this.getFieldViewIds = []), void 0 !== l)) {
                          const [b, w, M, C, S] = (0, d.BT)(
                            y.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          c.push(...w);
                        }
                        (g = { ...g, ...n }), (this.canvasKeysInCommon = l);
                      });
                  }
                  (this.genericViewMapId = a._id),
                    this.commonService.setCompleteViewMap(a),
                    (this.genericViewMap = structuredClone(a.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [n, u, p, r, l, o] = (0, d.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                    {},
                  );
                  let m = "",
                    g = n,
                    c = u || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, d.YW)(
                      a.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(m, g, c, !0, s, o);
                }
              }
              getViewData(e, s, i, t, a, n) {
                let u = (0, d.ZN)(s, "", [], e, "", "", "");
                const p = this.commonService.getUserCredentials(),
                  r = (0, d.p)(a?.readSource) ? 0 : a?.readSource,
                  l = {
                    orgs_id: p.orgId,
                    users_id: p.userId,
                    roles_id: p.roleId,
                    fields: { ...u, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: i.filter((o) => null != o),
                    conditionSource: `getSource eq ${r}`,
                    collection: this.collection,
                  };
                this.isMagicModeEnabled ||
                  ((this.isLoading = !0), (this.isBodyLoading = !0)),
                  this.backendService.readv4(l).subscribe(
                    (o) => {
                      if (
                        ((this.isLoading = !1),
                        "addResource" === this.resourceId)
                      ) {
                        const m =
                          this.commonService.getselectElementForAddResource();
                        null != m &&
                          null ==
                            o.result.data[
                              `${this.collection.slice(0, -1)}types_id`
                            ] &&
                          (o.result.data[
                            `${this.collection.slice(0, -1)}types_id`
                          ] = m);
                      }
                      if (
                        (t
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
                        t
                          ? (this.genericGridsterPolicy.header =
                              structuredClone(this.genericViewMap.header))
                          : (this.gridsterPolicy.header = structuredClone(
                              this.viewMap.header,
                            )),
                        t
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
                        t)
                      ) {
                        if ("addRecord" == this.resourceId) {
                          const m = this.commonService.getNavbarPolicy().body;
                          (0, d.ln)(m, this.navigationKey);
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
                      if (((0, d.fV)(this.commonService), t)) {
                        if (
                          ((this.widgetFieldsInCommon = o.result.fields.filter(
                            (c) => 109 == c.fType,
                          )),
                          (this.widgetCardFieldsInCommon =
                            o.result.fields.filter((c) => 15 == c.fType)),
                          void 0 !== this.canvasKeysInCommon &&
                            this.canvasKeysInCommon.length > 0)
                        ) {
                          let c = this.getCanvasChilds(
                            this.genericGridsterPolicy.body,
                            this.canvasKeysInCommon[0],
                          );
                          this.canvasKeysInCommon.forEach((y) => {
                            (this.widgetDataPerCanvasKeyInCommon[y] = {}),
                              (this.widgetDataPerCanvasKeyInCommon[y] =
                                o.result.data[y]);
                          }),
                            Object.keys(c || {}).forEach((y) => {
                              Object.keys(this.widgetViewMapsInCommon).forEach(
                                (w) => {
                                  this.widgetViewMapsInCommon[w]._id ==
                                    c[y].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[y] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[w],
                                      ));
                                },
                              );
                            });
                        }
                        let m = Object.keys(this.widgetsViewMapPerCardInCommon),
                          g = [];
                        o.result.fields.forEach((c) => {
                          "widgets" == c.dbConfig.source && g.push(c);
                        }),
                          m.forEach((c, v) => {
                            let b = this.widgetCardFieldsInCommon.filter(
                                (C) => C._id == c,
                              )[0].value,
                              w = this.widgetsViewMapPerCardInCommon[c],
                              M = o.result.data[
                                this.canvasKeysInCommon[0]
                              ].filter((C) => C._id == b)[0];
                            (this.widgetDataPerIdInCommon[c] = M),
                              (0, d.BD)(
                                w.view.header,
                                structuredClone(g),
                                o.result.fieldView,
                                structuredClone(M),
                              ),
                              (0, d.BD)(
                                w.view.body,
                                structuredClone(g),
                                o.result.fieldView,
                                M,
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInCommon,
                          ),
                          this.widgetReadInCommon(o.result.data);
                      } else {
                        if (
                          ((this.widgetFieldsInType = o.result.fields.filter(
                            (c) => 109 == c.fType,
                          )),
                          (this.widgetCardFieldsInType = o.result.fields.filter(
                            (c) => 15 == c.fType,
                          )),
                          this.canvasKeysInType &&
                            this.canvasKeysInType.length > 0)
                        ) {
                          let c = {};
                          for (let y of this.canvasKeysInType) {
                            let b = this.getCanvasChilds(
                              this.gridsterPolicy.body,
                              y,
                            );
                            c = { ...c, ...b };
                          }
                          Object.keys(c || {}).forEach((y) => {
                            Object.keys(this.widgetViewMapsInType).forEach(
                              (w) => {
                                this.widgetViewMapsInType[w]._id ==
                                  c[y].viewMapId &&
                                  (this.widgetsViewMapPerCardInType[y] =
                                    structuredClone(
                                      this.widgetViewMapsInType[w],
                                    ));
                              },
                            );
                          }),
                            this.canvasKeysInType.forEach((y) => {
                              (this.widgetDataPerCanvasKeyInType[y] = {}),
                                (this.widgetDataPerCanvasKeyInType[y] =
                                  o.result.data[y]);
                            });
                        }
                        let m = Object.keys(this.widgetsViewMapPerCardInType),
                          g = [];
                        o.result.fields.forEach((c) => {
                          "widgets" == c.dbConfig.source && g.push(c);
                        }),
                          m.forEach((c, v) => {
                            let b = this.widgetCardFieldsInType.filter(
                              (C) => C._id == c,
                            )[0].value;
                            Array.isArray(b) && (b = b[0]);
                            let w = this.widgetsViewMapPerCardInType[c],
                              M = {};
                            this.canvasKeysInType.forEach((C) => {
                              o.result.data[C].forEach((D) => {
                                D._id == b && (M = structuredClone(D));
                              });
                            }),
                              (this.widgetDataPerIdInType[c] =
                                structuredClone(M)),
                              (0, d.BD)(
                                w.view.header,
                                structuredClone(g),
                                structuredClone(o.result.fieldView),
                                structuredClone(M),
                              ),
                              (0, d.BD)(
                                w.view.body,
                                structuredClone(g),
                                structuredClone(o.result.fieldView),
                                structuredClone(M),
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInType,
                          ),
                          this.widgetReadInType(o.result.data);
                      }
                      n &&
                        Object.keys(n).length > 0 &&
                        this.fetchTabData(n, o.result.fieldView);
                    },
                    (o) => {
                      console.log("!! error from read"),
                        this.commonService.setMagicModeLoaderListener(!1),
                        (this.isBodyLoading = !1),
                        (this.isLoading = !1);
                    },
                  );
              }
              fetchTabData(e, s) {
                let i = Object.keys(e),
                  t = {};
                for (let a of s)
                  t[a._id] = {
                    x: a.view[1240]?.layout?.x,
                    field_id: a.fields_id,
                  };
                for (let a of i) {
                  let n = e[a],
                    u = "",
                    p = 1 / 0;
                  for (let l of n)
                    null != t[l] &&
                      t[l].x < p &&
                      ((u = t[l].field_id), (p = t[l].x));
                  let r = {
                    tabKey: u,
                    viewMapId: "00000058",
                    tabContainerId: a,
                  };
                  if (r.tabKey && r.viewMapId && r.tabContainerId) {
                    let l = {},
                      o = !1;
                    this.entireTypeViewMap &&
                    this.entireTypeViewMap._id == r.viewMapId
                      ? (l = structuredClone(this.entireTypeViewMap))
                      : this.entireCommonViewMap &&
                        this.entireCommonViewMap._id == r.viewMapId &&
                        ((o = !0),
                        (l = structuredClone(this.entireCommonViewMap)));
                    let m = l.view.body[r.tabContainerId].childs;
                    if (m) {
                      let g = m[r.tabKey].childs;
                      if ((console.log("This is the viewMap", g), g)) {
                        let c = {},
                          v = [];
                        (0, d.t0)(g, c, v, "", [], []),
                          this.getTabData("", c, v, r, o),
                          console.log("These are the keys", c, v, g);
                      }
                    }
                  }
                }
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((s) => {
                  let i = this.widgetsViewMapPerCardInType[s._id];
                  const [t, a, n, u, p] = (0, d.BT)(i.view, {}, []);
                  let r = Object.keys(t);
                  this.widgetFieldsInType.forEach((l) => {
                    if (r.includes(l.key)) {
                      let o = s.value;
                      Array.isArray(o) && (o = o[0]);
                      let m = [];
                      this.canvasKeysInType.forEach((w) => {
                        e[w].forEach((C) => {
                          C._id == o && (m = C);
                        });
                      });
                      let g = m;
                      const c = this.commonService.getUserCredentials(),
                        v = {
                          orgs_id: c.orgId,
                          users_id: c.userId,
                          roles_id: c.roleId,
                          resourceId: g?._id,
                          fields: {},
                        };
                      v.fields[l.key] = 1;
                      let y = `[${g?.parameters?.map((w) => `'${w}'`).join(",")}]`,
                        b = `[${g?.resourceId.map((w) => `'${w}'`).join(",")}]`;
                      (v.fields.query = `parameters in ${y} and timeRange eq ${g?.timeRange} and resourceId in ${b} and source eq '${g?.source}' and mathOperation eq '${g?.mathOperation}'`),
                        this.backendService.readWidget(v).subscribe((w) => {
                          let M = g.options;
                          (M.series.data = w.body.result.data[l.key]),
                            (0, d.DG)(i.view.body, l.key, M),
                            (this.isBodyLoading = !1),
                            this.commonService.setWidgetDataListener(s._id);
                        });
                    }
                  });
                });
              }
              widgetReadInCommon(e) {
                this.widgetCardFieldsInCommon.forEach((s) => {
                  let i = this.widgetsViewMapPerCardInCommon[s._id];
                  const [t, a, n, u, p] = (0, d.BT)(i?.view, {}, []);
                  let r = Object.keys(t);
                  this.widgetFieldsInCommon.forEach((l) => {
                    if (r.includes(l.key)) {
                      console.log("This is the viewMap");
                      let o = s.value,
                        m = [];
                      this.canvasKeysInCommon.forEach((w) => {
                        m = e[w].filter((M) => M._id == o);
                      });
                      let g = m[0];
                      const c = this.commonService.getUserCredentials(),
                        v = {
                          orgs_id: c.orgId,
                          users_id: c.userId,
                          roles_id: c.roleId,
                          resourceId: g?._id,
                          fields: {},
                        };
                      v.fields[l.key] = 1;
                      let y = `[${g?.parameters?.map((w) => `'${w}'`).join(",")}]`,
                        b = `[${g?.resourceId.map((w) => `'${w}'`).join(",")}]`;
                      (v.fields.query = `parameters in ${y} and timeRange eq ${g?.timeRange} and resourceId in ${b} and source eq '${g?.source}' and mathOperation eq '${g?.mathOperation}'`),
                        this.backendService.readWidget(v).subscribe((w) => {
                          let M = g.options;
                          (M.series.data = w.body.result.data[l.key]),
                            (0, d.DG)(i.view.body, l.key, M),
                            (this.isBodyLoading = !1),
                            this.commonService.setWidgetDataListener(s._id);
                        });
                    }
                  });
                });
              }
              getCanvasChilds(e, s) {
                if (void 0 !== e)
                  for (let i in e) {
                    if (
                      e[i].key == s &&
                      !(0, d.p)(e[i].childs) &&
                      void 0 !== e[i].childs
                    )
                      return e[i].childs;
                    if (!(0, d.p)(e[i].childs) && void 0 !== e[i].childs) {
                      let t = this.getCanvasChilds(e[i].childs, s);
                      if (t) return t;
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
                  s = this.commonService.getMagicMode();
                e.forEach((i) => {
                  const t = (0, d.XK)(i[1240].childs, V.Fv, "1240", s),
                    a = Math.max(t.maxHeight[0], t.maxHeight[1]);
                  i[1240].layout.rows = Math.ceil(1.5 * a) + 5;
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
                            const t =
                              this.commonService.getselectElementForAddResource();
                            this.genericGridsterPolicy.header[i] &&
                              (this.genericGridsterPolicy.header[i].fValue =
                                `Add ${t?.name}`),
                              this.genericGridsterPolicy.header[i][1240] &&
                                (this.genericGridsterPolicy.header[
                                  i
                                ][1240].fValue = `Add ${t?.name}`);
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
                  s = this.commonService.getMagicMode();
                e.forEach((i) => {
                  const t = (0, d.XK)(i[1240].childs, V.Fv, "1240", s),
                    a = Math.max(t.maxHeight[0], t.maxHeight[1]);
                  (i[1240].layout.rows = Math.ceil(1.5 * a) + 3),
                    (this.genericContainerHeight = 1.5 * a * 16 + 48);
                });
              }
              addRecord(e) {
                if ("addRecord" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  const t = (0, d.zx)(i.oldValue, i.newValue, !1);
                  let a = Object.keys(t),
                    n = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      a,
                    );
                  a.length > 0 &&
                    (n = n.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, a),
                    ));
                  let u = V.an;
                  const p = Object.keys(t);
                  for (let r of p) {
                    const l = n.find((o) => o[r]);
                    if (
                      l &&
                      ((u = (0, d.dl)(l[r], t, r, this.snackBar)), u === V.an)
                    )
                      return;
                  }
                  if (u === V.MR) {
                    const r = this.commonService.getUserCredentials(),
                      l = {
                        orgs_id: r.orgId,
                        users_id: r.userId,
                        roles_id: r.roleId,
                        data: [t],
                        collection: this.collection,
                        viewMapId: this.genericViewMapId,
                        action: 1,
                      };
                    Object.keys(t).length > 0 &&
                      ((this.isBodyLoading = !0),
                      this.backendService.write(l).subscribe(
                        (o) => {
                          let m = !1;
                          if (
                            ((this.isBodyLoading = !1),
                            o.data.forEach((g) => {
                              g.status === B.WY &&
                                ((m = !0),
                                this.snackBar.openFromComponent(
                                  T.B,
                                  (0, d.Wq)([], g.message, "write"),
                                ));
                            }),
                            !m)
                          ) {
                            this.commonService.resetGlobalFormValue();
                            const g = this.activatedRoute.snapshot.queryParams;
                            this.route.navigate(["/list"], {
                              queryParams: {
                                collection: g.collection,
                                collectionId: g.collectionId,
                                tabId: g.tabId,
                              },
                            });
                          }
                        },
                        (o) => {
                          (this.isBodyLoading = !1),
                            this.snackBar.openFromComponent(
                              T.B,
                              (0, d.Wq)([], o.error.message),
                            );
                        },
                      )),
                      console.log("Add Record has been called");
                  } else
                    this.snackBar.openFromComponent(
                      T.B,
                      (0, d.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addResource(e) {
                if ("addResource" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  const t = (0, d.zx)(i.oldValue, i.newValue, !1);
                  let a = Object.keys(t),
                    n = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      a,
                    );
                  a.length > 0 &&
                    (n = n.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, a),
                    ));
                  let u = V.an;
                  const p = Object.keys(t);
                  for (let r of p) {
                    const l = n.find((o) => o[r]);
                    if (
                      l &&
                      ((u = (0, d.dl)(l[r], t, r, this.snackBar)), u === V.an)
                    )
                      return;
                  }
                  if (u === V.MR) {
                    t[
                      this.collection.substring(0, this.collection.length - 1) +
                        "types_id"
                    ] = this.resourceType;
                    const l = this.commonService.getUserCredentials(),
                      o = {
                        orgs_id: l.orgId,
                        users_id: l.userId,
                        roles_id: l.roleId,
                        data: [t],
                        collection: this.collection,
                        viewMapId: [this.genericViewMapId],
                        action: 1,
                        typeId: this.resourceType,
                      };
                    this.viewMapId && o.viewMapId.push(this.viewMapId),
                      Object.keys(t).length > 0 &&
                        (console.log("updated data in global save", o),
                        (this.isBodyLoading = !0),
                        this.backendService.write(o).subscribe(
                          (m) => {
                            let g = !1;
                            if (
                              ((this.isBodyLoading = !1),
                              m.data.forEach((c) => {
                                V.UP.includes(c.status) ||
                                  ((g = !0),
                                  this.snackBar.openFromComponent(
                                    T.B,
                                    (0, d.Wq)([], c.message, "write"),
                                  ));
                              }),
                              !g)
                            ) {
                              const c =
                                this.activatedRoute.snapshot.queryParams;
                              this.route.navigate(["/list"], {
                                queryParams: {
                                  collection: c.collection,
                                  collectionId: c.collectionId,
                                  tabId: c.tabId,
                                },
                              });
                            }
                          },
                          (m) => {
                            console.log("!! error from updateAPI"),
                              (this.isBodyLoading = !1),
                              this.snackBar.openFromComponent(
                                T.B,
                                (0, d.Wq)([], m.error.message),
                              );
                          },
                        ));
                  } else
                    this.snackBar.openFromComponent(
                      T.B,
                      (0, d.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let s,
                    i,
                    t = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let n = (0, d.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== n && (s = n);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let n = (0, d.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== n && (i = n);
                  }
                  if (void 0 !== s && null == i) {
                    let n = [];
                    Object.keys(s.childs).forEach((p) => {
                      n.push(s.childs[p][1240].layout);
                    }),
                      (t = {
                        widgets: structuredClone(Object.values(s.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: s.key,
                          viewMapId: this.entireCommonViewMap._id,
                          viewMap: this.entireCommonViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: n,
                      });
                  } else if (null == s && void 0 !== i) {
                    let n = [];
                    Object.keys(i.childs).forEach((p) => {
                      n.push(i.childs[p][1240].layout);
                    }),
                      (t = {
                        widgets: structuredClone(Object.values(i.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: i.key,
                          viewMapId: this.entireTypeViewMap._id,
                          viewMap: this.entireTypeViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: n,
                      });
                  } else console.error("No Canvas Found");
                  this.dialog.open(K.I, {
                    height: "75vh",
                    width: "60vw",
                    data: t,
                  });
                }
              }
              globalFetch(e) {
                (this.isBodyLoading = !0),
                  this.processViewMapResponse(this.getViewMapResult, !1, !1, e);
              }
              globalSubmit(e) {
                const s = this.commonService.getGlobalFormValue(),
                  i = (0, d.zx)(s.oldValue, s.newValue);
                console.log("Global Submit has been called");
                let t = Object.keys(i),
                  a = this.findMatchingFields(
                    this.genericGridsterPolicy.body,
                    t,
                  );
                t.length > 0 &&
                  (a = a.concat(
                    this.findMatchingFields(this.gridsterPolicy.body, t),
                  ));
                let n = V.MR;
                if (!this.isMagicModeEnabled) {
                  const p = Object.keys(i);
                  for (let r of p) {
                    const l = a.find((o) => o[r]);
                    if (
                      l &&
                      ((n = (0, d.dl)(l[r], i, r, this.snackBar)), n === V.an)
                    )
                      return;
                  }
                }
                if (0 == Object.keys(i).length)
                  return void this.snackBar.openFromComponent(T.B, {
                    duration: 2e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "No changes to save" },
                  });
                let u = {};
                if (
                  ((u =
                    (0, d.p)(e.partialEdit) || e.partialEdit
                      ? i
                      : (0, d.cg)(s.oldValue, s.newValue)),
                  n === V.MR)
                ) {
                  const p = this.commonService.getUserCredentials();
                  i._id = this.resourceId;
                  let r = {
                    orgs_id: p.orgId,
                    users_id: p.userId,
                    roles_id: p.roleId,
                    data: [u],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId],
                    action: 1,
                  };
                  this.viewMapId && r.viewMapId.push(this.viewMapId),
                    console.log("updated data in global save", r),
                    (this.isBodyLoading = !0),
                    this.backendService.updateAPI(r).subscribe(
                      (l) => {
                        const o = (0, d.nO)(l.data[0].data);
                        (this.data = { ...this.data, ...o }),
                          (this.genericdata = { ...this.genericdata, ...o }),
                          this.viewMap && this.makePolicy(),
                          this.makeGenericPolicy(),
                          this.commonService.resetGlobalFormValue(),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            T.B,
                            (0, d.Wq)(l.data, l.message),
                          );
                      },
                      (l) => {
                        console.log("!! error from updateAPI"),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            T.B,
                            (0, d.Wq)([], ""),
                          );
                      },
                    );
                }
              }
              findMatchingFields(e, s) {
                let i = [];
                for (const t in e) {
                  const a = e[t];
                  let n;
                  if (
                    (a.key &&
                      ((n = s.indexOf(a.key)),
                      -1 !== n && (i.push({ [a.key]: a }), s.splice(n, 1))),
                    a.childs)
                  ) {
                    const u = this.findMatchingFields(a.childs, s);
                    i = i.concat(u);
                  }
                  if (0 === s.length) break;
                }
                return i;
              }
              deleteWidgetField(e) {
                const s = this.commonService.getUserCredentials(),
                  i = {
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                    collection: "fields",
                    resourceIds: [e._id],
                  };
                (this.isBodyLoading = !0),
                  this.backendService.delete(i).subscribe(
                    (t) => {
                      console.log("!! response from delete"),
                        this.deleteWidgetFieldView(e);
                    },
                    (t) => {
                      console.log("!! error from delete");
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
                    (t) => {
                      this.removeWidgetFromViewMap(e);
                    },
                    (t) => {},
                  );
              }
              removeWidgetFromViewMap(e) {
                let i,
                  s = !1;
                if (e.fieldviews_id) {
                  let t = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireCommonViewMap.view.body,
                      e.fieldviews_id,
                    ),
                    a = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireTypeViewMap.view.body,
                      e.fieldviews_id,
                    );
                  if (
                    (t && !a
                      ? ((s = (0, d.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireCommonViewMap))
                      : !t &&
                        a &&
                        ((s = (0, d.QM)(
                          this.entireTypeViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireTypeViewMap)),
                    s)
                  ) {
                    const n = this.commonService.getUserCredentials();
                    this.backendService
                      .updateAPI({
                        orgs_id: n.orgId,
                        users_id: n.userId,
                        roles_id: n.roleId,
                        data: [{ _id: i._id, view: i.view }],
                        action: 1,
                        collection: "viewmaps",
                      })
                      .subscribe(
                        (r) => {
                          this.updateResource(e, i, t, a);
                        },
                        (r) => {},
                      );
                  }
                }
              }
              updateResource(e, s, i, t) {
                let u,
                  a = [],
                  n = [];
                i && !t
                  ? ((n = structuredClone(this.widgetCardFieldsInCommon)),
                    (u = this.widgetDataPerCanvasKeyInCommon))
                  : !i &&
                    t &&
                    ((n = structuredClone(this.widgetCardFieldsInType)),
                    (u = this.widgetDataPerCanvasKeyInType));
                let p = {};
                void 0 !== u[e.canvasId] &&
                  u[e.canvasId].forEach((o) => {
                    o._id !== e.resourceId && a.push(o._id);
                  }),
                  (p._id = this.resourceId),
                  (p[e.canvasId] = a);
                const r = this.commonService.getUserCredentials(),
                  l = {
                    orgs_id: r.orgId,
                    users_id: r.userId,
                    roles_id: r.roleId,
                    data: [p],
                    collection: this.collection,
                    viewMapId: s._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (l.typeId = this.viewMapType),
                  this.backendService.updateAPI(l).subscribe(
                    (o) => {
                      this.isBodyLoading = !1;
                    },
                    (o) => {},
                  );
              }
              checkIfFieldViewIsPresentInViewMap(e, s) {
                for (let i in e)
                  if (
                    e.hasOwnProperty(i) &&
                    (e[i].fieldviews_id === s ||
                      (e[i].childs &&
                        this.checkIfFieldViewIsPresentInViewMap(
                          e[i].childs,
                          s,
                        )))
                  )
                    return !0;
                return !1;
              }
              getTabData(e, s, i, t, a, n) {
                console.log(
                  "$getting generic view map",
                  a,
                  structuredClone(n),
                  t,
                );
                let u = (0, d.ZN)(s, "", [], e, "", "", "");
                const p = this.commonService.getUserCredentials(),
                  r = (0, d.p)(n?.readSource) ? 0 : n?.readSource,
                  l = {
                    orgs_id: p.orgId,
                    users_id: p.userId,
                    roles_id: p.roleId,
                    fields: { ...u, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: i.filter((o) => null != o),
                    conditionSource: `getSource eq ${r}`,
                    collection: this.collection,
                  };
                this.backendService.readv4(l).subscribe(
                  (o) => {
                    if (
                      (a
                        ? (this.genericFields.concat(o.result.fields),
                          this.genericFieldViews.concat(o.result.fieldView),
                          (this.genericdata = {
                            ...this.genericdata,
                            ...o.result.data,
                          }),
                          this.commonService.setViewInformation(
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            !0,
                          ))
                        : (this.fields.concat(o.result.fields),
                          this.fieldViews.concat(o.result.fieldView),
                          (this.data = { ...this.data, ...o.result.data }),
                          this.commonService.setViewInformation(
                            this.fields,
                            this.fieldViews,
                            this.data,
                            !1,
                          )),
                      a)
                    ) {
                      (0, d.BD)(
                        this.genericGridsterPolicy.body[t.tabContainerId][1240]
                          .childs[t.tabKey].childs,
                        o.result.fields,
                        o.result.fieldView,
                        this.genericdata,
                        0,
                        0,
                        0,
                        this.commonService,
                      );
                      const m = (0, d.qp)(
                          this.genericGridsterPolicy.body[
                            t.tabContainerId
                          ][1240].childs[t.tabKey].childs,
                          "1240",
                          26,
                          [],
                        ),
                        g = this.commonService.getMagicMode();
                      m.forEach((c) => {
                        const v = (0, d.XK)(c[1240].childs, V.Fv, "1240", g),
                          y = Math.max(v.maxHeight[0], v.maxHeight[1]);
                        (c[1240].layout.rows = Math.ceil(1.5 * y) + 5),
                          console.log("This is the container object", c);
                      }),
                        (t.type = "policy"),
                        this.commonService.setTabPolicy(t),
                        this.commonService.emitGenericGridster(
                          this.genericGridsterPolicy,
                        ),
                        this.viewMapType ||
                          (this.commonService.emitGridster(
                            this.genericGridsterPolicy,
                          ),
                          this.commonService.setMagicModeLoaderListener(!1));
                    } else {
                      (0, d.BD)(
                        this.gridsterPolicy.body[t.tabContainerId][1240].childs[
                          t.tabKey
                        ].childs,
                        o.result.fields,
                        o.result.fieldView,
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
                      const m = (0, d.qp)(
                          this.gridsterPolicy.body[t.tabContainerId][1240]
                            .childs[t.tabKey].childs,
                          "1240",
                          26,
                          [],
                        ),
                        g = this.commonService.getMagicMode();
                      m.forEach((c) => {
                        const v = (0, d.XK)(c[1240].childs, V.Fv, "1240", g),
                          y = Math.max(v.maxHeight[0], v.maxHeight[1]);
                        (c[1240].layout.rows = Math.ceil(1.5 * y) + 5),
                          console.log("This is the container object", c);
                      }),
                        (t.type = "policy"),
                        this.commonService.setTabPolicy(t),
                        this.commonService.emitGridster(this.gridsterPolicy),
                        this.commonService.setMagicModeLoaderListener(!1);
                    }
                    console.log("ADDINGAFECTE"), (0, d.fV)(this.commonService);
                  },
                  (o) => {
                    console.log("!! error from read", o),
                      this.commonService.setMagicModeLoaderListener(!1),
                      (this.isBodyLoading = !1),
                      (this.isLoading = !1);
                  },
                );
              }
              utcToEpoch(e) {
                const s = new Date(e);
                return Math.floor(s.getTime() / 1e3);
              }
              throwError(e) {
                this.snackBar.openFromComponent(T.B, (0, d.Wq)([], e));
              }
              isNumeric(e) {
                return /^\d+$/.test(e);
              }
              isPolicyPresent(e) {
                return Object.keys(e).length > 0;
              }
              static #e = (this.ɵfac = function (s) {
                return new (s || f)(
                  h.Y36(G.v),
                  h.Y36(O.v),
                  h.Y36(k.F0),
                  h.Y36(k.gz),
                  h.Y36(x.ux),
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
                    4,
                    "ngIf",
                  ],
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
                template: function (s, i) {
                  1 & s &&
                    (h.YNc(0, j, 1, 0, "app-breadcrumb", 0),
                    h.YNc(1, Y, 5, 3, "div", 1),
                    h.YNc(2, z, 1, 0, "div", 2)),
                    2 & s &&
                      (h.Q6J("ngIf", !i.isMagicModeEnabled),
                      h.xp6(1),
                      h.Q6J("ngIf", !i.isBodyLoading),
                      h.xp6(1),
                      h.Q6J("ngIf", i.isBodyLoading));
                },
                dependencies: [F.O5, F.PC, A.q, W.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}',
                ],
              }));
            }
            return f;
          })(),
        },
      ];
      let Q = (() => {
        class f {
          static #e = (this.ɵfac = function (s) {
            return new (s || f)();
          });
          static #i = (this.ɵmod = h.oAB({ type: f }));
          static #t = (this.ɵinj = h.cJS({
            imports: [k.Bz.forChild(J), k.Bz],
          }));
        }
        return f;
      })();
      var Z = I(8228),
        X = I(5253);
      let ee = (() => {
        class f {
          static #e = (this.ɵfac = function (s) {
            return new (s || f)();
          });
          static #i = (this.ɵmod = h.oAB({ type: f }));
          static #t = (this.ɵinj = h.cJS({
            imports: [F.ez, Q, X.h, Z.MainModule],
          }));
        }
        return f;
      })();
    },
  },
]);
