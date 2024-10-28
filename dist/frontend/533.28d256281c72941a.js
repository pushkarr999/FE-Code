"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [533],
  {
    5533: (de, x, C) => {
      C.r(x), C.d(x, { DetailViewModule: () => oe });
      var _ = C(1896),
        N = C(8937),
        P = C(5500),
        V = C(6970),
        c = C(8612),
        u = C(5879),
        G = C(7462),
        A = C(4658),
        W = C(2939),
        H = C(7700),
        $ = C(6814),
        j = C(796),
        U = C(5013);
      function Y(y, F) {
        1 & y && u._UZ(0, "app-breadcrumb");
      }
      function q(y, F) {
        if (
          (1 & y &&
            (u.TgZ(0, "div", 8), u._UZ(1, "app-ui-builder", 9), u.qZA()),
          2 & y)
        ) {
          const e = u.oxw(2);
          u.xp6(1),
            u.Q6J("bgColor", "#fff")(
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
      const J = function (y) {
        return { height: y, display: "block" };
      };
      function z(y, F) {
        if ((1 & y && u._UZ(0, "app-ui-builder", 10), 2 & y)) {
          const e = u.oxw(2);
          u.Q6J(
            "ngStyle",
            u.VKq(
              11,
              J,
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
          )("gridstackOptions", e.gridstackOptions);
        }
      }
      function Q(y, F) {
        if ((1 & y && u._UZ(0, "app-ui-builder", 11), 2 & y)) {
          const e = u.oxw(2);
          u.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
            "gridKey",
            "body",
          )("viewMap", e.viewMap)("tabContainer", !0)(
            "viewMapType",
            e.viewMapType,
          )("viewMapId", e.viewMapId + "header")("totalColumns", 12)(
            "autoHeight",
            !1,
          )("gridstackOptions", e.gridstackOptions);
        }
      }
      function Z(y, F) {
        if (
          (1 & y &&
            (u.TgZ(0, "div", 3),
            u.YNc(1, q, 2, 7, "div", 4),
            u.TgZ(2, "div", 5),
            u.YNc(3, z, 1, 13, "app-ui-builder", 6),
            u.YNc(4, Q, 1, 10, "app-ui-builder", 7),
            u.qZA()()),
          2 & y)
        ) {
          const e = u.oxw();
          u.xp6(1),
            u.Q6J("ngIf", !e.isMagicModeEnabled),
            u.xp6(2),
            u.Q6J("ngIf", !e.isBodyLoading && e.genericGridsterPolicy.body),
            u.xp6(1),
            u.Q6J(
              "ngIf",
              !e.isBodyLoading &&
                !e.noViewMapFound &&
                e.returnChilds(e.gridsterPolicy.body).length > 0,
            );
        }
      }
      function X(y, F) {
        1 & y && u._UZ(0, "div", 12);
      }
      const ee = [
        {
          path: "",
          component: (() => {
            class y {
              sendMsg() {
                console.log("RECEIVED MSG send");
              }
              ngOnInit() {
                console.log("Detail View is not init "),
                  this.route.url.includes("magic=true") &&
                    (this.isMagicModeEnabled = !0),
                  setTimeout(() => {}, 2e3),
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
                      (null != e.resourceType &&
                        (this.resourceType = e.resourceType),
                      null != e.resourceId)
                    )
                      (this.resourceId = e.resourceId),
                        this.commonService.setResourceID(this.resourceId);
                    else if ("true" != e.magic) {
                      const s = this.route.url.replace("detail", "list");
                      this.route.navigateByUrl(s);
                    }
                    null != e.collection &&
                      ((this.collection = e.collection),
                      "workflows" == this.collection && (this.isWorkflow = !0)),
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
                      console.log("trgigger getViewMap", e, this.resourceId),
                        (this.viewMapTypes = e),
                        e.length > 0 &&
                          null == this.resourceId &&
                          (this.getViewMap(e[0]._id, !0),
                          void 0 !== e[1] && this.getViewMap(e[1]._id, !1),
                          1 == e.length &&
                            "workflows" != this.collection &&
                            (console.log("Setting noviewmapfound"),
                            (this.noViewMapFound = !0)));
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
                    this.commonViewMapSubscription.unsubscribe();
              }
              ctaFunctionCaller(e) {
                if (e.cta && e.cta.click.detail?.url)
                  switch (e.cta.click.detail?.url) {
                    case "addWidgetModalInDetail":
                      this.addWidgetModal(e);
                      break;
                    case "updateAPI":
                      this.updateAPI(e);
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
              constructor(e, s, t, d, l, o) {
                (this.backendService = e),
                  (this.commonService = s),
                  (this.route = t),
                  (this.activatedRoute = d),
                  (this.snackBar = l),
                  (this.dialog = o),
                  (this.viewMapId = ""),
                  (this.genericViewMapId = ""),
                  (this.viewMapTypes = []),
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
                    acceptWidgets: !1,
                    draggable: { handle: ".drag", scroll: !0 },
                  }),
                  (this.widgetsViewMapPerCardInType = []),
                  (this.widgetDataPerIdInType = []),
                  (this.widgetDataPerIdInCommon = []),
                  (this.widgetCardFieldsInType = []),
                  (this.widgetsViewMapPerCardInCommon = []),
                  (this.widgetViewMapsInType = []),
                  (this.widgetViewMaps = []),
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
                    (f) => {
                      (this.getViewMapResult = f),
                        (this.isBodyLoading = !1),
                        this.processViewMapResponse(f, d, s),
                        (this.noViewMapFound = !1);
                    },
                    (f) => {
                      console.log("!! error from read", f),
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
                  f = {},
                  h = !1;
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
                            (f = n),
                            (h = !0),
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
                  (0, c.aH)(this.widgetViewMaps, l.view.body, n),
                    (0, c.aH)(this.widgetViewMaps, l.view.header, n),
                    n.forEach((g) => {
                      let m = this.widgetViewMaps.find((M) => M._id == g);
                      this.widgetViewMapsInType.push(structuredClone(m));
                    }),
                    console.log("$complete VIewmap ", l),
                    this.commonService.setCompleteViewMap(l),
                    (this.viewMap = structuredClone(l.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    );
                  const [i, a, b, r, I] = (0, c.BT)(
                    this.viewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                  );
                  let p = "",
                    v = i,
                    w = a || [];
                  this.widgetViewMapsInType.forEach((g) => {
                    if (void 0 !== I) {
                      const [m, M, T, D, k] = (0, c.BT)(
                        g.view,
                        {},
                        [],
                        [],
                        [],
                        {},
                        [],
                      );
                      w.push(...M);
                    }
                    (v = { ...v, ...i }),
                      (this.canvasKeysInType = I),
                      console.log("These are canvas keys", i, I, g.view);
                  }),
                    this.getViewData(p, v, w, t, d);
                }
                h &&
                  (console.log("Fetching generic view map"),
                  this.getGenericViewMap(f, d));
              }
              getGenericViewMap(e, s) {
                console.log("$getting generic view map", e),
                  this.commonService.getUserCredentials();
                let l = e;
                if (null != l) {
                  let o = [];
                  (0, c.aH)(this.widgetViewMaps, l.view.body, o),
                    (0, c.aH)(this.widgetViewMaps, l.view.header, o),
                    o.forEach((p) => {
                      let v = this.widgetViewMaps.find((w) => w._id == p);
                      this.widgetViewMapsInCommon.push(structuredClone(v));
                    }),
                    (this.genericViewMapId = l._id),
                    this.commonService.setCompleteViewMap(l),
                    (this.genericViewMap = structuredClone(l.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [f, h, n, i, a] = (0, c.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                  );
                  let b = "",
                    r = f,
                    I = h || [];
                  console.log("These are canvas keys", this.genericViewMap, a),
                    this.widgetViewMapsInCommon.forEach((p) => {
                      if (((this.getFieldViewIds = []), void 0 !== a)) {
                        const [v, w, g, m, M] = (0, c.BT)(
                          p.view,
                          {},
                          [],
                          [],
                          [],
                          {},
                          [],
                        );
                        I.push(...w);
                      }
                      (r = { ...r, ...f }),
                        (this.canvasKeysInCommon = a),
                        console.log("These are canvas keys", f, a, p.view);
                    }),
                    this.getViewData(b, r, I, !0, s);
                }
              }
              getViewData(e, s, t, d, l) {
                console.log("$getting generic view map", d, structuredClone(l));
                let o = (0, c.ZN)(s, "", [], e, "", "", "");
                const f = this.commonService.getUserCredentials(),
                  h = (0, c.p)(l?.readSource) ? 0 : l?.readSource,
                  n = {
                    orgs_id: f.orgId,
                    users_id: f.userId,
                    roles_id: f.roleId,
                    fields: { ...o, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: t,
                    conditionSource: `getSource eq ${h}`,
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
                            (this.genericdata = i.result.data || {}))
                          : ((this.fields = i.result.fields),
                            (this.fieldViews = i.result.fieldView),
                            (this.data = i.result.data || {})),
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
                        this.commonService.setMagicModeLoaderListener(!1),
                        d)
                      ) {
                        if ("addRecord" == this.resourceId) {
                          const a = this.commonService.getNavbarPolicy().body,
                            b = (0, c.ln)(a, this.navigationKey);
                          console.log(
                            "NAVIGATION KEY: ",
                            b,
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
                            (this.isBodyLoading = !1));
                      } else
                        console.log("$IS GENERIC ", d, this.viewMap),
                          this.makePolicy(),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          (this.isBodyLoading = !1);
                      if ((console.log(""), (0, c.fV)(this.commonService), d)) {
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
                          this.canvasKeysInCommon.forEach((p) => {
                            (this.widgetDataPerCanvasKeyInCommon[p] = {}),
                              (this.widgetDataPerCanvasKeyInCommon[p] =
                                i.result.data[p]);
                          }),
                            Object.keys(r || {}).forEach((p) => {
                              Object.keys(this.widgetViewMapsInCommon).forEach(
                                (w) => {
                                  this.widgetViewMapsInCommon[w]._id ==
                                    r[p].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[p] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[w],
                                      ));
                                },
                              );
                            });
                        }
                        let a = Object.keys(this.widgetsViewMapPerCardInCommon),
                          b = [];
                        i.result.fields.forEach((r) => {
                          "widgets" == r.dbConfig.source && b.push(r);
                        }),
                          a.forEach((r, I) => {
                            console.log(
                              "These are the widget card fields",
                              r,
                              this.widgetCardFieldsInCommon,
                            );
                            let v = this.widgetCardFieldsInCommon.filter(
                                (m) => m._id == r,
                              )[0].value,
                              w = this.widgetsViewMapPerCardInCommon[r],
                              g = i.result.data[
                                this.canvasKeysInCommon[0]
                              ].filter((m) => m._id == v)[0];
                            (this.widgetDataPerIdInCommon[r] = g),
                              console.log(
                                "These are the viewmaps",
                                i.result.fieldView,
                                b,
                                w.view.header,
                              ),
                              (0, c.BD)(
                                w.view.header,
                                structuredClone(b),
                                i.result.fieldView,
                                structuredClone(g),
                              ),
                              (0, c.BD)(
                                w.view.body,
                                structuredClone(b),
                                i.result.fieldView,
                                g,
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
                          for (let p of this.canvasKeysInType) {
                            console.log("These are the canvas keys in type", p);
                            let v = this.getCanvasChilds(
                              this.gridsterPolicy.body,
                              p,
                            );
                            r = { ...r, ...v };
                          }
                          console.log(
                            "These are the canvas keys in type",
                            r,
                            this.gridsterPolicy.body,
                          ),
                            Object.keys(r || {}).forEach((p) => {
                              Object.keys(this.widgetViewMapsInType).forEach(
                                (w) => {
                                  this.widgetViewMapsInType[w]._id ==
                                    r[p].viewMapId &&
                                    (this.widgetsViewMapPerCardInType[p] =
                                      structuredClone(
                                        this.widgetViewMapsInType[w],
                                      ));
                                },
                              );
                            }),
                            this.canvasKeysInType.forEach((p) => {
                              (this.widgetDataPerCanvasKeyInType[p] = {}),
                                (this.widgetDataPerCanvasKeyInType[p] =
                                  i.result.data[p]);
                            });
                        }
                        let a = Object.keys(this.widgetsViewMapPerCardInType),
                          b = [];
                        i.result.fields.forEach((r) => {
                          "widgets" == r.dbConfig.source && b.push(r);
                        }),
                          a.forEach((r, I) => {
                            let v = this.widgetCardFieldsInType.filter(
                              (m) => m._id == r,
                            )[0].value;
                            Array.isArray(v) && (v = v[0]);
                            let w = this.widgetsViewMapPerCardInType[r],
                              g = {};
                            this.canvasKeysInType.forEach((m) => {
                              i.result.data[m].forEach((T) => {
                                T._id == v &&
                                  ((g = structuredClone(T)),
                                  console.log(
                                    "These are the widget card fields",
                                    g,
                                  ));
                              });
                            }),
                              (this.widgetDataPerIdInType[r] =
                                structuredClone(g)),
                              console.log(
                                "These are the viewmaps",
                                i.result.fieldView,
                                b,
                                w.view.header,
                              ),
                              (0, c.BD)(
                                w.view.header,
                                structuredClone(b),
                                structuredClone(i.result.fieldView),
                                structuredClone(g),
                              ),
                              (0, c.BD)(
                                w.view.body,
                                structuredClone(b),
                                structuredClone(i.result.fieldView),
                                structuredClone(g),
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
                  const [d, l, o, f, h] = (0, c.BT)(t.view, {}, []);
                  let n = Object.keys(d);
                  console.log("This is widget read in type"),
                    this.widgetFieldsInType.forEach((i) => {
                      if (n.includes(i.key)) {
                        console.log("This is the viewMap", i);
                        let a = s.value;
                        Array.isArray(a) && (a = a[0]);
                        let b = [];
                        this.canvasKeysInType.forEach((g) => {
                          e[g].forEach((M) => {
                            M._id == a && (b = M);
                          });
                        });
                        let r = b;
                        console.log("This is the value", r, a, b);
                        const I = this.commonService.getUserCredentials(),
                          p = {
                            orgs_id: I.orgId,
                            users_id: I.userId,
                            roles_id: I.roleId,
                            resourceId: r?._id,
                            fields: {},
                          };
                        p.fields[i.key] = 1;
                        let v = `[${r?.parameters?.map((g) => `'${g}'`).join(",")}]`,
                          w = `[${r?.resourceId.map((g) => `'${g}'`).join(",")}]`;
                        (p.fields.query = `parameters in ${v} and timeRange eq ${r?.timeRange} and resourceId in ${w} and source eq '${r?.source}' and mathOperation eq '${r?.mathOperation}'`),
                          console.log("Second Read Mock Payload", p, r),
                          this.backendService.readWidget(p).subscribe((g) => {
                            let m = r.options;
                            (m.series.data = g.body.result.data[i.key]),
                              (0, c.DG)(t.view.body, i.key, m),
                              (this.isBodyLoading = !1),
                              this.commonService.setWidgetDataListener(s._id),
                              console.log(
                                "This is output of mock second read",
                                g,
                                m,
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
                    const [d, l, o, f, h] = (0, c.BT)(t.view, {}, []);
                    let n = Object.keys(d);
                    this.widgetFieldsInCommon.forEach((i) => {
                      if (n.includes(i.key)) {
                        console.log("This is the viewMap", i);
                        let a = s.value,
                          b = [];
                        this.canvasKeysInCommon.forEach((g) => {
                          b = e[g].filter((m) => m._id == a);
                        });
                        let r = b[0];
                        console.log("This is the value", r, a, b);
                        const I = this.commonService.getUserCredentials(),
                          p = {
                            orgs_id: I.orgId,
                            users_id: I.userId,
                            roles_id: I.roleId,
                            resourceId: r?._id,
                            fields: {},
                          };
                        p.fields[i.key] = 1;
                        let v = `[${r?.parameters?.map((g) => `'${g}'`).join(",")}]`,
                          w = `[${r?.resourceId.map((g) => `'${g}'`).join(",")}]`;
                        (p.fields.query = `parameters in ${v} and timeRange eq ${r?.timeRange} and resourceId in ${w} and source eq '${r?.source}' and mathOperation eq '${r?.mathOperation}'`),
                          console.log("Second Read Mock Payload", p, r),
                          this.backendService.readWidget(p).subscribe((g) => {
                            let m = r.options;
                            (m.series.data = g.body.result.data[i.key]),
                              (0, c.DG)(t.view.body, i.key, m),
                              (this.isBodyLoading = !1),
                              this.commonService.setWidgetDataListener(s._id),
                              console.log(
                                "This is output of mock second read",
                                g,
                                m,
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
                      !(0, c.p)(e[t].childs) &&
                      void 0 !== e[t].childs
                    )
                      return e[t].childs;
                    if (!(0, c.p)(e[t].childs) && void 0 !== e[t].childs) {
                      let d = this.getCanvasChilds(e[t].childs, s);
                      if (d) return d;
                    }
                  }
              }
              makePolicy() {
                console.log(
                  "$makePolicy ",
                  structuredClone(this.gridsterPolicy),
                  structuredClone(this.viewMap),
                ),
                  console.log("gridPolicy ", this.gridsterPolicy, this.viewMap),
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
                  console.log(
                    "$making grdimensional policy ",
                    this.gridsterPolicy.body,
                    this.fields,
                    this.fieldViews,
                  ),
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
                  s = this.commonService.getMagicMode();
                e.forEach((t) => {
                  const d = (0, c.XK)(t[1240].childs, V.Fv, "1240", s);
                  console.log(
                    "findObjectWithValRepresentation ",
                    structuredClone(t),
                    this.gridsterPolicy.body,
                    d,
                  );
                  const l = Math.max(d.maxHeight[0], d.maxHeight[1]);
                  console.log("MAXHEIGHT: ", l),
                    (t[1240].layout.rows = Math.ceil(1.5 * l) + 5);
                }),
                  console.log(
                    "New gridster!Policy",
                    structuredClone(this.gridsterPolicy),
                    structuredClone(this.genericGridsterPolicy),
                  );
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
                  s = this.commonService.getMagicMode();
                e.forEach((d) => {
                  const l = (0, c.XK)(
                    this.genericGridsterPolicy.body[d._id][1240].childs,
                    V.Fv,
                    "1240",
                    s,
                  );
                  console.log("MAKE_GRIDSTER_POLICY ", l, l.maxHeight);
                  const o = Math.max(l.maxHeight[0], l.maxHeight[1]);
                  (d[1240].layout.rows = Math.ceil(1.5 * o) + 2),
                    (this.genericContainerHeight = 1.5 * o * 16 + 32);
                }),
                  Object.keys(this.genericGridsterPolicy.body),
                  console.log(
                    "New gridster",
                    structuredClone(this.genericGridsterPolicy),
                  );
              }
              updateAPI(e) {
                console.log("commented because  deprecated");
                const s = this.commonService.getUserCredentials();
                let t = (0, c.Xy)(e.fValue);
                (t._id = this.resourceId),
                  console.log("This is the payload", {
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                    data: [t],
                    collection: this.collection,
                  });
              }
              addRecord(e) {
                if ("addRecord" == this.resourceId) {
                  let s = {},
                    t = this.commonService.getGlobalSave();
                  console.log("Form value global ", t);
                  let d = Object.keys(t);
                  if (d.length > 0)
                    for (let f of d) {
                      let h = (0, c.xV)(t[f]);
                      s = (0, c.RH)(h, s);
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
                      (f) => {
                        let h = !1;
                        if (
                          ((this.isBodyLoading = !1),
                          f.data.forEach((n) => {
                            401 === n.status &&
                              ((h = !0),
                              this.snackBar.openFromComponent(
                                P.B,
                                (0, c.Wq)([], n.error.message, "write"),
                              ));
                          }),
                          !h)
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
                      (f) => {
                        console.log("!! error from updateAPI", f),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            P.B,
                            (0, c.Wq)([], ""),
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
                    for (let h of d) {
                      let n = (0, c.xV)(t[h]);
                      (s = (0, c.RH)(n, s)),
                        console.log("Add resource has been called", n);
                    }
                  (s[
                    this.collection.substring(0, this.collection.length - 1) +
                      "types_id"
                  ] = this.resourceType),
                    console.log("Add resource has been called", s);
                  const o = this.commonService.getUserCredentials(),
                    f = {
                      orgs_id: o.orgId,
                      users_id: o.userId,
                      roles_id: o.roleId,
                      data: [s],
                      collection: this.collection,
                      viewMapId: this.genericViewMapId,
                      action: 1,
                    };
                  Object.keys(s).length > 0 &&
                    (console.log("updated data in global save", f),
                    (this.isBodyLoading = !0),
                    this.backendService.write(f).subscribe(
                      (h) => {
                        this.isBodyLoading = !1;
                        const n = this.activatedRoute.snapshot.queryParams;
                        this.route.navigate(["/list"], {
                          queryParams: { collection: n.collection, key: n.key },
                        });
                      },
                      (h) => {
                        console.log("!! error from updateAPI", h),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            P.B,
                            (0, c.Wq)([], ""),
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
                    let o = (0, c.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== o && (s = o);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let o = (0, c.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== o && (t = o);
                  }
                  if (void 0 !== s && null == t) {
                    let o = [];
                    Object.keys(s.childs).forEach((h) => {
                      o.push(s.childs[h][1240].layout);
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
                    Object.keys(t.childs).forEach((h) => {
                      o.push(t.childs[h][1240].layout);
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
                  t = (0, c.zx)(s.oldValue, s.newValue);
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
                    Object.keys(t).forEach((h) => {
                      const n = l.find((i) => i[h]);
                      if (n) {
                        let i = n[h];
                        if (null != i.valueType) {
                          let a = t[h];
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
                                  ) || 23 === a.length)
                                ) {
                                  const [r, I] = a.split(", ");
                                  (!r || !I) &&
                                    (o = `${i.label}: Invalid format`);
                                  const [p, v, w] = r.split("/"),
                                    [g, m] = I.split(" "),
                                    [M, T, D] = g.split(":");
                                  (!p || !v || !w || !M || !T || !D || !m) &&
                                    (o = `${i.label}: Incomplete/Invalid date or time values`);
                                  const k = parseInt(p, 10),
                                    E = parseInt(v, 10),
                                    O = parseInt(w, 10),
                                    S = parseInt(M, 10),
                                    K = parseInt(T, 10),
                                    L = parseInt(D, 10);
                                  (E < 1 || E > 12) &&
                                    (o = `${i.label}: Invalid Date and Time`);
                                  const ae = [
                                    31,
                                    ((B = O),
                                    (B % 4 == 0 && B % 100 != 0) || B % 400 == 0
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
                                  (k < 1 || k > ae[E - 1]) &&
                                    (o = `${i.label}: Invalid Date and Time`),
                                    (O < 1e3 || O > 3500) &&
                                      (o = `${i.label}: Invalid Date`),
                                    (S < 1 || S > 12) &&
                                      (o = `${i.label}: Invalid Time`),
                                    (K < 0 || K >= 60) &&
                                      (o = `${i.label}: Invalid Time`),
                                    (L < 0 || L >= 60) &&
                                      (o = `${i.label}: Invalid Time`),
                                    "am" !== m.toLowerCase() &&
                                      "pm" !== m.toLowerCase() &&
                                      (o = `${i.label}: Invalid Time`);
                                  let R = S;
                                  "pm" === m.toLowerCase() && S < 12
                                    ? (R += 12)
                                    : "am" === m.toLowerCase() &&
                                      12 === S &&
                                      (R = 0);
                                  let ne = new Date(O, E - 1, k, R, K, L);
                                  a = (0, c.i8)(ne);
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
                                  ) || 10 === a.length)
                                ) {
                                  const [r, I, p] = a.split("/");
                                  (!r || !I || !p) &&
                                    (o = `${i.label}: Incomplete/Invalid Date`);
                                  const v = parseInt(r, 10),
                                    w = parseInt(I, 10),
                                    g = parseInt(p, 10);
                                  (w < 1 || w > 12) &&
                                    (o = `${i.label}: Invalid Date`);
                                  const M = [
                                    31,
                                    ((D = g),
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
                                  (v < 1 || v > M[w - 1]) &&
                                    (o = `${i.label}: Invalid Date`),
                                    (g < 1e3 || g > 3500) &&
                                      (o = `${i.label}: Invalid year`);
                                  let T = new Date(g, w - 1, v);
                                  a = (0, c.i8)(T);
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
                                  [p, v, w] = r.split(":");
                                (!p || !v || !w || !I) &&
                                  (o = `${i.label}: Incomplete/Invalid Time`);
                                const g = parseInt(p, 10),
                                  m = parseInt(v, 10),
                                  M = parseInt(w, 10);
                                (g < 1 || g > 12) &&
                                  (o = `${i.label}: Invalid Time`),
                                  (m < 0 || m > 59) &&
                                    (o = `${i.label}: Invalid Time`),
                                  (M < 0 || M > 59) &&
                                    (o = `${i.label}: Invalid Time`),
                                  (isNaN(g) || isNaN(m) || isNaN(M)) &&
                                    (o = `${i.label}: Invalid Time`);
                                let T = g;
                                "PM" === I.toUpperCase() && 12 !== g
                                  ? (T = g + 12)
                                  : "AM" === I.toUpperCase() &&
                                    12 === g &&
                                    (T = 0),
                                  o
                                    ? console.error(o)
                                    : ((a = 3600 * T + 60 * m + M),
                                      console.log(
                                        a,
                                        "successfully changed and saved",
                                      ));
                              }
                              (i[1240].valRepresentation == V.HJ.DATE_PICKER ||
                                i[1240].valRepresentation ==
                                  V.HJ.DATE_TIME_PICKER) &&
                                (a = this.utcToEpoch(a)),
                                (t[h] = a),
                                console.log(
                                  "inside epoch conversion",
                                  typeof a,
                                  a,
                                  t[h],
                                );
                            }
                            this.isNumeric(a)
                              ? ((t[h] = parseInt(t[h])),
                                console.log("epoch valid integer ", a, t[h]))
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
                                this.isNumeric(a) && (t[h] = parseFloat(a)),
                                Number.isInteger(parseFloat(a))
                                  ? ((t[h] = parseFloat(t[h])),
                                    console.log(
                                      "converting to float",
                                      typeof t[h],
                                      t[h],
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
                                        : (t[h] = +a)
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
                                  (t[h] = a));
                          if (o && o.length > 0) return void this.throwError(o);
                          console.log("matching value type...", typeof a, t[h]);
                        }
                      }
                      var D, B;
                      console.log(h, t[h]);
                    }),
                  0 == Object.keys(t).length)
                )
                  return void this.snackBar.openFromComponent(P.B, {
                    duration: 2e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "No changes to save" },
                  });
                let f = {};
                if (
                  ((0, c.p)(e.partialEdit) || e.partialEdit
                    ? (f = t)
                    : (console.log("$partialEdit ", s, e.partialEdit),
                      (f = (0, c.cg)(s.oldValue, s.newValue))),
                  !o)
                ) {
                  const h = this.commonService.getUserCredentials();
                  t._id = this.resourceId;
                  let n = {
                    orgs_id: h.orgId,
                    users_id: h.userId,
                    roles_id: h.roleId,
                    data: [f],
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
                        const a = (0, c.nO)(i.data[0].data);
                        (this.data = { ...this.data, ...a }),
                          (this.genericdata = { ...this.genericdata, ...a }),
                          console.log("$updated data ", this.data, a),
                          this.viewMap && this.makePolicy(),
                          this.makeGenericPolicy(),
                          this.commonService.clearGlobalSave(),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            P.B,
                            (0, c.Wq)(i.data, i.message),
                          );
                      },
                      (i) => {
                        console.log("!! error from updateAPI", i),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            P.B,
                            (0, c.Wq)([], ""),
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
                    const f = this.findMatchingFields(l.childs, s);
                    t = t.concat(f);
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
                      ? ((s = (0, c.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (t = this.entireCommonViewMap))
                      : !d &&
                        l &&
                        ((s = (0, c.QM)(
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
                let f,
                  l = [],
                  o = [];
                t && !d
                  ? ((o = structuredClone(this.widgetCardFieldsInCommon)),
                    (f = this.widgetDataPerCanvasKeyInCommon))
                  : !t &&
                    d &&
                    ((o = structuredClone(this.widgetCardFieldsInType)),
                    (f = this.widgetDataPerCanvasKeyInType));
                let h = {};
                void 0 !== f[e.canvasId] &&
                  f[e.canvasId].forEach((a) => {
                    a._id !== e.resourceId && l.push(a._id);
                  }),
                  (h._id = this.resourceId),
                  (h[e.canvasId] = l);
                const n = this.commonService.getUserCredentials(),
                  i = {
                    orgs_id: n.orgId,
                    users_id: n.userId,
                    roles_id: n.roleId,
                    data: [h],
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
                this.snackBar.openFromComponent(P.B, (0, c.Wq)([], e));
              }
              isNumeric(e) {
                return /^\d+$/.test(e);
              }
              static #e = (this.ɵfac = function (s) {
                return new (s || y)(
                  u.Y36(G.v),
                  u.Y36(A.v),
                  u.Y36(_.F0),
                  u.Y36(_.gz),
                  u.Y36(W.ux),
                  u.Y36(H.uw),
                );
              });
              static #i = (this.ɵcmp = u.Xpm({
                type: y,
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
                    "autoHeight",
                    "gridstackOptions",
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
                    "autoHeight",
                    "gridstackOptions",
                  ],
                  [1, "overlayDetailLoader"],
                ],
                template: function (s, t) {
                  1 & s &&
                    (u.YNc(0, Y, 1, 0, "app-breadcrumb", 0),
                    u.YNc(1, Z, 5, 3, "div", 1),
                    u.YNc(2, X, 1, 0, "div", 2)),
                    2 & s &&
                      (u.Q6J("ngIf", !t.isMagicModeEnabled),
                      u.xp6(1),
                      u.Q6J("ngIf", !t.isBodyLoading),
                      u.xp6(1),
                      u.Q6J("ngIf", t.isBodyLoading));
                },
                dependencies: [$.O5, $.PC, j.q, U.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}',
                ],
              }));
            }
            return y;
          })(),
        },
      ];
      let ie = (() => {
        class y {
          static #e = (this.ɵfac = function (s) {
            return new (s || y)();
          });
          static #i = (this.ɵmod = u.oAB({ type: y }));
          static #t = (this.ɵinj = u.cJS({
            imports: [_.Bz.forChild(ee), _.Bz],
          }));
        }
        return y;
      })();
      var te = C(6372),
        se = C(512);
      let oe = (() => {
        class y {
          static #e = (this.ɵfac = function (s) {
            return new (s || y)();
          });
          static #i = (this.ɵmod = u.oAB({ type: y }));
          static #t = (this.ɵinj = u.cJS({
            imports: [$.ez, ie, se.h, te.MainModule],
          }));
        }
        return y;
      })();
    },
  },
]);
