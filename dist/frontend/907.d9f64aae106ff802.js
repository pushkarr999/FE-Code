"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [907],
  {
    907: (le, I, h) => {
      (h.r(I), h.d(I, { GraphicalViewModule: () => ne }));
      var M = h(6814),
        C = h(1896),
        m = h(8612),
        P = h(8645),
        L = h(2181),
        O = h(8937),
        y = h(5500),
        V = h(6970),
        B = h(5918),
        S = h(2966),
        t = h(5879),
        T = h(4658),
        W = h(7462),
        x = h(7700),
        _ = h(2939),
        G = h(796),
        R = h(5209),
        K = h(9206),
        A = h(417),
        U = h(5013),
        z = h(617);
      const H = ["bodyGraphicalView"],
        j = function () {
          return { color: "#326EE9 !important", fill: "#326EE9 !important" };
        },
        E = function (d) {
          return {
            isVisible: !0,
            valRepresentation: 0,
            visibility: 3,
            theme: d,
          };
        },
        k = function (d, v, e) {
          return { name: d, fValue: v, 1240: e };
        },
        J = function () {
          return {
            color: "#326EE9 !important",
            fill: "#326EE9 !important",
            "font-size": "16px !important",
            "font-weight": "500 !important",
            "line-height": "20.8px !important",
          };
        },
        Z = function () {
          return { isEditable: !0 };
        },
        N = function () {
          return {
            color: "#326EE9 !important",
            fill: "#326EE9 !important",
            stroke: "#326EE9 !important",
          };
        },
        Q = function (d) {
          return {
            isVisible: !0,
            valRepresentation: 2,
            fIcon: "exitfullscreen",
            theme: d,
          };
        },
        Y = function (d, v) {
          return { name: "Exit Full Screen", edit: d, 1240: v };
        };
      function q(d, v) {
        if (1 & d) {
          const e = t.EpF();
          (t.TgZ(0, "div", 6),
            t._UZ(1, "app-label-text", 7),
            t.TgZ(2, "app-button", 8),
            t.NdJ("click", function () {
              t.CHM(e);
              const i = t.oxw();
              return t.KtG(i.closeFullScreen());
            }),
            t.qZA()());
        }
        if (2 & d) {
          const e = t.oxw();
          (t.xp6(1),
            t.Q6J(
              "element",
              t.kEZ(
                6,
                k,
                e.graphicData.name,
                e.graphicData.name,
                t.VKq(4, E, t.DdM(3, j)),
              ),
            )(
              "item",
              t.kEZ(
                13,
                k,
                e.graphicData.name,
                e.graphicData.name,
                t.VKq(11, E, t.DdM(10, J)),
              ),
            ),
            t.xp6(1),
            t.Q6J(
              "element",
              t.WLB(21, Y, t.DdM(17, Z), t.VKq(19, Q, t.DdM(18, N))),
            ));
        }
      }
      function $(d, v) {
        if (
          (1 & d &&
            (t.TgZ(0, "div", 9),
            t._UZ(1, "app-breadcrumb", 10)(2, "app-ui-view", 11),
            t.qZA()),
          2 & d)
        ) {
          const e = t.oxw();
          (t.xp6(2),
            t.Q6J("gridsterPolicy", e.dashBoardViewMap.view.header)(
              "gridTemplate",
              e.headerGrid,
            )("viewType", 4));
        }
      }
      function X(d, v) {
        if ((1 & d && t._UZ(0, "app-ui-builder", 15), 2 & d)) {
          const e = t.oxw(2);
          t.Q6J("bgColor", "var(--graphical-body-color)")(
            "gridsterPolicy",
            e.dashBoardViewMap.view.body,
          )("unitOptions", e.gridOptions)("gridKey", "canvasBody")(
            "canvas",
            !0,
          )("totalColumns", 1)("viewMapId", e.viewMap._id);
        }
      }
      function ee(d, v) {
        if (
          (1 & d &&
            (t.TgZ(0, "div", 12, 13),
            t.YNc(2, X, 1, 7, "app-ui-builder", 14),
            t.qZA()),
          2 & d)
        ) {
          const e = t.oxw();
          (t.Q6J("ngClass", e.isFullScreen ? "fullScreenBody" : ""),
            t.xp6(2),
            t.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view));
        }
      }
      function ie(d, v) {
        (1 & d && t._UZ(0, "mat-icon", 16),
          2 & d && t.Q6J("svgIcon", "noData"));
      }
      function te(d, v) {
        1 & d && (t.TgZ(0, "div", 17), t._UZ(1, "div", 18), t.qZA());
      }
      const se = [
        {
          path: "",
          component: (() => {
            class d {
              constructor(e, s, i, a, o, g) {
                ((this.commonService = e),
                  (this._backendService = s),
                  (this.activatedRoute = i),
                  (this.dialog = a),
                  (this.snackBar = o),
                  (this.router = g),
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
                  (this.viewMapListener = new P.x()),
                  (this.isEmpty = !1),
                  (this.nameField = null),
                  (this.preventReload = (p) => {
                    this.commonService.getDashboardChanged() &&
                      (console.log("Calling the generic view dropdown"),
                      this.dialog
                        .open(B.e, { height: "10rem", width: "25rem" })
                        .afterClosed()
                        .subscribe((n) => {
                          this.commonService.setDashboardChanged(!1);
                        }),
                      (p.returnValue = "Unsaved Changes on Page"));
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
                    .pipe((0, L.h)((e) => "canvas-ui" == e))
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
                            (0, m.p)(s.resourceId) ||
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
                    !(0, m.p)(this.toggleButtonElement.fValue) &&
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
                  const o = this.dashBoardViewMap.view.header[a];
                  ("addWidget" == o.key &&
                    (e.fValue
                      ? (console.log(
                          "Setting the name and field for header fullscreen",
                          structuredClone(o),
                          structuredClone(e),
                        ),
                        (o.name = "Add"),
                        (o[1240].name = "Add"),
                        (o[1240].fIcon = "addIcon"),
                        (o[1240].cta = {
                          click: { type: 0, detail: { url: "addWidgetModal" } },
                        }))
                      : (console.log(
                          "Setting the name and field for header fullscreen",
                          structuredClone(o),
                          structuredClone(e),
                        ),
                        (o.name = "Full Screen"),
                        (o[1240].name = "Full Screen"),
                        (o[1240].fIcon = "fullscreenButton"),
                        (o[1240].cta = {
                          click: { detail: { url: "fullScreen" }, type: 0 },
                        }))),
                    "saveDashboard" == o.key && (o[1240].isVisible = e.fValue),
                    console.log("this is the field noww", s, o));
                }),
                  this.commonService.setEditModeToggle(e.fValue));
              }
              saveDashboard() {
                const e = this.commonService.getDashboardFieldViews();
                if (e.length > 0) {
                  const s = this.commonService.getUserCredentials(),
                    i = {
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
                    this._backendService.updateAPI(i).subscribe(
                      (a) => {
                        let o = (0, m.wI)(a.data);
                        (this.commonService.resetDashboardFieldviews(),
                          this.commonService.setDashboardChanged(!1),
                          o.success
                            ? (this.snackBar.openFromComponent(
                                y.B,
                                (0, m.Wq)(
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
                                y.B,
                                (0, m.Wq)(
                                  [],
                                  a.data[o.failedIndex || 0].message,
                                  "Update",
                                ),
                              )));
                      },
                      (a) => {
                        (this.commonService.setMagicModeLoaderListener(!1),
                          this.snackBar.openFromComponent(
                            y.B,
                            (0, m.Wq)(
                              [],
                              "Failed to add widget. Please try again.",
                              "Update",
                            ),
                          ));
                      },
                    ));
                } else
                  this.snackBar.openFromComponent(y.B, {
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
                  i = {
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
                  this._backendService.delete(i).subscribe(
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
                    (s = (0, m.QM)(this.viewMap.view.body, e.fieldviews_id)),
                  s)
                ) {
                  const i = this.commonService.getUserCredentials();
                  this._backendService
                    .updateAPI({
                      orgs_id: i.orgId,
                      users_id: i.userId,
                      roles_id: i.roleId,
                      data: [
                        { _id: this.viewMap._id, view: this.viewMap.view },
                      ],
                      action: 1,
                      collection: "viewmaps",
                    })
                    .subscribe(
                      (g) => {
                        this.updateDashboard(e);
                      },
                      (g) => {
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
                this.widgetCardFields.forEach((g) => {
                  (g.value.forEach((p) => {
                    this._backendService.stopOnePeriodicCall(p);
                  }),
                    g.value !== e.value &&
                      (Array.isArray(g.value)
                        ? g.value.forEach((p) => {
                            p && s.push(p);
                          })
                        : g.value && s.push(g.value)));
                });
                let i = {};
                ((i[this.canvasKeys[0]] = s),
                  console.log("Widgets Deleting", i, s),
                  (i._id = this.resourceId));
                const a = this.commonService.getUserCredentials(),
                  o = {
                    orgs_id: a.orgId,
                    users_id: a.userId,
                    roles_id: a.roleId,
                    data: [i],
                    collection: "dashboards",
                    viewMapId: this.dashBoardViewMap._id,
                    action: 1,
                  };
                ((this.widgetsViewMapPerCard = {}),
                  this._backendService.updateAPI(o).subscribe(
                    (g) => {
                      this.widgetCardFields = this.widgetCardFields.filter(
                        (n) => n._id != e._id,
                      );
                      let p = [];
                      (this.allFields.forEach((n) => {
                        "widgets" != n.dbConfig.source && p.push(n);
                      }),
                        0 == this.widgetCardFields.length &&
                          this.bodyContainer &&
                          ((this.isBodyLoading = !1),
                          clearTimeout(this.timeOutId)),
                        (this.dashBoardViewMap = structuredClone(this.viewMap)),
                        console.log(
                          "Widget Card Fields Deleted a widget",
                          this.widgetCardFields,
                          this.allFields,
                          structuredClone(this.dashBoardViewMap),
                          this.nameField,
                        ),
                        Object.keys(this.dashBoardViewMap.view.header).forEach(
                          (n) => {
                            let c = this.dashBoardViewMap.view.header[n];
                            "name" == c.key &&
                              ((c.fValue = this.dashBoardViewMap.name),
                              (this.dashBoardViewMap.view.header[n].fValue =
                                c.fValue),
                              (i = {
                                ...i,
                                name: c.fValue,
                                toggleEditMode:
                                  this.commonService.getEditModeToggle(),
                              }));
                          },
                        ),
                        (0, m.pV)(
                          this.dashBoardViewMap.view.header,
                          S.fo,
                          i,
                          0,
                          0,
                          0,
                          { name: this.collection, id: this.collectionId },
                          this.dashBoardViewMap.view.body,
                          4,
                          this.commonService,
                        ),
                        (0, m.BD)(
                          this.dashBoardViewMap.view.body,
                          p,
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
                        console.log(
                          "Deleted a widget",
                          structuredClone(this.dashBoardViewMap),
                        ));
                      let l = this.commonService.getEditModeToggle();
                      for (const n in this.dashBoardViewMap?.view?.header) {
                        if (
                          ("toggleEditMode" ===
                            this.dashBoardViewMap?.view?.header[n].key &&
                            (this.dashBoardViewMap?.view?.header &&
                              (this.dashBoardViewMap.view.header[n].fValue = l),
                            (this.toggleButtonElement =
                              this.dashBoardViewMap?.view?.header[n])),
                          "addWidget" ===
                            this.dashBoardViewMap?.view?.header[n].key)
                        ) {
                          let c = this.dashBoardViewMap?.view?.header[n];
                          l
                            ? ((c.name = "Add"),
                              (c[1240].name = "Add"),
                              (c[1240].fIcon = "addIcon"),
                              (c[1240].cta = {
                                click: {
                                  type: 0,
                                  detail: { url: "addWidgetModal" },
                                },
                              }))
                            : ((c.name = "Full Screen"),
                              (c[1240].name = "Full Screen"),
                              (c[1240].fIcon = "fullscreenButton"),
                              (c[1240].cta = {
                                click: {
                                  detail: { url: "fullScreen" },
                                  type: 0,
                                },
                              }));
                        }
                        if (
                          "saveDashboard" ==
                          this.dashBoardViewMap?.view?.header[n].key
                        ) {
                          let c = this.dashBoardViewMap?.view?.header[n];
                          c[1240].isVisible = l;
                        }
                      }
                      this.showToaster(
                        { isSuccess: !0 },
                        "Widget removed successfully.",
                      );
                    },
                    (g) => {
                      this.showToaster(
                        { isError: !0 },
                        "Failed to remove widget. Please try again.",
                      );
                    },
                  ));
              }
              showToaster(e, s) {
                this.snackBar.openFromComponent(
                  y.B,
                  e.isSuccess
                    ? (0, m.Wq)([e], s)
                    : e.isError
                      ? (0, m.Wq)([], s)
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
                  ? (console.log("Calling the generic view dropdown"),
                    this.dialog
                      .open(B.e, { height: "10rem", width: "25rem", data: e })
                      .afterClosed()
                      .subscribe((a) => {
                        this.commonService.setDashboardChanged(!1);
                      }))
                  : this.isMagicModeEnabled ||
                    this.dialog.open(O.I, {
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
                    (i) => {
                      ((this.allViewmaps = i.result.viewmaps),
                        this.processViewmaps(i.result.viewmaps, "load"));
                    },
                    (i) => {
                      ((this.isBodyLoading = !1),
                        (this.isHeaderLoading = !1),
                        (this.isEmpty = !0),
                        this.setBodyLoaderFalse(),
                        (0, m.Vz)(i, this.router, this.snackBar));
                    },
                  ));
              }
              getWidgetDimensionsMap(e, s) {
                const i = {},
                  a = Object.values(e).find((o) => "canvas" === o.key);
                return (
                  !a ||
                    !a.childs ||
                    Object.entries(a.childs).forEach(([o, g]) => {
                      const w = s[g.viewMapId];
                      if (!w || !w.view?.body) return;
                      let l = V.k9;
                      const n = Object.values(w.view.body).find(
                        (c) => l[c.key],
                      );
                      n && (i[o] = { ...l[n.key] });
                    }),
                  i
                );
              }
              processViewmaps(e, s) {
                let i = [],
                  a = {};
                e.forEach((l) => {
                  if ((0, m.p)(l.resourceId)) {
                    this.widgetsViewMap[l._id] = l;
                    const [n, c] = (0, m.BT)(l.view, {}, [], [], [], {}, []);
                    i.push(...c);
                  } else {
                    const [n, c, r, f, u] = (0, m.BT)(
                      l.view,
                      {},
                      [],
                      [],
                      [],
                      {},
                      [],
                    );
                    ((this.getFieldViewIds = []),
                      (0, m.tk)(l.view.body, u[0], this.getFieldViewIds),
                      (a = n),
                      (a = { ...a, _id: 1 }),
                      (this.canvasKeys = u),
                      i.push(...c),
                      0 == this.widgetDataFetched.length && "add" != s
                        ? (this.dashBoardViewMap = structuredClone(l))
                        : (this.dashBoardViewMap.view.body = structuredClone(
                            l.view.body,
                          )),
                      (this.viewMap = structuredClone(l)));
                  }
                });
                const o =
                  this.commonService
                    .getNavbarFieldsData()
                    .find((l) => "dashboards" === l.key) || {};
                (e.find((l) => l.source === o?._id),
                  (this.layoutMapping = this.getWidgetDimensionsMap(
                    this.dashBoardViewMap.view.body,
                    structuredClone(this.widgetsViewMap),
                  )),
                  this.commonService.setLayoutMapping(this.layoutMapping));
                const p = this.commonService.getUserCredentials();
                i = i.filter((l) => "" != l);
                const w = {
                  orgs_id: p.orgId,
                  users_id: p.userId,
                  roles_id: p.roleId,
                  collection: this.collection,
                  fieldViews: i,
                  fields: { ...a, query: `_id eq '${this.resourceId}'` },
                };
                ((this.firstReadFieldViews = i),
                  (this.firstReadProjection = a),
                  this.mockFirstRead(w, s));
              }
              mockFirstRead(e, s) {
                this._backendService.readv4(e).subscribe(
                  (i) => {
                    (console.log("$graphicalRead ", i),
                      (this.allFields = i.result.fields),
                      (this.allFieldViews = i.result.fieldView),
                      (this.graphicData = i.result.data));
                    let a = i.result.data,
                      o = i.result.fields,
                      g = i.result.fieldView;
                    (this.getFieldViewIds.forEach((r) => {
                      let f = g.filter((u) => u._id == r)[0];
                      f && this.getWidgetDimensions.push(f?.view[1240]?.layout);
                    }),
                      (this.widgetFields = o.filter(
                        (r) => 109 == r.fType || r.fType == V.Pf.COUNT,
                      )));
                    let p = this.getCanvasChilds(
                        this.dashBoardViewMap.view.body,
                        this.canvasKeys[0],
                      ),
                      w = Object.keys(p || {});
                    ((this.widgetCardFields = o.filter(
                      (r) => 15 == r.fType && w.includes(r._id),
                    )),
                      (this.canvasChildsCount = this.widgetCardFields.length),
                      (this.isEmpty = !1),
                      0 == w.length && (this.widgetCardFields = []),
                      w.forEach((r) => {
                        Object.keys(this.widgetsViewMap).forEach((u) => {
                          this.widgetsViewMap[u]._id == p[r].viewMapId &&
                            (this.widgetsViewMapPerCard[r] = structuredClone(
                              this.widgetsViewMap[u],
                            ));
                        });
                      }));
                    let l = [];
                    (o.forEach((r) => {
                      "widgets" != r.dbConfig.source && l.push(r);
                    }),
                      Object.keys(this.dashBoardViewMap.view.header).forEach(
                        (r) => {
                          "name" === this.dashBoardViewMap.view.header[r].key &&
                            ((this.nameField =
                              this.dashBoardViewMap.view.header[r]),
                            null != this.nameField &&
                              !this.isMagicModeEnabled &&
                              this.setBreadCrumb(
                                { name: this.nameField.fValue },
                                "graphical",
                                this.activatedRoute.snapshot.queryParams,
                              ));
                        },
                      ),
                      (0, m.BD)(
                        this.dashBoardViewMap.view.body,
                        l,
                        g,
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
                    let n = Object.keys(this.widgetsViewMapPerCard),
                      c = [];
                    if (
                      (o.forEach((r) => {
                        "widgets" == r.dbConfig.source && c.push(r);
                      }),
                      n.forEach((r, f) => {
                        const u = this.widgetCardFields.find(
                          (F) => F._id === r,
                        );
                        if (!u) return;
                        let b = u.value,
                          re = a[this.canvasKeys[0]].filter(
                            (F) => F._id == b,
                          )[0];
                        const D = this.commonService.getWidgetInformation();
                        this.widgetDataPerId[r] = {
                          ...(D ? D[r] : {}),
                          ...re,
                          fieldViews: g,
                        };
                      }),
                      this.commonService.setWidgetInformation(
                        this.widgetDataPerId,
                      ),
                      this.commonService.setFieldviewsData(structuredClone(g)),
                      !this.headerLoadedOnce)
                    ) {
                      ((0, m.pV)(
                        this.dashBoardViewMap.view.header,
                        S.fo,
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
                      let r = this.commonService.getEditModeToggle();
                      for (const f in this.dashBoardViewMap?.view?.header) {
                        if (
                          ("toggleEditMode" ===
                            this.dashBoardViewMap?.view?.header[f].key &&
                            (this.dashBoardViewMap?.view?.header &&
                              (this.dashBoardViewMap.view.header[f].fValue = r),
                            (this.toggleButtonElement =
                              this.dashBoardViewMap?.view?.header[f])),
                          "addWidget" ===
                            this.dashBoardViewMap?.view?.header[f].key)
                        ) {
                          let u = this.dashBoardViewMap?.view?.header[f];
                          r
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
                                click: {
                                  detail: { url: "fullScreen" },
                                  type: 0,
                                },
                              }));
                        }
                        if (
                          "saveDashboard" ==
                          this.dashBoardViewMap?.view?.header[f].key
                        ) {
                          let u = this.dashBoardViewMap?.view?.header[f];
                          u[1240].isVisible = r;
                        }
                      }
                    }
                    (0 == this.widgetCardFields.length &&
                      this.bodyContainer &&
                      ((this.isBodyLoading = !1), clearTimeout(this.timeOutId)),
                      this.commonService.setWidgetPolicies(
                        this.widgetsViewMapPerCard,
                      ));
                  },
                  (i) => {
                    ((this.isBodyLoading = !1),
                      (this.isHeaderLoading = !1),
                      this.setBodyLoaderFalse(),
                      (this.isEmpty = !0),
                      clearTimeout(this.timeOutId));
                  },
                );
              }
              mockSecondRead(e) {
                this.widgetCardFields.forEach((s) => {
                  let i = this.widgetsViewMapPerCard[s._id];
                  if (i) {
                    const [a, o, g, p, w] = (0, m.BT)(i.view, {}, []);
                    let l = Object.keys(a);
                    this.widgetFields.forEach((n) => {
                      if (
                        !l.includes(n.key) ||
                        this.widgetDataFetched.includes(s._id)
                      )
                        this.widgetData[s._id] &&
                          (0, m.DG)(i.view.body, n.key, this.widgetData[s._id]);
                      else {
                        let c = s.value,
                          r = [];
                        this.canvasKeys.forEach((u) => {
                          (e[u].forEach((b) => {
                            (console.log(
                              "Projection for $canvasjet ",
                              b._id,
                              c,
                              n,
                            ),
                              b._id == c &&
                                ((b.widgetCardId = s._id),
                                109 == n.fType
                                  ? (b.widgetField = n)
                                  : n.fType == V.Pf.COUNT &&
                                    (b.widgetPaginatorField = n)));
                          }),
                            this.commonService.setWidgetInformation(e[u]),
                            (r = e[u].filter((b) => b._id == c)));
                        });
                      }
                    });
                  }
                });
              }
              getCanvasChilds(e, s) {
                if (void 0 !== e)
                  for (let i in e) {
                    if (
                      e[i].key == s &&
                      !(0, m.p)(e[i].childs) &&
                      void 0 !== e[i].childs
                    )
                      return e[i].childs;
                    !(0, m.p)(e[i].childs) &&
                      void 0 !== e[i].childs &&
                      this.getCanvasChilds(e[i].childs, s);
                  }
              }
              setBreadCrumb(e, s, i, a) {
                const o = { name: e.name, url: s, params: i };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  (0, m.kT)(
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
                  const g = this.breadcrumb[this.breadcrumb.length - 1];
                  (console.log(
                    "Main component.ts common setBreadCrumb ",
                    this.breadcrumb,
                    " last breadcrumb ",
                    g,
                  ),
                    (!this.breadcrumb.length || o.url != g.url) &&
                      (console.log(
                        "Main component.ts common condition satisfied",
                      ),
                      this.breadcrumb.push(o)));
                }
                this.commonService.setBreadcrumb(this.breadcrumb, a);
              }
              loaderFallBackCondition() {
                this.timeOutId = setTimeout(() => {
                  this.isBodyLoading &&
                    (this.snackBar.openFromComponent(y.B, {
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
                    this.setBodyLoaderFalse());
                }, V.Fb);
              }
              setBodyLoaderFalse() {
                ((this.isBodyLoading = !1),
                  this.bodyContainer &&
                    ((this.bodyContainer.nativeElement.style.opacity = "0"),
                    (this.bodyContainer.nativeElement.style.display = "block"),
                    setTimeout(() => {
                      ((this.bodyContainer.nativeElement.style.transition =
                        "opacity 0.3s ease-in-out"),
                        (this.bodyContainer.nativeElement.style.opacity = "1"));
                    }, 10)));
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
                return new (s || d)(
                  t.Y36(T.v),
                  t.Y36(W.v),
                  t.Y36(C.gz),
                  t.Y36(x.uw),
                  t.Y36(_.ux),
                  t.Y36(C.F0),
                );
              });
              static #i = (this.ɵcmp = t.Xpm({
                type: d,
                selectors: [["app-graphical-view-component"]],
                viewQuery: function (s, i) {
                  if ((1 & s && t.Gf(H, 5), 2 & s)) {
                    let a;
                    t.iGM((a = t.CRH())) && (i.bodyContainer = a.first);
                  }
                },
                hostBindings: function (s, i) {
                  1 & s &&
                    t.NdJ(
                      "beforeunload",
                      function (o) {
                        return i.preventReload(o);
                      },
                      !1,
                      t.Jf7,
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
                template: function (s, i) {
                  (1 & s &&
                    (t.TgZ(0, "div", 0),
                    t.YNc(1, q, 3, 24, "div", 1),
                    t.YNc(2, $, 3, 3, "div", 2),
                    t.YNc(3, ee, 3, 2, "div", 3),
                    t.YNc(4, ie, 1, 1, "mat-icon", 4),
                    t.YNc(5, te, 2, 0, "div", 5),
                    t.qZA()),
                    2 & s &&
                      (t.xp6(1),
                      t.Q6J("ngIf", i.isFullScreen),
                      t.xp6(1),
                      t.Q6J(
                        "ngIf",
                        !i.isHeaderLoading &&
                          !i.isMagicModeEnabled &&
                          !i.isFullScreen,
                      ),
                      t.xp6(1),
                      t.Q6J(
                        "ngIf",
                        0 !=
                          (null == i.widgetCardFields
                            ? null
                            : i.widgetCardFields.length),
                      ),
                      t.xp6(1),
                      t.Q6J(
                        "ngIf",
                        (0 ==
                          (null == i.widgetCardFields
                            ? null
                            : i.widgetCardFields.length) &&
                          !i.isBodyLoading) ||
                          i.isEmpty,
                      ),
                      t.xp6(1),
                      t.Q6J("ngIf", i.isHeaderLoading || i.isBodyLoading)));
                },
                dependencies: [M.mk, M.O5, G.q, R.K, K.r, A.p, U.L, z.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.graphicalViewComponent[_ngcontent-%COMP%]{height:100%;display:block;position:relative}.graphicalViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:94px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1;background-color:var(--global-header-background)}.graphicalViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 94px);display:none;overflow-x:hidden}.graphicalViewComponent[_ngcontent-%COMP%]   .fullScreenBody[_ngcontent-%COMP%]{height:calc(100% - 4rem)}.graphicalViewComponent[_ngcontent-%COMP%]   .fullScreenHeader[_ngcontent-%COMP%]{display:flex;justify-content:space-between;padding-inline:1.5rem;align-items:center;height:4rem;box-shadow:0 2px 4px #00000040;z-index:1;position:relative}.overlayContainer[_ngcontent-%COMP%]{position:absolute;top:0;left:0;width:100%;height:100%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:50%;left:50%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:var(--global-loader-spinner-color);position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}',
                ],
              }));
            }
            return d;
          })(),
        },
      ];
      let ae = (() => {
        class d {
          static #e = (this.ɵfac = function (s) {
            return new (s || d)();
          });
          static #i = (this.ɵmod = t.oAB({ type: d }));
          static #t = (this.ɵinj = t.cJS({
            imports: [C.Bz.forChild(se), C.Bz],
          }));
        }
        return d;
      })();
      var oe = h(5533),
        de = h(9237);
      let ne = (() => {
        class d {
          static #e = (this.ɵfac = function (s) {
            return new (s || d)();
          });
          static #i = (this.ɵmod = t.oAB({ type: d }));
          static #t = (this.ɵinj = t.cJS({ imports: [M.ez, oe.h, de.q, ae] }));
        }
        return d;
      })();
    },
  },
]);
