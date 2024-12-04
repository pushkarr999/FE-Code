"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [907],
  {
    907: (Y, M, l) => {
      l.r(M), l.d(M, { GraphicalViewModule: () => J });
      var F = l(6814),
        y = l(1896),
        n = l(8612),
        P = l(8645),
        D = l(8937),
        V = l(5500),
        s = l(5879),
        B = l(4658),
        T = l(7462),
        L = l(7700),
        _ = l(2939),
        E = l(796),
        S = l(5013),
        W = l(617);
      function O(d, m) {
        if ((1 & d && s._UZ(0, "app-ui-builder", 8), 2 & d)) {
          const e = s.oxw(2);
          s.Q6J("bgColor", "#fff")(
            "gridsterPolicy",
            e.dashBoardViewMap.view.header,
          )("unitOptions", e.gridOptions)("gridKey", "canvasHeader")(
            "totalColumns",
            12,
          );
        }
      }
      function k(d, m) {
        if (
          (1 & d &&
            (s.TgZ(0, "div", 5),
            s._UZ(1, "app-breadcrumb", 6),
            s.YNc(2, O, 1, 5, "app-ui-builder", 7),
            s.qZA()),
          2 & d)
        ) {
          const e = s.oxw();
          s.xp6(2),
            s.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view);
        }
      }
      function x(d, m) {
        if ((1 & d && s._UZ(0, "app-ui-builder", 11), 2 & d)) {
          const e = s.oxw(2);
          s.Q6J("bgColor", "#fff")(
            "gridsterPolicy",
            e.dashBoardViewMap.view.body,
          )("unitOptions", e.gridOptions)("gridKey", "canvasBody")(
            "totalColumns",
            1,
          );
        }
      }
      function A(d, m) {
        if (
          (1 & d &&
            (s.TgZ(0, "div", 9),
            s.YNc(1, x, 1, 5, "app-ui-builder", 10),
            s.qZA()),
          2 & d)
        ) {
          const e = s.oxw();
          s.xp6(1),
            s.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view);
        }
      }
      function G(d, m) {
        1 & d && s._UZ(0, "mat-icon", 12), 2 & d && s.Q6J("svgIcon", "noData");
      }
      function K(d, m) {
        1 & d && (s.TgZ(0, "div", 13), s._UZ(1, "div", 14), s.qZA());
      }
      const R = [
        {
          path: "",
          component: (() => {
            class d {
              constructor(e, i, t, r, c) {
                (this.commonService = e),
                  (this._backendService = i),
                  (this.activatedRoute = t),
                  (this.dialog = r),
                  (this.snackBar = c),
                  (this.collection = ""),
                  (this.collectionId = ""),
                  (this.resourceId = ""),
                  (this.readWidgetCount = 0),
                  (this.isHeaderLoading = !0),
                  (this.isBodyLoading = !0),
                  (this.isMagicModeEnabled = !1),
                  (this.getWidgetDimensions = []),
                  (this.widgetsViewMap = {}),
                  (this.widgetsViewMapPerCard = {}),
                  (this.widgetValuesAgainstCard = {}),
                  (this.widgetDataPerId = {}),
                  (this.canvasKeys = []),
                  (this.gridOptions = {
                    animate: !0,
                    handle: ".drag",
                    disableDrag: !0,
                    disableResize: !0,
                    staicGrid: !1,
                    cellHeight: 16,
                    margin: 0,
                    float: !0,
                    minRow: 1,
                    maxRow: 1e3,
                    acceptWidgets: !0,
                    draggable: { handle: ".drag", scroll: !0 },
                  }),
                  (this.gridstackPolicy = {}),
                  (this.allViewmaps = []),
                  (this.widgetDataFetched = []),
                  (this.widgetData = {}),
                  (this.viewMapListener = new P.x()),
                  (this.isEmpty = !1);
              }
              ngOnInit() {
                (this.widgetDeleteSubscription = this.commonService
                  .getWidgetDeleteListener()
                  .subscribe((e) => {
                    console.log("Delete this widget ", e),
                      this.deleteWidgetField(e);
                  })),
                  (this.ctaListener = this.commonService
                    .getCtaListener()
                    .subscribe((e) => {
                      console.log("CTA DATA ", e),
                        e.cta &&
                          0 == e.cta.click?.type &&
                          this.ctaFunctionCaller(e);
                    })),
                  (this.graphicDataListener = this.commonService
                    .getGraphicData()
                    .subscribe((e) => {
                      console.log("GET GRAPHICDATA ", structuredClone(e)),
                        e.data
                          ? ((this.widgetsViewMapPerCard = {}),
                            this.allViewmaps.forEach((i) => {
                              (0, n.p)(i.resourceId) ||
                                (i.view.body = e.data.resourceViewMapView.body);
                            }),
                            this.allViewmaps.push(...e.data.widgetViewMaps),
                            console.log(
                              "CALLING API ",
                              e.data,
                              structuredClone(this.allViewmaps),
                            ),
                            (this.isHeaderLoading = !0),
                            (this.isBodyLoading = !0),
                            this.processViewmaps(this.allViewmaps))
                          : (this.isBodyLoading = e.isLoading);
                    })),
                  this.activatedRoute.queryParams.subscribe((e) => {
                    null != e.collection &&
                      ((this.collection = e.collection),
                      (this.resourceId = e.resourceId)),
                      null != e.collectionId &&
                        (this.collectionId = e.collectionId),
                      null != e.magic && (this.isMagicModeEnabled = e.magic);
                  }),
                  this.mockGetViewMap();
              }
              ngOnDestroy() {
                this._backendService.stopallPeriodicCalls(),
                  this.commonService?.resetCanvasState(),
                  this.ctaListener?.unsubscribe(),
                  this.widgetDeleteSubscription?.unsubscribe(),
                  this.graphicDataListener?.unsubscribe(),
                  this.commonService.resetWidgetData(),
                  this.commonService.setWidgetInformation([]),
                  this.commonService.resetWidgetOptions();
              }
              ctaFunctionCaller(e) {
                if (e.cta && e.cta.click.detail?.url) {
                  const i = e.cta.click.detail?.url;
                  switch ((console.log("FUNCTION: ", i), i)) {
                    case "addWidgetModal":
                      this.addWidgetModal(e);
                      break;
                    case "fetchWidgets":
                      this.fetchWidget();
                  }
                }
              }
              fetchWidget() {
                const e = this.commonService.getUserCredentials(),
                  i = {
                    orgs_id: e.orgId,
                    users_id: e.userId,
                    roles_id: e.roleId,
                    collection: this.collection,
                    fieldViews: this.firstReadFieldViews,
                    fields: {
                      ...this.firstReadProjection,
                      query: `_id eq '${this.resourceId}'`,
                    },
                  };
                (this.isBodyLoading = !0),
                  (this.widgetDataFetched = []),
                  this.mockFirstRead(i);
              }
              deleteWidgetField(e) {
                const i = this.commonService.getUserCredentials(),
                  t = {
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    collection: "fields",
                    resourceIds: [e._id],
                  };
                (this.isBodyLoading = !0),
                  this._backendService.delete(t).subscribe(
                    (r) => {
                      console.log("!! response from delete", r),
                        this.deleteWidgetFieldView(e);
                    },
                    (r) => {
                      this.showToaster(
                        { isError: !0 },
                        "Failed to remove widget. Please try again.",
                      ),
                        console.log("!! error from delete", r);
                    },
                  );
              }
              deleteWidgetFieldView(e) {
                const i = this.commonService.getUserCredentials();
                this._backendService
                  .delete({
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    collection: "fieldviews",
                    resourceIds: [e.fieldviews_id],
                  })
                  .subscribe(
                    (r) => {
                      console.log("!! response from delete", r),
                        this.removeWidgetFromViewMap(e);
                    },
                    (r) => {
                      this.showToaster(
                        { isError: !0 },
                        "Failed to remove widget. Please try again.",
                      ),
                        console.log("!! error from delete", r);
                    },
                  );
              }
              removeWidgetFromViewMap(e) {
                let i = !1;
                if (
                  (null != this.viewMap &&
                    (i = (0, n.QM)(this.viewMap.view.body, e.fieldviews_id)),
                  i)
                ) {
                  const t = this.commonService.getUserCredentials();
                  this._backendService
                    .updateAPI({
                      orgs_id: t.orgId,
                      users_id: t.userId,
                      roles_id: t.roleId,
                      data: [
                        { _id: this.viewMap._id, view: this.viewMap.view },
                      ],
                      action: 1,
                      collection: "viewmaps",
                    })
                    .subscribe(
                      (o) => {
                        console.log("!! response from updateAPI", o),
                          this.updateDashboard(e);
                      },
                      (o) => {
                        this.showToaster(
                          { isError: !0 },
                          "Failed to remove widget. Please try again.",
                        ),
                          console.log("!! error from updateAPI", o);
                      },
                    );
                }
              }
              updateDashboard(e) {
                let i = [];
                this.widgetCardFields.forEach((o) => {
                  console.log("Widgets Deleting", o.value, i),
                    o.value.forEach((h) => {
                      this._backendService.stopOnePeriodicCall(h);
                    }),
                    o.value !== e.value &&
                      (Array.isArray(o.value)
                        ? o.value.forEach((h) => {
                            h && i.push(h);
                          })
                        : o.value && i.push(o.value));
                });
                let t = {};
                (t[this.canvasKeys[0]] = i),
                  console.log("Widgets Deleting", t, i),
                  (t._id = this.resourceId);
                const r = this.commonService.getUserCredentials(),
                  c = {
                    orgs_id: r.orgId,
                    users_id: r.userId,
                    roles_id: r.roleId,
                    data: [t],
                    collection: "dashboards",
                    viewMapId: this.dashBoardViewMap._id,
                    action: 1,
                  };
                (this.widgetsViewMapPerCard = {}),
                  this._backendService.updateAPI(c).subscribe(
                    (o) => {
                      console.log("!! response from updateAPI", o),
                        (this.widgetCardFields = this.widgetCardFields.filter(
                          (g) => g._id != e._id,
                        )),
                        console.log("$AFTER DELETE ", this.widgetCardFields, e);
                      let h = [];
                      this.allFields.forEach((g) => {
                        "widgets" != g.dbConfig.source && h.push(g);
                      }),
                        (this.dashBoardViewMap = structuredClone(this.viewMap)),
                        (0, n.BD)(
                          this.dashBoardViewMap.view.header,
                          h,
                          this.allFieldViews,
                          this.graphicData,
                        ),
                        (0, n.BD)(
                          this.dashBoardViewMap.view.body,
                          h,
                          this.allFieldViews,
                          this.graphicData,
                        ),
                        (this.isBodyLoading = !1),
                        this.showToaster(
                          { isSuccess: !0 },
                          "Widget removed successfully.",
                        );
                    },
                    (o) => {
                      this.showToaster(
                        { isError: !0 },
                        "Failed to remove widget. Please try again.",
                      ),
                        console.log("!! error from updateAPI", o);
                    },
                  );
              }
              showToaster(e, i) {
                this.snackBar.openFromComponent(
                  V.B,
                  e.isSuccess
                    ? (0, n.Wq)([e], i)
                    : e.isError
                      ? (0, n.Wq)([], i)
                      : {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { title: i, ...e },
                        },
                );
              }
              addWidgetModal(e) {
                this.isMagicModeEnabled ||
                  this.dialog.open(D.I, {
                    height: "75vh",
                    width: "60vw",
                    data: {
                      widgets: this.widgetCardFields,
                      dashboard: {
                        _id: this.resourceId,
                        canvasKey: this.canvasKeys[0],
                        viewMapId: this.dashBoardViewMap._id,
                        viewMap: this.viewMap,
                      },
                      collection: this.collection,
                      existingWidgetDimension: this.getWidgetDimensions,
                    },
                  });
              }
              mockGetViewMap() {
                const e = this.commonService.getUserCredentials();
                let i = {
                  orgs_id: e.orgId,
                  users_id: e.userId,
                  roles_id: e.roleId,
                  source: this.collectionId,
                  resourceId: this.resourceId,
                  viewType: 4,
                };
                (this.isHeaderLoading = !0),
                  (this.isBodyLoading = !0),
                  this._backendService.getViewMap(i).subscribe((t) => {
                    (this.allViewmaps = t.result.viewmaps),
                      this.processViewmaps(t.result.viewmaps);
                  });
              }
              processViewmaps(e) {
                let i = [],
                  t = {};
                e.forEach((o) => {
                  if ((0, n.p)(o.resourceId)) {
                    this.widgetsViewMap[o._id] = o;
                    const [h, g] = (0, n.BT)(o.view, {}, [], [], [], {}, []);
                    i.push(...g);
                  } else {
                    const [h, g, C, u, a] = (0, n.BT)(
                      o.view,
                      {},
                      [],
                      [],
                      [],
                      {},
                      [],
                    );
                    (this.getFieldViewIds = []),
                      (0, n.tk)(o.view.body, a[0], this.getFieldViewIds),
                      console.log(
                        "These are fieldViews inside canvas",
                        o,
                        this.getFieldViewIds,
                      ),
                      (t = h),
                      (this.canvasKeys = a),
                      i.push(...g),
                      console.log("These are the canvas keys", a, o),
                      0 == this.widgetDataFetched.length
                        ? (this.dashBoardViewMap = structuredClone(o))
                        : (this.dashBoardViewMap.view.body = structuredClone(
                            o.view.body,
                          )),
                      (this.viewMap = structuredClone(o)),
                      console.log("These are the canvas keys", a, o);
                  }
                }),
                  console.log("These are the projection", t, i);
                const r = this.commonService.getUserCredentials(),
                  c = {
                    orgs_id: r.orgId,
                    users_id: r.userId,
                    roles_id: r.roleId,
                    collection: this.collection,
                    fieldViews: i,
                    fields: { ...t, query: `_id eq '${this.resourceId}'` },
                  };
                (this.firstReadFieldViews = i),
                  (this.firstReadProjection = t),
                  this.mockFirstRead(c),
                  console.log("This is the read of second mock", c);
              }
              mockFirstRead(e) {
                this._backendService.readv4(e).subscribe((i) => {
                  console.log(
                    "This is the result of first read",
                    structuredClone(i),
                  ),
                    (this.allFields = i.result.fields),
                    (this.allFieldViews = i.result.fieldView),
                    (this.graphicData = i.result.data);
                  let t = i.result.data,
                    r = i.result.fields,
                    c = i.result.fieldView;
                  this.getFieldViewIds.forEach((a) => {
                    let w = c.filter((p) => p._id == a)[0];
                    console.log("This is the required fieldView", w),
                      w && this.getWidgetDimensions.push(w?.view[1240]?.layout);
                  }),
                    (this.widgetFields = r.filter((a) => 109 == a.fType));
                  let o = this.getCanvasChilds(
                      this.dashBoardViewMap.view.body,
                      this.canvasKeys[0],
                    ),
                    h = Object.keys(o || {});
                  (this.widgetCardFields = r.filter(
                    (a) => 15 == a.fType && h.includes(a._id),
                  )),
                    console.log(
                      "These are canvas childs",
                      o,
                      this.widgetCardFields,
                    ),
                    (this.canvasChildsCount = this.widgetCardFields.length),
                    (this.isEmpty = !1),
                    0 == h.length &&
                      ((this.widgetCardFields = []), (this.isBodyLoading = !1)),
                    h.forEach((a) => {
                      Object.keys(this.widgetsViewMap).forEach((p) => {
                        this.widgetsViewMap[p]._id == o[a].viewMapId &&
                          (this.widgetsViewMapPerCard[a] = structuredClone(
                            this.widgetsViewMap[p],
                          ));
                      });
                    }),
                    console.log(
                      "These are the widgets field",
                      this.widgetFields,
                    );
                  let g = [];
                  r.forEach((a) => {
                    "widgets" != a.dbConfig.source && g.push(a);
                  }),
                    (0, n.BD)(this.dashBoardViewMap.view.header, g, c, t),
                    (0, n.BD)(this.dashBoardViewMap.view.body, g, c, t),
                    (this.isHeaderLoading = !1);
                  let C = Object.keys(this.widgetsViewMapPerCard),
                    u = [];
                  r.forEach((a) => {
                    "widgets" == a.dbConfig.source && u.push(a);
                  }),
                    console.log("$WIDGET FIELDVIEWS ", c),
                    C.forEach((a, w) => {
                      let p = this.widgetCardFields.filter(
                        (I) => I._id == a,
                      )[0];
                      console.log(
                        "These are the viewMaps",
                        p,
                        a,
                        this.widgetCardFields,
                      );
                      let v = p.value,
                        f = this.widgetsViewMapPerCard[a],
                        b = t[this.canvasKeys[0]].filter((I) => I._id == v)[0];
                      (this.widgetDataPerId[a] = b),
                        (0, n.BD)(
                          f.view.header,
                          structuredClone(u),
                          structuredClone(c),
                          b,
                        ),
                        console.log(
                          "$running ",
                          structuredClone(f.view.header),
                          r,
                          c,
                        ),
                        (0, n.BD)(f.view.body, u, c, b);
                    }),
                    console.log(
                      "Widgets viewmap per card in graphical view mockfirstread",
                      this.widgetsViewMapPerCard,
                    ),
                    this.commonService.setWidgetPolicies(
                      this.widgetsViewMapPerCard,
                    ),
                    this.mockSecondRead(t);
                });
              }
              mockSecondRead(e) {
                console.log(
                  "These are the viewMap ID",
                  e,
                  this.widgetCardFields,
                  this.widgetFields,
                ),
                  this.widgetCardFields.forEach((i) => {
                    console.log(
                      "This is the widgetCard ",
                      i,
                      this.widgetsViewMapPerCard,
                    );
                    let t = this.widgetsViewMapPerCard[i._id];
                    if (t) {
                      const [r, c, o, h, g] = (0, n.BT)(t.view, {}, []);
                      let C = Object.keys(r);
                      this.widgetFields.forEach((u) => {
                        if (
                          C.includes(u.key) &&
                          !this.widgetDataFetched.includes(i._id)
                        ) {
                          console.log("This is the viewMap", u);
                          let a = i.value,
                            w = [];
                          return (
                            this.canvasKeys.forEach((v) => {
                              e[v].forEach((f) => {
                                f._id == a &&
                                  ((f.widgetCardId = i._id),
                                  (f.widgetField = u));
                              }),
                                console.log("$widgetInformation ", u, i),
                                this.commonService.setWidgetInformation(e[v]),
                                (w = e[v].filter((f) => f._id == a));
                            }),
                            console.log(
                              "This is the $matchWIDGTE",
                              this.canvasKeys,
                              e,
                              w[0],
                              u,
                              w,
                            ),
                            void (this.isBodyLoading = !1)
                          );
                        }
                        this.widgetData[i._id] &&
                          (0, n.DG)(t.view.body, u.key, this.widgetData[i._id]);
                      });
                    }
                  });
              }
              getCanvasChilds(e, i) {
                if (void 0 !== e)
                  for (let t in e) {
                    if (
                      e[t].key == i &&
                      !(0, n.p)(e[t].childs) &&
                      void 0 !== e[t].childs
                    )
                      return e[t].childs;
                    !(0, n.p)(e[t].childs) &&
                      void 0 !== e[t].childs &&
                      this.getCanvasChilds(e[t].childs, i);
                  }
              }
              static #e = (this.ɵfac = function (i) {
                return new (i || d)(
                  s.Y36(B.v),
                  s.Y36(T.v),
                  s.Y36(y.gz),
                  s.Y36(L.uw),
                  s.Y36(_.ux),
                );
              });
              static #i = (this.ɵcmp = s.Xpm({
                type: d,
                selectors: [["app-graphical-view-component"]],
                decls: 5,
                vars: 4,
                consts: [
                  [1, "graphicalViewComponent"],
                  ["class", "headerListView", 4, "ngIf"],
                  ["class", "bodyListView", 4, "ngIf"],
                  ["class", "emptyPage", 3, "svgIcon", 4, "ngIf"],
                  ["class", "overlayContainer", 4, "ngIf"],
                  [1, "headerListView"],
                  [2, "display", "block"],
                  [
                    "style",
                    "height: 97px; display: block",
                    "class",
                    "header",
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "unitOptions",
                    "gridKey",
                    "totalColumns",
                    4,
                    "ngIf",
                  ],
                  [
                    1,
                    "header",
                    2,
                    "height",
                    "97px",
                    "display",
                    "block",
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "unitOptions",
                    "gridKey",
                    "totalColumns",
                  ],
                  [1, "bodyListView"],
                  [
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "unitOptions",
                    "gridKey",
                    "totalColumns",
                    4,
                    "ngIf",
                  ],
                  [
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "unitOptions",
                    "gridKey",
                    "totalColumns",
                  ],
                  [1, "emptyPage", 3, "svgIcon"],
                  [1, "overlayContainer"],
                  [1, "overlayLoader"],
                ],
                template: function (i, t) {
                  1 & i &&
                    (s.TgZ(0, "div", 0),
                    s.YNc(1, k, 3, 1, "div", 1),
                    s.YNc(2, A, 2, 1, "div", 2),
                    s.YNc(3, G, 1, 1, "mat-icon", 3),
                    s.YNc(4, K, 2, 0, "div", 4),
                    s.qZA()),
                    2 & i &&
                      (s.xp6(1),
                      s.Q6J(
                        "ngIf",
                        !t.isHeaderLoading && !t.isMagicModeEnabled,
                      ),
                      s.xp6(1),
                      s.Q6J(
                        "ngIf",
                        0 !=
                          (null == t.widgetCardFields
                            ? null
                            : t.widgetCardFields.length) && !t.isBodyLoading,
                      ),
                      s.xp6(1),
                      s.Q6J(
                        "ngIf",
                        (0 ==
                          (null == t.widgetCardFields
                            ? null
                            : t.widgetCardFields.length) &&
                          !t.isBodyLoading) ||
                          t.isEmpty,
                      ),
                      s.xp6(1),
                      s.Q6J("ngIf", t.isHeaderLoading || t.isBodyLoading));
                },
                dependencies: [F.O5, E.q, S.L, W.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.graphicalViewComponent[_ngcontent-%COMP%]{height:100%;display:block;position:relative}.graphicalViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:140px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.graphicalViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.overlayContainer[_ngcontent-%COMP%]{position:absolute;top:0;left:0;width:100%;height:100%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:50%;left:50%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}',
                ],
              }));
            }
            return d;
          })(),
        },
      ];
      let U = (() => {
        class d {
          static #e = (this.ɵfac = function (i) {
            return new (i || d)();
          });
          static #i = (this.ɵmod = s.oAB({ type: d }));
          static #t = (this.ɵinj = s.cJS({
            imports: [y.Bz.forChild(R), y.Bz],
          }));
        }
        return d;
      })();
      var Z = l(5253),
        j = l(8615);
      let J = (() => {
        class d {
          static #e = (this.ɵfac = function (i) {
            return new (i || d)();
          });
          static #i = (this.ɵmod = s.oAB({ type: d }));
          static #t = (this.ɵinj = s.cJS({ imports: [F.ez, Z.h, j.q, U] }));
        }
        return d;
      })();
    },
  },
]);
