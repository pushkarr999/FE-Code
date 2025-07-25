"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [907],
  {
    907: (ce, I, c) => {
      (c.r(I), c.d(I, { GraphicalViewModule: () => le }));
      var V = c(6814),
        C = c(1896),
        h = c(8612),
        T = c(8645),
        O = c(2181),
        W = c(8937),
        y = c(5500),
        M = c(6970),
        S = c(5918),
        E = c(2966),
        i = c(5879),
        x = c(4658),
        _ = c(7462),
        G = c(7700),
        R = c(2939),
        K = c(796),
        A = c(5209),
        H = c(9206),
        U = c(417),
        z = c(5013),
        J = c(617);
      const Z = ["bodyGraphicalView"],
        j = function () {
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
        k = function (o, w, e) {
          return { name: o, fValue: w, 1240: e };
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
        N = function () {
          return { isEditable: !0 };
        },
        Y = function () {
          return {
            color: "#326EE9 !important",
            fill: "#326EE9 !important",
            stroke: "#326EE9 !important",
          };
        },
        q = function (o) {
          return {
            isVisible: !0,
            valRepresentation: 2,
            fIcon: "exitfullscreen",
            theme: o,
          };
        },
        $ = function (o, w) {
          return { name: "Exit Full Screen", edit: o, 1240: w };
        };
      function X(o, w) {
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
                k,
                e.graphicData.name,
                e.graphicData.name,
                i.VKq(4, D, i.DdM(3, j)),
              ),
            )(
              "item",
              i.kEZ(
                13,
                k,
                e.graphicData.name,
                e.graphicData.name,
                i.VKq(11, D, i.DdM(10, Q)),
              ),
            ),
            i.xp6(1),
            i.Q6J(
              "element",
              i.WLB(21, $, i.DdM(17, N), i.VKq(19, q, i.DdM(18, Y))),
            ));
        }
      }
      function ee(o, w) {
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
      function ie(o, w) {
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
      function te(o, w) {
        if (
          (1 & o &&
            (i.TgZ(0, "div", 12, 13),
            i.YNc(2, ie, 1, 7, "app-ui-builder", 14),
            i.qZA()),
          2 & o)
        ) {
          const e = i.oxw();
          (i.Q6J("ngClass", e.isFullScreen ? "fullScreenBody" : ""),
            i.xp6(2),
            i.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view));
        }
      }
      function se(o, w) {
        (1 & o && i._UZ(0, "mat-icon", 16),
          2 & o && i.Q6J("svgIcon", "noData"));
      }
      function ae(o, w) {
        1 & o && (i.TgZ(0, "div", 17), i._UZ(1, "div", 18), i.qZA());
      }
      const oe = [
        {
          path: "",
          component: (() => {
            class o {
              constructor(e, s, t, a, d, u) {
                ((this.commonService = e),
                  (this._backendService = s),
                  (this.activatedRoute = t),
                  (this.dialog = a),
                  (this.snackBar = d),
                  (this.router = u),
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
                  (this.viewMapListener = new T.x()),
                  (this.isEmpty = !1),
                  (this.nameField = null),
                  (this.preventReload = (l) => {
                    this.commonService.getDashboardChanged() &&
                      (console.log("Calling the generic view dropdown"),
                      this.dialog
                        .open(S.e, { height: "10rem", width: "25rem" })
                        .afterClosed()
                        .subscribe((r) => {
                          this.commonService.setDashboardChanged(!1);
                        }),
                      (l.returnValue = "Unsaved Changes on Page"));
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
                            (0, h.p)(s.resourceId) ||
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
                    !(0, h.p)(this.toggleButtonElement.fValue) &&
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
                  const d = this.dashBoardViewMap.view.header[a];
                  ("addWidget" == d.key &&
                    (e.fValue
                      ? (console.log(
                          "Setting the name and field for header fullscreen",
                          structuredClone(d),
                          structuredClone(e),
                        ),
                        (d.name = "Add"),
                        (d[1240].name = "Add"),
                        (d[1240].fIcon = "addIcon"),
                        (d[1240].cta = {
                          click: { type: 0, detail: { url: "addWidgetModal" } },
                        }))
                      : (console.log(
                          "Setting the name and field for header fullscreen",
                          structuredClone(d),
                          structuredClone(e),
                        ),
                        (d.name = "Full Screen"),
                        (d[1240].name = "Full Screen"),
                        (d[1240].fIcon = "fullscreenButton"),
                        (d[1240].cta = {
                          click: { detail: { url: "fullScreen" }, type: 0 },
                        }))),
                    "saveDashboard" == d.key && (d[1240].isVisible = e.fValue),
                    console.log("this is the field noww", s, d));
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
                        let d = (0, h.wI)(a.data);
                        (this.commonService.resetDashboardFieldviews(),
                          this.commonService.setDashboardChanged(!1),
                          d.success
                            ? (this.snackBar.openFromComponent(
                                y.B,
                                (0, h.Wq)(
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
                                (0, h.Wq)(
                                  [],
                                  a.data[d.failedIndex || 0].message,
                                  "Update",
                                ),
                              )));
                      },
                      (a) => {
                        (this.commonService.setMagicModeLoaderListener(!1),
                          this.snackBar.openFromComponent(
                            y.B,
                            (0, h.Wq)(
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
                    (s = (0, h.QM)(this.viewMap.view.body, e.fieldviews_id)),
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
                      (u) => {
                        this.updateDashboard(e);
                      },
                      (u) => {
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
                this.widgetCardFields.forEach((u) => {
                  (u.value.forEach((l) => {
                    this._backendService.stopOnePeriodicCall(l);
                  }),
                    u.value !== e.value &&
                      (Array.isArray(u.value)
                        ? u.value.forEach((l) => {
                            l && s.push(l);
                          })
                        : u.value && s.push(u.value)));
                });
                let t = {};
                ((t[this.canvasKeys[0]] = s),
                  console.log("Widgets Deleting", t, s),
                  (t._id = this.resourceId));
                const a = this.commonService.getUserCredentials(),
                  d = {
                    orgs_id: a.orgId,
                    users_id: a.userId,
                    roles_id: a.roleId,
                    data: [t],
                    collection: "dashboards",
                    viewMapId: this.dashBoardViewMap._id,
                    action: 1,
                  };
                ((this.widgetsViewMapPerCard = {}),
                  this._backendService.updateAPI(d).subscribe(
                    (u) => {
                      this.widgetCardFields = this.widgetCardFields.filter(
                        (r) => r._id != e._id,
                      );
                      let l = [];
                      (this.allFields.forEach((r) => {
                        "widgets" != r.dbConfig.source && l.push(r);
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
                          (r) => {
                            let g = this.dashBoardViewMap.view.header[r];
                            "name" == g.key &&
                              ((g.fValue = this.dashBoardViewMap.name),
                              (this.dashBoardViewMap.view.header[r].fValue =
                                g.fValue),
                              (t = {
                                ...t,
                                name: g.fValue,
                                toggleEditMode:
                                  this.commonService.getEditModeToggle(),
                              }));
                          },
                        ),
                        (0, h.pV)(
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
                        (0, h.BD)(
                          this.dashBoardViewMap.view.body,
                          l,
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
                      let p = this.commonService.getEditModeToggle();
                      for (const r in this.dashBoardViewMap?.view?.header) {
                        if (
                          ("toggleEditMode" ===
                            this.dashBoardViewMap?.view?.header[r].key &&
                            (this.dashBoardViewMap?.view?.header &&
                              (this.dashBoardViewMap.view.header[r].fValue = p),
                            (this.toggleButtonElement =
                              this.dashBoardViewMap?.view?.header[r])),
                          "addWidget" ===
                            this.dashBoardViewMap?.view?.header[r].key)
                        ) {
                          let g = this.dashBoardViewMap?.view?.header[r];
                          p
                            ? ((g.name = "Add"),
                              (g[1240].name = "Add"),
                              (g[1240].fIcon = "addIcon"),
                              (g[1240].cta = {
                                click: {
                                  type: 0,
                                  detail: { url: "addWidgetModal" },
                                },
                              }))
                            : ((g.name = "Full Screen"),
                              (g[1240].name = "Full Screen"),
                              (g[1240].fIcon = "fullscreenButton"),
                              (g[1240].cta = {
                                click: {
                                  detail: { url: "fullScreen" },
                                  type: 0,
                                },
                              }));
                        }
                        if (
                          "saveDashboard" ==
                          this.dashBoardViewMap?.view?.header[r].key
                        ) {
                          let g = this.dashBoardViewMap?.view?.header[r];
                          g[1240].isVisible = p;
                        }
                      }
                      this.showToaster(
                        { isSuccess: !0 },
                        "Widget removed successfully.",
                      );
                    },
                    (u) => {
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
                    ? (0, h.Wq)([e], s)
                    : e.isError
                      ? (0, h.Wq)([], s)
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
                      .open(S.e, { height: "10rem", width: "25rem", data: e })
                      .afterClosed()
                      .subscribe((a) => {
                        this.commonService.setDashboardChanged(!1);
                      }))
                  : this.isMagicModeEnabled ||
                    this.dialog.open(W.I, {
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
                      ((this.isBodyLoading = !1),
                        (this.isHeaderLoading = !1),
                        (this.isEmpty = !0),
                        this.setBodyLoaderFalse(),
                        (0, h.Vz)(t, this.router, this.snackBar));
                    },
                  ));
              }
              processViewmaps(e, s) {
                let t = [],
                  a = {};
                e.forEach((l) => {
                  if ((0, h.p)(l.resourceId)) {
                    this.widgetsViewMap[l._id] = l;
                    const [v, p] = (0, h.BT)(l.view, {}, [], [], [], {}, []);
                    t.push(...p);
                  } else {
                    const [v, p, r, g, n] = (0, h.BT)(
                      l.view,
                      {},
                      [],
                      [],
                      [],
                      {},
                      [],
                    );
                    ((this.getFieldViewIds = []),
                      (0, h.tk)(l.view.body, n[0], this.getFieldViewIds),
                      (a = v),
                      (a = { ...a, _id: 1 }),
                      (this.canvasKeys = n),
                      t.push(...p),
                      console.log("These are the canvas keys", n),
                      0 == this.widgetDataFetched.length && "add" != s
                        ? (this.dashBoardViewMap = structuredClone(l))
                        : (this.dashBoardViewMap.view.body = structuredClone(
                            l.view.body,
                          )),
                      (this.viewMap = structuredClone(l)));
                  }
                });
                const d = this.commonService.getUserCredentials();
                t = t.filter((l) => "" != l);
                const u = {
                  orgs_id: d.orgId,
                  users_id: d.userId,
                  roles_id: d.roleId,
                  collection: this.collection,
                  fieldViews: t,
                  fields: { ...a, query: `_id eq '${this.resourceId}'` },
                };
                ((this.firstReadFieldViews = t),
                  (this.firstReadProjection = a),
                  this.mockFirstRead(u, s));
              }
              mockFirstRead(e, s) {
                this._backendService.readv4(e).subscribe(
                  (t) => {
                    (console.log("$graphicalRead ", t),
                      (this.allFields = t.result.fields),
                      (this.allFieldViews = t.result.fieldView),
                      (this.graphicData = t.result.data));
                    let a = t.result.data,
                      d = t.result.fields,
                      u = t.result.fieldView;
                    (this.getFieldViewIds.forEach((n) => {
                      let f = u.filter((m) => m._id == n)[0];
                      f && this.getWidgetDimensions.push(f?.view[1240]?.layout);
                    }),
                      (this.widgetFields = d.filter(
                        (n) => 109 == n.fType || n.fType == M.Pf.COUNT,
                      )));
                    let l = this.getCanvasChilds(
                        this.dashBoardViewMap.view.body,
                        this.canvasKeys[0],
                      ),
                      v = Object.keys(l || {});
                    ((this.widgetCardFields = d.filter(
                      (n) => 15 == n.fType && v.includes(n._id),
                    )),
                      (this.canvasChildsCount = this.widgetCardFields.length),
                      (this.isEmpty = !1),
                      0 == v.length && (this.widgetCardFields = []),
                      v.forEach((n) => {
                        Object.keys(this.widgetsViewMap).forEach((m) => {
                          this.widgetsViewMap[m]._id == l[n].viewMapId &&
                            (this.widgetsViewMapPerCard[n] = structuredClone(
                              this.widgetsViewMap[m],
                            ));
                        });
                      }));
                    let p = [];
                    (d.forEach((n) => {
                      "widgets" != n.dbConfig.source && p.push(n);
                    }),
                      Object.keys(this.dashBoardViewMap.view.header).forEach(
                        (n) => {
                          (console.log(
                            "Graphical component.ts dashboardViewMap ",
                            this.dashBoardViewMap.view.header,
                            " headerKey ",
                            this.dashBoardViewMap.view.header[n],
                          ),
                            "name" ===
                              this.dashBoardViewMap.view.header[n].key &&
                              ((this.nameField =
                                this.dashBoardViewMap.view.header[n]),
                              null != this.nameField &&
                                !this.isMagicModeEnabled &&
                                this.setBreadCrumb(
                                  { name: this.nameField.fValue },
                                  "graphical",
                                  this.activatedRoute.snapshot.queryParams,
                                )));
                        },
                      ),
                      (0, h.BD)(
                        this.dashBoardViewMap.view.body,
                        p,
                        u,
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
                    let r = Object.keys(this.widgetsViewMapPerCard),
                      g = [];
                    if (
                      (d.forEach((n) => {
                        "widgets" == n.dbConfig.source && g.push(n);
                      }),
                      r.forEach((n, f) => {
                        let b = this.widgetCardFields.filter(
                            (B) => B._id == n,
                          )[0].value,
                          P = this.widgetsViewMapPerCard[n],
                          F = a[this.canvasKeys[0]].filter(
                            (B) => B._id == b,
                          )[0];
                        const L = this.commonService.getWidgetInformation();
                        ((this.widgetDataPerId[n] = {
                          ...(L ? L[n] : {}),
                          ...F,
                          fieldViews: u,
                        }),
                          console.log(
                            "widgetDatawidgetData ",
                            this.widgetDataPerId[n],
                          ),
                          this.commonService.setWidgetInformation(
                            this.widgetDataPerId,
                          ),
                          (0, h.BD)(
                            P.view.header,
                            structuredClone(g),
                            structuredClone(u),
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
                          (0, h.BD)(
                            P.view.body,
                            g,
                            u,
                            F,
                            0,
                            0,
                            0,
                            this.commonService,
                          ));
                      }),
                      !this.headerLoadedOnce)
                    ) {
                      ((0, h.pV)(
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
                      let n = this.commonService.getEditModeToggle();
                      for (const f in this.dashBoardViewMap?.view?.header) {
                        if (
                          ("toggleEditMode" ===
                            this.dashBoardViewMap?.view?.header[f].key &&
                            (this.dashBoardViewMap?.view?.header &&
                              (this.dashBoardViewMap.view.header[f].fValue = n),
                            (this.toggleButtonElement =
                              this.dashBoardViewMap?.view?.header[f])),
                          "addWidget" ===
                            this.dashBoardViewMap?.view?.header[f].key)
                        ) {
                          let m = this.dashBoardViewMap?.view?.header[f];
                          n
                            ? ((m.name = "Add"),
                              (m[1240].name = "Add"),
                              (m[1240].fIcon = "addIcon"),
                              (m[1240].cta = {
                                click: {
                                  type: 0,
                                  detail: { url: "addWidgetModal" },
                                },
                              }))
                            : ((m.name = "Full Screen"),
                              (m[1240].name = "Full Screen"),
                              (m[1240].fIcon = "fullscreenButton"),
                              (m[1240].cta = {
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
                          let m = this.dashBoardViewMap?.view?.header[f];
                          m[1240].isVisible = n;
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
                  (t) => {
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
                  let t = this.widgetsViewMapPerCard[s._id];
                  if (t) {
                    const [a, d, u, l, v] = (0, h.BT)(t.view, {}, []);
                    let p = Object.keys(a);
                    this.widgetFields.forEach((r) => {
                      if (
                        !p.includes(r.key) ||
                        this.widgetDataFetched.includes(s._id)
                      )
                        this.widgetData[s._id] &&
                          (0, h.DG)(t.view.body, r.key, this.widgetData[s._id]);
                      else {
                        let g = s.value,
                          n = [];
                        this.canvasKeys.forEach((m) => {
                          (e[m].forEach((b) => {
                            (console.log(
                              "Projection for $canvasjet ",
                              b._id,
                              g,
                              r,
                            ),
                              b._id == g &&
                                ((b.widgetCardId = s._id),
                                109 == r.fType
                                  ? (b.widgetField = r)
                                  : r.fType == M.Pf.COUNT &&
                                    (b.widgetPaginatorField = r)));
                          }),
                            this.commonService.setWidgetInformation(e[m]),
                            (n = e[m].filter((b) => b._id == g)));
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
                      !(0, h.p)(e[t].childs) &&
                      void 0 !== e[t].childs
                    )
                      return e[t].childs;
                    !(0, h.p)(e[t].childs) &&
                      void 0 !== e[t].childs &&
                      this.getCanvasChilds(e[t].childs, s);
                  }
              }
              setBreadCrumb(e, s, t, a) {
                const d = { name: e.name, url: s, params: t };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  (0, h.kT)(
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
                  const u = this.breadcrumb[this.breadcrumb.length - 1];
                  (console.log(
                    "Main component.ts common setBreadCrumb ",
                    this.breadcrumb,
                    " last breadcrumb ",
                    u,
                  ),
                    (!this.breadcrumb.length || d.url != u.url) &&
                      (console.log(
                        "Main component.ts common condition satisfied",
                      ),
                      this.breadcrumb.push(d)));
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
                }, M.Fb);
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
                return new (s || o)(
                  i.Y36(x.v),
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
                      function (d) {
                        return t.preventReload(d);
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
                    i.YNc(1, X, 3, 24, "div", 1),
                    i.YNc(2, ee, 3, 3, "div", 2),
                    i.YNc(3, te, 3, 2, "div", 3),
                    i.YNc(4, se, 1, 1, "mat-icon", 4),
                    i.YNc(5, ae, 2, 0, "div", 5),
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
                dependencies: [V.mk, V.O5, K.q, A.K, H.r, U.p, z.L, J.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.graphicalViewComponent[_ngcontent-%COMP%]{height:100%;display:block;position:relative}.graphicalViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:94px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1;background-color:var(--global-header-background)}.graphicalViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 94px);display:none;overflow-x:hidden}.graphicalViewComponent[_ngcontent-%COMP%]   .fullScreenBody[_ngcontent-%COMP%]{height:calc(100% - 4rem)}.graphicalViewComponent[_ngcontent-%COMP%]   .fullScreenHeader[_ngcontent-%COMP%]{display:flex;justify-content:space-between;padding-inline:1.5rem;align-items:center;height:4rem;box-shadow:0 2px 4px #00000040;z-index:1;position:relative}.overlayContainer[_ngcontent-%COMP%]{position:absolute;top:0;left:0;width:100%;height:100%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:50%;left:50%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:var(--global-loader-spinner-color);position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}',
                ],
              }));
            }
            return o;
          })(),
        },
      ];
      let de = (() => {
        class o {
          static #e = (this.ɵfac = function (s) {
            return new (s || o)();
          });
          static #i = (this.ɵmod = i.oAB({ type: o }));
          static #t = (this.ɵinj = i.cJS({
            imports: [C.Bz.forChild(oe), C.Bz],
          }));
        }
        return o;
      })();
      var ne = c(5533),
        re = c(9237);
      let le = (() => {
        class o {
          static #e = (this.ɵfac = function (s) {
            return new (s || o)();
          });
          static #i = (this.ɵmod = i.oAB({ type: o }));
          static #t = (this.ɵinj = i.cJS({ imports: [V.ez, ne.h, re.q, de] }));
        }
        return o;
      })();
    },
  },
]);
