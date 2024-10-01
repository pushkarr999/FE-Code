"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [533],
  {
    5533: (q, _, C) => {
      C.r(_), C.d(_, { DetailViewModule: () => Z });
      var P = C(1896),
        O = C(8937),
        V = C(5500),
        n = C(8612),
        a = C(5879),
        K = C(7462),
        B = C(4658),
        L = C(2939),
        E = C(7700),
        k = C(6814),
        x = C(796),
        R = C(5013);
      function W(p, T) {
        1 & p && a._UZ(0, "app-breadcrumb");
      }
      function G(p, T) {
        if (
          (1 & p &&
            (a.TgZ(0, "div", 8), a._UZ(1, "app-ui-builder", 9), a.qZA()),
          2 & p)
        ) {
          const e = a.oxw(2);
          a.xp6(1),
            a.Q6J("bgColor", "#fff")(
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
      const j = function (p) {
        return { height: p, display: "block" };
      };
      function A(p, T) {
        if ((1 & p && a._UZ(0, "app-ui-builder", 10), 2 & p)) {
          const e = a.oxw(2);
          a.Q6J(
            "ngStyle",
            a.VKq(
              11,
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
          )("gridstackOptions", e.gridstackOptions);
        }
      }
      function U(p, T) {
        if ((1 & p && a._UZ(0, "app-ui-builder", 11), 2 & p)) {
          const e = a.oxw(2);
          a.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
            "gridKey",
            "body",
          )("viewMap", e.viewMap)("tabContainer", !0)(
            "viewMapType",
            e.viewMapType,
          )("viewMapId", e.viewMapId + "header")("totalColumns", 12)(
            "gridstackOptions",
            e.gridstackOptions,
          );
        }
      }
      function $(p, T) {
        if (
          (1 & p &&
            (a.TgZ(0, "div", 3),
            a.YNc(1, G, 2, 7, "div", 4),
            a.TgZ(2, "div", 5),
            a.YNc(3, A, 1, 13, "app-ui-builder", 6),
            a.YNc(4, U, 1, 9, "app-ui-builder", 7),
            a.qZA()()),
          2 & p)
        ) {
          const e = a.oxw();
          a.xp6(1),
            a.Q6J("ngIf", !e.isMagicModeEnabled),
            a.xp6(2),
            a.Q6J("ngIf", !e.isBodyLoading && e.genericGridsterPolicy.body),
            a.xp6(1),
            a.Q6J("ngIf", !e.isBodyLoading && !e.noViewMapFound);
        }
      }
      function H(p, T) {
        1 & p && a._UZ(0, "div", 12);
      }
      const N = [
        {
          path: "",
          component: (() => {
            class p {
              ngOnInit() {
                console.log("Detail View is not init"),
                  (this.widgetDeleteSubscription = this.commonService
                    .getWidgetDeleteListener()
                    .subscribe((e) => {
                      console.log("Delete this widget ", e),
                        this.deleteWidgetField(e);
                    })),
                  this.route.url.includes("magic=true") &&
                    (this.isMagicModeEnabled = !0),
                  setTimeout(() => {
                    "addRecord" == this.resourceId
                      ? this.getViewMap("00000000", !0, !1)
                      : "addResource" == this.resourceId
                        ? (this.getViewMap("00000000", !0, !1, !0),
                          this.getViewMap(this.resourceType, !1, !1, !0))
                        : this.getViewMap();
                  }, 2e3),
                  (this.pageListener = this.commonService
                    .getPageListener()
                    .subscribe((e) => {
                      (this.viewMap =
                        this.commonService.getViewDetails().viewMap),
                        (this.viewMapId =
                          this.commonService.getViewDetails().viewMapId),
                        console.log("get page listener ", e, this.viewMapTypes),
                        this.viewMapTypes.length > 0 &&
                          (this.getViewMap(this.viewMapTypes[0]._id, !0),
                          void 0 !== this.viewMapTypes[1] &&
                            this.getViewMap(this.viewMapTypes[1]._id));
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
                      const t = this.route.url.replace("detail", "list");
                      this.route.navigateByUrl(t);
                    }
                    null != e.collection &&
                      ((this.collection = e.collection),
                      "workflows" == this.collection && (this.isWorkflow = !0)),
                      this.commonService.setNavigationKey(e.key);
                  }),
                  (this.getTriggerGetViewMapSubscription = this.commonService
                    .getTriggerGetViewMap()
                    .subscribe((e) => {
                      console.log("trgigger getViewMap", e, this.resourceId),
                        (this.viewMapTypes = e),
                        e.length > 0 &&
                          null == this.resourceId &&
                          this.getViewMap(e[0]._id, !0);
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
                  this.getTriggerGetViewMapSubscription &&
                    this.getTriggerGetViewMapSubscription.unsubscribe(),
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
                  }
              }
              constructor(e, t, o, d, w, r) {
                (this.backendService = e),
                  (this.commonService = t),
                  (this.route = o),
                  (this.activatedRoute = d),
                  (this.snackBar = w),
                  (this.dialog = r),
                  (this.viewMapId = ""),
                  (this.genericViewMapId = ""),
                  (this.viewMapTypes = []),
                  (this.isGenericSelected = !0),
                  (this.genericContainerHeight = 0),
                  (this.isMagicModeEnabled = !1),
                  (this.isBodyLoading = !0),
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
                  (this.widgetViewMaps = []);
              }
              getViewMap(e, t, o, d) {
                const w = this.commonService.getUserCredentials();
                let r = {
                  orgs_id: w.orgId,
                  users_id: w.userId,
                  roles_id: w.roleId,
                  actionType: 2,
                  source: this.collection,
                  viewType: 2,
                };
                null == o && (r.resourceId = this.resourceId),
                  null != e &&
                    e.length > 0 &&
                    ((r.actionType = 3), (r.type = e)),
                  console.log("isMagicModeEnabled ", this.isMagicModeEnabled),
                  (this.isLoading = !0),
                  (this.isBodyLoading = !0),
                  (this.noViewMapFound = !1),
                  this.backendService.getViewMap(r).subscribe(
                    (l) => {
                      let s;
                      console.log("!! response from getViewMap", l),
                        (this.isLoading = !1),
                        null == this.viewMapTypes &&
                          (this.viewMapTypes.push([]),
                          this.viewMapTypes.push([]));
                      let y = 0,
                        u = {},
                        h = !1;
                      if (
                        (l.result.viewmaps.forEach((i) => {
                          "widgets" != i.source && (y += 1);
                        }),
                        1 == y && null == d && (this.noViewMapFound = !0),
                        l.result.viewmaps.forEach((i) => {
                          "00000000" !== i.type &&
                          4 != i.viewType &&
                          null == i.resourceId
                            ? ((s = i),
                              (this.viewMapId = i._id),
                              (this.viewMapType = i.type),
                              (this.entireTypeViewMap = structuredClone(i)),
                              (this.viewMapTypes[1] = { _id: i.type }))
                            : "00000000" == i.type &&
                                4 != i.viewType &&
                                (null == i.resourceId ||
                                  (i.resourceId && "00000000" == i.resourceId))
                              ? ((this.viewMapTypes[0] = { _id: "00000000" }),
                                (u = i),
                                (h = !0),
                                (this.entireCommonViewMap = structuredClone(i)))
                              : 4 == i.viewType
                                ? this.widgetViewMaps.push(structuredClone(i))
                                : 2 == i.viewType &&
                                  i.resourceId &&
                                  "00000000" != i.resourceId &&
                                  ((s = i),
                                  (this.viewMapId = i._id),
                                  (this.entireTypeViewMap = structuredClone(i)),
                                  (this.viewMapType = i.resourceId),
                                  (this.viewMapTypes[1] = {
                                    _id: i.resourceId,
                                  }));
                        }),
                        null != s)
                      ) {
                        let i = [];
                        (0, n.aH)(this.widgetViewMaps, s.view.body, i),
                          (0, n.aH)(this.widgetViewMaps, s.view.header, i),
                          i.forEach((D) => {
                            let F = this.widgetViewMaps.find((S) => S._id == D);
                            this.widgetViewMapsInType.push(structuredClone(F));
                          }),
                          this.commonService.setCompleteViewMap(s),
                          (this.viewMap = structuredClone(s.view)),
                          this.commonService.setViewDetails(
                            this.viewMap,
                            this.viewMapId,
                          );
                        const [f, c, g, v, I] = (0, n.BT)(
                          this.viewMap,
                          {},
                          [],
                          [],
                          [],
                          {},
                          [],
                        );
                        let m = "",
                          M = f,
                          b = c || [];
                        this.widgetViewMapsInType.forEach((D) => {
                          if (void 0 !== I) {
                            const [F, S, X, ee, ie] = (0, n.BT)(
                              D.view,
                              {},
                              [],
                              [],
                              [],
                              {},
                              [],
                            );
                            b.push(...S);
                          }
                          (M = { ...M, ...f }),
                            (this.canvasKeysInType = I),
                            console.log("These are canvas keys", f, I, D.view);
                        }),
                          this.getViewData(m, M, b, t);
                      }
                      h && this.getGenericViewMap(u);
                    },
                    (l) => {
                      console.log("!! error from read", l),
                        (this.isLoading = !1),
                        (this.isBodyLoading = !1),
                        (this.noViewMapFound = !0);
                    },
                  );
              }
              getGenericViewMap(e) {
                console.log("$getting generic view map", e),
                  this.commonService.getUserCredentials();
                let d = e;
                if (null != d) {
                  let w = [];
                  (0, n.aH)(this.widgetViewMaps, d.view.body, w),
                    (0, n.aH)(this.widgetViewMaps, d.view.header, w),
                    w.forEach((c) => {
                      let g = this.widgetViewMaps.find((v) => v._id == c);
                      this.widgetViewMapsInCommon.push(structuredClone(g));
                    }),
                    (this.genericViewMapId = d._id),
                    this.commonService.setCompleteViewMap(d),
                    (this.genericViewMap = structuredClone(d.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [r, l, s, y, u] = (0, n.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                  );
                  let h = "",
                    i = r,
                    f = l || [];
                  console.log("These are canvas keys", this.genericViewMap, u),
                    this.widgetViewMapsInCommon.forEach((c) => {
                      if (((this.getFieldViewIds = []), void 0 !== u)) {
                        const [g, v, I, m, M] = (0, n.BT)(
                          c.view,
                          {},
                          [],
                          [],
                          [],
                          {},
                          [],
                        );
                        f.push(...v);
                      }
                      (i = { ...i, ...r }),
                        (this.canvasKeysInCommon = u),
                        console.log("These are canvas keys", r, u, c.view);
                    }),
                    this.getViewData(h, i, f, !0);
                }
              }
              getViewData(e, t, o, d) {
                console.log("$getting generic view map", d);
                let w = (0, n.ZN)(t, "", [], e, "", "", "");
                const r = this.commonService.getUserCredentials(),
                  l = {
                    orgs_id: r.orgId,
                    users_id: r.userId,
                    roles_id: r.roleId,
                    fields: { ...w, query: `_id eq '${this.resourceId}'` },
                    fieldViews: o,
                    collection: this.collection,
                  };
                (this.isLoading = !0),
                  this.backendService.readv4(l).subscribe(
                    (s) => {
                      console.log(
                        "!! result of getViewData()",
                        this.genericViewMap,
                        this.viewMap,
                        d,
                        s,
                        l,
                      ),
                        (this.isLoading = !1),
                        d
                          ? ((this.genericFields = s.result.fields),
                            (this.genericFieldViews = s.result.fieldView),
                            (this.genericdata = s.result.data || {}))
                          : ((this.fields = s.result.fields),
                            (this.fieldViews = s.result.fieldView),
                            (this.data = s.result.data || {})),
                        console.log(
                          "search result: ",
                          s,
                          "viewMap ",
                          this.viewMap,
                        ),
                        d
                          ? (this.genericGridsterPolicy.header =
                              structuredClone(this.genericViewMap.header))
                          : (this.gridsterPolicy.header = structuredClone(
                              this.viewMap.header,
                            )),
                        (0, n.BD)(
                          d
                            ? this.genericGridsterPolicy.header
                            : this.gridsterPolicy.header,
                          s.result.fields,
                          s.result.fieldView,
                          s.result.data,
                        ),
                        d
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              this.genericViewMap.body,
                            ))
                          : (this.gridsterPolicy.body = structuredClone(
                              this.viewMap.body,
                            )),
                        (0, n.BD)(
                          d
                            ? this.genericGridsterPolicy.body
                            : this.gridsterPolicy.body,
                          s.result.fields,
                          s.result.fieldView,
                          s.result.data,
                        );
                      let y = Object.keys(this.genericGridsterPolicy.body);
                      if (((this.genericContainerHeight = 0), y.length > 0)) {
                        console.log(
                          "These are the childs now",
                          this.genericGridsterPolicy.body[y[0]].childs,
                        );
                        let u = this.genericGridsterPolicy.body[y[0]],
                          h = 0,
                          i = 0;
                        u &&
                          Object.keys(u.childs).forEach((c) => {
                            let g = u.childs[c][1240].layout;
                            0 == g.x
                              ? ((h +=
                                  27 == u.childs[c][1240].valRepresentation
                                    ? g.rows - 2
                                    : g.rows),
                                2 == g.cols && (i += g.rows))
                              : 1 == g.x &&
                                (i +=
                                  27 == u.childs[c][1240].valRepresentation
                                    ? g.rows - 2
                                    : g.rows),
                              (this.genericContainerHeight =
                                Math.max(h, i) + 1);
                          }),
                          (this.genericContainerHeight =
                            24 * this.genericContainerHeight),
                          console.log(
                            "These are rows in common",
                            this.genericContainerHeight,
                          );
                      }
                      if (
                        (this.viewMap &&
                          ((this.gridsterPolicy.footer = structuredClone(
                            this.viewMap.footer,
                          )),
                          (0, n.BD)(
                            this.gridsterPolicy.footer,
                            s.result.fields,
                            s.result.fieldView,
                            s.result.data,
                          )),
                        console.log(
                          "New gridster after footer",
                          structuredClone(this.gridsterPolicy),
                        ),
                        this.commonService.setMagicModeLoaderListener(!1),
                        d ? this.makeGenericPolicy() : this.makePolicy(),
                        d)
                      ) {
                        if (
                          (console.log("This is the generic"),
                          (this.widgetFieldsInCommon = s.result.fields.filter(
                            (i) => 109 == i.type,
                          )),
                          (this.widgetCardFieldsInCommon =
                            s.result.fields.filter((i) => 15 == i.type)),
                          console.log(
                            "$widget Fields ",
                            this.widgetFieldsInCommon,
                            this.widgetCardFieldsInCommon,
                          ),
                          void 0 !== this.canvasKeysInCommon &&
                            this.canvasKeysInCommon.length > 0)
                        ) {
                          let i = this.getCanvasChilds(
                            this.genericGridsterPolicy.body,
                            this.canvasKeysInCommon[0],
                          );
                          this.canvasKeysInCommon.forEach((c) => {
                            (this.widgetDataPerCanvasKeyInCommon[c] = {}),
                              (this.widgetDataPerCanvasKeyInCommon[c] =
                                s.result.data[c]);
                          }),
                            Object.keys(i || {}).forEach((c) => {
                              Object.keys(this.widgetViewMapsInCommon).forEach(
                                (v) => {
                                  this.widgetViewMapsInCommon[v]._id ==
                                    i[c].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[c] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[v],
                                      ));
                                },
                              );
                            });
                        }
                        let u = Object.keys(this.widgetsViewMapPerCardInCommon),
                          h = [];
                        s.result.fields.forEach((i) => {
                          "widgets" == i.dbConfig.source && h.push(i);
                        }),
                          u.forEach((i, f) => {
                            console.log(
                              "These are the widget card fields",
                              i,
                              this.widgetCardFieldsInCommon,
                            );
                            let g = this.widgetCardFieldsInCommon.filter(
                                (m) => m._id == i,
                              )[0].value,
                              v = this.widgetsViewMapPerCardInCommon[i],
                              I = s.result.data[
                                this.canvasKeysInCommon[0]
                              ].filter((m) => m._id == g)[0];
                            (this.widgetDataPerIdInCommon[i] = I),
                              console.log(
                                "These are the viewmaps",
                                s.result.fieldView,
                                h,
                                v.view.header,
                              ),
                              (0, n.BD)(
                                v.view.header,
                                structuredClone(h),
                                s.result.fieldView,
                                structuredClone(I),
                              ),
                              (0, n.BD)(
                                v.view.body,
                                structuredClone(h),
                                s.result.fieldView,
                                I,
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
                          this.widgetReadInCommon(s.result.data);
                      } else {
                        if (
                          (console.log("This is the generic"),
                          (this.widgetFieldsInType = s.result.fields.filter(
                            (i) => 109 == i.type,
                          )),
                          (this.widgetCardFieldsInType = s.result.fields.filter(
                            (i) => 15 == i.type,
                          )),
                          console.log(
                            "$widget Fields ",
                            this.widgetFieldsInType,
                            this.widgetCardFieldsInType,
                          ),
                          this.canvasKeysInType &&
                            this.canvasKeysInType.length > 0)
                        ) {
                          let i = {};
                          for (let c of this.canvasKeysInType) {
                            console.log("These are the canvas keys in type", c);
                            let g = this.getCanvasChilds(
                              this.gridsterPolicy.body,
                              c,
                            );
                            i = { ...i, ...g };
                          }
                          console.log(
                            "These are the canvas keys in type",
                            i,
                            this.gridsterPolicy.body,
                          ),
                            Object.keys(i || {}).forEach((c) => {
                              Object.keys(this.widgetViewMapsInType).forEach(
                                (v) => {
                                  this.widgetViewMapsInType[v]._id ==
                                    i[c].viewMapId &&
                                    (this.widgetsViewMapPerCardInType[c] =
                                      structuredClone(
                                        this.widgetViewMapsInType[v],
                                      ));
                                },
                              );
                            }),
                            this.canvasKeysInType.forEach((c) => {
                              (this.widgetDataPerCanvasKeyInType[c] = {}),
                                (this.widgetDataPerCanvasKeyInType[c] =
                                  s.result.data[c]);
                            });
                        }
                        let u = Object.keys(this.widgetsViewMapPerCardInType),
                          h = [];
                        s.result.fields.forEach((i) => {
                          "widgets" == i.dbConfig.source && h.push(i);
                        }),
                          u.forEach((i, f) => {
                            let g = this.widgetCardFieldsInType.filter(
                              (m) => m._id == i,
                            )[0].value;
                            Array.isArray(g) && (g = g[0]);
                            let v = this.widgetsViewMapPerCardInType[i],
                              I = {};
                            this.canvasKeysInType.forEach((m) => {
                              s.result.data[m].forEach((b) => {
                                b._id == g &&
                                  ((I = structuredClone(b)),
                                  console.log(
                                    "These are the widget card fields",
                                    I,
                                  ));
                              });
                            }),
                              (this.widgetDataPerIdInType[i] =
                                structuredClone(I)),
                              console.log(
                                "These are the viewmaps",
                                s.result.fieldView,
                                h,
                                v.view.header,
                              ),
                              (0, n.BD)(
                                v.view.header,
                                structuredClone(h),
                                structuredClone(s.result.fieldView),
                                structuredClone(I),
                              ),
                              (0, n.BD)(
                                v.view.body,
                                structuredClone(h),
                                structuredClone(s.result.fieldView),
                                structuredClone(I),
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
                          this.widgetReadInType(s.result.data);
                      }
                    },
                    (s) => {
                      console.log("!! error from read", s),
                        this.commonService.setMagicModeLoaderListener(!1),
                        (this.isBodyLoading = !1),
                        (this.isLoading = !1);
                    },
                  );
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((t) => {
                  let o = this.widgetsViewMapPerCardInType[t._id];
                  const [d, w, r, l, s] = (0, n.BT)(o.view, {}, []);
                  let y = Object.keys(d);
                  console.log("This is widget read in type"),
                    this.widgetFieldsInType.forEach((u) => {
                      if (y.includes(u.key)) {
                        console.log("This is the viewMap", u);
                        let h = t.value;
                        Array.isArray(h) && (h = h[0]);
                        let i = [];
                        this.canvasKeysInType.forEach((m) => {
                          e[m].forEach((b) => {
                            b._id == h && (i = b);
                          });
                        });
                        let f = i;
                        console.log("This is the value", f, h, i);
                        const c = this.commonService.getUserCredentials(),
                          g = {
                            orgs_id: c.orgId,
                            users_id: c.userId,
                            roles_id: c.roleId,
                            resourceId: f?._id,
                            fields: {},
                          };
                        g.fields[u.key] = 1;
                        let v = `[${f?.parameters?.map((m) => `'${m}'`).join(",")}]`,
                          I = `[${f?.resourceId.map((m) => `'${m}'`).join(",")}]`;
                        (g.fields.query = `parameters in ${v} and timeRange eq ${f?.timeRange} and resourceId in ${I} and source eq '${f?.source}' and mathOperation eq '${f?.mathOperation}'`),
                          console.log("Second Read Mock Payload", g, f),
                          this.backendService.readWidget(g).subscribe((m) => {
                            let M = f.options;
                            (M.series.data = m.body.result.data[u.key]),
                              (0, n.DG)(o.view.body, u.key, M),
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
                    let o = this.widgetsViewMapPerCardInCommon[t._id];
                    const [d, w, r, l, s] = (0, n.BT)(o.view, {}, []);
                    let y = Object.keys(d);
                    this.widgetFieldsInCommon.forEach((u) => {
                      if (y.includes(u.key)) {
                        console.log("This is the viewMap", u);
                        let h = t.value,
                          i = [];
                        this.canvasKeysInCommon.forEach((m) => {
                          i = e[m].filter((M) => M._id == h);
                        });
                        let f = i[0];
                        console.log("This is the value", f, h, i);
                        const c = this.commonService.getUserCredentials(),
                          g = {
                            orgs_id: c.orgId,
                            users_id: c.userId,
                            roles_id: c.roleId,
                            resourceId: f?._id,
                            fields: {},
                          };
                        g.fields[u.key] = 1;
                        let v = `[${f?.parameters?.map((m) => `'${m}'`).join(",")}]`,
                          I = `[${f?.resourceId.map((m) => `'${m}'`).join(",")}]`;
                        (g.fields.query = `parameters in ${v} and timeRange eq ${f?.timeRange} and resourceId in ${I} and source eq '${f?.source}' and mathOperation eq '${f?.mathOperation}'`),
                          console.log("Second Read Mock Payload", g, f),
                          this.backendService.readWidget(g).subscribe((m) => {
                            let M = f.options;
                            (M.series.data = m.body.result.data[u.key]),
                              (0, n.DG)(o.view.body, u.key, M),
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
                  for (let o in e) {
                    if (
                      e[o].key == t &&
                      !(0, n.p)(e[o].childs) &&
                      void 0 !== e[o].childs
                    )
                      return e[o].childs;
                    if (!(0, n.p)(e[o].childs) && void 0 !== e[o].childs) {
                      let d = this.getCanvasChilds(e[o].childs, t);
                      if (d) return d;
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
                  console.log(
                    "$making grdimensional policy ",
                    this.gridsterPolicy.body,
                    this.fields,
                    this.fieldViews,
                  ),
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
                    ),
                  console.log(
                    "New gridster",
                    structuredClone(this.gridsterPolicy),
                  ),
                  (this.isBodyLoading = !1);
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
                  ),
                  console.log(
                    "New gridster",
                    structuredClone(this.genericGridsterPolicy),
                  ),
                  (this.isBodyLoading = !1);
              }
              updateAPI(e) {
                console.log("commented because  deprecated");
                const t = this.commonService.getUserCredentials();
                let o = (0, n.Xy)(e.fValue);
                (o._id = this.resourceId),
                  console.log("This is the payload", {
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
                    data: [o],
                    collection: this.collection,
                  });
              }
              addRecord(e) {
                if ("addRecord" == this.resourceId) {
                  let t = {},
                    o = this.commonService.getGlobalSave();
                  console.log("Form value global ", o);
                  let d = Object.keys(o);
                  if (d.length > 0)
                    for (let l of d) {
                      let s = (0, n.xV)(o[l]);
                      t = (0, n.RH)(s, t);
                    }
                  const w = this.commonService.getUserCredentials(),
                    r = {
                      orgs_id: w.orgId,
                      users_id: w.userId,
                      roles_id: w.roleId,
                      data: [t],
                      collection: this.collection,
                      viewMapId: this.genericViewMapId,
                      action: 1,
                    };
                  Object.keys(t).length > 0 &&
                    (console.log("updated data in global save", r),
                    (this.isBodyLoading = !0),
                    this.backendService.write(r).subscribe(
                      (l) => {
                        let s = !1;
                        if (
                          ((this.isBodyLoading = !1),
                          l.data.forEach((y) => {
                            401 === y.status &&
                              ((s = !0),
                              this.snackBar.openFromComponent(V.B, {
                                duration: 5e3,
                                horizontalPosition: "start",
                                verticalPosition: "bottom",
                                data: { isError: !0, title: y.message },
                              }));
                          }),
                          !s)
                        ) {
                          this.commonService.clearGlobalSave();
                          const y = this.activatedRoute.snapshot.queryParams;
                          this.route.navigate(["/list"], {
                            queryParams: {
                              collection: y.collection,
                              key: y.key,
                            },
                          });
                        }
                      },
                      (l) => {
                        console.log("!! error from updateAPI", l),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            V.B,
                            (0, n.Wq)([], ""),
                          );
                      },
                    )),
                    console.log("Add Record has been called", t);
                } else this.globalSubmit(e);
              }
              addResource(e) {
                if ("addResource" == this.resourceId) {
                  let t = {},
                    o = this.commonService.getGlobalSave(),
                    d = Object.keys(o);
                  if (d.length > 0)
                    for (let s of d) {
                      let y = (0, n.xV)(o[s]);
                      (t = (0, n.RH)(y, t)),
                        console.log("Add resource has been called", y);
                    }
                  (t[
                    this.collection.substring(0, this.collection.length - 1) +
                      "types_id"
                  ] = this.resourceType),
                    console.log("Add resource has been called", t);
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
                    (console.log("updated data in global save", l),
                    (this.isBodyLoading = !0),
                    this.backendService.write(l).subscribe(
                      (s) => {
                        this.isBodyLoading = !1;
                      },
                      (s) => {
                        console.log("!! error from updateAPI", s),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            V.B,
                            (0, n.Wq)([], ""),
                          );
                      },
                    ));
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let t,
                    o,
                    d = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let r = (0, n.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== r && (t = r);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let r = (0, n.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== r && (o = r);
                  }
                  if (void 0 !== t && null == o) {
                    let r = [];
                    Object.keys(t.childs).forEach((s) => {
                      r.push(t.childs[s][1240].layout);
                    }),
                      (d = {
                        widgets: structuredClone(Object.values(t.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: t.key,
                          viewMapId: this.entireCommonViewMap._id,
                          viewMap: this.entireCommonViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: r,
                      });
                  } else if (null == t && void 0 !== o) {
                    let r = [];
                    Object.keys(o.childs).forEach((s) => {
                      r.push(o.childs[s][1240].layout);
                    }),
                      (d = {
                        widgets: structuredClone(Object.values(o.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: o.key,
                          viewMapId: this.entireTypeViewMap._id,
                          viewMap: this.entireTypeViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: r,
                      });
                  } else console.error("No Canvas Found");
                  this.dialog.open(O.I, {
                    height: "75vh",
                    width: "60vw",
                    data: d,
                  });
                }
              }
              globalSubmit(e) {
                console.log(
                  "Global Submit has been called",
                  this.commonService.getGlobalSave(),
                  this.resourceId,
                );
                let t = {},
                  o = this.commonService.getGlobalSave(),
                  d = Object.keys(o);
                if (d.length > 0)
                  for (let l of d) {
                    let s = (0, n.xV)(o[l]);
                    t = (0, n.RH)(s, t);
                  }
                const w = this.commonService.getUserCredentials();
                t._id = this.resourceId;
                const r = {
                  orgs_id: w.orgId,
                  users_id: w.userId,
                  roles_id: w.roleId,
                  data: [t],
                  collection: this.collection,
                  typeId: this.viewMapType,
                  viewMapId: this.viewMapId || this.genericViewMapId,
                  action: 1,
                };
                console.log("updated data in global save", r),
                  (this.isBodyLoading = !0),
                  this.backendService.updateAPI(r).subscribe(
                    (l) => {
                      console.log("UPDATE API RESULTS ", l),
                        console.log("UPDATE API RESULTS ", l);
                      const s = (0, n.nO)(l.data);
                      (this.data = { ...this.data, ...s }),
                        this.makePolicy(),
                        this.commonService.clearGlobalSave(),
                        this.snackBar.openFromComponent(
                          V.B,
                          (0, n.Wq)(l.data, l.message),
                        );
                    },
                    (l) => {
                      console.log("!! error from updateAPI", l),
                        this.snackBar.openFromComponent(V.B, (0, n.Wq)([], ""));
                    },
                  );
              }
              deleteWidgetField(e) {
                const t = this.commonService.getUserCredentials(),
                  o = {
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
                    collection: "fields",
                    resourceIds: [e._id],
                  };
                (this.isBodyLoading = !0),
                  this.backendService.delete(o).subscribe(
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
                let o,
                  t = !1;
                if (e.fieldviews_id) {
                  let d = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireCommonViewMap.view.body,
                      e.fieldviews_id,
                    ),
                    w = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireTypeViewMap.view.body,
                      e.fieldviews_id,
                    );
                  if (
                    (d && !w
                      ? ((t = (0, n.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (o = this.entireCommonViewMap))
                      : !d &&
                        w &&
                        ((t = (0, n.QM)(
                          this.entireTypeViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (o = this.entireTypeViewMap)),
                    t)
                  ) {
                    const r = this.commonService.getUserCredentials();
                    this.backendService
                      .updateAPI({
                        orgs_id: r.orgId,
                        users_id: r.userId,
                        roles_id: r.roleId,
                        data: [{ _id: o._id, view: o.view }],
                        action: 1,
                        collection: "viewmaps",
                      })
                      .subscribe(
                        (y) => {
                          console.log("!! response from updateAPI", y),
                            this.updateResource(e, o, d, w);
                        },
                        (y) => {
                          console.log("!! error from updateAPI", y);
                        },
                      );
                  }
                }
              }
              updateResource(e, t, o, d) {
                let l,
                  w = [],
                  r = [];
                o && !d
                  ? ((r = structuredClone(this.widgetCardFieldsInCommon)),
                    (l = this.widgetDataPerCanvasKeyInCommon))
                  : !o &&
                    d &&
                    ((r = structuredClone(this.widgetCardFieldsInType)),
                    (l = this.widgetDataPerCanvasKeyInType));
                let s = {};
                void 0 !== l[e.canvasId] &&
                  l[e.canvasId].forEach((h) => {
                    h._id !== e.resourceId && w.push(h._id);
                  }),
                  (s._id = this.resourceId),
                  (s[e.canvasId] = w);
                const y = this.commonService.getUserCredentials(),
                  u = {
                    orgs_id: y.orgId,
                    users_id: y.userId,
                    roles_id: y.roleId,
                    data: [s],
                    collection: this.collection,
                    viewMapId: t._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (u.typeId = this.viewMapType),
                  this.backendService.updateAPI(u).subscribe(
                    (h) => {
                      console.log("!! response from updateAPI", h),
                        (this.isBodyLoading = !1);
                    },
                    (h) => {
                      console.log("!! error from updateAPI", h);
                    },
                  );
              }
              checkIfFieldViewIsPresentInViewMap(e, t) {
                for (let o in e)
                  if (
                    e.hasOwnProperty(o) &&
                    (e[o].fieldviews_id === t ||
                      (e[o].childs &&
                        this.checkIfFieldViewIsPresentInViewMap(
                          e[o].childs,
                          t,
                        )))
                  )
                    return !0;
                return !1;
              }
              static #e = (this.ɵfac = function (t) {
                return new (t || p)(
                  a.Y36(K.v),
                  a.Y36(B.v),
                  a.Y36(P.F0),
                  a.Y36(P.gz),
                  a.Y36(L.ux),
                  a.Y36(E.uw),
                );
              });
              static #i = (this.ɵcmp = a.Xpm({
                type: p,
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
                    "gridstackOptions",
                  ],
                  [1, "overlayDetailLoader"],
                ],
                template: function (t, o) {
                  1 & t &&
                    (a.YNc(0, W, 1, 0, "app-breadcrumb", 0),
                    a.YNc(1, $, 5, 3, "div", 1),
                    a.YNc(2, H, 1, 0, "div", 2)),
                    2 & t &&
                      (a.Q6J("ngIf", !o.isMagicModeEnabled),
                      a.xp6(1),
                      a.Q6J("ngIf", !o.isBodyLoading),
                      a.xp6(1),
                      a.Q6J("ngIf", o.isBodyLoading));
                },
                dependencies: [k.O5, k.PC, x.q, R.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}',
                ],
              }));
            }
            return p;
          })(),
        },
      ];
      let Y = (() => {
        class p {
          static #e = (this.ɵfac = function (t) {
            return new (t || p)();
          });
          static #i = (this.ɵmod = a.oAB({ type: p }));
          static #t = (this.ɵinj = a.cJS({
            imports: [P.Bz.forChild(N), P.Bz],
          }));
        }
        return p;
      })();
      var J = C(6372),
        Q = C(3200);
      let Z = (() => {
        class p {
          static #e = (this.ɵfac = function (t) {
            return new (t || p)();
          });
          static #i = (this.ɵmod = a.oAB({ type: p }));
          static #t = (this.ɵinj = a.cJS({
            imports: [k.ez, Y, Q.h, J.MainModule],
          }));
        }
        return p;
      })();
    },
  },
]);
