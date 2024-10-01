"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [907],
  {
    907: (Q, F, c) => {
      c.r(F), c.d(F, { GraphicalViewModule: () => j });
      var _ = c(6814),
        x = c(1896),
        u = c(8612),
        M = c(8645),
        D = c(8937),
        t = c(5879),
        k = c(4658),
        T = c(7462),
        P = c(7700),
        B = c(796),
        E = c(5013),
        L = c(617);
      function S(d, b) {
        if ((1 & d && t._UZ(0, "app-ui-builder", 8), 2 & d)) {
          const e = t.oxw(2);
          t.Q6J("bgColor", "#fff")(
            "gridsterPolicy",
            e.dashBoardViewMap.view.header,
          )("unitOptions", e.gridOptions)("gridKey", "canvasHeader")(
            "totalColumns",
            12,
          );
        }
      }
      function O(d, b) {
        if (
          (1 & d &&
            (t.TgZ(0, "div", 5),
            t._UZ(1, "app-breadcrumb", 6),
            t.YNc(2, S, 1, 5, "app-ui-builder", 7),
            t.qZA()),
          2 & d)
        ) {
          const e = t.oxw();
          t.xp6(2),
            t.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view);
        }
      }
      function R(d, b) {
        if ((1 & d && t._UZ(0, "app-ui-builder", 11), 2 & d)) {
          const e = t.oxw(2);
          t.Q6J("bgColor", "#fff")(
            "gridsterPolicy",
            e.dashBoardViewMap.view.body,
          )("unitOptions", e.gridOptions)("gridKey", "canvasBody")(
            "totalColumns",
            1,
          );
        }
      }
      function A(d, b) {
        if (
          (1 & d &&
            (t.TgZ(0, "div", 9),
            t.YNc(1, R, 1, 5, "app-ui-builder", 10),
            t.qZA()),
          2 & d)
        ) {
          const e = t.oxw();
          t.xp6(1),
            t.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view);
        }
      }
      function K(d, b) {
        1 & d && t._UZ(0, "mat-icon", 12), 2 & d && t.Q6J("svgIcon", "noData");
      }
      function W(d, b) {
        1 & d && (t.TgZ(0, "div", 13), t._UZ(1, "div", 14), t.qZA());
      }
      const U = [
        {
          path: "",
          component: (() => {
            class d {
              constructor(e, i, s, o) {
                (this.commonService = e),
                  (this._backendService = i),
                  (this.activatedRoute = s),
                  (this.dialog = o),
                  (this.collection = ""),
                  (this.resourceId = ""),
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
                    cellHeight: 32,
                    margin: 0,
                    float: !0,
                    minRow: 9,
                    maxRow: 1e3,
                    acceptWidgets: !0,
                    draggable: { handle: ".drag", scroll: !0 },
                  }),
                  (this.gridstackPolicy = {
                    header: {
                      "00015245": {
                        1240: {
                          valRepresentation: 2,
                          fIcon: "fetch",
                          visible: {
                            isVisible: !0,
                            condition: { dependentField: [], expr: "" },
                          },
                          layout: { x: 2, y: 2, rows: 2, cols: 1 },
                          theme: {
                            width: "72px !important",
                            height: "32px !important",
                            color: "#326EE9",
                            "font-family": "Poppins",
                            stroke: "#326EE9 !important",
                            "margin-left": "12px",
                            gap: "3px",
                          },
                          label: "Add",
                          cta: {
                            click: { type: 0, detail: { url: "addWidget" } },
                          },
                          canEdit: !1,
                          key: "fetch",
                          _id: "00015245",
                          fieldviews_id: "00011338",
                        },
                        key: "fetch",
                        fieldviews_id: "00011338",
                        cta: {
                          click: { type: 0, detail: { url: "addRecord" } },
                        },
                        allowedView: [0, 1, 2],
                        _id: "00015245",
                        label: "Add",
                        valueType: 3,
                        valueOptions: [{}],
                        create: {
                          canStore: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        edit: {
                          isEditable: !1,
                          condition: { dependentField: [], expr: "" },
                        },
                        visible: {
                          isVisible: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        update: {
                          updateSource: 1,
                          sendToDevice: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        onDelete: { type: 0, value: null },
                        parsing: {
                          ui2db: { dependentField: [], parsing: "" },
                          db2ui: { dependentField: [], parsing: "" },
                          device2db: { dependentField: [], parsing: "" },
                          db2device: { dependentField: [], parsing: "" },
                        },
                        validation: [],
                        query: { userQuery: [], defaultQuery: [] },
                        expr: { user: "", default: "" },
                        realTimeUpdate: !0,
                        read: {
                          getSource: 0,
                          condition: { dependentField: [], expr: "" },
                        },
                        type: 0,
                        copyValue: !0,
                        help: "fetch",
                        typeId: ["00000000"],
                        relation: {
                          source: "",
                          localKey: "",
                          queryKey: "",
                          projectionKey: "",
                        },
                        dbConfig: {
                          dbType: 0,
                          source: "devicetypes",
                          index: !0,
                          primaryKey: "_id",
                          collectionType: !1,
                        },
                        orgs_id: ["00000002"],
                        orgs: [],
                        group: [],
                        systemField: !0,
                        placeHolder: null,
                        logChanges: !0,
                        createdAt: "123456789",
                        createdBy: "00000001",
                        state: 0,
                        accessControl: !1,
                        access: { view: [], control: [] },
                        parentId: [],
                        value: null,
                        isDefault: !1,
                        default: {
                          isDefault: !1,
                          value: 0,
                          condition: { dependentField: [], expr: "" },
                        },
                        required: {
                          isRequired: !1,
                          condition: { dependentField: [], expr: "" },
                        },
                        check: { isValueCheck: !1 },
                        unique: {
                          isUnique: !1,
                          condition: { dependentField: [], expr: "" },
                        },
                        updatedAt: "1970-01-02T10:17:36.789Z",
                        __v: 0,
                        canEdit: !1,
                        isVisible: !0,
                      },
                      "00002110": {
                        1240: {
                          defaultView: 1,
                          valRepresentation: 0,
                          layout: { x: 0, y: 0, rows: 2, cols: 3 },
                          canEdit: !0,
                          visibility: 1,
                          theme: {
                            "font-size": "16px !important",
                            "font-weight": "500 !important",
                            "line-height": "20.8px !important",
                            color: "#212529 !important",
                            "margin-right": "1.5rem !important",
                            "margin-left": "1.5rem !important",
                          },
                          visible: {
                            isVisible: !0,
                            condition: { dependentField: [], expr: "" },
                          },
                          fValue: "New Dashboard",
                          key: "name",
                          _id: "00002110",
                          fieldviews_id: "00011339",
                        },
                        key: "name",
                        fieldviews_id: "00011339",
                        allowedView: [0, 1, 2],
                        _id: "00002110",
                        label: "",
                        valueType: 3,
                        valueOptions: [{}],
                        create: {
                          canStore: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        edit: {
                          isEditable: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        visible: {
                          isVisible: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        update: {
                          updateSource: 1,
                          sendToDevice: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        onDelete: { type: 0, value: null },
                        parsing: {
                          ui2db: { dependentField: [], parsing: "" },
                          db2ui: { dependentField: [], parsing: "" },
                          device2db: { dependentField: [], parsing: "" },
                          db2device: { dependentField: [], parsing: "" },
                        },
                        query: { userQuery: [], defaultQuery: [] },
                        expr: { user: "", default: "" },
                        realTimeUpdate: !0,
                        read: {
                          getSource: 0,
                          condition: { dependentField: [], expr: "" },
                        },
                        type: 3,
                        copyValue: !0,
                        help: "Id",
                        relation: {
                          source: null,
                          localKey: null,
                          queryKey: null,
                          projectionKey: null,
                        },
                        typeId: ["00000000"],
                        dbConfig: {
                          dbType: 0,
                          source: "devicetypes",
                          index: !1,
                          primaryKey: "_id",
                        },
                        orgs_id: [
                          "00000002",
                          "00000001",
                          "00000003",
                          "00000004",
                          "00000005",
                          "00000006",
                          "00000007",
                        ],
                        group: [],
                        systemField: !1,
                        placeHolder: null,
                        logChanges: !0,
                        accessControl: !1,
                        access: {
                          view: [
                            "00000001",
                            "00000002",
                            "00000003",
                            "00000004",
                            "00000005",
                            "00000006",
                            "00000007",
                          ],
                          control: [
                            "00000001",
                            "00000002",
                            "00000003",
                            "00000004",
                            "00000005",
                            "00000006",
                            "00000007",
                          ],
                        },
                        parentId: [],
                        createdAt: "123456789",
                        createdBy: "00000002",
                        state: 0,
                        visibility: 1,
                        isDefault: !1,
                        default: { isDefault: !1 },
                        required: { isRequired: !1 },
                        check: { isValueCheck: !1 },
                        unique: { isUnique: !1 },
                        updatedAt: "1970-01-02T10:17:36.789Z",
                        __v: 0,
                        canEdit: !0,
                        isVisible: !0,
                        fValue: "ILM",
                      },
                      "00015242": {
                        1240: {
                          valRepresentation: 2,
                          fIcon: "saveBlue",
                          visible: {
                            isVisible: !0,
                            condition: { dependentField: [], expr: "" },
                          },
                          layout: { x: 0, y: 2, rows: 2, cols: 1 },
                          theme: {
                            border: "#326EE9 1px solid !important",
                            width: "72px !important",
                            height: "32px !important",
                            "border-radius": "4px !important",
                            color: "#326EE9",
                            "font-family": "Poppins",
                            stroke: "#326EE9 !important",
                            "margin-left": "1.5rem",
                            "margin-right": "1.5rem",
                          },
                          label: "Save",
                          canEdit: !1,
                          key: "save",
                          _id: "00015247",
                          fieldviews_id: "00011340",
                        },
                        key: "save",
                        fieldviews_id: "00011340",
                        allowedView: [0, 1, 2],
                        _id: "00015247",
                        label: "Save",
                        valueType: 3,
                        valueOptions: [{}],
                        create: {
                          canStore: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        edit: {
                          isEditable: !1,
                          condition: { dependentField: [], expr: "" },
                        },
                        visible: {
                          isVisible: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        update: {
                          updateSource: 1,
                          sendToDevice: !0,
                          condition: { dependentField: [], expr: "" },
                        },
                        onDelete: { type: 0, value: null },
                        parsing: {
                          ui2db: { dependentField: [], parsing: "" },
                          db2ui: { dependentField: [], parsing: "" },
                          device2db: { dependentField: [], parsing: "" },
                          db2device: { dependentField: [], parsing: "" },
                        },
                        validation: [],
                        query: { userQuery: [], defaultQuery: [] },
                        expr: { user: "", default: "" },
                        realTimeUpdate: !0,
                        read: {
                          getSource: 0,
                          condition: { dependentField: [], expr: "" },
                        },
                        type: 0,
                        copyValue: !0,
                        help: "save",
                        typeId: ["00000000"],
                        relation: {
                          source: "",
                          localKey: "",
                          queryKey: "",
                          projectionKey: "",
                        },
                        dbConfig: {
                          dbType: 0,
                          source: "devicetypes",
                          index: !0,
                          primaryKey: "_id",
                          collectionType: !1,
                        },
                        orgs_id: ["00000002"],
                        orgs: [],
                        group: [],
                        systemField: !0,
                        placeHolder: null,
                        logChanges: !0,
                        createdAt: "123456789",
                        createdBy: "00000001",
                        state: 0,
                        accessControl: !1,
                        access: { view: [], control: [] },
                        parentId: [],
                        value: null,
                        isDefault: !1,
                        default: {
                          isDefault: !1,
                          value: 0,
                          condition: { dependentField: [], expr: "" },
                        },
                        required: {
                          isRequired: !1,
                          condition: { dependentField: [], expr: "" },
                        },
                        check: { isValueCheck: !1 },
                        unique: {
                          isUnique: !1,
                          condition: { dependentField: [], expr: "" },
                        },
                        updatedAt: "1970-01-02T10:17:36.789Z",
                        __v: 0,
                        canEdit: !1,
                        isVisible: !0,
                      },
                    },
                    body: {
                      graphicalComponent: {
                        valRepresentation: 33,
                        label: "Graphical Component",
                        key: "dashboardCanvas",
                        isVisible: !0,
                        1240: {
                          valRepresentation: 33,
                          visibility: 1,
                          visible: { isVisible: !0 },
                          layout: { x: 0, y: 0, rows: 10, cols: 2 },
                        },
                        childs: {
                          abcd: {
                            _id: "00009902",
                            valRepresentation: 33,
                            key: "graphical",
                            label: "Graphical Component",
                            isVisible: !0,
                            header: {
                              abcd2: {
                                _id: "000099902",
                                key: "abcd23easas",
                                valRepresentation: 0,
                                label: "Line Chart of Device 1",
                                isVisible: !0,
                                1240: {
                                  valRepresentation: 0,
                                  visibility: 1,
                                  label: "Line Chart of Device 1",
                                  visible: { isVisible: !0 },
                                  layout: { x: 0, y: 0, rows: 1, cols: 4 },
                                },
                              },
                              abcd4: {
                                _id: "001299902",
                                key: "abcd23easas2",
                                valRepresentation: 7,
                                fValue: "kebab",
                                isVisible: !0,
                                1240: {
                                  valRepresentation: 7,
                                  fValue: "kebab",
                                  visibility: 1,
                                  visible: { isVisible: !0 },
                                  layout: { x: 8, y: 0, rows: 1, cols: 4 },
                                },
                              },
                            },
                            body: {
                              abcd2: {
                                _id: "00009901",
                                widgetId: "00009902",
                                key: "abcd23easas",
                                valRepresentation: 34,
                                label: "Line Chart of Device 1",
                                isVisible: !0,
                                1240: {
                                  valRepresentation: 34,
                                  visibility: 1,
                                  visible: { isVisible: !0 },
                                  layout: { x: 0, y: 0, rows: 5, cols: 12 },
                                },
                                options: {
                                  xAxis: { type: "time", name: "a" },
                                  yAxis: { type: "value", name: "b" },
                                  tooltip: { show: !0 },
                                  dataZoom: [
                                    {
                                      type: "slider",
                                      xAxisIndex: 0,
                                      filterMode: "none",
                                    },
                                    {
                                      type: "slider",
                                      yAxisIndex: 0,
                                      filterMode: "none",
                                    },
                                    {
                                      type: "inside",
                                      xAxisIndex: 0,
                                      filterMode: "none",
                                    },
                                    {
                                      type: "inside",
                                      yAxisIndex: 0,
                                      filterMode: "none",
                                    },
                                  ],
                                  series: [
                                    {
                                      data: [
                                        [2, 1725345350],
                                        [3, 2],
                                        [4, 1725345249],
                                        [6, 1725e7],
                                        [7, 1025345249],
                                        [9, 1025345249],
                                        [10, 1225345249],
                                      ],
                                      type: "line",
                                    },
                                  ],
                                },
                              },
                            },
                            1240: {
                              valRepresentation: 33,
                              visibility: 1,
                              visible: { isVisible: !0 },
                              layout: { x: 1, y: 3, rows: 7, cols: 5 },
                            },
                          },
                        },
                      },
                    },
                  }),
                  (this.viewMapListener = new M.x()),
                  (this.graphicLoaderListener = new M.x()),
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
                  this.activatedRoute.queryParams.subscribe((e) => {
                    null != e.collection &&
                      ((this.collection = e.collection),
                      (this.resourceId = e.resourceId));
                  }),
                  this.mockGetViewMap();
              }
              ngOnDestroy() {
                this.ctaListener?.unsubscribe(),
                  this.widgetDeleteSubscription?.unsubscribe(),
                  this.graphicLoaderListener?.unsubscribe();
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
                (this.isBodyLoading = !0), this.mockFirstRead(i);
              }
              deleteWidgetField(e) {
                const i = this.commonService.getUserCredentials(),
                  s = {
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    collection: "fields",
                    resourceIds: [e._id],
                  };
                (this.isBodyLoading = !0),
                  this._backendService.delete(s).subscribe(
                    (o) => {
                      console.log("!! response from delete", o),
                        this.deleteWidgetFieldView(e);
                    },
                    (o) => {
                      console.log("!! error from delete", o);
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
                    (o) => {
                      console.log("!! response from delete", o),
                        this.removeWidgetFromViewMap(e);
                    },
                    (o) => {
                      console.log("!! error from delete", o);
                    },
                  );
              }
              removeWidgetFromViewMap(e) {
                let i = !1;
                if (
                  (null != this.viewMap &&
                    (i = (0, u.QM)(this.viewMap.view.body, e.fieldviews_id)),
                  i)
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
                      (l) => {
                        console.log("!! response from updateAPI", l),
                          this.updateDashboard(e);
                      },
                      (l) => {
                        console.log("!! error from updateAPI", l);
                      },
                    );
                }
              }
              updateDashboard(e) {
                let i = [];
                this.widgetCardFields.forEach((l) => {
                  console.log("Widgets Deleting", l.value, i),
                    l.value !== e.value &&
                      (Array.isArray(l.value)
                        ? l.value.forEach((g) => {
                            i.push(g);
                          })
                        : i.push(l.value));
                });
                let s = {};
                (s[this.canvasKeys[0]] = i),
                  console.log("Widgets Deleting", s),
                  (s._id = this.resourceId);
                const o = this.commonService.getUserCredentials(),
                  p = {
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
                    data: [s],
                    collection: "dashboards",
                    viewMapId: this.dashBoardViewMap._id,
                    action: 1,
                  };
                (this.widgetsViewMapPerCard = {}),
                  this._backendService.updateAPI(p).subscribe(
                    (l) => {
                      console.log("!! response from updateAPI", l),
                        (this.widgetCardFields = this.widgetCardFields.filter(
                          (n) => n._id != e._id,
                        )),
                        console.log("$AFTER DELETE ", this.widgetCardFields, e);
                      let g = [];
                      this.allFields.forEach((n) => {
                        "widgets" != n.dbConfig.source && g.push(n);
                      }),
                        (this.dashBoardViewMap = this.viewMap),
                        (0, u.BD)(
                          this.dashBoardViewMap.view.header,
                          g,
                          this.allFieldViews,
                          this.graphicData,
                        ),
                        (0, u.BD)(
                          this.dashBoardViewMap.view.body,
                          g,
                          this.allFieldViews,
                          this.graphicData,
                        ),
                        (this.isBodyLoading = !1);
                    },
                    (l) => {
                      console.log("!! error from updateAPI", l);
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
                  source: this.collection,
                  resourceId: this.resourceId,
                  viewType: 4,
                };
                (this.isHeaderLoading = !0),
                  (this.isBodyLoading = !0),
                  this._backendService.getViewMap(i).subscribe((s) => {
                    let o = [],
                      p = {};
                    s.result.viewmaps.forEach((n) => {
                      if ((0, u.p)(n.resourceId)) {
                        this.widgetsViewMap[n._id] = n;
                        const [w, h] = (0, u.BT)(
                          n.view,
                          {},
                          [],
                          [],
                          [],
                          {},
                          [],
                        );
                        o.push(...h);
                      } else {
                        const [w, h, a, f, r] = (0, u.BT)(
                          n.view,
                          {},
                          [],
                          [],
                          [],
                          {},
                          [],
                        );
                        (this.getFieldViewIds = []),
                          (0, u.tk)(n.view.body, r[0], this.getFieldViewIds),
                          (p = w),
                          (this.canvasKeys = r),
                          o.push(...h),
                          (this.dashBoardViewMap = n),
                          (this.viewMap = structuredClone(n));
                      }
                    });
                    const l = this.commonService.getUserCredentials(),
                      g = {
                        orgs_id: l.orgId,
                        users_id: l.userId,
                        roles_id: l.roleId,
                        collection: this.collection,
                        fieldViews: o,
                        fields: { ...p, query: `_id eq '${this.resourceId}'` },
                      };
                    (this.firstReadFieldViews = o),
                      (this.firstReadProjection = p),
                      this.mockFirstRead(g),
                      console.log("This is the read of second mock", g);
                  });
              }
              mockFirstRead(e) {
                this._backendService.readv4(e).subscribe((i) => {
                  console.log("This is the result of first read", i),
                    (this.allFields = i.result.fields),
                    (this.allFieldViews = i.result.fieldView),
                    (this.graphicData = i.result.data);
                  let s = i.result.data,
                    o = i.result.fields,
                    p = i.result.fieldView;
                  this.getFieldViewIds.forEach((a) => {
                    let f = p.filter((r) => r._id == a)[0];
                    console.log("This is the required fieldView", f),
                      this.getWidgetDimensions.push(f.view[1240].layout);
                  }),
                    (this.widgetFields = o.filter((a) => 109 == a.type)),
                    (this.widgetCardFields = o.filter((a) => 15 == a.type)),
                    console.log(
                      "$widget Fields ",
                      this.widgetFields,
                      this.widgetCardFields,
                    );
                  let l = this.getCanvasChilds(
                    this.dashBoardViewMap.view.body,
                    this.canvasKeys[0],
                  );
                  console.log("These are canvas childs", l);
                  let g = Object.keys(l || {});
                  (this.isEmpty = !1),
                    0 == g.length &&
                      ((this.widgetCardFields = []), (this.isBodyLoading = !1)),
                    g.forEach((a) => {
                      Object.keys(this.widgetsViewMap).forEach((r) => {
                        this.widgetsViewMap[r]._id == l[a].viewMapId &&
                          (this.widgetsViewMapPerCard[a] = structuredClone(
                            this.widgetsViewMap[r],
                          ));
                      });
                    }),
                    console.log(
                      "These are the widgets field",
                      this.widgetFields,
                    );
                  let n = [];
                  o.forEach((a) => {
                    "widgets" != a.dbConfig.source && n.push(a);
                  }),
                    (0, u.BD)(this.dashBoardViewMap.view.header, n, p, s),
                    (0, u.BD)(this.dashBoardViewMap.view.body, n, p, s),
                    (this.isHeaderLoading = !1);
                  let w = Object.keys(this.widgetsViewMapPerCard),
                    h = [];
                  o.forEach((a) => {
                    "widgets" == a.dbConfig.source && h.push(a);
                  }),
                    console.log("$WIDGET FIELDVIEWS ", p),
                    w.forEach((a, f) => {
                      let r = this.widgetCardFields.filter(
                        (V) => V._id == a,
                      )[0];
                      console.log(
                        "These are the viewMaps",
                        r,
                        a,
                        this.widgetCardFields,
                      );
                      let C = r.value,
                        v = this.widgetsViewMapPerCard[a],
                        m = s[this.canvasKeys[0]].filter((V) => V._id == C)[0];
                      (this.widgetDataPerId[a] = m),
                        console.log(
                          "These are the values",
                          a,
                          this.widgetsViewMapPerCard[a],
                          m,
                        ),
                        (0, u.BD)(
                          v.view.header,
                          structuredClone(h),
                          structuredClone(p),
                          m,
                        ),
                        console.log(
                          "$running ",
                          structuredClone(v.view.header),
                          o,
                          p,
                        ),
                        (0, u.BD)(v.view.body, h, p, m);
                    }),
                    this.commonService.setWidgetData(this.widgetDataPerId),
                    this.commonService.setWidgetPolicies(
                      this.widgetsViewMapPerCard,
                    ),
                    this.mockSecondRead(s);
                });
              }
              mockSecondRead(e) {
                console.log(
                  "This is the input of the mock read",
                  e,
                  this.widgetCardFields,
                  this.widgetFields,
                ),
                  this.widgetCardFields.forEach((i) => {
                    let s = this.widgetsViewMapPerCard[i._id];
                    const [o, p, l, g, n] = (0, u.BT)(s.view, {}, []);
                    let w = Object.keys(o);
                    this.widgetFields.forEach((h) => {
                      if (w.includes(h.key)) {
                        console.log("This is the viewMap", h);
                        let a = i.value,
                          f = [];
                        this.canvasKeys.forEach((y) => {
                          f = e[y].filter((I) => I._id == a);
                        });
                        let r = f[0];
                        const C = this.commonService.getUserCredentials(),
                          v = {
                            orgs_id: C.orgId,
                            users_id: C.userId,
                            roles_id: C.roleId,
                            resourceId: r?._id,
                            fields: {},
                          };
                        v.fields[h.key] = 1;
                        let m = `[${r?.parameters?.map((y) => `'${y}'`).join(",")}]`,
                          V = `[${r?.resourceId.map((y) => `'${y}'`).join(",")}]`;
                        (v.fields.query = `parameters in ${m} and timeRange eq ${r?.timeRange} and resourceId in ${V} and source eq '${r?.source}' and mathOperation eq '${r?.mathOperation}'`),
                          console.log("Second Read Mock Payload", v, r),
                          this._backendService.readWidget(v).subscribe((y) => {
                            let I = r.options;
                            (I.series.data = y.body.result.data[h.key]),
                              (0, u.DG)(s.view.body, h.key, I),
                              this.commonService.setWidgetDataListener(i._id),
                              (this.isBodyLoading = !1),
                              console.log(
                                "This is output of mock second read",
                                y,
                                I,
                              );
                          });
                      }
                    });
                  });
              }
              getCanvasChilds(e, i) {
                if (void 0 !== e)
                  for (let s in e) {
                    if (
                      e[s].key == i &&
                      !(0, u.p)(e[s].childs) &&
                      void 0 !== e[s].childs
                    )
                      return e[s].childs;
                    !(0, u.p)(e[s].childs) &&
                      void 0 !== e[s].childs &&
                      this.getCanvasChilds(e[s].childs, i);
                  }
              }
              static #e = (this.ɵfac = function (i) {
                return new (i || d)(
                  t.Y36(k.v),
                  t.Y36(T.v),
                  t.Y36(x.gz),
                  t.Y36(P.uw),
                );
              });
              static #i = (this.ɵcmp = t.Xpm({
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
                  [2, "display", "block", "height", "3.5rem"],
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
                template: function (i, s) {
                  1 & i &&
                    (t.TgZ(0, "div", 0),
                    t.YNc(1, O, 3, 1, "div", 1),
                    t.YNc(2, A, 2, 1, "div", 2),
                    t.YNc(3, K, 1, 1, "mat-icon", 3),
                    t.YNc(4, W, 2, 0, "div", 4),
                    t.qZA()),
                    2 & i &&
                      (t.xp6(1),
                      t.Q6J(
                        "ngIf",
                        !s.isHeaderLoading && !s.isMagicModeEnabled,
                      ),
                      t.xp6(1),
                      t.Q6J(
                        "ngIf",
                        0 != s.widgetCardFields.length && !s.isBodyLoading,
                      ),
                      t.xp6(1),
                      t.Q6J(
                        "ngIf",
                        0 == s.widgetCardFields.length && !s.isBodyLoading,
                      ),
                      t.xp6(1),
                      t.Q6J("ngIf", s.isHeaderLoading || s.isBodyLoading));
                },
                dependencies: [_.O5, B.q, E.L, L.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.graphicalViewComponent[_ngcontent-%COMP%]{height:100%;display:block;position:relative}.graphicalViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:140px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.graphicalViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.overlayContainer[_ngcontent-%COMP%]{position:absolute;top:0;left:0;width:100%;height:100%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}',
                ],
              }));
            }
            return d;
          })(),
        },
      ];
      let q = (() => {
        class d {
          static #e = (this.ɵfac = function (i) {
            return new (i || d)();
          });
          static #i = (this.ɵmod = t.oAB({ type: d }));
          static #t = (this.ɵinj = t.cJS({
            imports: [x.Bz.forChild(U), x.Bz],
          }));
        }
        return d;
      })();
      var G = c(3200),
        Z = c(571);
      let j = (() => {
        class d {
          static #e = (this.ɵfac = function (i) {
            return new (i || d)();
          });
          static #i = (this.ɵmod = t.oAB({ type: d }));
          static #t = (this.ɵinj = t.cJS({ imports: [_.ez, G.h, Z.q, q] }));
        }
        return d;
      })();
    },
  },
]);
