"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [533],
  {
    5533: (U, w, n) => {
      n.r(w), n.d(w, { DetailViewModule: () => O });
      var g = n(1896),
        h = n(5500),
        l = n(8612),
        i = n(5879),
        v = n(7462),
        b = n(4658),
        M = n(2939),
        f = n(6814),
        V = n(796),
        P = n(5013),
        C = n(7228);
      function I(s, c) {
        1 & s && i._UZ(0, "app-breadcrumb");
      }
      function S(s, c) {
        if (
          (1 & s &&
            (i.TgZ(0, "div", 10), i._UZ(1, "app-ui-builder", 11), i.qZA()),
          2 & s)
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
      function D(s, c) {
        1 & s && (i.TgZ(0, "div", 12), i._UZ(1, "app-loader", 13), i.qZA());
      }
      function B(s, c) {
        if ((1 & s && i._UZ(0, "app-ui-builder", 14), 2 & s)) {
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
      function L(s, c) {
        if ((1 & s && i._UZ(0, "app-ui-builder", 11), 2 & s)) {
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
      function T(s, c) {
        1 & s && i._UZ(0, "img", 15);
      }
      const F = [
        {
          path: "",
          component: (() => {
            class s {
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
                  this.commonService
                    .getCommonViewMapSubscription()
                    .subscribe((e) => {
                      console.log("calling viewMapSubscription ", e),
                        e.hasOwnProperty("isCommon") &&
                          (this.isGenericSelected = e.isCommon),
                        e.hasOwnProperty("id") &&
                          null != e.id &&
                          ((this.viewMapType = e.id), this.getViewMap(e.id));
                    }),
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
                      const r = this.route.url.replace("detail", "list");
                      this.route.navigateByUrl(r);
                    }
                    null != e.collection && (this.collection = e.collection),
                      this.commonService.setNavigationKey(e.key);
                  }),
                  this.commonService.getTriggerGetViewMap().subscribe((e) => {
                    console.log("trgigger getViewMap", e),
                      e.length > 0 &&
                        null == this.resourceId &&
                        (this.getViewMap(e[0]._id, !0),
                        void 0 !== e[1] && this.getViewMap(e[1]._id));
                  }),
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
                  this.magicListener && this.magicListener.unsubscribe();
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
              constructor(e, r, t, a, d) {
                (this.backendService = e),
                  (this.commonService = r),
                  (this.route = t),
                  (this.activatedRoute = a),
                  (this.snackBar = d),
                  (this.viewMapId = "00000002"),
                  (this.genericViewMapId = "00000002"),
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
              getViewMap(e, r) {
                const t = {
                  orgs_id: "00000002",
                  users_id: "00000001",
                  roles_id: "00000001",
                  actionType: 2,
                  source: this.collection,
                  viewType: 2,
                  resourceId: this.resourceId,
                };
                console.log("getVIEWMAP ", e, " data ", t),
                  null != e &&
                    e.length > 0 &&
                    ((t.actionType = 3), (t.type = e)),
                  console.log("isMagicModeEnabled ", this.isMagicModeEnabled),
                  (this.isLoading = !0),
                  (this.isBodyLoading = !0),
                  (this.noViewMapFound = !1),
                  this.backendService.getViewMap(t).subscribe(
                    (a) => {
                      let d;
                      if (
                        (console.log("!! response from getViewMap", a),
                        (this.isLoading = !1),
                        a.data.forEach((o) => {
                          "00000000" !== o.type
                            ? ((d = o), (this.viewMapType = o.type))
                            : this.getGenericViewMap(o);
                        }),
                        null != d)
                      ) {
                        this.commonService.setCompleteViewMap(d),
                          (this.viewMap = structuredClone(d.view)),
                          this.commonService.setViewDetails(
                            this.viewMap,
                            this.viewMapId,
                          );
                        const [o, u, G, m, y] = (0, l.BT)(
                          this.viewMap,
                          {},
                          [],
                          [],
                          [],
                          {},
                        );
                        this.getViewData(
                          [["_id", "eq", this.resourceId]],
                          o,
                          u || [],
                        );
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
                console.log("$getting generic view map", e);
                let t = e;
                if (null != t) {
                  (this.genericViewMapId = t._id),
                    this.commonService.setCompleteViewMap(t),
                    (this.genericViewMap = structuredClone(t.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [a, d, o, u, G] = (0, l.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                  );
                  this.getViewData(
                    [["_id", "eq", this.resourceId]],
                    a,
                    d || [],
                    !0,
                  );
                }
              }
              getViewData(e, r, t, a) {
                console.log("$getting generic view map", a);
                const d = {
                  orgs_id: "00000002",
                  departments_id: "00000001",
                  users_id: "00000001",
                  roles_id: "00000001",
                  fields: {
                    projection: r,
                    query: e,
                    fieldViews: t,
                    conditionSource: ["getSource", "eq", 0],
                  },
                  collection: this.collection,
                };
                (this.isLoading = !0),
                  this.backendService.read(d).subscribe(
                    (o) => {
                      console.log(
                        "!! result of getViewData()",
                        this.genericViewMap,
                        this.viewMap,
                        a,
                        o,
                        d,
                      ),
                        (this.isLoading = !1),
                        a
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
                        a
                          ? (this.genericGridsterPolicy.header =
                              structuredClone(this.genericViewMap.header))
                          : (this.gridsterPolicy.header = structuredClone(
                              this.viewMap.header,
                            )),
                        (0, l.BD)(
                          a
                            ? this.genericGridsterPolicy.header
                            : this.gridsterPolicy.header,
                          o.result.fields,
                          o.result.fieldView,
                          o.result.data,
                        ),
                        a
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              this.viewMap.body,
                            ))
                          : (this.gridsterPolicy.body = structuredClone(
                              this.viewMap.body,
                            )),
                        (0, l.BD)(
                          a
                            ? this.genericGridsterPolicy.body
                            : this.gridsterPolicy.body,
                          o.result.fields,
                          o.result.fieldView,
                          o.result.data,
                        ),
                        (this.gridsterPolicy.footer = structuredClone(
                          this.viewMap.footer,
                        )),
                        (0, l.BD)(
                          this.gridsterPolicy.footer,
                          o.result.fields,
                          o.result.fieldView,
                          o.result.data,
                        ),
                        console.log(
                          "New gridster after footer",
                          structuredClone(this.gridsterPolicy),
                        ),
                        a ? this.makeGenericPolicy() : this.makePolicy();
                    },
                    (o) => {
                      console.log("!! error from read", o),
                        (this.isBodyLoading = !1),
                        (this.isLoading = !0);
                    },
                  );
              }
              makePolicy() {
                (this.gridsterPolicy.header = structuredClone(
                  this.viewMap.header,
                )),
                  (0, l.BD)(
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
                    (0, l.BD)(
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
                  (0, l.BD)(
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
                  (0, l.BD)(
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
                const r = {
                  orgs_id: "00000002",
                  departments_id: "00000001",
                  users_id: "00000001",
                  roles_id: "00000001",
                  data: (0, l.Xy)(e.fValue),
                  source: this.collection,
                  viewMapId: "00000002",
                  query: [["_id", "in", [this.resourceId]]],
                };
                (this.isBodyLoading = !0),
                  this.backendService.updateAPI(r).subscribe(
                    (t) => {
                      console.log("UPDATE API RESULTS ", t),
                        console.log("UPDATE API RESULTS ", t);
                      const a = (0, l.nO)(t.data);
                      (this.data = { ...this.data, ...a }),
                        this.makePolicy(),
                        this.snackBar.openFromComponent(h.B, {
                          duration: 2e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: t.message },
                        });
                    },
                    (t) => {
                      console.log("!! error from updateAPI", t),
                        (this.isBodyLoading = !1),
                        this.snackBar.openFromComponent(h.B, {
                          duration: 2e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: "An error occurred" },
                        });
                    },
                  );
              }
              globalSubmit(e) {
                console.log(
                  "Global Submit has been called",
                  this.commonService.getGlobalSave(),
                  this.resourceId,
                );
                let r = {},
                  t = this.commonService.getGlobalSave(),
                  a = Object.keys(t);
                if (a.length > 0) for (let o of a) r = { ...r, ...t[o] };
                const d = {
                  orgs_id: "00000002",
                  departments_id: "00000001",
                  users_id: "00000001",
                  roles_id: "00000001",
                  data: r,
                  source: this.collection,
                  viewMapId: "00000002",
                  query: [["_id", "in", [this.resourceId]]],
                };
                console.log("updated data in global save", d),
                  (this.isBodyLoading = !0),
                  this.backendService.updateAPI(d).subscribe(
                    (o) => {
                      console.log("UPDATE API RESULTS ", o),
                        console.log("UPDATE API RESULTS ", o);
                      const u = (0, l.nO)(o.data);
                      (this.data = { ...this.data, ...u }),
                        this.makePolicy(),
                        this.commonService.clearGlobalSave(),
                        this.snackBar.openFromComponent(h.B, {
                          duration: 2e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: o.message },
                        });
                    },
                    (o) => {
                      console.log("!! error from updateAPI", o),
                        this.snackBar.openFromComponent(h.B, {
                          duration: 2e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: "An error occurred" },
                        });
                    },
                  );
              }
              static #e = (this.ɵfac = function (r) {
                return new (r || s)(
                  i.Y36(v.v),
                  i.Y36(b.v),
                  i.Y36(g.F0),
                  i.Y36(g.gz),
                  i.Y36(M.ux),
                );
              });
              static #i = (this.ɵcmp = i.Xpm({
                type: s,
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
                template: function (r, t) {
                  1 & r &&
                    (i.YNc(0, I, 1, 0, "app-breadcrumb", 0),
                    i.TgZ(1, "div", 1),
                    i.YNc(2, S, 2, 6, "div", 2),
                    i.TgZ(3, "div", 3),
                    i.YNc(4, D, 2, 0, "div", 4),
                    i.YNc(5, B, 1, 7, "app-ui-builder", 5),
                    i.YNc(6, L, 1, 6, "app-ui-builder", 6),
                    i.YNc(7, T, 1, 0, "img", 7),
                    i.qZA(),
                    i.TgZ(8, "div", 8),
                    i._UZ(9, "app-ui-builder", 9),
                    i.qZA()()),
                    2 & r &&
                      (i.Q6J("ngIf", !t.isMagicModeEnabled),
                      i.xp6(2),
                      i.Q6J("ngIf", !t.isMagicModeEnabled),
                      i.xp6(2),
                      i.Q6J("ngIf", t.isBodyLoading),
                      i.xp6(1),
                      i.Q6J(
                        "ngIf",
                        !t.isBodyLoading && t.genericGridsterPolicy.body,
                      ),
                      i.xp6(1),
                      i.Q6J("ngIf", !t.isBodyLoading && !t.noViewMapFound),
                      i.xp6(1),
                      i.Q6J("ngIf", t.noViewMapFound && !t.isBodyLoading),
                      i.xp6(2),
                      i.Q6J("bgColor", "#fff")(
                        "gridsterPolicy",
                        t.gridsterPolicy.footer,
                      )("viewMap", t.viewMap)(
                        "viewMapId",
                        t.viewMapId + "body",
                      )("gridKey", "footer"));
                },
                dependencies: [f.O5, V.q, P.L, C.R],
                styles: [
                  ".detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:5%;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{height:85%;display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}",
                ],
              }));
            }
            return s;
          })(),
        },
      ];
      let A = (() => {
        class s {
          static #e = (this.ɵfac = function (r) {
            return new (r || s)();
          });
          static #i = (this.ɵmod = i.oAB({ type: s }));
          static #t = (this.ɵinj = i.cJS({
            imports: [g.Bz.forChild(F), g.Bz],
          }));
        }
        return s;
      })();
      var k = n(2124),
        E = n(5763);
      let O = (() => {
        class s {
          static #e = (this.ɵfac = function (r) {
            return new (r || s)();
          });
          static #i = (this.ɵmod = i.oAB({ type: s }));
          static #t = (this.ɵinj = i.cJS({
            imports: [f.ez, A, E.h, k.MainModule],
          }));
        }
        return s;
      })();
    },
  },
]);
