"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [907],
  {
    907: (A, M, l) => {
      l.r(M), l.d(M, { GraphicalViewModule: () => j });
      var F = l(6814),
        C = l(1896),
        n = l(8612),
        B = l(8645),
        P = l(8937),
        y = l(5500),
        s = l(5879),
        D = l(4658),
        _ = l(7462),
        S = l(7700),
        L = l(2939),
        O = l(796),
        k = l(5013),
        W = l(617);
      function E(a, f) {
        if ((1 & a && s._UZ(0, "app-ui-builder", 8), 2 & a)) {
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
      function x(a, f) {
        if (
          (1 & a &&
            (s.TgZ(0, "div", 5),
            s._UZ(1, "app-breadcrumb", 6),
            s.YNc(2, E, 1, 5, "app-ui-builder", 7),
            s.qZA()),
          2 & a)
        ) {
          const e = s.oxw();
          s.xp6(2),
            s.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view);
        }
      }
      function T(a, f) {
        if ((1 & a && s._UZ(0, "app-ui-builder", 11), 2 & a)) {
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
      function R(a, f) {
        if (
          (1 & a &&
            (s.TgZ(0, "div", 9),
            s.YNc(1, T, 1, 5, "app-ui-builder", 10),
            s.qZA()),
          2 & a)
        ) {
          const e = s.oxw();
          s.xp6(1),
            s.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view);
        }
      }
      function K(a, f) {
        1 & a && s._UZ(0, "mat-icon", 12), 2 & a && s.Q6J("svgIcon", "noData");
      }
      function G(a, f) {
        1 & a && (s.TgZ(0, "div", 13), s._UZ(1, "div", 14), s.qZA());
      }
      const U = [
        {
          path: "",
          component: (() => {
            class a {
              constructor(e, i, t, r, c, o) {
                (this.commonService = e),
                  (this._backendService = i),
                  (this.activatedRoute = t),
                  (this.dialog = r),
                  (this.snackBar = c),
                  (this.router = o),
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
                  (this.viewMapListener = new B.x()),
                  (this.isEmpty = !1),
                  (this.nameField = null);
              }
              ngOnInit() {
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
                            (0, n.p)(i.resourceId) ||
                              (i.view.body = e.data.resourceViewMapView.body);
                          }),
                          this.allViewmaps.push(...e.data.widgetViewMaps),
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
                      this.deleteWidgetFieldView(e);
                    },
                    (r) => {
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
                    (r) => {
                      this.removeWidgetFromViewMap(e);
                    },
                    (r) => {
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
                        this.updateDashboard(e);
                      },
                      (o) => {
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
                this.widgetCardFields.forEach((o) => {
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
                      this.widgetCardFields = this.widgetCardFields.filter(
                        (g) => g._id != e._id,
                      );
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
                      );
                    },
                  );
              }
              showToaster(e, i) {
                this.snackBar.openFromComponent(
                  y.B,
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
                  this.dialog.open(P.I, {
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
                    const [h, g, v, u, d] = (0, n.BT)(
                      o.view,
                      {},
                      [],
                      [],
                      [],
                      {},
                      [],
                    );
                    (this.getFieldViewIds = []),
                      (0, n.tk)(o.view.body, d[0], this.getFieldViewIds),
                      (t = h),
                      (t = { ...t, _id: 1 }),
                      (this.canvasKeys = d),
                      i.push(...g),
                      console.log("These are the canvas keys", d),
                      0 == this.widgetDataFetched.length
                        ? (this.dashBoardViewMap = structuredClone(o))
                        : (this.dashBoardViewMap.view.body = structuredClone(
                            o.view.body,
                          )),
                      (this.viewMap = structuredClone(o));
                  }
                });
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
                  this.mockFirstRead(c);
              }
              mockFirstRead(e) {
                this._backendService.readv3(e).subscribe((i) => {
                  console.log("$graphicalRead"),
                    (this.allFields = i.result.fields),
                    (this.allFieldViews = i.result.fieldView),
                    (this.graphicData = i.result.data);
                  let t = i.result.data,
                    r = i.result.fields,
                    c = i.result.fieldView;
                  this.getFieldViewIds.forEach((d) => {
                    let w = c.filter((m) => m._id == d)[0];
                    w && this.getWidgetDimensions.push(w?.view[1240]?.layout);
                  }),
                    (this.widgetFields = r.filter((d) => 109 == d.fType)),
                    console.log("$graphicalRead");
                  let o = this.getCanvasChilds(
                      this.dashBoardViewMap.view.body,
                      this.canvasKeys[0],
                    ),
                    h = Object.keys(o || {});
                  (this.widgetCardFields = r.filter(
                    (d) => 15 == d.fType && h.includes(d._id),
                  )),
                    (this.canvasChildsCount = this.widgetCardFields.length),
                    (this.isEmpty = !1),
                    0 == h.length &&
                      ((this.widgetCardFields = []), (this.isBodyLoading = !1)),
                    console.log("$graphicalRead"),
                    h.forEach((d) => {
                      Object.keys(this.widgetsViewMap).forEach((m) => {
                        this.widgetsViewMap[m]._id == o[d].viewMapId &&
                          (this.widgetsViewMapPerCard[d] = structuredClone(
                            this.widgetsViewMap[m],
                          ));
                      });
                    });
                  let g = [];
                  r.forEach((d) => {
                    "widgets" != d.dbConfig.source && g.push(d);
                  }),
                    console.log("$graphicalRead"),
                    (0, n.BD)(this.dashBoardViewMap.view.header, g, c, t),
                    Object.keys(this.dashBoardViewMap.view.header).forEach(
                      (d) => {
                        console.log(
                          "Graphical component.ts dashboardViewMap ",
                          this.dashBoardViewMap.view.header,
                          " headerKey ",
                          this.dashBoardViewMap.view.header[d],
                        ),
                          "name" === this.dashBoardViewMap.view.header[d].key &&
                            ((this.nameField =
                              this.dashBoardViewMap.view.header[d]),
                            null != this.nameField &&
                              this.setBreadCrumb(
                                { name: this.nameField.fValue },
                                "graphical",
                                this.activatedRoute.snapshot.queryParams,
                              ));
                      },
                    ),
                    (0, n.BD)(this.dashBoardViewMap.view.body, g, c, t),
                    (this.isHeaderLoading = !1);
                  let v = Object.keys(this.widgetsViewMapPerCard),
                    u = [];
                  r.forEach((d) => {
                    "widgets" == d.dbConfig.source && u.push(d);
                  }),
                    console.log("$graphicalRead ", v),
                    v.forEach((d, w) => {
                      let b = this.widgetCardFields.filter((I) => I._id == d)[0]
                          .value,
                        p = this.widgetsViewMapPerCard[d],
                        V = t[this.canvasKeys[0]].filter((I) => I._id == b)[0];
                      (this.widgetDataPerId[d] = V),
                        console.log("$graphicalRead ", this.isBodyLoading),
                        (0, n.BD)(
                          p.view.header,
                          structuredClone(u),
                          structuredClone(c),
                          V,
                        ),
                        (0, n.BD)(p.view.body, u, c, V);
                    }),
                    this.commonService.setWidgetPolicies(
                      this.widgetsViewMapPerCard,
                    ),
                    this.mockSecondRead(t);
                });
              }
              mockSecondRead(e) {
                this.widgetCardFields.forEach((i) => {
                  let t = this.widgetsViewMapPerCard[i._id];
                  if (t) {
                    const [r, c, o, h, g] = (0, n.BT)(t.view, {}, []);
                    let v = Object.keys(r);
                    this.widgetFields.forEach((u) => {
                      if (
                        !v.includes(u.key) ||
                        this.widgetDataFetched.includes(i._id)
                      )
                        this.widgetData[i._id] &&
                          (0, n.DG)(t.view.body, u.key, this.widgetData[i._id]);
                      else {
                        let d = i.value,
                          w = [];
                        this.canvasKeys.forEach((b) => {
                          e[b].forEach((p) => {
                            p._id == d &&
                              ((p.widgetCardId = i._id), (p.widgetField = u));
                          }),
                            this.commonService.setWidgetInformation(e[b]),
                            (w = e[b].filter((p) => p._id == d));
                        }),
                          setTimeout(() => {
                            this.isBodyLoading = !1;
                          }, 5e3);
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
                      !(0, n.p)(e[t].childs) &&
                      void 0 !== e[t].childs
                    )
                      return e[t].childs;
                    !(0, n.p)(e[t].childs) &&
                      void 0 !== e[t].childs &&
                      this.getCanvasChilds(e[t].childs, i);
                  }
              }
              setBreadCrumb(e, i, t, r) {
                const c = { name: e.name, url: i, params: t };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  (0, n.kT)(
                    this.router.url,
                    this.breadcrumb[this.breadcrumb.length - 2],
                  ))
                )
                  (r = JSON.parse(sessionStorage.getItem("poppedItem")) || []),
                    r?.push(this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.breadcrumb = this.breadcrumb.splice(
                      0,
                      this.breadcrumb.length - 1,
                    ));
                else {
                  const o = this.breadcrumb[this.breadcrumb.length - 1];
                  console.log(
                    "Main component.ts common setBreadCrumb ",
                    this.breadcrumb,
                    " last breadcrumb ",
                    o,
                  ),
                    (!this.breadcrumb.length || c.url != o.url) &&
                      (console.log(
                        "Main component.ts common condition satisfied",
                      ),
                      this.breadcrumb.push(c));
                }
                this.commonService.setBreadcrumb(this.breadcrumb, r);
              }
              static #e = (this.ɵfac = function (i) {
                return new (i || a)(
                  s.Y36(D.v),
                  s.Y36(_.v),
                  s.Y36(C.gz),
                  s.Y36(S.uw),
                  s.Y36(L.ux),
                  s.Y36(C.F0),
                );
              });
              static #i = (this.ɵcmp = s.Xpm({
                type: a,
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
                    s.YNc(1, x, 3, 1, "div", 1),
                    s.YNc(2, R, 2, 1, "div", 2),
                    s.YNc(3, K, 1, 1, "mat-icon", 3),
                    s.YNc(4, G, 2, 0, "div", 4),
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
                dependencies: [F.O5, O.q, k.L, W.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.graphicalViewComponent[_ngcontent-%COMP%]{height:100%;display:block;position:relative}.graphicalViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:140px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.graphicalViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.overlayContainer[_ngcontent-%COMP%]{position:absolute;top:0;left:0;width:100%;height:100%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:50%;left:50%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}',
                ],
              }));
            }
            return a;
          })(),
        },
      ];
      let Z = (() => {
        class a {
          static #e = (this.ɵfac = function (i) {
            return new (i || a)();
          });
          static #i = (this.ɵmod = s.oAB({ type: a }));
          static #t = (this.ɵinj = s.cJS({
            imports: [C.Bz.forChild(U), C.Bz],
          }));
        }
        return a;
      })();
      var J = l(5253),
        Y = l(9812);
      let j = (() => {
        class a {
          static #e = (this.ɵfac = function (i) {
            return new (i || a)();
          });
          static #i = (this.ɵmod = s.oAB({ type: a }));
          static #t = (this.ɵinj = s.cJS({ imports: [F.ez, J.h, Y.q, Z] }));
        }
        return a;
      })();
    },
  },
]);
