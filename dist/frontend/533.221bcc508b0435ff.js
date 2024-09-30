"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [533],
  {
    5533: (U, V, g) => {
      g.r(V), g.d(V, { DetailViewModule: () => H });
      var m = g(1896),
        v = g(5500),
        n = g(8612),
        i = g(5879),
        C = g(7462),
        I = g(4658),
        P = g(2939),
        b = g(6814),
        S = g(796),
        T = g(5013);
      function k(s, f) {
        1 & s && i._UZ(0, "app-breadcrumb");
      }
      function D(s, f) {
        if (
          (1 & s &&
            (i.TgZ(0, "div", 8), i._UZ(1, "app-ui-builder", 9), i.qZA()),
          2 & s)
        ) {
          const e = i.oxw(2);
          i.xp6(1),
            i.Q6J("bgColor", "#fff")(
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
      const O = function (s) {
        return { height: s, display: "block" };
      };
      function L(s, f) {
        if ((1 & s && i._UZ(0, "app-ui-builder", 10), 2 & s)) {
          const e = i.oxw(2);
          i.Q6J(
            "ngStyle",
            i.VKq(
              11,
              O,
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
      function _(s, f) {
        if ((1 & s && i._UZ(0, "app-ui-builder", 11), 2 & s)) {
          const e = i.oxw(2);
          i.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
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
      function B(s, f) {
        if (
          (1 & s &&
            (i.TgZ(0, "div", 3),
            i.YNc(1, D, 2, 7, "div", 4),
            i.TgZ(2, "div", 5),
            i.YNc(3, L, 1, 13, "app-ui-builder", 6),
            i.YNc(4, _, 1, 9, "app-ui-builder", 7),
            i.qZA()()),
          2 & s)
        ) {
          const e = i.oxw();
          i.xp6(1),
            i.Q6J("ngIf", !e.isMagicModeEnabled),
            i.xp6(2),
            i.Q6J("ngIf", !e.isBodyLoading && e.genericGridsterPolicy.body),
            i.xp6(1),
            i.Q6J("ngIf", !e.isBodyLoading && !e.noViewMapFound);
        }
      }
      function x(s, f) {
        1 & s && i._UZ(0, "div", 12);
      }
      const F = [
        {
          path: "",
          component: (() => {
            class s {
              ngOnInit() {
                console.log("Detail View is not init"),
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
                      console.log(
                        "route parameter ",
                        e,
                        e.magic,
                        typeof e.magic,
                        this.route.url,
                      );
                      const t = this.route.url.replace("detail", "list");
                      this.route.navigateByUrl(t);
                    }
                    null != e.collection && (this.collection = e.collection),
                      this.commonService.setNavigationKey(e.key);
                  }),
                  (this.getTriggerGetViewMapSubscription = this.commonService
                    .getTriggerGetViewMap()
                    .subscribe((e) => {
                      console.log("trgigger getViewMap", e, this.resourceId),
                        (this.viewMapTypes = e),
                        e.length > 0 &&
                          null == this.resourceId &&
                          (this.getViewMap(e[0]._id, !0),
                          void 0 !== e[1] && this.getViewMap(e[1]._id));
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
              constructor(e, t, d, r, c) {
                (this.backendService = e),
                  (this.commonService = t),
                  (this.route = d),
                  (this.activatedRoute = r),
                  (this.snackBar = c),
                  (this.viewMapId = ""),
                  (this.genericViewMapId = ""),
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
                  });
              }
              getViewMap(e, t, d, r) {
                const c = this.commonService.getUserCredentials();
                let l = {
                  orgs_id: c.orgId,
                  users_id: c.userId,
                  roles_id: c.roleId,
                  actionType: 2,
                  source: this.collection,
                  viewType: 2,
                };
                null == d && (l.resourceId = this.resourceId),
                  console.log("getVIEWMAP ", e, " data ", l),
                  null != e &&
                    e.length > 0 &&
                    ((l.actionType = 3), (l.type = e)),
                  console.log("isMagicModeEnabled ", this.isMagicModeEnabled),
                  (this.isLoading = !0),
                  (this.isBodyLoading = !0),
                  (this.noViewMapFound = !1),
                  this.backendService.getViewMap(l).subscribe(
                    (a) => {
                      let o;
                      if (
                        (console.log("!! response from getViewMap", a),
                        (this.isLoading = !1),
                        null == this.viewMapTypes &&
                          (this.viewMapTypes.push([]),
                          this.viewMapTypes.push([])),
                        1 == a.result.viewmaps.length &&
                          null == r &&
                          (this.noViewMapFound = !0),
                        a.result.viewmaps.forEach((h) => {
                          "00000000" !== h.type
                            ? ((o = h),
                              (this.viewMapId = h._id),
                              (this.viewMapType = h.type),
                              (this.viewMapTypes[1] = { _id: h.type }))
                            : ((this.viewMapTypes[0] = { _id: "00000000" }),
                              this.getGenericViewMap(h));
                        }),
                        null != o)
                      ) {
                        this.commonService.setCompleteViewMap(o),
                          (this.viewMap = structuredClone(o.view)),
                          this.commonService.setViewDetails(
                            this.viewMap,
                            this.viewMapId,
                          );
                        const [h, p, y, w, E] = (0, n.BT)(
                          this.viewMap,
                          {},
                          [],
                          [],
                          [],
                          {},
                        );
                        this.getViewData("", h, p || [], t);
                      }
                    },
                    (a) => {
                      console.log("!! error from read", a),
                        (this.isLoading = !1),
                        (this.isBodyLoading = !1),
                        (this.noViewMapFound = !0);
                    },
                  );
              }
              getGenericViewMap(e) {
                console.log("$getting generic view map", e),
                  this.commonService.getUserCredentials();
                let r = e;
                if (null != r) {
                  (this.genericViewMapId = r._id),
                    this.commonService.setCompleteViewMap(r),
                    (this.genericViewMap = structuredClone(r.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [c, l, a, o, h] = (0, n.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                  );
                  this.getViewData("", c, l || [], !0);
                }
              }
              getViewData(e, t, d, r) {
                console.log("$getting generic view map", r);
                let c = (0, n.ZN)(t, "", [], e, "", "", "");
                const l = this.commonService.getUserCredentials(),
                  a = {
                    orgs_id: l.orgId,
                    users_id: l.userId,
                    roles_id: l.roleId,
                    fields: { ...c, query: `_id eq '${this.resourceId}'` },
                    fieldViews: d,
                    collection: this.collection,
                  };
                (this.isLoading = !0),
                  this.backendService.readv4(a).subscribe(
                    (o) => {
                      console.log(
                        "!! result of getViewData()",
                        this.genericViewMap,
                        this.viewMap,
                        r,
                        o,
                        a,
                      ),
                        (this.isLoading = !1),
                        r
                          ? ((this.genericFields = o.result.fields),
                            (this.genericFieldViews = o.result.fieldView),
                            (this.genericdata = o.result.data || {}))
                          : ((this.fields = o.result.fields),
                            (this.fieldViews = o.result.fieldView),
                            (this.data = o.result.data || {})),
                        console.log(
                          "search result: ",
                          o,
                          "viewMap ",
                          this.viewMap,
                        ),
                        r
                          ? (this.genericGridsterPolicy.header =
                              structuredClone(this.genericViewMap.header))
                          : (this.gridsterPolicy.header = structuredClone(
                              this.viewMap.header,
                            )),
                        (0, n.BD)(
                          r
                            ? this.genericGridsterPolicy.header
                            : this.gridsterPolicy.header,
                          o.result.fields,
                          o.result.fieldView,
                          o.result.data,
                        ),
                        r
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              this.genericViewMap.body,
                            ))
                          : (this.gridsterPolicy.body = structuredClone(
                              this.viewMap.body,
                            )),
                        (0, n.BD)(
                          r
                            ? this.genericGridsterPolicy.body
                            : this.gridsterPolicy.body,
                          o.result.fields,
                          o.result.fieldView,
                          o.result.data,
                        );
                      let h = Object.keys(this.genericGridsterPolicy.body);
                      if (((this.genericContainerHeight = 0), h.length > 0)) {
                        console.log(
                          "These are the childs now",
                          this.genericGridsterPolicy.body[h[0]].childs,
                        );
                        let p = this.genericGridsterPolicy.body[h[0]],
                          y = 0,
                          w = 0;
                        p &&
                          Object.keys(p.childs).forEach((M) => {
                            let u = p.childs[M][1240].layout;
                            0 == u.x
                              ? (y += u.rows - 2)
                              : 1 == u.x && (w += u.rows - 2),
                              (this.genericContainerHeight =
                                Math.max(y, w) + 1);
                          }),
                          (this.genericContainerHeight =
                            24 * this.genericContainerHeight),
                          console.log(
                            "These are rows in common",
                            this.genericContainerHeight,
                          );
                      }
                      this.viewMap &&
                        ((this.gridsterPolicy.footer = structuredClone(
                          this.viewMap.footer,
                        )),
                        (0, n.BD)(
                          this.gridsterPolicy.footer,
                          o.result.fields,
                          o.result.fieldView,
                          o.result.data,
                        )),
                        console.log(
                          "New gridster after footer",
                          structuredClone(this.gridsterPolicy),
                        ),
                        this.commonService.setMagicModeLoaderListener(!1),
                        r ? this.makeGenericPolicy() : this.makePolicy();
                    },
                    (o) => {
                      console.log("!! error from read", o),
                        this.commonService.setMagicModeLoaderListener(!1),
                        (this.isBodyLoading = !1),
                        (this.isLoading = !1);
                    },
                  );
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
                let d = (0, n.Xy)(e.fValue);
                (d._id = this.resourceId),
                  console.log("This is the payload", {
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
                    data: [d],
                    collection: this.collection,
                  });
              }
              addRecord(e) {
                if ("addRecord" == this.resourceId) {
                  let t = {},
                    d = this.commonService.getGlobalSave(),
                    r = Object.keys(d);
                  if (r.length > 0)
                    for (let a of r) {
                      let o = (0, n.xV)(d[a]);
                      t = (0, n.RH)(o, t);
                    }
                  const c = this.commonService.getUserCredentials(),
                    l = {
                      orgs_id: c.orgId,
                      users_id: c.userId,
                      roles_id: c.roleId,
                      data: [t],
                      collection: this.collection,
                      viewMapId: this.genericViewMapId,
                      action: 1,
                    };
                  Object.keys(t).length > 0 &&
                    (console.log("updated data in global save", l),
                    (this.isBodyLoading = !0),
                    this.backendService.write(l).subscribe(
                      (a) => {
                        this.isBodyLoading = !1;
                      },
                      (a) => {
                        console.log("!! error from updateAPI", a),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            v.B,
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
                    d = this.commonService.getGlobalSave(),
                    r = Object.keys(d);
                  if (r.length > 0)
                    for (let o of r) {
                      let h = (0, n.xV)(d[o]);
                      (t = (0, n.RH)(h, t)),
                        console.log("Add resource has been called", h);
                    }
                  (t[
                    this.collection.substring(0, this.collection.length - 1) +
                      "types_id"
                  ] = this.resourceType),
                    console.log("Add resource has been called", t);
                  const l = this.commonService.getUserCredentials(),
                    a = {
                      orgs_id: l.orgId,
                      users_id: l.userId,
                      roles_id: l.roleId,
                      data: [t],
                      collection: this.collection,
                      viewMapId: this.genericViewMapId,
                      action: 1,
                    };
                  Object.keys(t).length > 0 &&
                    (console.log("updated data in global save", a),
                    (this.isBodyLoading = !0),
                    this.backendService.write(a).subscribe(
                      (o) => {
                        this.isBodyLoading = !1;
                      },
                      (o) => {
                        console.log("!! error from updateAPI", o),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            v.B,
                            (0, n.Wq)([], ""),
                          );
                      },
                    ));
                } else this.globalSubmit(e);
              }
              globalSubmit(e) {
                console.log(
                  "Global Submit has been called",
                  this.commonService.getGlobalSave(),
                  this.resourceId,
                );
                let t = {},
                  d = this.commonService.getGlobalSave(),
                  r = Object.keys(d);
                if (r.length > 0)
                  for (let a of r) {
                    let o = (0, n.xV)(d[a]);
                    t = (0, n.RH)(o, t);
                  }
                const c = this.commonService.getUserCredentials();
                t._id = this.resourceId;
                const l = {
                  orgs_id: c.orgId,
                  users_id: c.userId,
                  roles_id: c.roleId,
                  data: [t],
                  collection: this.collection,
                  typeId: this.viewMapType,
                  viewMapId: this.viewMapId,
                  action: 1,
                };
                console.log("updated data in global save", l),
                  (this.isBodyLoading = !0),
                  this.backendService.updateAPI(l).subscribe(
                    (a) => {
                      console.log("UPDATE API RESULTS ", a),
                        console.log("UPDATE API RESULTS ", a);
                      const o = (0, n.nO)(a.data);
                      (this.data = { ...this.data, ...o }),
                        this.makePolicy(),
                        this.commonService.clearGlobalSave(),
                        this.snackBar.openFromComponent(
                          v.B,
                          (0, n.Wq)(a.data, a.message),
                        );
                    },
                    (a) => {
                      console.log("!! error from updateAPI", a),
                        this.snackBar.openFromComponent(v.B, (0, n.Wq)([], ""));
                    },
                  );
              }
              static #e = (this.ɵfac = function (t) {
                return new (t || s)(
                  i.Y36(C.v),
                  i.Y36(I.v),
                  i.Y36(m.F0),
                  i.Y36(m.gz),
                  i.Y36(P.ux),
                );
              });
              static #i = (this.ɵcmp = i.Xpm({
                type: s,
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
                template: function (t, d) {
                  1 & t &&
                    (i.YNc(0, k, 1, 0, "app-breadcrumb", 0),
                    i.YNc(1, B, 5, 3, "div", 1),
                    i.YNc(2, x, 1, 0, "div", 2)),
                    2 & t &&
                      (i.Q6J("ngIf", !d.isMagicModeEnabled),
                      i.xp6(1),
                      i.Q6J("ngIf", !d.isBodyLoading),
                      i.xp6(1),
                      i.Q6J("ngIf", d.isBodyLoading));
                },
                dependencies: [b.O5, b.PC, S.q, T.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}',
                ],
              }));
            }
            return s;
          })(),
        },
      ];
      let G = (() => {
        class s {
          static #e = (this.ɵfac = function (t) {
            return new (t || s)();
          });
          static #i = (this.ɵmod = i.oAB({ type: s }));
          static #t = (this.ɵinj = i.cJS({
            imports: [m.Bz.forChild(F), m.Bz],
          }));
        }
        return s;
      })();
      var R = g(6372),
        A = g(9615);
      let H = (() => {
        class s {
          static #e = (this.ɵfac = function (t) {
            return new (t || s)();
          });
          static #i = (this.ɵmod = i.oAB({ type: s }));
          static #t = (this.ɵinj = i.cJS({
            imports: [b.ez, G, A.h, R.MainModule],
          }));
        }
        return s;
      })();
    },
  },
]);
