"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [533],
  {
    5533: (U, b, d) => {
      d.r(b), d.d(b, { DetailViewModule: () => H });
      var m = d(1896),
        C = d(5500),
        g = d(8612),
        i = d(5879),
        P = d(7462),
        I = d(4658),
        S = d(2939),
        v = d(6814),
        T = d(796),
        D = d(5013);
      function L(t, w) {
        1 & t && i._UZ(0, "app-breadcrumb");
      }
      function O(t, w) {
        if (
          (1 & t &&
            (i.TgZ(0, "div", 8), i._UZ(1, "app-ui-builder", 9), i.qZA()),
          2 & t)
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
      const k = function (t) {
        return { height: t, display: "block" };
      };
      function _(t, w) {
        if ((1 & t && i._UZ(0, "app-ui-builder", 10), 2 & t)) {
          const e = i.oxw(2);
          i.Q6J(
            "ngStyle",
            i.VKq(
              10,
              k,
              e.isMagicModeEnabled ? "auto" : e.genericContainerHeight + "px",
            ),
          )("autoHeight", !0)("bgColor", "#FFFFFF")("tabContainer", !0)(
            "gridsterPolicy",
            e.genericGridsterPolicy.body,
          )("gridKey", "genericBody")("viewMap", e.genericViewMap)(
            "viewMapId",
            e.genericViewMapId + "genericHeader",
          )("totalColumns", 12)("gridstackOptions", e.gridstackOptions);
        }
      }
      function x(t, w) {
        if ((1 & t && i._UZ(0, "app-ui-builder", 11), 2 & t)) {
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
      function B(t, w) {
        if (
          (1 & t &&
            (i.TgZ(0, "div", 3),
            i.YNc(1, O, 2, 7, "div", 4),
            i.TgZ(2, "div", 5),
            i.YNc(3, _, 1, 12, "app-ui-builder", 6),
            i.YNc(4, x, 1, 9, "app-ui-builder", 7),
            i.qZA()()),
          2 & t)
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
      function F(t, w) {
        1 & t && i._UZ(0, "div", 12);
      }
      const G = [
        {
          path: "",
          component: (() => {
            class t {
              ngOnInit() {
                console.log("Detail View is not init"),
                  this.route.url.includes("magic=true") &&
                    (this.isMagicModeEnabled = !0),
                  setTimeout(() => {
                    this.getViewMap();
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
                    if (null != e.resourceId) this.resourceId = e.resourceId;
                    else if ("true" != e.magic) {
                      console.log(
                        "route parameter ",
                        e,
                        e.magic,
                        typeof e.magic,
                        this.route.url,
                      );
                      const s = this.route.url.replace("detail", "list");
                      this.route.navigateByUrl(s);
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
                    case "globalSubmit":
                      this.globalSubmit(e);
                  }
              }
              constructor(e, s, l, r, a) {
                (this.backendService = e),
                  (this.commonService = s),
                  (this.route = l),
                  (this.activatedRoute = r),
                  (this.snackBar = a),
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
              getViewMap(e, s, l) {
                const r = this.commonService.getUserCredentials();
                let a = {
                  orgs_id: r.orgId,
                  users_id: r.userId,
                  roles_id: r.roleId,
                  actionType: 2,
                  source: this.collection,
                  viewType: 2,
                };
                null == l && (a.resourceId = this.resourceId),
                  console.log("getVIEWMAP ", e, " data ", a),
                  null != e &&
                    e.length > 0 &&
                    ((a.actionType = 3), (a.type = e)),
                  console.log("isMagicModeEnabled ", this.isMagicModeEnabled),
                  (this.isLoading = !0),
                  (this.isBodyLoading = !0),
                  (this.noViewMapFound = !1),
                  this.backendService.getViewMap(a).subscribe(
                    (c) => {
                      let n;
                      if (
                        (console.log("!! response from getViewMap", c),
                        (this.isLoading = !1),
                        null == this.viewMapTypes &&
                          (this.viewMapTypes.push([]),
                          this.viewMapTypes.push([])),
                        c.result.viewmaps.forEach((o) => {
                          "00000000" !== o.type
                            ? ((n = o),
                              (this.viewMapId = o._id),
                              (this.viewMapType = o.type),
                              (this.viewMapTypes[1] = { _id: o.type }))
                            : ((this.viewMapTypes[0] = { _id: "00000000" }),
                              this.getGenericViewMap(o));
                        }),
                        null != n)
                      ) {
                        this.commonService.setCompleteViewMap(n),
                          (this.viewMap = structuredClone(n.view)),
                          this.commonService.setViewDetails(
                            this.viewMap,
                            this.viewMapId,
                          );
                        const [o, h, p, f, y] = (0, g.BT)(
                          this.viewMap,
                          {},
                          [],
                          [],
                          [],
                          {},
                        );
                        this.getViewData("", o, h || []);
                      }
                    },
                    (c) => {
                      console.log("!! error from read", c),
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
                  const [a, c, n, o, h] = (0, g.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                  );
                  this.getViewData("", a, c || [], !0);
                }
              }
              getViewData(e, s, l, r) {
                console.log("$getting generic view map", r);
                let a = (0, g.ZN)(s, "", [], e, "", "", "");
                const c = this.commonService.getUserCredentials(),
                  n = {
                    orgs_id: c.orgId,
                    users_id: c.userId,
                    roles_id: c.roleId,
                    fields: { ...a, query: `_id eq '${this.resourceId}'` },
                    fieldViews: l,
                    collection: this.collection,
                  };
                (this.isLoading = !0),
                  this.backendService.readv4(n).subscribe(
                    (o) => {
                      console.log(
                        "!! result of getViewData()",
                        this.genericViewMap,
                        this.viewMap,
                        r,
                        o,
                        n,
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
                        (0, g.BD)(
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
                        (0, g.BD)(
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
                          f = 0,
                          y = 0;
                        p &&
                          Object.keys(p.childs).forEach((M) => {
                            let u = p.childs[M][1240].layout;
                            0 == u.x
                              ? (f += u.rows - 2)
                              : 1 == u.x && (y += u.rows - 2),
                              (this.genericContainerHeight =
                                Math.max(f, y) + 1);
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
                        (0, g.BD)(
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
                  (0, g.BD)(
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
                    (0, g.BD)(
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
                  (0, g.BD)(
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
                  (0, g.BD)(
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
              }
              globalSubmit(e) {
                console.log(
                  "Global Submit has been called",
                  this.commonService.getGlobalSave(),
                  this.resourceId,
                );
                let s = {},
                  l = this.commonService.getGlobalSave(),
                  r = Object.keys(l);
                if (r.length > 0) for (let n of r) s = { ...s, ...l[n] };
                const a = this.commonService.getUserCredentials(),
                  c = {
                    orgs_id: a.orgId,
                    departments_id: "00000001",
                    users_id: a.userId,
                    roles_id: a.roleId,
                    data: s,
                    source: this.collection,
                    viewMapId: this.viewMapId,
                    query: [["_id", "in", [this.resourceId]]],
                  };
                console.log("updated data in global save", c),
                  (this.isBodyLoading = !0),
                  this.backendService.updateAPI(c).subscribe(
                    (n) => {
                      console.log("UPDATE API RESULTS ", n),
                        console.log("UPDATE API RESULTS ", n);
                      const o = (0, g.nO)(n.data);
                      (this.data = { ...this.data, ...o }),
                        this.makePolicy(),
                        this.commonService.clearGlobalSave(),
                        this.snackBar.openFromComponent(C.B, {
                          duration: 2e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: n.message },
                        });
                    },
                    (n) => {
                      console.log("!! error from updateAPI", n),
                        this.snackBar.openFromComponent(C.B, {
                          duration: 2e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: "An error occurred" },
                        });
                    },
                  );
              }
              static #e = (this.ɵfac = function (s) {
                return new (s || t)(
                  i.Y36(P.v),
                  i.Y36(I.v),
                  i.Y36(m.F0),
                  i.Y36(m.gz),
                  i.Y36(S.ux),
                );
              });
              static #i = (this.ɵcmp = i.Xpm({
                type: t,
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
                template: function (s, l) {
                  1 & s &&
                    (i.YNc(0, L, 1, 0, "app-breadcrumb", 0),
                    i.YNc(1, B, 5, 3, "div", 1),
                    i.YNc(2, F, 1, 0, "div", 2)),
                    2 & s &&
                      (i.Q6J("ngIf", !l.isMagicModeEnabled),
                      i.xp6(1),
                      i.Q6J("ngIf", !l.isBodyLoading),
                      i.xp6(1),
                      i.Q6J("ngIf", l.isBodyLoading));
                },
                dependencies: [v.O5, v.PC, T.q, D.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:5%;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:92%;display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:200;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}',
                ],
              }));
            }
            return t;
          })(),
        },
      ];
      let E = (() => {
        class t {
          static #e = (this.ɵfac = function (s) {
            return new (s || t)();
          });
          static #i = (this.ɵmod = i.oAB({ type: t }));
          static #t = (this.ɵinj = i.cJS({
            imports: [m.Bz.forChild(G), m.Bz],
          }));
        }
        return t;
      })();
      var A = d(6510),
        K = d(9063);
      let H = (() => {
        class t {
          static #e = (this.ɵfac = function (s) {
            return new (s || t)();
          });
          static #i = (this.ɵmod = i.oAB({ type: t }));
          static #t = (this.ɵinj = i.cJS({
            imports: [v.ez, E, K.h, A.MainModule],
          }));
        }
        return t;
      })();
    },
  },
]);
