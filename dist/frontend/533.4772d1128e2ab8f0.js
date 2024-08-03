"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [533],
  {
    5533: (N, w, d) => {
      d.r(w), d.d(w, { DetailViewModule: () => E });
      var p = d(1896),
        f = d(5500),
        g = d(8612),
        i = d(5879),
        M = d(7462),
        b = d(4658),
        V = d(2939),
        m = d(6814),
        C = d(796),
        P = d(5013),
        I = d(7228);
      function S(t, h) {
        1 & t && i._UZ(0, "app-breadcrumb");
      }
      function D(t, h) {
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
      function T(t, h) {
        1 & t && (i.TgZ(0, "div", 12), i._UZ(1, "app-loader", 13), i.qZA());
      }
      function k(t, h) {
        if ((1 & t && i._UZ(0, "app-ui-builder", 14), 2 & t)) {
          const e = i.oxw();
          i.Q6J("autoHeight", !0)("bgColor", "#F9FAFA")(
            "gridsterPolicy",
            e.genericGridsterPolicy.body,
          )("gridKey", "genericBody")("viewMap", e.genericViewMap)(
            "viewMapId",
            e.genericViewMapId + "genericHeader",
          )("totalColumns", 12)("gridstackOptions", e.gridstackOptions);
        }
      }
      function O(t, h) {
        if ((1 & t && i._UZ(0, "app-ui-builder", 11), 2 & t)) {
          const e = i.oxw();
          i.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
            "gridKey",
            "body",
          )("viewMap", e.viewMap)("viewMapId", e.viewMapId + "header")(
            "totalColumns",
            12,
          )("gridstackOptions", e.gridstackOptions);
        }
      }
      function L(t, h) {
        1 & t && i._UZ(0, "img", 15);
      }
      const B = [
        {
          path: "",
          component: (() => {
            class t {
              ngOnInit() {
                this.route.url.includes("magic=true") &&
                  (this.isMagicModeEnabled = !0),
                  setTimeout(() => {
                    this.isMagicModeEnabled || this.getViewMap();
                  }, 2e3),
                  (this.pageListener = this.commonService
                    .getPageListener()
                    .subscribe((e) => {
                      (this.viewMap =
                        this.commonService.getViewDetails().viewMap),
                        (this.viewMapId =
                          this.commonService.getViewDetails().viewMapId),
                        this.viewMapTypes.length > 0 &&
                          null == this.resourceId &&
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
                          (this.isGenericSelected = e.isCommon),
                        e.hasOwnProperty("id") &&
                          null != e.id &&
                          ((this.viewMapType = e.id), this.getViewMap(e.id));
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
                      console.log("trgigger getViewMap", e),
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
              constructor(e, s, o, a, c) {
                (this.backendService = e),
                  (this.commonService = s),
                  (this.route = o),
                  (this.activatedRoute = a),
                  (this.snackBar = c),
                  (this.viewMapId = ""),
                  (this.genericViewMapId = ""),
                  (this.isGenericSelected = !0),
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
              getViewMap(e, s) {
                const o = this.commonService.getUserCredentials(),
                  a = {
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
                    actionType: 2,
                    source: this.collection,
                    viewType: 2,
                    resourceId: this.resourceId,
                  };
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
                      let l;
                      if (
                        (console.log("!! response from getViewMap", c),
                        (this.isLoading = !1),
                        c.result.viewmaps.forEach((n) => {
                          "00000000" !== n.type
                            ? ((l = n),
                              (this.viewMapId = n._id),
                              (this.viewMapType = n.type))
                            : this.getGenericViewMap(n);
                        }),
                        null != l)
                      ) {
                        this.commonService.setCompleteViewMap(l),
                          (this.viewMap = structuredClone(l.view)),
                          this.commonService.setViewDetails(
                            this.viewMap,
                            this.viewMapId,
                          );
                        const [n, r, Z, v, y] = (0, g.BT)(
                          this.viewMap,
                          {},
                          [],
                          [],
                          [],
                          {},
                        );
                        this.getViewData("", n, r || []);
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
                let a = e;
                if (null != a) {
                  (this.genericViewMapId = a._id),
                    this.commonService.setCompleteViewMap(a),
                    (this.genericViewMap = structuredClone(a.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [c, l, n, r, Z] = (0, g.BT)(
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
              getViewData(e, s, o, a) {
                console.log("$getting generic view map", a);
                let c = (0, g.ZN)(s, "", "", e, "", "");
                const l = this.commonService.getUserCredentials(),
                  n = {
                    orgs_id: l.orgId,
                    users_id: l.userId,
                    roles_id: l.roleId,
                    fields: { ...c, query: `_id eq '${this.resourceId}'` },
                    fieldViews: o,
                    collection: this.collection,
                  };
                (this.isLoading = !0),
                  this.backendService.readv4(n).subscribe(
                    (r) => {
                      console.log(
                        "!! result of getViewData()",
                        this.genericViewMap,
                        this.viewMap,
                        a,
                        r,
                        n,
                      ),
                        (this.isLoading = !1),
                        a
                          ? ((this.genericFields = r.result.fields),
                            (this.genericFieldViews = r.result.fieldView),
                            (this.genericdata = r.result.data || {}))
                          : ((this.fields = r.result.fields),
                            (this.fieldViews = r.result.fieldView),
                            (this.data = r.result.data || {})),
                        console.log(
                          "search result: ",
                          r,
                          "viewMap ",
                          this.viewMap,
                        ),
                        a
                          ? (this.genericGridsterPolicy.header =
                              structuredClone(this.genericViewMap.header))
                          : (this.gridsterPolicy.header = structuredClone(
                              this.viewMap.header,
                            )),
                        (0, g.BD)(
                          a
                            ? this.genericGridsterPolicy.header
                            : this.gridsterPolicy.header,
                          r.result.fields,
                          r.result.fieldView,
                          r.result.data,
                        ),
                        a
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              this.genericViewMap.body,
                            ))
                          : (this.gridsterPolicy.body = structuredClone(
                              this.viewMap.body,
                            )),
                        (0, g.BD)(
                          a
                            ? this.genericGridsterPolicy.body
                            : this.gridsterPolicy.body,
                          r.result.fields,
                          r.result.fieldView,
                          r.result.data,
                        ),
                        (this.gridsterPolicy.footer = structuredClone(
                          this.viewMap.footer,
                        )),
                        (0, g.BD)(
                          this.gridsterPolicy.footer,
                          r.result.fields,
                          r.result.fieldView,
                          r.result.data,
                        ),
                        console.log(
                          "New gridster after footer",
                          structuredClone(this.gridsterPolicy),
                        ),
                        a ? this.makeGenericPolicy() : this.makePolicy();
                    },
                    (r) => {
                      console.log("!! error from read", r),
                        (this.isBodyLoading = !1),
                        (this.isLoading = !0);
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
                  o = this.commonService.getGlobalSave(),
                  a = Object.keys(o);
                if (a.length > 0) for (let n of a) s = { ...s, ...o[n] };
                const c = this.commonService.getUserCredentials(),
                  l = {
                    orgs_id: c.orgId,
                    departments_id: "00000001",
                    users_id: c.userId,
                    roles_id: c.roleId,
                    data: s,
                    source: this.collection,
                    viewMapId: this.viewMapId,
                    query: [["_id", "in", [this.resourceId]]],
                  };
                console.log("updated data in global save", l),
                  (this.isBodyLoading = !0),
                  this.backendService.updateAPI(l).subscribe(
                    (n) => {
                      console.log("UPDATE API RESULTS ", n),
                        console.log("UPDATE API RESULTS ", n);
                      const r = (0, g.nO)(n.data);
                      (this.data = { ...this.data, ...r }),
                        this.makePolicy(),
                        this.commonService.clearGlobalSave(),
                        this.snackBar.openFromComponent(f.B, {
                          duration: 2e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: n.message },
                        });
                    },
                    (n) => {
                      console.log("!! error from updateAPI", n),
                        this.snackBar.openFromComponent(f.B, {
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
                  i.Y36(M.v),
                  i.Y36(b.v),
                  i.Y36(p.F0),
                  i.Y36(p.gz),
                  i.Y36(V.ux),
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
                    "autoHeight",
                    "bgColor",
                    "gridsterPolicy",
                    "gridKey",
                    "viewMap",
                    "viewMapId",
                    "totalColumns",
                    "gridstackOptions",
                  ],
                  ["src", "assets/images/pageNotFound.svg"],
                ],
                template: function (s, o) {
                  1 & s &&
                    (i.YNc(0, S, 1, 0, "app-breadcrumb", 0),
                    i.TgZ(1, "div", 1),
                    i.YNc(2, D, 2, 7, "div", 2),
                    i.TgZ(3, "div", 3),
                    i.YNc(4, T, 2, 0, "div", 4),
                    i.YNc(5, k, 1, 8, "app-ui-builder", 5),
                    i.YNc(6, O, 1, 7, "app-ui-builder", 6),
                    i.YNc(7, L, 1, 0, "img", 7),
                    i.qZA(),
                    i.TgZ(8, "div", 8),
                    i._UZ(9, "app-ui-builder", 9),
                    i.qZA()()),
                    2 & s &&
                      (i.Q6J("ngIf", !o.isMagicModeEnabled),
                      i.xp6(2),
                      i.Q6J("ngIf", !o.isMagicModeEnabled),
                      i.xp6(2),
                      i.Q6J("ngIf", o.isBodyLoading),
                      i.xp6(1),
                      i.Q6J(
                        "ngIf",
                        !o.isBodyLoading && o.genericGridsterPolicy.body,
                      ),
                      i.xp6(1),
                      i.Q6J("ngIf", !o.isBodyLoading && !o.noViewMapFound),
                      i.xp6(1),
                      i.Q6J("ngIf", o.noViewMapFound && !o.isBodyLoading),
                      i.xp6(2),
                      i.Q6J("bgColor", "#fff")(
                        "gridsterPolicy",
                        o.gridsterPolicy.footer,
                      )("viewMap", o.viewMap)(
                        "viewMapId",
                        o.viewMapId + "body",
                      )("gridKey", "footer")(
                        "gridstackOptions",
                        o.gridstackOptions,
                      ));
                },
                dependencies: [m.O5, C.q, P.L, I.R],
                styles: [
                  ".detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:5%;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{height:85%;display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}",
                ],
              }));
            }
            return t;
          })(),
        },
      ];
      let F = (() => {
        class t {
          static #e = (this.ɵfac = function (s) {
            return new (s || t)();
          });
          static #i = (this.ɵmod = i.oAB({ type: t }));
          static #t = (this.ɵinj = i.cJS({
            imports: [p.Bz.forChild(B), p.Bz],
          }));
        }
        return t;
      })();
      var G = d(2124),
        A = d(3023);
      let E = (() => {
        class t {
          static #e = (this.ɵfac = function (s) {
            return new (s || t)();
          });
          static #i = (this.ɵmod = i.oAB({ type: t }));
          static #t = (this.ɵinj = i.cJS({
            imports: [m.ez, F, A.h, G.MainModule],
          }));
        }
        return t;
      })();
    },
  },
]);
