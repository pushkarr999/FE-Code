"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [907],
  {
    907: (le, S, r) => {
      (r.r(S), r.d(S, { GraphicalViewModule: () => re }));
      var V = r(6814),
        C = r(1896),
        l = r(8612),
        L = r(8645),
        O = r(2181),
        x = r(8937),
        w = r(5500),
        M = r(6970),
        B = r(5918),
        E = r(2966),
        i = r(5879),
        W = r(4658),
        _ = r(7462),
        G = r(7700),
        R = r(2939),
        K = r(796),
        U = r(5209),
        z = r(9206),
        A = r(417),
        H = r(5013),
        J = r(617);
      const Z = ["bodyGraphicalView"],
        Q = function () {
          return { color: "#326EE9 !important", fill: "#326EE9 !important" };
        },
        D = function (o) {
          return {
            isVisible: !0,
            valRepresentation: 0,
            visibility: 3,
            theme: o,
          };
        },
        P = function (o, y, e) {
          return { name: o, fValue: y, 1240: e };
        },
        j = function () {
          return {
            color: "#326EE9 !important",
            fill: "#326EE9 !important",
            "font-size": "16px !important",
            "font-weight": "500 !important",
            "line-height": "20.8px !important",
          };
        },
        N = function () {
          return {
            color: "#326EE9 !important",
            fill: "#326EE9 !important",
            stroke: "#326EE9 !important",
          };
        },
        Y = function (o) {
          return {
            isVisible: !0,
            valRepresentation: 2,
            fIcon: "exitfullscreen",
            theme: o,
          };
        },
        q = function (o) {
          return { name: "Exit Full Screen", 1240: o };
        };
      function $(o, y) {
        if (1 & o) {
          const e = i.EpF();
          (i.TgZ(0, "div", 6),
            i._UZ(1, "app-label-text", 7),
            i.TgZ(2, "app-button", 8),
            i.NdJ("click", function () {
              i.CHM(e);
              const t = i.oxw();
              return i.KtG(t.closeFullScreen());
            }),
            i.qZA()());
        }
        if (2 & o) {
          const e = i.oxw();
          (i.xp6(1),
            i.Q6J(
              "element",
              i.kEZ(
                6,
                P,
                e.graphicData.name,
                e.graphicData.name,
                i.VKq(4, D, i.DdM(3, Q)),
              ),
            )(
              "item",
              i.kEZ(
                13,
                P,
                e.graphicData.name,
                e.graphicData.name,
                i.VKq(11, D, i.DdM(10, j)),
              ),
            ),
            i.xp6(1),
            i.Q6J("element", i.VKq(20, q, i.VKq(18, Y, i.DdM(17, N)))));
        }
      }
      function X(o, y) {
        if (
          (1 & o &&
            (i.TgZ(0, "div", 9),
            i._UZ(1, "app-breadcrumb", 10)(2, "app-ui-view", 11),
            i.qZA()),
          2 & o)
        ) {
          const e = i.oxw();
          (i.xp6(2),
            i.Q6J("gridsterPolicy", e.dashBoardViewMap.view.header)(
              "gridTemplate",
              e.headerGrid,
            )("viewType", 4));
        }
      }
      function ee(o, y) {
        if ((1 & o && i._UZ(0, "app-ui-builder", 15), 2 & o)) {
          const e = i.oxw(2);
          i.Q6J("bgColor", "var(--graphical-body-color)")(
            "gridsterPolicy",
            e.dashBoardViewMap.view.body,
          )("unitOptions", e.gridOptions)("gridKey", "canvasBody")(
            "canvas",
            !0,
          )("totalColumns", 1)("viewMapId", e.viewMap._id);
        }
      }
      function ie(o, y) {
        if (
          (1 & o &&
            (i.TgZ(0, "div", 12, 13),
            i.YNc(2, ee, 1, 7, "app-ui-builder", 14),
            i.qZA()),
          2 & o)
        ) {
          const e = i.oxw();
          (i.Q6J("ngClass", e.isFullScreen ? "fullScreenBody" : ""),
            i.xp6(2),
            i.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view));
        }
      }
      function te(o, y) {
        (1 & o && i._UZ(0, "mat-icon", 16),
          2 & o && i.Q6J("svgIcon", "noData"));
      }
      function se(o, y) {
        1 & o && (i.TgZ(0, "div", 17), i._UZ(1, "div", 18), i.qZA());
      }
      const ae = [
        {
          path: "",
          component: (() => {
            class o {
              constructor(e, s, t, a, n, c) {
                ((this.commonService = e),
                  (this._backendService = s),
                  (this.activatedRoute = t),
                  (this.dialog = a),
                  (this.snackBar = n),
                  (this.router = c),
                  (this.headerGrid = "'name name . addWidget toggle'"),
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
                  (this.viewMapListener = new L.x()),
                  (this.isEmpty = !1),
                  (this.nameField = null),
                  (this.preventReload = (h) => {
                    this.commonService.getDashboardChanged() &&
                      (this.dialog
                        .open(B.e, { height: "10rem", width: "25rem" })
                        .afterClosed()
                        .subscribe((p) => {
                          this.commonService.setDashboardChanged(!1);
                        }),
                      (h.returnValue = "Unsaved Changes on Page"));
                  }),
                  (this.fullScreenCallback = () => {
                    this.toggleFullScreen();
                  }),
                  (this.headerLoadedOnce = !1));
              }
              ngOnInit() {
                (this.commonService.resetDashboardFieldviews(),
                  this._backendService.resetPeriodicCalls(),
                  (this.gridInitSubscription = this.commonService
                    .getGridInitialized()
                    .pipe((0, O.h)((e) => "canvas-ui" == e))
                    .subscribe((e) => {
                      "canvas-ui" == e &&
                        (this.bodyContainer
                          ? (console.log("Canvas initialized in view", e),
                            setTimeout(() => {
                              ((this.bodyContainer.nativeElement.style.opacity =
                                "0"),
                                (this.bodyContainer.nativeElement.style.display =
                                  "block"),
                                setTimeout(() => {
                                  ((this.bodyContainer.nativeElement.style.transition =
                                    "opacity 0.3s ease-in-out"),
                                    (this.bodyContainer.nativeElement.style.opacity =
                                      "1"));
                                }, 10),
                                (this.isBodyLoading = !1),
                                clearTimeout(this.timeOutId));
                            }, 150))
                          : ((this.isBodyLoading = !1),
                            clearTimeout(this.timeOutId),
                            setTimeout(() => {
                              let s =
                                document.getElementById("bodyGraphicalView");
                              s && (s.style.display = "block");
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
                      (console.log("ctalistened", e),
                        e.cta &&
                          0 == e.cta.click?.type &&
                          this.ctaFunctionCaller(e));
                    })),
                  (this.graphicDataListener = this.commonService
                    .getGraphicData()
                    .subscribe((e) => {
                      e.data
                        ? ((this.widgetsViewMapPerCard = {}),
                          this.allViewmaps.forEach((s) => {
                            (0, l.p)(s.resourceId) ||
                              (s.view.body = e.data.resourceViewMapView.body);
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
                                  ((this.bodyContainer.nativeElement.style.transition =
                                    "opacity 0.3s ease-in-out"),
                                    (this.bodyContainer.nativeElement.style.opacity =
                                      "1"));
                                }, 10))));
                    })),
                  (this.activatedRouteSubscription =
                    this.activatedRoute.queryParams.subscribe((e) => {
                      (null != e.collection &&
                        ((this.collection = e.collection),
                        (this.resourceId = e.resourceId)),
                        null != e.collectionId &&
                          (this.collectionId = e.collectionId),
                        (this.isMagicModeEnabled =
                          "true" == e.magic &&
                          1 == this.commonService.getMagicModeAccess()));
                    })),
                  this.mockGetViewMap());
              }
              ngOnDestroy() {
                (this._backendService.stopallPeriodicCalls(),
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
                  this.toggleButtonElement &&
                    !(0, l.p)(this.toggleButtonElement.fValue) &&
                    (this.toggleEditWidget(
                      structuredClone(this.toggleButtonElement),
                    ),
                    (this.toggleButtonElement = {})),
                  document.removeEventListener(
                    "fullscreenchange",
                    this.fullScreenCallback,
                  ));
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
                      break;
                    case "toggleEditWidget":
                      this.toggleEditWidget(e);
                  }
              }
              toggleEditWidget(e) {
                console.log(
                  "this.dashBoardViewMap ",
                  this.dashBoardViewMap,
                  structuredClone(e),
                );
                let s = this.commonService.getEditModeToggle();
                (Object.keys(this.dashBoardViewMap.view.header).forEach((a) => {
                  const n = this.dashBoardViewMap.view.header[a];
                  ("addWidget" == n.key &&
                    (e.fValue
                      ? (console.log(
                          "Setting the name and field for header fullscreen",
                          structuredClone(n),
                          structuredClone(e),
                        ),
                        (n.name = "Add"),
                        (n[1240].name = "Add"),
                        (n[1240].fIcon = "addIcon"),
                        (n[1240].cta = {
                          click: { type: 0, detail: { url: "addWidgetModal" } },
                        }))
                      : (console.log(
                          "Setting the name and field for header fullscreen",
                          structuredClone(n),
                          structuredClone(e),
                        ),
                        (n.name = "Full Screen"),
                        (n[1240].name = "Full Screen"),
                        (n[1240].fIcon = "fullscreenButton"),
                        (n[1240].cta = {
                          click: { detail: { url: "fullScreen" }, type: 0 },
                        }))),
                    "saveDashboard" == n.key && (n[1240].isVisible = e.fValue),
                    console.log("this is the field noww", s, n));
                }),
                  this.commonService.setEditModeToggle(e.fValue));
              }
              saveDashboard() {
                const e = this.commonService.getDashboardFieldViews();
                if (e.length > 0) {
                  const s = this.commonService.getUserCredentials(),
                    t = {
                      orgs_id: s.orgId,
                      users_id: s.userId,
                      action: 1,
                      roles_id: s.roleId,
                      data: e,
                      collection: "fieldviews",
                    };
                  (this.commonService.setGraphicData({
                    isLoading: !0,
                    data: null,
                  }),
                    this._backendService.updateAPI(t).subscribe(
                      (a) => {
                        let n = (0, l.wI)(a.data);
                        (this.commonService.resetDashboardFieldviews(),
                          this.commonService.setDashboardChanged(!1),
                          n.success
                            ? (this.snackBar.openFromComponent(
                                w.B,
                                (0, l.Wq)(
                                  a.data || [{ isSuccess: !0 }],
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
                                w.B,
                                (0, l.Wq)(
                                  [],
                                  a.data[n.failedIndex || 0].message,
                                  "Update",
                                ),
                              )));
                      },
                      (a) => {
                        (this.commonService.setMagicModeLoaderListener(!1),
                          this.snackBar.openFromComponent(
                            w.B,
                            (0, l.Wq)(
                              [],
                              "Failed to add widget. Please try again.",
                              "Update",
                            ),
                          ));
                      },
                    ));
                } else
                  this.snackBar.openFromComponent(w.B, {
                    duration: 2e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "No changes to save" },
                  });
              }
              fetchWidget() {
                const e = this.commonService.getUserCredentials(),
                  s = {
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
                ((this.isBodyLoading = !0),
                  (this.widgetDataFetched = []),
                  this.mockFirstRead(s, "add"));
              }
              deleteWidgetField(e) {
                const s = this.commonService.getUserCredentials(),
                  t = {
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                    collection: "fields",
                    resourceIds: [e._id],
                  };
                ((this.isBodyLoading = !0),
                  this.bodyContainer &&
                    (this.bodyContainer.nativeElement.style.display = "none"),
                  null == this.timeOutId && this.loaderFallBackCondition(),
                  this._backendService.delete(t).subscribe(
                    (a) => {
                      this.deleteWidgetFieldView(e);
                    },
                    (a) => {
                      this.showToaster(
                        { isError: !0 },
                        "Failed to remove widget. Please try again.",
                      );
                    },
                  ));
              }
              deleteWidgetFieldView(e) {
                const s = this.commonService.getUserCredentials();
                this._backendService
                  .delete({
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                    collection: "fieldviews",
                    resourceIds: [e.fieldviews_id],
                  })
                  .subscribe(
                    (a) => {
                      (this.commonService.removeDashboardFieldViews(
                        e.fieldviews_id,
                      ),
                        this.removeWidgetFromViewMap(e));
                    },
                    (a) => {
                      this.showToaster(
                        { isError: !0 },
                        "Failed to remove widget. Please try again.",
                      );
                    },
                  );
              }
              removeWidgetFromViewMap(e) {
                let s = !1;
                if (
                  (null != this.viewMap &&
                    (s = (0, l.QM)(this.viewMap.view.body, e.fieldviews_id)),
                  s)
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
                      (c) => {
                        this.updateDashboard(e);
                      },
                      (c) => {
                        this.showToaster(
                          { isError: !0 },
                          "Failed to remove widget. Please try again.",
                        );
                      },
                    );
                }
              }
              updateDashboard(e) {
                let s = [];
                this.widgetCardFields.forEach((c) => {
                  (c.value.forEach((h) => {
                    this._backendService.stopOnePeriodicCall(h);
                  }),
                    c.value !== e.value &&
                      (Array.isArray(c.value)
                        ? c.value.forEach((h) => {
                            h && s.push(h);
                          })
                        : c.value && s.push(c.value)));
                });
                let t = {};
                ((t[this.canvasKeys[0]] = s),
                  console.log("Widgets Deleting", t, s),
                  (t._id = this.resourceId));
                const a = this.commonService.getUserCredentials(),
                  n = {
                    orgs_id: a.orgId,
                    users_id: a.userId,
                    roles_id: a.roleId,
                    data: [t],
                    collection: "dashboards",
                    viewMapId: this.dashBoardViewMap._id,
                    action: 1,
                  };
                ((this.widgetsViewMapPerCard = {}),
                  this._backendService.updateAPI(n).subscribe(
                    (c) => {
                      this.widgetCardFields = this.widgetCardFields.filter(
                        (g) => g._id != e._id,
                      );
                      let h = [];
                      (this.allFields.forEach((g) => {
                        "widgets" != g.dbConfig.source && h.push(g);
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
                        (0, l.pV)(
                          this.dashBoardViewMap.view.header,
                          E.fo,
                          t,
                          0,
                          0,
                          0,
                          { name: this.collection, id: this.collectionId },
                          this.dashBoardViewMap.view.body,
                          4,
                          this.commonService,
                        ),
                        (0, l.BD)(
                          this.dashBoardViewMap.view.body,
                          h,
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
                        ));
                    },
                    (c) => {
                      this.showToaster(
                        { isError: !0 },
                        "Failed to remove widget. Please try again.",
                      );
                    },
                  ));
              }
              showToaster(e, s) {
                this.snackBar.openFromComponent(
                  w.B,
                  e.isSuccess
                    ? (0, l.Wq)([e], s)
                    : e.isError
                      ? (0, l.Wq)([], s)
                      : {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { title: s, ...e },
                        },
                );
              }
              addWidgetModal(e) {
                this.commonService.getDashboardChanged()
                  ? this.dialog
                      .open(B.e, { height: "10rem", width: "25rem", data: e })
                      .afterClosed()
                      .subscribe((a) => {
                        this.commonService.setDashboardChanged(!1);
                      })
                  : this.isMagicModeEnabled ||
                    this.dialog.open(x.I, {
                      height: "80vh",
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
                let s = {
                  orgs_id: e.orgId,
                  users_id: e.userId,
                  roles_id: e.roleId,
                  source: this.collectionId,
                  resourceId: this.resourceId,
                  viewType: 4,
                };
                ((this.isHeaderLoading = !0),
                  (this.isBodyLoading = !0),
                  this.bodyContainer &&
                    (this.bodyContainer.nativeElement.style.display = "none"),
                  null == this.timeOutId && this.loaderFallBackCondition(),
                  this._backendService.getViewMap(s).subscribe(
                    (t) => {
                      ((this.allViewmaps = t.result.viewmaps),
                        this.processViewmaps(t.result.viewmaps, "load"));
                    },
                    (t) => {
                      (0, l.Vz)(t, this.router, this.snackBar);
                    },
                  ));
              }
              processViewmaps(e, s) {
                let t = [],
                  a = {};
                e.forEach((h) => {
                  if ((0, l.p)(h.resourceId)) {
                    this.widgetsViewMap[h._id] = h;
                    const [g, f] = (0, l.BT)(h.view, {}, [], [], [], {}, []);
                    t.push(...f);
                  } else {
                    const [g, f, p, b, d] = (0, l.BT)(
                      h.view,
                      {},
                      [],
                      [],
                      [],
                      {},
                      [],
                    );
                    ((this.getFieldViewIds = []),
                      (0, l.tk)(h.view.body, d[0], this.getFieldViewIds),
                      (a = g),
                      (a = { ...a, _id: 1 }),
                      (this.canvasKeys = d),
                      t.push(...f),
                      console.log("These are the canvas keys", d),
                      0 == this.widgetDataFetched.length && "add" != s
                        ? (this.dashBoardViewMap = structuredClone(h))
                        : (this.dashBoardViewMap.view.body = structuredClone(
                            h.view.body,
                          )),
                      (this.viewMap = structuredClone(h)));
                  }
                });
                const n = this.commonService.getUserCredentials(),
                  c = {
                    orgs_id: n.orgId,
                    users_id: n.userId,
                    roles_id: n.roleId,
                    collection: this.collection,
                    fieldViews: t,
                    fields: { ...a, query: `_id eq '${this.resourceId}'` },
                  };
                ((this.firstReadFieldViews = t),
                  (this.firstReadProjection = a),
                  this.mockFirstRead(c, s));
              }
              mockFirstRead(e, s) {
                this._backendService.readv4(e).subscribe((t) => {
                  (console.log("$graphicalRead ", t),
                    (this.allFields = t.result.fields),
                    (this.allFieldViews = t.result.fieldView),
                    (this.graphicData = t.result.data));
                  let a = t.result.data,
                    n = t.result.fields,
                    c = t.result.fieldView;
                  (this.getFieldViewIds.forEach((d) => {
                    let m = c.filter((u) => u._id == d)[0];
                    m && this.getWidgetDimensions.push(m?.view[1240]?.layout);
                  }),
                    (this.widgetFields = n.filter(
                      (d) => 109 == d.fType || d.fType == M.Pf.COUNT,
                    )));
                  let h = this.getCanvasChilds(
                      this.dashBoardViewMap.view.body,
                      this.canvasKeys[0],
                    ),
                    g = Object.keys(h || {});
                  ((this.widgetCardFields = n.filter(
                    (d) => 15 == d.fType && g.includes(d._id),
                  )),
                    (this.canvasChildsCount = this.widgetCardFields.length),
                    (this.isEmpty = !1),
                    0 == g.length && (this.widgetCardFields = []),
                    g.forEach((d) => {
                      Object.keys(this.widgetsViewMap).forEach((u) => {
                        this.widgetsViewMap[u]._id == h[d].viewMapId &&
                          (this.widgetsViewMapPerCard[d] = structuredClone(
                            this.widgetsViewMap[u],
                          ));
                      });
                    }));
                  let f = [];
                  (n.forEach((d) => {
                    "widgets" != d.dbConfig.source && f.push(d);
                  }),
                    Object.keys(this.dashBoardViewMap.view.header).forEach(
                      (d) => {
                        (console.log(
                          "Graphical component.ts dashboardViewMap ",
                          this.dashBoardViewMap.view.header,
                          " headerKey ",
                          this.dashBoardViewMap.view.header[d],
                        ),
                          "name" === this.dashBoardViewMap.view.header[d].key &&
                            ((this.nameField =
                              this.dashBoardViewMap.view.header[d]),
                            null != this.nameField &&
                              !this.isMagicModeEnabled &&
                              this.setBreadCrumb(
                                { name: this.nameField.fValue },
                                "graphical",
                                this.activatedRoute.snapshot.queryParams,
                              )));
                      },
                    ),
                    (0, l.BD)(
                      this.dashBoardViewMap.view.body,
                      f,
                      c,
                      a,
                      0,
                      0,
                      0,
                      this.commonService,
                      null,
                      null,
                      null,
                      "canvasBody",
                    ),
                    (this.isHeaderLoading = !1));
                  let p = Object.keys(this.widgetsViewMapPerCard),
                    b = [];
                  if (
                    (n.forEach((d) => {
                      "widgets" == d.dbConfig.source && b.push(d);
                    }),
                    p.forEach((d, m) => {
                      let v = this.widgetCardFields.filter((I) => I._id == d)[0]
                          .value,
                        k = this.widgetsViewMapPerCard[d],
                        F = a[this.canvasKeys[0]].filter((I) => I._id == v)[0];
                      const T = this.commonService.getWidgetInformation();
                      ((this.widgetDataPerId[d] = {
                        ...(T ? T[d] : {}),
                        ...F,
                        fieldViews: c,
                      }),
                        console.log(
                          "widgetDatawidgetData ",
                          this.widgetDataPerId[d],
                        ),
                        this.commonService.setWidgetInformation(
                          this.widgetDataPerId,
                        ),
                        (0, l.BD)(
                          k.view.header,
                          structuredClone(b),
                          structuredClone(c),
                          F,
                          0,
                          0,
                          0,
                          this.commonService,
                          null,
                          null,
                          null,
                          "widgetHeader",
                        ),
                        (0, l.BD)(
                          k.view.body,
                          b,
                          c,
                          F,
                          0,
                          0,
                          0,
                          this.commonService,
                        ));
                    }),
                    !this.headerLoadedOnce)
                  ) {
                    ((0, l.pV)(
                      this.dashBoardViewMap.view.header,
                      E.fo,
                      a,
                      0,
                      0,
                      0,
                      { name: this.collection, id: this.collectionId },
                      this.dashBoardViewMap.view.body,
                      4,
                      this.commonService,
                    ),
                      (this.headerLoadedOnce = !0),
                      console.log(
                        "Logging the dashboard viewmap header fields",
                        this.dashBoardViewMap?.view?.header,
                        this.commonService.getEditModeToggle(),
                      ));
                    let d = this.commonService.getEditModeToggle();
                    for (const m in this.dashBoardViewMap?.view?.header) {
                      if (
                        ("toggleEditMode" ===
                          this.dashBoardViewMap?.view?.header[m].key &&
                          (this.dashBoardViewMap?.view?.header &&
                            (this.dashBoardViewMap.view.header[m].fValue = d),
                          (this.toggleButtonElement =
                            this.dashBoardViewMap?.view?.header[m])),
                        "addWidget" ===
                          this.dashBoardViewMap?.view?.header[m].key)
                      ) {
                        let u = this.dashBoardViewMap?.view?.header[m];
                        d
                          ? ((u.name = "Add"),
                            (u[1240].name = "Add"),
                            (u[1240].fIcon = "addIcon"),
                            (u[1240].cta = {
                              click: {
                                type: 0,
                                detail: { url: "addWidgetModal" },
                              },
                            }))
                          : ((u.name = "Full Screen"),
                            (u[1240].name = "Full Screen"),
                            (u[1240].fIcon = "fullscreenButton"),
                            (u[1240].cta = {
                              click: { detail: { url: "fullScreen" }, type: 0 },
                            }));
                      }
                      if (
                        "saveDashboard" ==
                        this.dashBoardViewMap?.view?.header[m].key
                      ) {
                        let u = this.dashBoardViewMap?.view?.header[m];
                        u[1240].isVisible = d;
                      }
                    }
                  }
                  (0 == this.widgetCardFields.length &&
                    this.bodyContainer &&
                    ((this.isBodyLoading = !1), clearTimeout(this.timeOutId)),
                    this.commonService.setWidgetPolicies(
                      this.widgetsViewMapPerCard,
                    ));
                });
              }
              mockSecondRead(e) {
                this.widgetCardFields.forEach((s) => {
                  let t = this.widgetsViewMapPerCard[s._id];
                  if (t) {
                    const [a, n, c, h, g] = (0, l.BT)(t.view, {}, []);
                    let f = Object.keys(a);
                    this.widgetFields.forEach((p) => {
                      if (
                        !f.includes(p.key) ||
                        this.widgetDataFetched.includes(s._id)
                      )
                        this.widgetData[s._id] &&
                          (0, l.DG)(t.view.body, p.key, this.widgetData[s._id]);
                      else {
                        let b = s.value,
                          d = [];
                        this.canvasKeys.forEach((u) => {
                          (e[u].forEach((v) => {
                            (console.log(
                              "Projection for $canvasjet ",
                              v._id,
                              b,
                              p,
                            ),
                              v._id == b &&
                                ((v.widgetCardId = s._id),
                                109 == p.fType
                                  ? (v.widgetField = p)
                                  : p.fType == M.Pf.COUNT &&
                                    (v.widgetPaginatorField = p)));
                          }),
                            this.commonService.setWidgetInformation(e[u]),
                            (d = e[u].filter((v) => v._id == b)));
                        });
                      }
                    });
                  }
                });
              }
              getCanvasChilds(e, s) {
                if (void 0 !== e)
                  for (let t in e) {
                    if (
                      e[t].key == s &&
                      !(0, l.p)(e[t].childs) &&
                      void 0 !== e[t].childs
                    )
                      return e[t].childs;
                    !(0, l.p)(e[t].childs) &&
                      void 0 !== e[t].childs &&
                      this.getCanvasChilds(e[t].childs, s);
                  }
              }
              setBreadCrumb(e, s, t, a) {
                const n = { name: e.name, url: s, params: t };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  (0, l.kT)(
                    this.router.url,
                    this.breadcrumb[this.breadcrumb.length - 2],
                  ))
                )
                  ((a = JSON.parse(sessionStorage.getItem("poppedItem")) || []),
                    a?.push(this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.breadcrumb = this.breadcrumb.splice(
                      0,
                      this.breadcrumb.length - 1,
                    )));
                else {
                  const c = this.breadcrumb[this.breadcrumb.length - 1];
                  (console.log(
                    "Main component.ts common setBreadCrumb ",
                    this.breadcrumb,
                    " last breadcrumb ",
                    c,
                  ),
                    (!this.breadcrumb.length || n.url != c.url) &&
                      (console.log(
                        "Main component.ts common condition satisfied",
                      ),
                      this.breadcrumb.push(n)));
                }
                this.commonService.setBreadcrumb(this.breadcrumb, a);
              }
              loaderFallBackCondition() {
                this.timeOutId = setTimeout(() => {
                  this.isBodyLoading &&
                    (this.snackBar.openFromComponent(w.B, {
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
                        ((this.bodyContainer.nativeElement.style.transition =
                          "opacity 0.3s ease-in-out"),
                          (this.bodyContainer.nativeElement.style.opacity =
                            "1"));
                      }, 10)));
                }, M.Fb);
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
                (console.log("Opening full screen modal ", this.widgetsViewMap),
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
                            this.elem.msRequestFullscreen()));
              }
              toggleFullScreen() {
                (console.log("toggleFullScreen"),
                  (this.isFullScreen = !this.isFullScreen),
                  this.commonService.setFullScreenMode(this.isFullScreen));
              }
              static #e = (this.ɵfac = function (s) {
                return new (s || o)(
                  i.Y36(W.v),
                  i.Y36(_.v),
                  i.Y36(C.gz),
                  i.Y36(G.uw),
                  i.Y36(R.ux),
                  i.Y36(C.F0),
                );
              });
              static #i = (this.ɵcmp = i.Xpm({
                type: o,
                selectors: [["app-graphical-view-component"]],
                viewQuery: function (s, t) {
                  if ((1 & s && i.Gf(Z, 5), 2 & s)) {
                    let a;
                    i.iGM((a = i.CRH())) && (t.bodyContainer = a.first);
                  }
                },
                hostBindings: function (s, t) {
                  1 & s &&
                    i.NdJ(
                      "beforeunload",
                      function (n) {
                        return t.preventReload(n);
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
                  [3, "gridsterPolicy", "gridTemplate", "viewType"],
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
                template: function (s, t) {
                  (1 & s &&
                    (i.TgZ(0, "div", 0),
                    i.YNc(1, $, 3, 22, "div", 1),
                    i.YNc(2, X, 3, 3, "div", 2),
                    i.YNc(3, ie, 3, 2, "div", 3),
                    i.YNc(4, te, 1, 1, "mat-icon", 4),
                    i.YNc(5, se, 2, 0, "div", 5),
                    i.qZA()),
                    2 & s &&
                      (i.xp6(1),
                      i.Q6J("ngIf", t.isFullScreen),
                      i.xp6(1),
                      i.Q6J(
                        "ngIf",
                        !t.isHeaderLoading &&
                          !t.isMagicModeEnabled &&
                          !t.isFullScreen,
                      ),
                      i.xp6(1),
                      i.Q6J(
                        "ngIf",
                        0 !=
                          (null == t.widgetCardFields
                            ? null
                            : t.widgetCardFields.length),
                      ),
                      i.xp6(1),
                      i.Q6J(
                        "ngIf",
                        (0 ==
                          (null == t.widgetCardFields
                            ? null
                            : t.widgetCardFields.length) &&
                          !t.isBodyLoading) ||
                          t.isEmpty,
                      ),
                      i.xp6(1),
                      i.Q6J("ngIf", t.isHeaderLoading || t.isBodyLoading)));
                },
                dependencies: [V.mk, V.O5, K.q, U.K, z.r, A.p, H.L, J.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.graphicalViewComponent[_ngcontent-%COMP%]{height:100%;display:block;position:relative}.graphicalViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:94px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1;background-color:var(--global-header-background)}.graphicalViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 94px);display:none;overflow-x:hidden}.graphicalViewComponent[_ngcontent-%COMP%]   .fullScreenBody[_ngcontent-%COMP%]{height:calc(100% - 4rem)}.graphicalViewComponent[_ngcontent-%COMP%]   .fullScreenHeader[_ngcontent-%COMP%]{display:flex;justify-content:space-between;padding-inline:1.5rem;align-items:center;height:4rem;box-shadow:0 2px 4px #00000040;z-index:1;position:relative}.overlayContainer[_ngcontent-%COMP%]{position:absolute;top:0;left:0;width:100%;height:100%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:50%;left:50%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:var(--global-loader-spinner-color);position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}',
                ],
              }));
            }
            return o;
          })(),
        },
      ];
      let oe = (() => {
        class o {
          static #e = (this.ɵfac = function (s) {
            return new (s || o)();
          });
          static #i = (this.ɵmod = i.oAB({ type: o }));
          static #t = (this.ɵinj = i.cJS({
            imports: [C.Bz.forChild(ae), C.Bz],
          }));
        }
        return o;
      })();
      var ne = r(5533),
        de = r(9237);
      let re = (() => {
        class o {
          static #e = (this.ɵfac = function (s) {
            return new (s || o)();
          });
          static #i = (this.ɵmod = i.oAB({ type: o }));
          static #t = (this.ɵinj = i.cJS({ imports: [V.ez, ne.h, de.q, oe] }));
        }
        return o;
      })();
    },
  },
]);
