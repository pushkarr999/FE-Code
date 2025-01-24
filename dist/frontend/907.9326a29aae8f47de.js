"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [907],
  {
    907: (N, M, l) => {
      l.r(M), l.d(M, { GraphicalViewModule: () => A });
      var F = l(6814),
        y = l(1896),
        c = l(8612),
        P = l(8645),
        D = l(2181),
        S = l(8937),
        C = l(5500),
        O = l(6970),
        s = l(5879),
        L = l(4658),
        k = l(7462),
        E = l(7700),
        _ = l(2939),
        T = l(796),
        W = l(5013),
        x = l(617);
      const G = ["bodyGraphicalView"];
      function R(a, v) {
        if ((1 & a && s._UZ(0, "app-ui-builder", 8), 2 & a)) {
          const e = s.oxw(2);
          s.Q6J("inDashboard", !0)("bgColor", "#fff")(
            "gridsterPolicy",
            e.dashBoardViewMap.view.header,
          )("unitOptions", e.gridHeaderOptions)("gridKey", "canvasHeader")(
            "totalColumns",
            12,
          );
        }
      }
      function K(a, v) {
        if (
          (1 & a &&
            (s.TgZ(0, "div", 5),
            s._UZ(1, "app-breadcrumb", 6),
            s.YNc(2, R, 1, 6, "app-ui-builder", 7),
            s.qZA()),
          2 & a)
        ) {
          const e = s.oxw();
          s.xp6(2),
            s.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view);
        }
      }
      function U(a, v) {
        if ((1 & a && s._UZ(0, "app-ui-builder", 12), 2 & a)) {
          const e = s.oxw(2);
          s.Q6J("bgColor", "#fff")(
            "gridsterPolicy",
            e.dashBoardViewMap.view.body,
          )("unitOptions", e.gridOptions)("gridKey", "canvasBody")(
            "totalColumns",
            1,
          )("viewMapId", e.viewMap._id);
        }
      }
      function Z(a, v) {
        if (
          (1 & a &&
            (s.TgZ(0, "div", 9, 10),
            s.YNc(2, U, 1, 6, "app-ui-builder", 11),
            s.qZA()),
          2 & a)
        ) {
          const e = s.oxw();
          s.xp6(2),
            s.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view);
        }
      }
      function H(a, v) {
        1 & a && s._UZ(0, "mat-icon", 13), 2 & a && s.Q6J("svgIcon", "noData");
      }
      function J(a, v) {
        1 & a && (s.TgZ(0, "div", 14), s._UZ(1, "div", 15), s.qZA());
      }
      const Q = [
        {
          path: "",
          component: (() => {
            class a {
              constructor(e, i, t, d, h, r) {
                (this.commonService = e),
                  (this._backendService = i),
                  (this.activatedRoute = t),
                  (this.dialog = d),
                  (this.snackBar = h),
                  (this.router = r),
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
                    acceptWidgets: !1,
                    draggable: { handle: ".drag", scroll: !0 },
                  }),
                  (this.gridHeaderOptions = {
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
                    acceptWidgets: !1,
                    draggable: { handle: ".drag", scroll: !0 },
                  }),
                  (this.gridstackPolicy = {}),
                  (this.allViewmaps = []),
                  (this.widgetDataFetched = []),
                  (this.widgetData = {}),
                  (this.viewMapListener = new P.x()),
                  (this.isEmpty = !1),
                  (this.nameField = null);
              }
              ngOnInit() {
                (this.gridInitSubscription = this.commonService
                  .getGridInitialized()
                  .pipe((0, D.h)((e) => "canvas-ui" == e))
                  .subscribe((e) => {
                    "canvas-ui" == e &&
                      (this.bodyContainer
                        ? (console.log("Canvas initialized in view", e),
                          setTimeout(() => {
                            (this.bodyContainer.nativeElement.style.display =
                              "block"),
                              (this.isBodyLoading = !1),
                              clearTimeout(this.timeOutId);
                          }, 150))
                        : ((this.isBodyLoading = !1),
                          clearTimeout(this.timeOutId),
                          setTimeout(() => {
                            let i =
                              document.getElementById("bodyGraphicalView");
                            i && (i.style.display = "block");
                          }, 200)));
                  })),
                  (this.widgetDeleteSubscription = this.commonService
                    .getWidgetDeleteListener()
                    .subscribe((e) => {
                      this.deleteWidgetField(e);
                    })),
                  (this.ctaListener = this.commonService
                    .getCtaListener()
                    .subscribe((e) => {
                      e.cta &&
                        0 == e.cta.click?.type &&
                        this.ctaFunctionCaller(e);
                    })),
                  (this.graphicDataListener = this.commonService
                    .getGraphicData()
                    .subscribe((e) => {
                      e.data
                        ? ((this.widgetsViewMapPerCard = {}),
                          this.allViewmaps.forEach((i) => {
                            (0, c.p)(i.resourceId) ||
                              (i.view.body = e.data.resourceViewMapView.body);
                          }),
                          this.allViewmaps.push(...e.data.widgetViewMaps),
                          (this.isBodyLoading = !0),
                          this.processViewmaps(this.allViewmaps, "add"))
                        : ((this.isBodyLoading = e.isLoading),
                          this.bodyContainer &&
                            (e.isLoading
                              ? ((this.bodyContainer.nativeElement.style.display =
                                  "none"),
                                null == this.timeOutId &&
                                  this.loaderFallBackCondition())
                              : (clearTimeout(this.timeOutId),
                                (this.bodyContainer.nativeElement.style.display =
                                  "block"))));
                    })),
                  (this.activatedRouteSubscription =
                    this.activatedRoute.queryParams.subscribe((e) => {
                      null != e.collection &&
                        ((this.collection = e.collection),
                        (this.resourceId = e.resourceId)),
                        null != e.collectionId &&
                          (this.collectionId = e.collectionId),
                        null != e.magic && (this.isMagicModeEnabled = e.magic);
                    })),
                  this.mockGetViewMap();
              }
              ngOnDestroy() {
                this._backendService.stopallPeriodicCalls(),
                  this.commonService?.resetCanvasState(),
                  this.ctaListener?.unsubscribe(),
                  this.widgetDeleteSubscription?.unsubscribe(),
                  this.activatedRouteSubscription?.unsubscribe(),
                  this.graphicDataListener?.unsubscribe(),
                  this.gridInitSubscription?.unsubscribe(),
                  this.commonService.resetWidgetData(),
                  this.commonService.setWidgetInformation([]),
                  this.commonService.resetWidgetOptions(),
                  clearTimeout(this.timeOutId);
              }
              ctaFunctionCaller(e) {
                if (e.cta && e.cta.click.detail?.url)
                  switch (e.cta.click.detail?.url) {
                    case "addWidgetModal":
                      this.addWidgetModal(e);
                      break;
                    case "fetchWidgets":
                      this.fetchWidget();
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
                  this.mockFirstRead(i, "add");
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
                  this.bodyContainer &&
                    (this.bodyContainer.nativeElement.style.display = "none"),
                  null == this.timeOutId && this.loaderFallBackCondition(),
                  this._backendService.delete(t).subscribe(
                    (d) => {
                      this.deleteWidgetFieldView(e);
                    },
                    (d) => {
                      this.showToaster(
                        { isError: !0 },
                        "Failed to remove widget. Please try again.",
                      );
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
                    (d) => {
                      this.removeWidgetFromViewMap(e);
                    },
                    (d) => {
                      this.showToaster(
                        { isError: !0 },
                        "Failed to remove widget. Please try again.",
                      );
                    },
                  );
              }
              removeWidgetFromViewMap(e) {
                let i = !1;
                if (
                  (null != this.viewMap &&
                    (i = (0, c.QM)(this.viewMap.view.body, e.fieldviews_id)),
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
                      (r) => {
                        this.updateDashboard(e);
                      },
                      (r) => {
                        this.showToaster(
                          { isError: !0 },
                          "Failed to remove widget. Please try again.",
                        );
                      },
                    );
                }
              }
              updateDashboard(e) {
                let i = [];
                this.widgetCardFields.forEach((r) => {
                  r.value.forEach((n) => {
                    this._backendService.stopOnePeriodicCall(n);
                  }),
                    r.value !== e.value &&
                      (Array.isArray(r.value)
                        ? r.value.forEach((n) => {
                            n && i.push(n);
                          })
                        : r.value && i.push(r.value));
                });
                let t = {};
                (t[this.canvasKeys[0]] = i),
                  console.log("Widgets Deleting", t, i),
                  (t._id = this.resourceId);
                const d = this.commonService.getUserCredentials(),
                  h = {
                    orgs_id: d.orgId,
                    users_id: d.userId,
                    roles_id: d.roleId,
                    data: [t],
                    collection: "dashboards",
                    viewMapId: this.dashBoardViewMap._id,
                    action: 1,
                  };
                (this.widgetsViewMapPerCard = {}),
                  this._backendService.updateAPI(h).subscribe(
                    (r) => {
                      this.widgetCardFields = this.widgetCardFields.filter(
                        (u) => u._id != e._id,
                      );
                      let n = [];
                      this.allFields.forEach((u) => {
                        "widgets" != u.dbConfig.source && n.push(u);
                      }),
                        0 == this.widgetCardFields.length &&
                          this.bodyContainer &&
                          ((this.isBodyLoading = !1),
                          clearTimeout(this.timeOutId)),
                        console.log(
                          "Widget Card Fields",
                          this.widgetCardFields,
                          this.allFields,
                        ),
                        (this.dashBoardViewMap = structuredClone(this.viewMap)),
                        (0, c.BD)(
                          this.dashBoardViewMap.view.header,
                          n,
                          this.allFieldViews,
                          this.graphicData,
                        ),
                        (0, c.BD)(
                          this.dashBoardViewMap.view.body,
                          n,
                          this.allFieldViews,
                          this.graphicData,
                          0,
                          0,
                          0,
                          void 0,
                          null,
                          null,
                          null,
                          "canvasBody",
                        ),
                        this.showToaster(
                          { isSuccess: !0 },
                          "Widget removed successfully.",
                        );
                    },
                    (r) => {
                      this.showToaster(
                        { isError: !0 },
                        "Failed to remove widget. Please try again.",
                      );
                    },
                  );
              }
              showToaster(e, i) {
                this.snackBar.openFromComponent(
                  C.B,
                  e.isSuccess
                    ? (0, c.Wq)([e], i)
                    : e.isError
                      ? (0, c.Wq)([], i)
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
                  this.dialog.open(S.I, {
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
                  this.bodyContainer &&
                    (this.bodyContainer.nativeElement.style.display = "none"),
                  null == this.timeOutId && this.loaderFallBackCondition(),
                  this._backendService.getViewMap(i).subscribe((t) => {
                    (this.allViewmaps = t.result.viewmaps),
                      this.processViewmaps(t.result.viewmaps, "load");
                  });
              }
              processViewmaps(e, i) {
                let t = [],
                  d = {};
                e.forEach((n) => {
                  if ((0, c.p)(n.resourceId)) {
                    this.widgetsViewMap[n._id] = n;
                    const [u, g] = (0, c.BT)(n.view, {}, [], [], [], {}, []);
                    t.push(...g);
                  } else {
                    const [u, g, f, p, o] = (0, c.BT)(
                      n.view,
                      {},
                      [],
                      [],
                      [],
                      {},
                      [],
                    );
                    (this.getFieldViewIds = []),
                      (0, c.tk)(n.view.body, o[0], this.getFieldViewIds),
                      (d = u),
                      (d = { ...d, _id: 1 }),
                      (this.canvasKeys = o),
                      t.push(...g),
                      console.log("These are the canvas keys", o),
                      0 == this.widgetDataFetched.length && "add" != i
                        ? (this.dashBoardViewMap = structuredClone(n))
                        : (this.dashBoardViewMap.view.body = structuredClone(
                            n.view.body,
                          )),
                      (this.viewMap = structuredClone(n));
                  }
                });
                const h = this.commonService.getUserCredentials(),
                  r = {
                    orgs_id: h.orgId,
                    users_id: h.userId,
                    roles_id: h.roleId,
                    collection: this.collection,
                    fieldViews: t,
                    fields: { ...d, query: `_id eq '${this.resourceId}'` },
                  };
                (this.firstReadFieldViews = t),
                  (this.firstReadProjection = d),
                  this.mockFirstRead(r, i);
              }
              mockFirstRead(e, i) {
                this._backendService.readv3(e).subscribe((t) => {
                  console.log("$graphicalRead"),
                    (this.allFields = t.result.fields),
                    (this.allFieldViews = t.result.fieldView),
                    (this.graphicData = t.result.data);
                  let d = t.result.data,
                    h = t.result.fields,
                    r = t.result.fieldView;
                  this.getFieldViewIds.forEach((o) => {
                    let b = r.filter((m) => m._id == o)[0];
                    b && this.getWidgetDimensions.push(b?.view[1240]?.layout);
                  }),
                    (this.widgetFields = h.filter((o) => 109 == o.fType));
                  let n = this.getCanvasChilds(
                      this.dashBoardViewMap.view.body,
                      this.canvasKeys[0],
                    ),
                    u = Object.keys(n || {});
                  (this.widgetCardFields = h.filter(
                    (o) => 15 == o.fType && u.includes(o._id),
                  )),
                    (this.canvasChildsCount = this.widgetCardFields.length),
                    (this.isEmpty = !1),
                    0 == u.length && (this.widgetCardFields = []),
                    u.forEach((o) => {
                      Object.keys(this.widgetsViewMap).forEach((m) => {
                        this.widgetsViewMap[m]._id == n[o].viewMapId &&
                          (this.widgetsViewMapPerCard[o] = structuredClone(
                            this.widgetsViewMap[m],
                          ));
                      });
                    });
                  let g = [];
                  h.forEach((o) => {
                    "widgets" != o.dbConfig.source && g.push(o);
                  }),
                    (0, c.BD)(this.dashBoardViewMap.view.header, g, r, d),
                    Object.keys(this.dashBoardViewMap.view.header).forEach(
                      (o) => {
                        console.log(
                          "Graphical component.ts dashboardViewMap ",
                          this.dashBoardViewMap.view.header,
                          " headerKey ",
                          this.dashBoardViewMap.view.header[o],
                        ),
                          "name" === this.dashBoardViewMap.view.header[o].key &&
                            ((this.nameField =
                              this.dashBoardViewMap.view.header[o]),
                            null != this.nameField &&
                              this.setBreadCrumb(
                                { name: this.nameField.fValue },
                                "graphical",
                                this.activatedRoute.snapshot.queryParams,
                              ));
                      },
                    ),
                    (0, c.BD)(
                      this.dashBoardViewMap.view.body,
                      g,
                      r,
                      d,
                      0,
                      0,
                      0,
                      void 0,
                      null,
                      null,
                      null,
                      "canvasBody",
                    ),
                    (this.isHeaderLoading = !1);
                  let f = Object.keys(this.widgetsViewMapPerCard),
                    p = [];
                  h.forEach((o) => {
                    "widgets" == o.dbConfig.source && p.push(o);
                  }),
                    f.forEach((o, b) => {
                      let w = this.widgetCardFields.filter((I) => I._id == o)[0]
                          .value,
                        B = this.widgetsViewMapPerCard[o],
                        V = d[this.canvasKeys[0]].filter((I) => I._id == w)[0];
                      (this.widgetDataPerId[o] = V),
                        (0, c.BD)(
                          B.view.header,
                          structuredClone(p),
                          structuredClone(r),
                          V,
                        ),
                        (0, c.BD)(B.view.body, p, r, V);
                    }),
                    0 == this.widgetCardFields.length &&
                      this.bodyContainer &&
                      ((this.isBodyLoading = !1), clearTimeout(this.timeOutId)),
                    this.commonService.setWidgetPolicies(
                      this.widgetsViewMapPerCard,
                    ),
                    this.mockSecondRead(d);
                });
              }
              mockSecondRead(e) {
                this.widgetCardFields.forEach((i) => {
                  let t = this.widgetsViewMapPerCard[i._id];
                  if (t) {
                    const [d, h, r, n, u] = (0, c.BT)(t.view, {}, []);
                    let g = Object.keys(d);
                    this.widgetFields.forEach((f) => {
                      if (
                        !g.includes(f.key) ||
                        this.widgetDataFetched.includes(i._id)
                      )
                        this.widgetData[i._id] &&
                          (0, c.DG)(t.view.body, f.key, this.widgetData[i._id]);
                      else {
                        let p = i.value,
                          o = [];
                        this.canvasKeys.forEach((m) => {
                          e[m].forEach((w) => {
                            w._id == p &&
                              ((w.widgetCardId = i._id), (w.widgetField = f));
                          }),
                            this.commonService.setWidgetInformation(e[m]),
                            (o = e[m].filter((w) => w._id == p));
                        });
                      }
                    });
                  }
                });
              }
              getCanvasChilds(e, i) {
                if (void 0 !== e)
                  for (let t in e) {
                    if (
                      e[t].key == i &&
                      !(0, c.p)(e[t].childs) &&
                      void 0 !== e[t].childs
                    )
                      return e[t].childs;
                    !(0, c.p)(e[t].childs) &&
                      void 0 !== e[t].childs &&
                      this.getCanvasChilds(e[t].childs, i);
                  }
              }
              setBreadCrumb(e, i, t, d) {
                const h = { name: e.name, url: i, params: t };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  (0, c.kT)(
                    this.router.url,
                    this.breadcrumb[this.breadcrumb.length - 2],
                  ))
                )
                  (d = JSON.parse(sessionStorage.getItem("poppedItem")) || []),
                    d?.push(this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.breadcrumb = this.breadcrumb.splice(
                      0,
                      this.breadcrumb.length - 1,
                    ));
                else {
                  const r = this.breadcrumb[this.breadcrumb.length - 1];
                  console.log(
                    "Main component.ts common setBreadCrumb ",
                    this.breadcrumb,
                    " last breadcrumb ",
                    r,
                  ),
                    (!this.breadcrumb.length || h.url != r.url) &&
                      (console.log(
                        "Main component.ts common condition satisfied",
                      ),
                      this.breadcrumb.push(h));
                }
                this.commonService.setBreadcrumb(this.breadcrumb, d);
              }
              loaderFallBackCondition() {
                this.timeOutId = setTimeout(() => {
                  this.isBodyLoading &&
                    (this.snackBar.openFromComponent(C.B, {
                      duration: 5e3,
                      horizontalPosition: "start",
                      verticalPosition: "bottom",
                      data: {
                        isError: !0,
                        title: "Something went wrong!",
                        message: "Please contact admin",
                        textElipsis: !1,
                        element: {
                          theme: {
                            "white-space": "pre-line",
                            width: "20rem !important",
                            "line-height": "8px",
                            "padding-top": "0.5rem",
                          },
                        },
                      },
                    }),
                    (this.isBodyLoading = !1),
                    this.bodyContainer &&
                      (this.bodyContainer.nativeElement.style.display =
                        "block"));
                }, O.Fb);
              }
              static #e = (this.ɵfac = function (i) {
                return new (i || a)(
                  s.Y36(L.v),
                  s.Y36(k.v),
                  s.Y36(y.gz),
                  s.Y36(E.uw),
                  s.Y36(_.ux),
                  s.Y36(y.F0),
                );
              });
              static #i = (this.ɵcmp = s.Xpm({
                type: a,
                selectors: [["app-graphical-view-component"]],
                viewQuery: function (i, t) {
                  if ((1 & i && s.Gf(G, 5), 2 & i)) {
                    let d;
                    s.iGM((d = s.CRH())) && (t.bodyContainer = d.first);
                  }
                },
                decls: 5,
                vars: 4,
                consts: [
                  [1, "graphicalViewComponent"],
                  ["class", "headerListView", 4, "ngIf"],
                  [
                    "class",
                    "bodyListView",
                    "id",
                    "bodyGraphicalView",
                    4,
                    "ngIf",
                  ],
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
                    "inDashboard",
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
                    "inDashboard",
                    "bgColor",
                    "gridsterPolicy",
                    "unitOptions",
                    "gridKey",
                    "totalColumns",
                  ],
                  ["id", "bodyGraphicalView", 1, "bodyListView"],
                  ["bodyGraphicalView", ""],
                  [
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "unitOptions",
                    "gridKey",
                    "totalColumns",
                    "viewMapId",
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
                    "viewMapId",
                  ],
                  [1, "emptyPage", 3, "svgIcon"],
                  [1, "overlayContainer"],
                  [1, "overlayLoader"],
                ],
                template: function (i, t) {
                  1 & i &&
                    (s.TgZ(0, "div", 0),
                    s.YNc(1, K, 3, 1, "div", 1),
                    s.YNc(2, Z, 3, 1, "div", 2),
                    s.YNc(3, H, 1, 1, "mat-icon", 3),
                    s.YNc(4, J, 2, 0, "div", 4),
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
                            : t.widgetCardFields.length),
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
                dependencies: [F.O5, T.q, W.L, x.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.graphicalViewComponent[_ngcontent-%COMP%]{height:100%;display:block;position:relative}.graphicalViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:140px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.graphicalViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:none;overflow-x:hidden;overflow-y:scroll}.overlayContainer[_ngcontent-%COMP%]{position:absolute;top:0;left:0;width:100%;height:100%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:50%;left:50%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}',
                ],
              }));
            }
            return a;
          })(),
        },
      ];
      let Y = (() => {
        class a {
          static #e = (this.ɵfac = function (i) {
            return new (i || a)();
          });
          static #i = (this.ɵmod = s.oAB({ type: a }));
          static #t = (this.ɵinj = s.cJS({
            imports: [y.Bz.forChild(Q), y.Bz],
          }));
        }
        return a;
      })();
      var j = l(516),
        z = l(9812);
      let A = (() => {
        class a {
          static #e = (this.ɵfac = function (i) {
            return new (i || a)();
          });
          static #i = (this.ɵmod = s.oAB({ type: a }));
          static #t = (this.ɵinj = s.cJS({ imports: [F.ez, j.h, z.q, Y] }));
        }
        return a;
      })();
    },
  },
]);
