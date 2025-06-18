"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [907],
  {
    907: (de, S, l) => {
      l.r(S), l.d(S, { GraphicalViewModule: () => re });
      var V = l(6814),
        y = l(1896),
        c = l(2426),
        k = l(8645),
        x = l(2181),
        O = l(8937),
        v = l(5500),
        F = l(6970),
        B = l(5918),
        i = l(5879),
        L = l(4658),
        T = l(7462),
        W = l(7700),
        G = l(2939),
        R = l(796),
        K = l(9206),
        U = l(417),
        H = l(5013),
        J = l(617);
      const Z = ["bodyGraphicalView"],
        z = function () {
          return { color: "#326EE9 !important", fill: "#326EE9 !important" };
        },
        D = function (a) {
          return {
            isVisible: !0,
            valRepresentation: 0,
            visibility: 3,
            theme: a,
          };
        },
        E = function (a, w, e) {
          return { name: a, fValue: w, 1240: e };
        },
        Q = function () {
          return {
            color: "#326EE9 !important",
            fill: "#326EE9 !important",
            "font-size": "16px !important",
            "font-weight": "500 !important",
            "line-height": "20.8px !important",
          };
        },
        A = function () {
          return {
            color: "#326EE9 !important",
            fill: "#326EE9 !important",
            stroke: "#326EE9 !important",
          };
        },
        N = function (a) {
          return {
            isVisible: !0,
            valRepresentation: 2,
            fIcon: "exitfullscreen",
            theme: a,
          };
        },
        j = function (a) {
          return { name: "Exit Full Screen", 1240: a };
        };
      function Y(a, w) {
        if (1 & a) {
          const e = i.EpF();
          i.TgZ(0, "div", 6),
            i._UZ(1, "app-label-text", 7),
            i.TgZ(2, "app-button", 8),
            i.NdJ("click", function () {
              i.CHM(e);
              const s = i.oxw();
              return i.KtG(s.closeFullScreen());
            }),
            i.qZA()();
        }
        if (2 & a) {
          const e = i.oxw();
          i.xp6(1),
            i.Q6J(
              "element",
              i.kEZ(
                6,
                E,
                e.graphicData.name,
                e.graphicData.name,
                i.VKq(4, D, i.DdM(3, z)),
              ),
            )(
              "item",
              i.kEZ(
                13,
                E,
                e.graphicData.name,
                e.graphicData.name,
                i.VKq(11, D, i.DdM(10, Q)),
              ),
            ),
            i.xp6(1),
            i.Q6J("element", i.VKq(20, j, i.VKq(18, N, i.DdM(17, A))));
        }
      }
      function q(a, w) {
        if ((1 & a && i._UZ(0, "app-ui-builder", 12), 2 & a)) {
          const e = i.oxw(2);
          i.Q6J("inDashboard", !0)("bgColor", "#fff")(
            "gridsterPolicy",
            e.dashBoardViewMap.view.header,
          )("unitOptions", e.gridHeaderOptions)("gridKey", "canvasHeader")(
            "totalColumns",
            12,
          );
        }
      }
      function $(a, w) {
        if (
          (1 & a &&
            (i.TgZ(0, "div", 9),
            i._UZ(1, "app-breadcrumb", 10),
            i.YNc(2, q, 1, 6, "app-ui-builder", 11),
            i.qZA()),
          2 & a)
        ) {
          const e = i.oxw();
          i.xp6(2),
            i.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view);
        }
      }
      function X(a, w) {
        if ((1 & a && i._UZ(0, "app-ui-builder", 16), 2 & a)) {
          const e = i.oxw(2);
          i.Q6J("bgColor", "#fff")(
            "gridsterPolicy",
            e.dashBoardViewMap.view.body,
          )("unitOptions", e.gridOptions)("gridKey", "canvasBody")(
            "canvas",
            !0,
          )("totalColumns", 1)("viewMapId", e.viewMap._id);
        }
      }
      function ee(a, w) {
        if (
          (1 & a &&
            (i.TgZ(0, "div", 13, 14),
            i.YNc(2, X, 1, 7, "app-ui-builder", 15),
            i.qZA()),
          2 & a)
        ) {
          const e = i.oxw();
          i.Q6J("ngClass", e.isFullScreen ? "fullScreenBody" : ""),
            i.xp6(2),
            i.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view);
        }
      }
      function ie(a, w) {
        1 & a && i._UZ(0, "mat-icon", 17), 2 & a && i.Q6J("svgIcon", "noData");
      }
      function te(a, w) {
        1 & a && (i.TgZ(0, "div", 18), i._UZ(1, "div", 19), i.qZA());
      }
      const se = [
        {
          path: "",
          component: (() => {
            class a {
              constructor(e, t, s, o, h, r) {
                (this.commonService = e),
                  (this._backendService = t),
                  (this.activatedRoute = s),
                  (this.dialog = o),
                  (this.snackBar = h),
                  (this.router = r),
                  (this.collection = ""),
                  (this.collectionId = ""),
                  (this.resourceId = ""),
                  (this.isFullScreen = !1),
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
                  (this.viewMapListener = new k.x()),
                  (this.isEmpty = !1),
                  (this.nameField = null),
                  (this.preventReload = (d) => {
                    this.commonService.getDashboardChanged() &&
                      (this.dialog
                        .open(B.e, { height: "10rem", width: "25rem" })
                        .afterClosed()
                        .subscribe((m) => {
                          this.commonService.setDashboardChanged(!1);
                        }),
                      (d.returnValue = "Unsaved Changes on Page"));
                  }),
                  (this.fullScreenCallback = () => {
                    this.toggleFullScreen();
                  });
              }
              ngOnInit() {
                this.commonService.resetDashboardFieldviews(),
                  this._backendService.resetPeriodicCalls(),
                  (this.gridInitSubscription = this.commonService
                    .getGridInitialized()
                    .pipe((0, x.h)((e) => "canvas-ui" == e))
                    .subscribe((e) => {
                      "canvas-ui" == e &&
                        (this.bodyContainer
                          ? (console.log("Canvas initialized in view", e),
                            setTimeout(() => {
                              (this.bodyContainer.nativeElement.style.opacity =
                                "0"),
                                (this.bodyContainer.nativeElement.style.display =
                                  "block"),
                                setTimeout(() => {
                                  (this.bodyContainer.nativeElement.style.transition =
                                    "opacity 0.3s ease-in-out"),
                                    (this.bodyContainer.nativeElement.style.opacity =
                                      "1");
                                }, 10),
                                (this.isBodyLoading = !1),
                                clearTimeout(this.timeOutId);
                            }, 150))
                          : ((this.isBodyLoading = !1),
                            clearTimeout(this.timeOutId),
                            setTimeout(() => {
                              let t =
                                document.getElementById("bodyGraphicalView");
                              t && (t.style.display = "block");
                            }, 200)));
                    })),
                  (this.fullscreenListener = document.addEventListener(
                    "fullscreenchange",
                    this.fullScreenCallback,
                  )),
                  (this.widgetDeleteSubscription = this.commonService
                    .getWidgetDeleteListener()
                    .subscribe((e) => {
                      this.deleteWidgetField(e);
                    })),
                  (this.ctaListener = this.commonService
                    .getCtaListener()
                    .subscribe((e) => {
                      console.log("ctalistened", e),
                        e.cta &&
                          0 == e.cta.click?.type &&
                          this.ctaFunctionCaller(e);
                    })),
                  (this.graphicDataListener = this.commonService
                    .getGraphicData()
                    .subscribe((e) => {
                      e.data
                        ? ((this.widgetsViewMapPerCard = {}),
                          this.allViewmaps.forEach((t) => {
                            (0, c.p)(t.resourceId) ||
                              (t.view.body = e.data.resourceViewMapView.body);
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
                                (this.bodyContainer.nativeElement.style.opacity =
                                  "0"),
                                (this.bodyContainer.nativeElement.style.display =
                                  "block"),
                                setTimeout(() => {
                                  (this.bodyContainer.nativeElement.style.transition =
                                    "opacity 0.3s ease-in-out"),
                                    (this.bodyContainer.nativeElement.style.opacity =
                                      "1");
                                }, 10))));
                    })),
                  (this.activatedRouteSubscription =
                    this.activatedRoute.queryParams.subscribe((e) => {
                      null != e.collection &&
                        ((this.collection = e.collection),
                        (this.resourceId = e.resourceId)),
                        null != e.collectionId &&
                          (this.collectionId = e.collectionId),
                        (this.isMagicModeEnabled =
                          "true" == e.magic &&
                          1 == this.commonService.getMagicModeAccess());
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
                  clearTimeout(this.timeOutId),
                  this.commonService.setDashboardChanged(!1),
                  document.removeEventListener(
                    "fullscreenchange",
                    this.fullScreenCallback,
                  );
              }
              ctaFunctionCaller(e) {
                if (e.cta && e.cta.click.detail?.url)
                  switch (e.cta.click.detail?.url) {
                    case "addWidgetModal":
                      this.addWidgetModal(e);
                      break;
                    case "fetchWidgets":
                      this.fetchWidget();
                      break;
                    case "fullScreen":
                      this.openFullScreenModal();
                      break;
                    case "saveDashboard":
                      this.saveDashboard();
                  }
              }
              saveDashboard() {
                const e = this.commonService.getDashboardFieldViews();
                if (e.length > 0) {
                  const t = this.commonService.getUserCredentials(),
                    s = {
                      orgs_id: t.orgId,
                      users_id: t.userId,
                      action: 1,
                      roles_id: t.roleId,
                      data: e,
                      collection: "fieldviews",
                    };
                  this.commonService.setGraphicData({
                    isLoading: !0,
                    data: null,
                  }),
                    this._backendService.updateAPI(s).subscribe(
                      (o) => {
                        let h = (0, c.wI)(o.data);
                        this.commonService.resetDashboardFieldviews(),
                          this.commonService.setDashboardChanged(!1),
                          h.success
                            ? (this.snackBar.openFromComponent(
                                v.B,
                                (0, c.Wq)(
                                  o.data || [{ isSuccess: !0 }],
                                  "Dashboard saved successfully",
                                  "Update",
                                ),
                              ),
                              this.commonService.setGraphicData({
                                isLoading: !1,
                                data: null,
                              }))
                            : (this.commonService.setMagicModeLoaderListener(
                                !1,
                              ),
                              this.snackBar.openFromComponent(
                                v.B,
                                (0, c.Wq)(
                                  [],
                                  o.data[h.failedIndex || 0].message,
                                  "Update",
                                ),
                              ));
                      },
                      (o) => {
                        this.commonService.setMagicModeLoaderListener(!1),
                          this.snackBar.openFromComponent(
                            v.B,
                            (0, c.Wq)(
                              [],
                              "Failed to add widget. Please try again.",
                              "Update",
                            ),
                          );
                      },
                    );
                } else
                  this.snackBar.openFromComponent(v.B, {
                    duration: 2e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "No changes to save" },
                  });
              }
              fetchWidget() {
                const e = this.commonService.getUserCredentials(),
                  t = {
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
                  this.mockFirstRead(t, "add");
              }
              deleteWidgetField(e) {
                const t = this.commonService.getUserCredentials(),
                  s = {
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
                    collection: "fields",
                    resourceIds: [e._id],
                  };
                (this.isBodyLoading = !0),
                  this.bodyContainer &&
                    (this.bodyContainer.nativeElement.style.display = "none"),
                  null == this.timeOutId && this.loaderFallBackCondition(),
                  this._backendService.delete(s).subscribe(
                    (o) => {
                      this.deleteWidgetFieldView(e);
                    },
                    (o) => {
                      this.showToaster(
                        { isError: !0 },
                        "Failed to remove widget. Please try again.",
                      );
                    },
                  );
              }
              deleteWidgetFieldView(e) {
                const t = this.commonService.getUserCredentials();
                this._backendService
                  .delete({
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
                    collection: "fieldviews",
                    resourceIds: [e.fieldviews_id],
                  })
                  .subscribe(
                    (o) => {
                      this.commonService.removeDashboardFieldViews(
                        e.fieldviews_id,
                      ),
                        this.removeWidgetFromViewMap(e);
                    },
                    (o) => {
                      this.showToaster(
                        { isError: !0 },
                        "Failed to remove widget. Please try again.",
                      );
                    },
                  );
              }
              removeWidgetFromViewMap(e) {
                let t = !1;
                if (
                  (null != this.viewMap &&
                    (t = (0, c.QM)(this.viewMap.view.body, e.fieldviews_id)),
                  t)
                ) {
                  const s = this.commonService.getUserCredentials();
                  this._backendService
                    .updateAPI({
                      orgs_id: s.orgId,
                      users_id: s.userId,
                      roles_id: s.roleId,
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
                let t = [];
                this.widgetCardFields.forEach((r) => {
                  r.value.forEach((d) => {
                    this._backendService.stopOnePeriodicCall(d);
                  }),
                    r.value !== e.value &&
                      (Array.isArray(r.value)
                        ? r.value.forEach((d) => {
                            d && t.push(d);
                          })
                        : r.value && t.push(r.value));
                });
                let s = {};
                (s[this.canvasKeys[0]] = t),
                  console.log("Widgets Deleting", s, t),
                  (s._id = this.resourceId);
                const o = this.commonService.getUserCredentials(),
                  h = {
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
                    data: [s],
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
                      let d = [];
                      this.allFields.forEach((u) => {
                        "widgets" != u.dbConfig.source && d.push(u);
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
                          d,
                          this.allFieldViews,
                          this.graphicData,
                          0,
                          0,
                          0,
                          this.commonService,
                        ),
                        (0, c.BD)(
                          this.dashBoardViewMap.view.body,
                          d,
                          this.allFieldViews,
                          this.graphicData,
                          0,
                          0,
                          0,
                          this.commonService,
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
              showToaster(e, t) {
                this.snackBar.openFromComponent(
                  v.B,
                  e.isSuccess
                    ? (0, c.Wq)([e], t)
                    : e.isError
                      ? (0, c.Wq)([], t)
                      : {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { title: t, ...e },
                        },
                );
              }
              addWidgetModal(e) {
                this.commonService.getDashboardChanged()
                  ? this.dialog
                      .open(B.e, { height: "10rem", width: "25rem", data: e })
                      .afterClosed()
                      .subscribe((o) => {
                        this.commonService.setDashboardChanged(!1);
                      })
                  : this.isMagicModeEnabled ||
                    this.dialog.open(O.I, {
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
                let t = {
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
                  this._backendService.getViewMap(t).subscribe((s) => {
                    (this.allViewmaps = s.result.viewmaps),
                      this.processViewmaps(s.result.viewmaps, "load");
                  });
              }
              processViewmaps(e, t) {
                let s = [],
                  o = {};
                e.forEach((d) => {
                  if ((0, c.p)(d.resourceId)) {
                    this.widgetsViewMap[d._id] = d;
                    const [u, g] = (0, c.BT)(d.view, {}, [], [], [], {}, []);
                    s.push(...g);
                  } else {
                    const [u, g, m, b, n] = (0, c.BT)(
                      d.view,
                      {},
                      [],
                      [],
                      [],
                      {},
                      [],
                    );
                    (this.getFieldViewIds = []),
                      (0, c.tk)(d.view.body, n[0], this.getFieldViewIds),
                      (o = u),
                      (o = { ...o, _id: 1 }),
                      (this.canvasKeys = n),
                      s.push(...g),
                      console.log("These are the canvas keys", n),
                      0 == this.widgetDataFetched.length && "add" != t
                        ? (this.dashBoardViewMap = structuredClone(d))
                        : (this.dashBoardViewMap.view.body = structuredClone(
                            d.view.body,
                          )),
                      (this.viewMap = structuredClone(d));
                  }
                });
                const h = this.commonService.getUserCredentials(),
                  r = {
                    orgs_id: h.orgId,
                    users_id: h.userId,
                    roles_id: h.roleId,
                    collection: this.collection,
                    fieldViews: s,
                    fields: { ...o, query: `_id eq '${this.resourceId}'` },
                  };
                (this.firstReadFieldViews = s),
                  (this.firstReadProjection = o),
                  this.mockFirstRead(r, t);
              }
              mockFirstRead(e, t) {
                this._backendService.readv4(e).subscribe((s) => {
                  console.log("$graphicalRead ", s),
                    (this.allFields = s.result.fields),
                    (this.allFieldViews = s.result.fieldView),
                    (this.graphicData = s.result.data);
                  let o = s.result.data,
                    h = s.result.fields,
                    r = s.result.fieldView;
                  this.getFieldViewIds.forEach((n) => {
                    let C = r.filter((p) => p._id == n)[0];
                    C && this.getWidgetDimensions.push(C?.view[1240]?.layout);
                  }),
                    (this.widgetFields = h.filter(
                      (n) => 109 == n.fType || n.fType == F.Pf.COUNT,
                    ));
                  let d = this.getCanvasChilds(
                      this.dashBoardViewMap.view.body,
                      this.canvasKeys[0],
                    ),
                    u = Object.keys(d || {});
                  (this.widgetCardFields = h.filter(
                    (n) => 15 == n.fType && u.includes(n._id),
                  )),
                    (this.canvasChildsCount = this.widgetCardFields.length),
                    (this.isEmpty = !1),
                    0 == u.length && (this.widgetCardFields = []),
                    u.forEach((n) => {
                      Object.keys(this.widgetsViewMap).forEach((p) => {
                        this.widgetsViewMap[p]._id == d[n].viewMapId &&
                          (this.widgetsViewMapPerCard[n] = structuredClone(
                            this.widgetsViewMap[p],
                          ));
                      });
                    });
                  let g = [];
                  h.forEach((n) => {
                    "widgets" != n.dbConfig.source && g.push(n);
                  }),
                    (0, c.BD)(
                      this.dashBoardViewMap.view.header,
                      g,
                      r,
                      o,
                      0,
                      0,
                      0,
                      this.commonService,
                    ),
                    Object.keys(this.dashBoardViewMap.view.header).forEach(
                      (n) => {
                        console.log(
                          "Graphical component.ts dashboardViewMap ",
                          this.dashBoardViewMap.view.header,
                          " headerKey ",
                          this.dashBoardViewMap.view.header[n],
                        ),
                          "name" === this.dashBoardViewMap.view.header[n].key &&
                            ((this.nameField =
                              this.dashBoardViewMap.view.header[n]),
                            null != this.nameField &&
                              !this.isMagicModeEnabled &&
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
                      o,
                      0,
                      0,
                      0,
                      this.commonService,
                      null,
                      null,
                      null,
                      "canvasBody",
                    ),
                    (this.isHeaderLoading = !1);
                  let m = Object.keys(this.widgetsViewMapPerCard),
                    b = [];
                  h.forEach((n) => {
                    "widgets" == n.dbConfig.source && b.push(n);
                  }),
                    m.forEach((n, C) => {
                      let f = this.widgetCardFields.filter((M) => M._id == n)[0]
                          .value,
                        P = this.widgetsViewMapPerCard[n],
                        I = o[this.canvasKeys[0]].filter((M) => M._id == f)[0];
                      const _ = this.commonService.getWidgetInformation();
                      (this.widgetDataPerId[n] = {
                        ...(_ ? _[n] : {}),
                        ...I,
                        fieldViews: r,
                      }),
                        console.log(
                          "widgetDatawidgetData ",
                          this.widgetDataPerId[n],
                        ),
                        this.commonService.setWidgetInformation(
                          this.widgetDataPerId,
                        ),
                        (0, c.BD)(
                          P.view.header,
                          structuredClone(b),
                          structuredClone(r),
                          I,
                          0,
                          0,
                          0,
                          this.commonService,
                          null,
                          null,
                          null,
                          "widgetHeader",
                        ),
                        (0, c.BD)(
                          P.view.body,
                          b,
                          r,
                          I,
                          0,
                          0,
                          0,
                          this.commonService,
                        );
                    }),
                    0 == this.widgetCardFields.length &&
                      this.bodyContainer &&
                      ((this.isBodyLoading = !1), clearTimeout(this.timeOutId)),
                    this.commonService.setWidgetPolicies(
                      this.widgetsViewMapPerCard,
                    );
                });
              }
              mockSecondRead(e) {
                this.widgetCardFields.forEach((t) => {
                  let s = this.widgetsViewMapPerCard[t._id];
                  if (s) {
                    const [o, h, r, d, u] = (0, c.BT)(s.view, {}, []);
                    let g = Object.keys(o);
                    this.widgetFields.forEach((m) => {
                      if (
                        !g.includes(m.key) ||
                        this.widgetDataFetched.includes(t._id)
                      )
                        this.widgetData[t._id] &&
                          (0, c.DG)(s.view.body, m.key, this.widgetData[t._id]);
                      else {
                        let b = t.value,
                          n = [];
                        this.canvasKeys.forEach((p) => {
                          e[p].forEach((f) => {
                            console.log(
                              "Projection for $canvasjet ",
                              f._id,
                              b,
                              m,
                            ),
                              f._id == b &&
                                ((f.widgetCardId = t._id),
                                109 == m.fType
                                  ? (f.widgetField = m)
                                  : m.fType == F.Pf.COUNT &&
                                    (f.widgetPaginatorField = m));
                          }),
                            this.commonService.setWidgetInformation(e[p]),
                            (n = e[p].filter((f) => f._id == b));
                        });
                      }
                    });
                  }
                });
              }
              getCanvasChilds(e, t) {
                if (void 0 !== e)
                  for (let s in e) {
                    if (
                      e[s].key == t &&
                      !(0, c.p)(e[s].childs) &&
                      void 0 !== e[s].childs
                    )
                      return e[s].childs;
                    !(0, c.p)(e[s].childs) &&
                      void 0 !== e[s].childs &&
                      this.getCanvasChilds(e[s].childs, t);
                  }
              }
              setBreadCrumb(e, t, s, o) {
                const h = { name: e.name, url: t, params: s };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  (0, c.kT)(
                    this.router.url,
                    this.breadcrumb[this.breadcrumb.length - 2],
                  ))
                )
                  (o = JSON.parse(sessionStorage.getItem("poppedItem")) || []),
                    o?.push(this.breadcrumb[this.breadcrumb.length - 1]),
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
                this.commonService.setBreadcrumb(this.breadcrumb, o);
              }
              loaderFallBackCondition() {
                this.timeOutId = setTimeout(() => {
                  this.isBodyLoading &&
                    (this.snackBar.openFromComponent(v.B, {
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
                      ((this.bodyContainer.nativeElement.style.opacity = "0"),
                      (this.bodyContainer.nativeElement.style.display =
                        "block"),
                      setTimeout(() => {
                        (this.bodyContainer.nativeElement.style.transition =
                          "opacity 0.3s ease-in-out"),
                          (this.bodyContainer.nativeElement.style.opacity =
                            "1");
                      }, 10)));
                }, F.Fb);
              }
              closeFullScreen() {
                document.exitFullscreen
                  ? document.exitFullscreen()
                  : document.webkitExitFullscreen
                    ? document.webkitExitFullscreen()
                    : document.mozCancelFullScreen
                      ? document.mozCancelFullScreen()
                      : document.msExitFullscreen
                        ? document.msExitFullscreen()
                        : console.warn("Fullscreen API is not supported.");
              }
              openFullScreenModal() {
                console.log("Opening full screen modal ", this.widgetsViewMap),
                  this.isMagicModeEnabled ||
                    ((this.elem = document.documentElement),
                    this.elem.requestFullscreen
                      ? this.elem
                          .requestFullscreen()
                          .then(() => console.log("Entered fullscreen"))
                          .catch((e) =>
                            console.warn("Failed to enter fullscreen", e),
                          )
                      : this.elem.mozRequestFullScreen
                        ? this.elem.mozRequestFullScreen()
                        : this.elem.webkitRequestFullscreen
                          ? this.elem
                              .webkitRequestFullscreen()
                              .then(() => console.log("Entered fullscreen"))
                              .catch((e) =>
                                console.warn("Failed to enter fullscreen", e),
                              )
                          : this.elem.msRequestFullscreen &&
                            this.elem.msRequestFullscreen());
              }
              toggleFullScreen() {
                console.log("toggleFullScreen"),
                  (this.isFullScreen = !this.isFullScreen),
                  this.commonService.setFullScreenMode(this.isFullScreen);
              }
              static #e = (this.ɵfac = function (t) {
                return new (t || a)(
                  i.Y36(L.v),
                  i.Y36(T.v),
                  i.Y36(y.gz),
                  i.Y36(W.uw),
                  i.Y36(G.ux),
                  i.Y36(y.F0),
                );
              });
              static #i = (this.ɵcmp = i.Xpm({
                type: a,
                selectors: [["app-graphical-view-component"]],
                viewQuery: function (t, s) {
                  if ((1 & t && i.Gf(Z, 5), 2 & t)) {
                    let o;
                    i.iGM((o = i.CRH())) && (s.bodyContainer = o.first);
                  }
                },
                hostBindings: function (t, s) {
                  1 & t &&
                    i.NdJ(
                      "beforeunload",
                      function (h) {
                        return s.preventReload(h);
                      },
                      !1,
                      i.Jf7,
                    );
                },
                decls: 6,
                vars: 5,
                consts: [
                  [1, "graphicalViewComponent"],
                  ["class", "fullScreenHeader", 4, "ngIf"],
                  ["class", "headerListView", 4, "ngIf"],
                  [
                    "class",
                    "bodyListView",
                    "id",
                    "bodyGraphicalView",
                    3,
                    "ngClass",
                    4,
                    "ngIf",
                  ],
                  ["class", "emptyPage", 3, "svgIcon", 4, "ngIf"],
                  ["class", "overlayContainer", 4, "ngIf"],
                  [1, "fullScreenHeader"],
                  [3, "element", "item"],
                  [3, "element", "click"],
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
                  ["id", "bodyGraphicalView", 1, "bodyListView", 3, "ngClass"],
                  ["bodyGraphicalView", ""],
                  [
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "unitOptions",
                    "gridKey",
                    "canvas",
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
                    "canvas",
                    "totalColumns",
                    "viewMapId",
                  ],
                  [1, "emptyPage", 3, "svgIcon"],
                  [1, "overlayContainer"],
                  [1, "overlayLoader"],
                ],
                template: function (t, s) {
                  1 & t &&
                    (i.TgZ(0, "div", 0),
                    i.YNc(1, Y, 3, 22, "div", 1),
                    i.YNc(2, $, 3, 1, "div", 2),
                    i.YNc(3, ee, 3, 2, "div", 3),
                    i.YNc(4, ie, 1, 1, "mat-icon", 4),
                    i.YNc(5, te, 2, 0, "div", 5),
                    i.qZA()),
                    2 & t &&
                      (i.xp6(1),
                      i.Q6J("ngIf", s.isFullScreen),
                      i.xp6(1),
                      i.Q6J(
                        "ngIf",
                        !s.isHeaderLoading &&
                          !s.isMagicModeEnabled &&
                          !s.isFullScreen,
                      ),
                      i.xp6(1),
                      i.Q6J(
                        "ngIf",
                        0 !=
                          (null == s.widgetCardFields
                            ? null
                            : s.widgetCardFields.length),
                      ),
                      i.xp6(1),
                      i.Q6J(
                        "ngIf",
                        (0 ==
                          (null == s.widgetCardFields
                            ? null
                            : s.widgetCardFields.length) &&
                          !s.isBodyLoading) ||
                          s.isEmpty,
                      ),
                      i.xp6(1),
                      i.Q6J("ngIf", s.isHeaderLoading || s.isBodyLoading));
                },
                dependencies: [V.mk, V.O5, R.q, K.r, U.p, H.L, J.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.graphicalViewComponent[_ngcontent-%COMP%]{height:100%;display:block;position:relative}.graphicalViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:140px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.graphicalViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 139.5px);display:none;overflow-x:hidden;overflow-y:scroll}.graphicalViewComponent[_ngcontent-%COMP%]   .fullScreenBody[_ngcontent-%COMP%]{height:calc(100% - 4rem)}.graphicalViewComponent[_ngcontent-%COMP%]   .fullScreenHeader[_ngcontent-%COMP%]{display:flex;justify-content:space-between;padding-inline:1.5rem;align-items:center;height:4rem;box-shadow:0 2px 4px #00000040;z-index:1;position:relative}.overlayContainer[_ngcontent-%COMP%]{position:absolute;top:0;left:0;width:100%;height:100%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:50%;left:50%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}',
                ],
              }));
            }
            return a;
          })(),
        },
      ];
      let ae = (() => {
        class a {
          static #e = (this.ɵfac = function (t) {
            return new (t || a)();
          });
          static #i = (this.ɵmod = i.oAB({ type: a }));
          static #t = (this.ɵinj = i.cJS({
            imports: [y.Bz.forChild(se), y.Bz],
          }));
        }
        return a;
      })();
      var oe = l(2604),
        ne = l(9237);
      let re = (() => {
        class a {
          static #e = (this.ɵfac = function (t) {
            return new (t || a)();
          });
          static #i = (this.ɵmod = i.oAB({ type: a }));
          static #t = (this.ɵinj = i.cJS({ imports: [V.ez, oe.h, ne.q, ae] }));
        }
        return a;
      })();
    },
  },
]);
