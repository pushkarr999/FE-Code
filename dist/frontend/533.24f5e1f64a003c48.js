"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [533],
  {
    5533: (N, b, d) => {
      d.r(b), d.d(b, { DetailViewModule: () => U });
      var v = d(1896),
        V = d(5500),
        g = d(8612),
        i = d(5879),
        P = d(7462),
        I = d(4658),
        S = d(2939),
        m = d(6814),
        T = d(796),
        k = d(5013),
        D = d(7228);
      function O(t, w) {
        1 & t && i._UZ(0, "app-breadcrumb");
      }
      function L(t, w) {
        if (
          (1 & t &&
            (i.TgZ(0, "div", 10), i._UZ(1, "app-ui-builder", 11), i.qZA()),
          2 & t)
        ) {
          const e = i.oxw();
          i.xp6(1),
            i.Q6J("bgColor", "#fff")(
              "gridsterPolicy",
              e.genericGridsterPolicy.header,
            )("gridKey", "header")("viewMap", e.viewMap)(
              "viewMapId",
              e.genericViewMapId,
            )("totalColumns", 12)("gridstackOptions", e.gridstackOptions);
        }
      }
      function B(t, w) {
        1 & t && (i.TgZ(0, "div", 12), i._UZ(1, "app-loader", 13), i.qZA());
      }
      const F = function (t) {
        return { height: t, display: "block" };
      };
      function G(t, w) {
        if ((1 & t && i._UZ(0, "app-ui-builder", 14), 2 & t)) {
          const e = i.oxw();
          i.Q6J(
            "ngStyle",
            i.VKq(
              9,
              F,
              e.isMagicModeEnabled ? "auto" : e.genericContainerHeight + "px",
            ),
          )("autoHeight", !0)("bgColor", "#F9FAFA")(
            "gridsterPolicy",
            e.genericGridsterPolicy.body,
          )("gridKey", "genericBody")("viewMap", e.genericViewMap)(
            "viewMapId",
            e.genericViewMapId + "genericHeader",
          )("totalColumns", 12)("gridstackOptions", e.gridstackOptions);
        }
      }
      function A(t, w) {
        if ((1 & t && i._UZ(0, "app-ui-builder", 15), 2 & t)) {
          const e = i.oxw();
          i.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
            "gridKey",
            "body",
          )("viewMap", e.viewMap)("viewMapType", e.viewMapType)(
            "viewMapId",
            e.viewMapId + "header",
          )("totalColumns", 12)("gridstackOptions", e.gridstackOptions);
        }
      }
      function x(t, w) {
        1 & t && i._UZ(0, "img", 16);
      }
      const K = [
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
                      const o = this.route.url.replace("detail", "list");
                      this.route.navigateByUrl(o);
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
              constructor(e, o, r, n, l) {
                (this.backendService = e),
                  (this.commonService = o),
                  (this.route = r),
                  (this.activatedRoute = n),
                  (this.snackBar = l),
                  (this.viewMapId = ""),
                  (this.genericViewMapId = ""),
                  (this.isGenericSelected = !0),
                  (this.genericContainerHeight = 0),
                  (this.isMagicModeEnabled = !1),
                  (this.noViewMapFound = !1),
                  (this.gridsterPolicy = { header: {}, body: {}, footer: {} }),
                  (this.genericGridsterPolicy = {
                    header: {},
                    body: {},
                    footer: {},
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
              getViewMap(e, o, r) {
                const n = this.commonService.getUserCredentials();
                let l = {
                  orgs_id: n.orgId,
                  users_id: n.userId,
                  roles_id: n.roleId,
                  actionType: 2,
                  source: this.collection,
                  viewType: 2,
                };
                null == r && (l.resourceId = this.resourceId),
                  console.log("getVIEWMAP ", e, " data ", l),
                  null != e &&
                    e.length > 0 &&
                    ((l.actionType = 3), (l.type = e)),
                  console.log("isMagicModeEnabled ", this.isMagicModeEnabled),
                  (this.isLoading = !0),
                  (this.isBodyLoading = !0),
                  (this.noViewMapFound = !1),
                  this.backendService.getViewMap(l).subscribe(
                    (c) => {
                      let a;
                      if (
                        (console.log("!! response from getViewMap", c),
                        (this.isLoading = !1),
                        null == this.viewMapTypes &&
                          (this.viewMapTypes.push([]),
                          this.viewMapTypes.push([])),
                        c.result.viewmaps.forEach((s) => {
                          "00000000" !== s.type
                            ? ((a = s),
                              (this.viewMapId = s._id),
                              (this.viewMapType = s.type),
                              (this.viewMapTypes[1] = { _id: s.type }))
                            : ((this.viewMapTypes[0] = { _id: "00000000" }),
                              this.getGenericViewMap(s));
                        }),
                        null != a)
                      ) {
                        this.commonService.setCompleteViewMap(a),
                          (this.viewMap = structuredClone(a.view)),
                          this.commonService.setViewDetails(
                            this.viewMap,
                            this.viewMapId,
                          );
                        const [s, h, p, y, f] = (0, g.BT)(
                          this.viewMap,
                          {},
                          [],
                          [],
                          [],
                          {},
                        );
                        this.getViewData("", s, h || []);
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
                let n = e;
                if (null != n) {
                  (this.genericViewMapId = n._id),
                    this.commonService.setCompleteViewMap(n),
                    (this.genericViewMap = structuredClone(n.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [l, c, a, s, h] = (0, g.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                  );
                  this.getViewData("", l, c || [], !0);
                }
              }
              getViewData(e, o, r, n) {
                console.log("$getting generic view map", n);
                let l = (0, g.ZN)(o, "", [], e, "", "", "");
                const c = this.commonService.getUserCredentials(),
                  a = {
                    orgs_id: c.orgId,
                    users_id: c.userId,
                    roles_id: c.roleId,
                    fields: { ...l, query: `_id eq '${this.resourceId}'` },
                    fieldViews: r,
                    collection: this.collection,
                  };
                (this.isLoading = !0),
                  this.backendService.readv4(a).subscribe(
                    (s) => {
                      console.log(
                        "!! result of getViewData()",
                        this.genericViewMap,
                        this.viewMap,
                        n,
                        s,
                        a,
                      ),
                        (this.isLoading = !1),
                        n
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
                        n
                          ? (this.genericGridsterPolicy.header =
                              structuredClone(this.genericViewMap.header))
                          : (this.gridsterPolicy.header = structuredClone(
                              this.viewMap.header,
                            )),
                        (0, g.BD)(
                          n
                            ? this.genericGridsterPolicy.header
                            : this.gridsterPolicy.header,
                          s.result.fields,
                          s.result.fieldView,
                          s.result.data,
                        ),
                        n
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              this.genericViewMap.body,
                            ))
                          : (this.gridsterPolicy.body = structuredClone(
                              this.viewMap.body,
                            )),
                        (0, g.BD)(
                          n
                            ? this.genericGridsterPolicy.body
                            : this.gridsterPolicy.body,
                          s.result.fields,
                          s.result.fieldView,
                          s.result.data,
                        );
                      let h = Object.keys(this.genericGridsterPolicy.body);
                      if (((this.genericContainerHeight = 0), h.length > 0)) {
                        console.log(
                          "These are the childs now",
                          this.genericGridsterPolicy.body[h[0]].childs,
                        );
                        let p = this.genericGridsterPolicy.body[h[0]],
                          y = 0,
                          f = 0;
                        p &&
                          Object.keys(p.childs).forEach((M) => {
                            let u = p.childs[M][1240].layout;
                            0 == u.x
                              ? (y += u.rows - 2)
                              : 1 == u.x && (f += u.rows - 2),
                              (this.genericContainerHeight =
                                Math.max(y, f) + 1);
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
                          s.result.fields,
                          s.result.fieldView,
                          s.result.data,
                        )),
                        console.log(
                          "New gridster after footer",
                          structuredClone(this.gridsterPolicy),
                        ),
                        n ? this.makeGenericPolicy() : this.makePolicy();
                    },
                    (s) => {
                      console.log("!! error from read", s),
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
                let o = {},
                  r = this.commonService.getGlobalSave(),
                  n = Object.keys(r);
                if (n.length > 0) for (let a of n) o = { ...o, ...r[a] };
                const l = this.commonService.getUserCredentials(),
                  c = {
                    orgs_id: l.orgId,
                    departments_id: "00000001",
                    users_id: l.userId,
                    roles_id: l.roleId,
                    data: o,
                    source: this.collection,
                    viewMapId: this.viewMapId,
                    query: [["_id", "in", [this.resourceId]]],
                  };
                console.log("updated data in global save", c),
                  (this.isBodyLoading = !0),
                  this.backendService.updateAPI(c).subscribe(
                    (a) => {
                      console.log("UPDATE API RESULTS ", a),
                        console.log("UPDATE API RESULTS ", a);
                      const s = (0, g.nO)(a.data);
                      (this.data = { ...this.data, ...s }),
                        this.makePolicy(),
                        this.commonService.clearGlobalSave(),
                        this.snackBar.openFromComponent(V.B, {
                          duration: 2e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: a.message },
                        });
                    },
                    (a) => {
                      console.log("!! error from updateAPI", a),
                        this.snackBar.openFromComponent(V.B, {
                          duration: 2e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: "An error occurred" },
                        });
                    },
                  );
              }
              static #e = (this.ɵfac = function (o) {
                return new (o || t)(
                  i.Y36(P.v),
                  i.Y36(I.v),
                  i.Y36(v.F0),
                  i.Y36(v.gz),
                  i.Y36(S.ux),
                );
              });
              static #i = (this.ɵcmp = i.Xpm({
                type: t,
                selectors: [["app-detail-view"]],
                decls: 10,
                vars: 12,
                consts: [
                  [4, "ngIf"],
                  [1, "detailViewComponent"],
                  ["class", "headerdetailView", 4, "ngIf"],
                  [1, "bodydetailView"],
                  ["class", "overlayLoader", 4, "ngIf"],
                  [
                    "class",
                    "unselectedOverlay",
                    3,
                    "ngStyle",
                    "autoHeight",
                    "bgColor",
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
                    "viewMapType",
                    "viewMapId",
                    "totalColumns",
                    "gridstackOptions",
                    4,
                    "ngIf",
                  ],
                  ["src", "assets/images/pageNotFound.svg", 4, "ngIf"],
                  [1, "footerdetailView"],
                  [
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "viewMap",
                    "viewMapId",
                    "gridKey",
                    "gridstackOptions",
                  ],
                  [1, "headerdetailView"],
                  [
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "gridKey",
                    "viewMap",
                    "viewMapId",
                    "totalColumns",
                    "gridstackOptions",
                  ],
                  [1, "overlayLoader"],
                  [1, "loader"],
                  [
                    1,
                    "unselectedOverlay",
                    3,
                    "ngStyle",
                    "autoHeight",
                    "bgColor",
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
                    "viewMapType",
                    "viewMapId",
                    "totalColumns",
                    "gridstackOptions",
                  ],
                  ["src", "assets/images/pageNotFound.svg"],
                ],
                template: function (o, r) {
                  1 & o &&
                    (i.YNc(0, O, 1, 0, "app-breadcrumb", 0),
                    i.TgZ(1, "div", 1),
                    i.YNc(2, L, 2, 7, "div", 2),
                    i.TgZ(3, "div", 3),
                    i.YNc(4, B, 2, 0, "div", 4),
                    i.YNc(5, G, 1, 11, "app-ui-builder", 5),
                    i.YNc(6, A, 1, 8, "app-ui-builder", 6),
                    i.YNc(7, x, 1, 0, "img", 7),
                    i.qZA(),
                    i.TgZ(8, "div", 8),
                    i._UZ(9, "app-ui-builder", 9),
                    i.qZA()()),
                    2 & o &&
                      (i.Q6J("ngIf", !r.isMagicModeEnabled),
                      i.xp6(2),
                      i.Q6J("ngIf", !r.isMagicModeEnabled),
                      i.xp6(2),
                      i.Q6J("ngIf", r.isBodyLoading),
                      i.xp6(1),
                      i.Q6J(
                        "ngIf",
                        !r.isBodyLoading && r.genericGridsterPolicy.body,
                      ),
                      i.xp6(1),
                      i.Q6J("ngIf", !r.isBodyLoading && !r.noViewMapFound),
                      i.xp6(1),
                      i.Q6J("ngIf", r.noViewMapFound && !r.isBodyLoading),
                      i.xp6(2),
                      i.Q6J("bgColor", "#fff")(
                        "gridsterPolicy",
                        r.gridsterPolicy.footer,
                      )("viewMap", r.viewMap)(
                        "viewMapId",
                        r.viewMapId + "body",
                      )("gridKey", "footer")(
                        "gridstackOptions",
                        r.gridstackOptions,
                      ));
                },
                dependencies: [m.O5, m.PC, T.q, k.L, D.R],
                styles: [
                  ".detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:5%;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{height:85%;display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}",
                ],
              }));
            }
            return t;
          })(),
        },
      ];
      let E = (() => {
        class t {
          static #e = (this.ɵfac = function (o) {
            return new (o || t)();
          });
          static #i = (this.ɵmod = i.oAB({ type: t }));
          static #t = (this.ɵinj = i.cJS({
            imports: [v.Bz.forChild(K), v.Bz],
          }));
        }
        return t;
      })();
      var _ = d(2124),
        Z = d(3281);
      let U = (() => {
        class t {
          static #e = (this.ɵfac = function (o) {
            return new (o || t)();
          });
          static #i = (this.ɵmod = i.oAB({ type: t }));
          static #t = (this.ɵinj = i.cJS({
            imports: [m.ez, E, Z.h, _.MainModule],
          }));
        }
        return t;
      })();
    },
  },
]);
