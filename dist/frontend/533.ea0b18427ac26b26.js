"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [533],
  {
    5533: (N, w, d) => {
      d.r(w), d.d(w, { DetailViewModule: () => E });
      var u = d(1896),
        m = d(5500),
        g = d(8612),
        i = d(5879),
        b = d(7462),
        M = d(4658),
        V = d(2939),
        f = d(6814),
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
            )("totalColumns", 12);
        }
      }
      function T(t, h) {
        1 & t && (i.TgZ(0, "div", 12), i._UZ(1, "app-loader", 13), i.qZA());
      }
      function L(t, h) {
        if ((1 & t && i._UZ(0, "app-ui-builder", 14), 2 & t)) {
          const e = i.oxw();
          i.Q6J("autoHeight", !0)("bgColor", "#F9FAFA")(
            "gridsterPolicy",
            e.genericGridsterPolicy.body,
          )("gridKey", "genericBody")("viewMap", e.viewMap)(
            "viewMapId",
            e.genericViewMapId + "genericHeader",
          )("totalColumns", 12);
        }
      }
      function B(t, h) {
        if ((1 & t && i._UZ(0, "app-ui-builder", 11), 2 & t)) {
          const e = i.oxw();
          i.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
            "gridKey",
            "body",
          )("viewMap", e.viewMap)("viewMapId", e.viewMapId + "header")(
            "totalColumns",
            12,
          );
        }
      }
      function F(t, h) {
        1 & t && i._UZ(0, "img", 15);
      }
      const G = [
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
                        console.log("get page listener ", e, this.viewMapType),
                        this.getViewMap(this.viewMapType);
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
                      const o = this.route.url.replace("detail", "list");
                      this.route.navigateByUrl(o);
                    }
                    null != e.collection && (this.collection = e.collection),
                      this.commonService.setNavigationKey(e.key);
                  }),
                  (this.getTriggerGetViewMapSubscription = this.commonService
                    .getTriggerGetViewMap()
                    .subscribe((e) => {
                      console.log("trgigger getViewMap", e),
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
              constructor(e, o, s, n, l) {
                (this.backendService = e),
                  (this.commonService = o),
                  (this.route = s),
                  (this.activatedRoute = n),
                  (this.snackBar = l),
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
                  (this.isLoading = !0);
              }
              getViewMap(e, o) {
                const s = this.commonService.getUserCredentials(),
                  n = {
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                    actionType: 2,
                    source: this.collection,
                    viewType: 2,
                    resourceId: this.resourceId,
                  };
                console.log("getVIEWMAP ", e, " data ", n),
                  null != e &&
                    e.length > 0 &&
                    ((n.actionType = 3), (n.type = e)),
                  console.log("isMagicModeEnabled ", this.isMagicModeEnabled),
                  (this.isLoading = !0),
                  (this.isBodyLoading = !0),
                  (this.noViewMapFound = !1),
                  this.backendService.getViewMap(n).subscribe(
                    (l) => {
                      let c;
                      if (
                        (console.log("!! response from getViewMap", l),
                        (this.isLoading = !1),
                        l.result.viewmaps.forEach((a) => {
                          "00000000" !== a.type
                            ? ((c = a),
                              (this.viewMapId = a._id),
                              (this.viewMapType = a.type))
                            : this.getGenericViewMap(a);
                        }),
                        null != c)
                      ) {
                        this.commonService.setCompleteViewMap(c),
                          (this.viewMap = structuredClone(c.view)),
                          this.commonService.setViewDetails(
                            this.viewMap,
                            this.viewMapId,
                          );
                        const [a, r, Z, v, y] = (0, g.BT)(
                          this.viewMap,
                          {},
                          [],
                          [],
                          [],
                          {},
                        );
                        this.getViewData("", a, r || []);
                      }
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
                let n = e;
                if (null != n) {
                  (this.genericViewMapId = n._id),
                    this.commonService.setCompleteViewMap(n),
                    (this.genericViewMap = structuredClone(n.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [l, c, a, r, Z] = (0, g.BT)(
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
              getViewData(e, o, s, n) {
                console.log("$getting generic view map", n);
                let l = (0, g.ZN)(o, "", "", e, "", "");
                const c = this.commonService.getUserCredentials(),
                  a = {
                    orgs_id: c.orgId,
                    users_id: c.userId,
                    roles_id: c.roleId,
                    fields: { ...l, query: `_id eq '${this.resourceId}'` },
                    fieldViews: s,
                    collection: this.collection,
                  };
                (this.isLoading = !0),
                  this.backendService.readv4(a).subscribe(
                    (r) => {
                      console.log(
                        "!! result of getViewData()",
                        this.genericViewMap,
                        this.viewMap,
                        n,
                        r,
                        a,
                      ),
                        (this.isLoading = !1),
                        n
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
                          r.result.fields,
                          r.result.fieldView,
                          r.result.data,
                        ),
                        n
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              this.viewMap.body,
                            ))
                          : (this.gridsterPolicy.body = structuredClone(
                              this.viewMap.body,
                            )),
                        (0, g.BD)(
                          n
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
                        n ? this.makeGenericPolicy() : this.makePolicy();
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
                let o = {},
                  s = this.commonService.getGlobalSave(),
                  n = Object.keys(s);
                if (n.length > 0) for (let a of n) o = { ...o, ...s[a] };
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
                      const r = (0, g.nO)(a.data);
                      (this.data = { ...this.data, ...r }),
                        this.makePolicy(),
                        this.commonService.clearGlobalSave(),
                        this.snackBar.openFromComponent(m.B, {
                          duration: 2e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: a.message },
                        });
                    },
                    (a) => {
                      console.log("!! error from updateAPI", a),
                        this.snackBar.openFromComponent(m.B, {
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
                  i.Y36(b.v),
                  i.Y36(M.v),
                  i.Y36(u.F0),
                  i.Y36(u.gz),
                  i.Y36(V.ux),
                );
              });
              static #i = (this.ɵcmp = i.Xpm({
                type: t,
                selectors: [["app-detail-view"]],
                decls: 10,
                vars: 11,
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
                  ],
                  ["src", "assets/images/pageNotFound.svg"],
                ],
                template: function (o, s) {
                  1 & o &&
                    (i.YNc(0, S, 1, 0, "app-breadcrumb", 0),
                    i.TgZ(1, "div", 1),
                    i.YNc(2, D, 2, 6, "div", 2),
                    i.TgZ(3, "div", 3),
                    i.YNc(4, T, 2, 0, "div", 4),
                    i.YNc(5, L, 1, 7, "app-ui-builder", 5),
                    i.YNc(6, B, 1, 6, "app-ui-builder", 6),
                    i.YNc(7, F, 1, 0, "img", 7),
                    i.qZA(),
                    i.TgZ(8, "div", 8),
                    i._UZ(9, "app-ui-builder", 9),
                    i.qZA()()),
                    2 & o &&
                      (i.Q6J("ngIf", !s.isMagicModeEnabled),
                      i.xp6(2),
                      i.Q6J("ngIf", !s.isMagicModeEnabled),
                      i.xp6(2),
                      i.Q6J("ngIf", s.isBodyLoading),
                      i.xp6(1),
                      i.Q6J(
                        "ngIf",
                        !s.isBodyLoading && s.genericGridsterPolicy.body,
                      ),
                      i.xp6(1),
                      i.Q6J("ngIf", !s.isBodyLoading && !s.noViewMapFound),
                      i.xp6(1),
                      i.Q6J("ngIf", s.noViewMapFound && !s.isBodyLoading),
                      i.xp6(2),
                      i.Q6J("bgColor", "#fff")(
                        "gridsterPolicy",
                        s.gridsterPolicy.footer,
                      )("viewMap", s.viewMap)(
                        "viewMapId",
                        s.viewMapId + "body",
                      )("gridKey", "footer"));
                },
                dependencies: [f.O5, C.q, P.L, I.R],
                styles: [
                  ".detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:5%;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{height:85%;display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}",
                ],
              }));
            }
            return t;
          })(),
        },
      ];
      let A = (() => {
        class t {
          static #e = (this.ɵfac = function (o) {
            return new (o || t)();
          });
          static #i = (this.ɵmod = i.oAB({ type: t }));
          static #t = (this.ɵinj = i.cJS({
            imports: [u.Bz.forChild(G), u.Bz],
          }));
        }
        return t;
      })();
      var k = d(2124),
        O = d(3023);
      let E = (() => {
        class t {
          static #e = (this.ɵfac = function (o) {
            return new (o || t)();
          });
          static #i = (this.ɵmod = i.oAB({ type: t }));
          static #t = (this.ɵinj = i.cJS({
            imports: [f.ez, A, O.h, k.MainModule],
          }));
        }
        return t;
      })();
    },
  },
]);
