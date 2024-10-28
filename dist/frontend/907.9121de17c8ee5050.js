"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [907],
  {
    907: (H, M, c) => {
      c.r(M), c.d(M, { GraphicalViewModule: () => Q });
      var D = c(6814),
        F = c(1896),
        l = c(8612),
        _ = c(8645),
        T = c(8937),
        x = c(5500),
        s = c(5879),
        k = c(4658),
        P = c(7462),
        B = c(7700),
        E = c(2939),
        L = c(796),
        S = c(5013),
        A = c(617);
      function R(o, m) {
        if ((1 & o && s._UZ(0, "app-ui-builder", 8), 2 & o)) {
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
      function O(o, m) {
        if (
          (1 & o &&
            (s.TgZ(0, "div", 5),
            s._UZ(1, "app-breadcrumb", 6),
            s.YNc(2, R, 1, 5, "app-ui-builder", 7),
            s.qZA()),
          2 & o)
        ) {
          const e = s.oxw();
          s.xp6(2),
            s.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view);
        }
      }
      function W(o, m) {
        if ((1 & o && s._UZ(0, "app-ui-builder", 11), 2 & o)) {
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
      function K(o, m) {
        if (
          (1 & o &&
            (s.TgZ(0, "div", 9),
            s.YNc(1, W, 1, 5, "app-ui-builder", 10),
            s.qZA()),
          2 & o)
        ) {
          const e = s.oxw();
          s.xp6(1),
            s.Q6J("ngIf", e.dashBoardViewMap && e.dashBoardViewMap.view);
        }
      }
      function G(o, m) {
        1 & o && s._UZ(0, "mat-icon", 12), 2 & o && s.Q6J("svgIcon", "noData");
      }
      function q(o, m) {
        1 & o && (s.TgZ(0, "div", 13), s._UZ(1, "div", 14), s.qZA());
      }
      const U = [
        {
          path: "",
          component: (() => {
            class o {
              constructor(e, i, t, a, h) {
                (this.commonService = e),
                  (this._backendService = i),
                  (this.activatedRoute = t),
                  (this.dialog = a),
                  (this.snackBar = h),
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
                    staicGrid: !1,
                    cellHeight: 16,
                    margin: 0,
                    float: !0,
                    minRow: 1,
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
                  (this.allViewmaps = []),
                  (this.widgetDataFetched = []),
                  (this.widgetData = {}),
                  (this.viewMapListener = new _.x()),
                  (this.graphicDataListener = new _.x()),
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
                  this.commonService.getGraphicData().subscribe((e) => {
                    console.log("GET GRAPHICDATA ", structuredClone(e)),
                      e.data
                        ? ((this.widgetsViewMapPerCard = {}),
                          this.allViewmaps.forEach((i) => {
                            (0, l.p)(i.resourceId) ||
                              (i.view.body = e.data.resourceViewMapView.body);
                          }),
                          this.allViewmaps.push(...e.data.widgetViewMaps),
                          console.log(
                            "CALLING API ",
                            e.data,
                            structuredClone(this.allViewmaps),
                          ),
                          this.processViewmaps(this.allViewmaps))
                        : (this.isBodyLoading = e.isLoading);
                  }),
                  this.activatedRoute.queryParams.subscribe((e) => {
                    null != e.collection &&
                      ((this.collection = e.collection),
                      (this.resourceId = e.resourceId)),
                      null != e.magic && (this.isMagicModeEnabled = e.magic);
                  }),
                  this.mockGetViewMap();
              }
              ngOnDestroy() {
                this.ctaListener?.unsubscribe(),
                  this.widgetDeleteSubscription?.unsubscribe(),
                  this.graphicDataListener?.unsubscribe();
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
                    (a) => {
                      console.log("!! response from delete", a),
                        this.deleteWidgetFieldView(e);
                    },
                    (a) => {
                      this.showToaster(
                        { isError: !0 },
                        "Failed to remove widget. Please try again.",
                      ),
                        console.log("!! error from delete", a);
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
                    (a) => {
                      console.log("!! response from delete", a),
                        this.removeWidgetFromViewMap(e);
                    },
                    (a) => {
                      this.showToaster(
                        { isError: !0 },
                        "Failed to remove widget. Please try again.",
                      ),
                        console.log("!! error from delete", a);
                    },
                  );
              }
              removeWidgetFromViewMap(e) {
                let i = !1;
                if (
                  (null != this.viewMap &&
                    (i = (0, l.QM)(this.viewMap.view.body, e.fieldviews_id)),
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
                      (d) => {
                        console.log("!! response from updateAPI", d),
                          this.updateDashboard(e);
                      },
                      (d) => {
                        this.showToaster(
                          { isError: !0 },
                          "Failed to remove widget. Please try again.",
                        ),
                          console.log("!! error from updateAPI", d);
                      },
                    );
                }
              }
              updateDashboard(e) {
                let i = [];
                this.widgetCardFields.forEach((d) => {
                  console.log("Widgets Deleting", d.value, i),
                    d.value !== e.value &&
                      (Array.isArray(d.value)
                        ? d.value.forEach((u) => {
                            u && i.push(u);
                          })
                        : d.value && i.push(d.value));
                });
                let t = {};
                (t[this.canvasKeys[0]] = i),
                  console.log("Widgets Deleting", t),
                  (t._id = this.resourceId);
                const a = this.commonService.getUserCredentials(),
                  h = {
                    orgs_id: a.orgId,
                    users_id: a.userId,
                    roles_id: a.roleId,
                    data: [t],
                    collection: "dashboards",
                    viewMapId: this.dashBoardViewMap._id,
                    action: 1,
                  };
                (this.widgetsViewMapPerCard = {}),
                  this._backendService.updateAPI(h).subscribe(
                    (d) => {
                      console.log("!! response from updateAPI", d),
                        (this.widgetCardFields = this.widgetCardFields.filter(
                          (p) => p._id != e._id,
                        )),
                        console.log("$AFTER DELETE ", this.widgetCardFields, e);
                      let u = [];
                      this.allFields.forEach((p) => {
                        "widgets" != p.dbConfig.source && u.push(p);
                      }),
                        (this.dashBoardViewMap = structuredClone(this.viewMap)),
                        (0, l.BD)(
                          this.dashBoardViewMap.view.header,
                          u,
                          this.allFieldViews,
                          this.graphicData,
                        ),
                        (0, l.BD)(
                          this.dashBoardViewMap.view.body,
                          u,
                          this.allFieldViews,
                          this.graphicData,
                        ),
                        (this.isBodyLoading = !1),
                        this.showToaster(
                          { isSuccess: !0 },
                          "Widget removed successfully.",
                        );
                    },
                    (d) => {
                      this.showToaster(
                        { isError: !0 },
                        "Failed to remove widget. Please try again.",
                      ),
                        console.log("!! error from updateAPI", d);
                    },
                  );
              }
              showToaster(e, i) {
                this.snackBar.openFromComponent(
                  x.B,
                  e.isSuccess
                    ? (0, l.Wq)([e], i)
                    : e.isError
                      ? (0, l.Wq)([], i)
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
                  this.dialog.open(T.I, {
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
                  this._backendService.getViewMap(i).subscribe((t) => {
                    (this.allViewmaps = t.result.viewmaps),
                      this.processViewmaps(t.result.viewmaps);
                  });
              }
              processViewmaps(e) {
                let i = [],
                  t = {};
                e.forEach((d) => {
                  if ((0, l.p)(d.resourceId)) {
                    this.widgetsViewMap[d._id] = d;
                    const [u, p] = (0, l.BT)(d.view, {}, [], [], [], {}, []);
                    i.push(...p);
                  } else {
                    const [u, p, I, g, r] = (0, l.BT)(
                      d.view,
                      {},
                      [],
                      [],
                      [],
                      {},
                      [],
                    );
                    (this.getFieldViewIds = []),
                      (0, l.tk)(d.view.body, r[0], this.getFieldViewIds),
                      console.log(
                        "These are fieldViews inside canvas",
                        d,
                        this.getFieldViewIds,
                      ),
                      (t = u),
                      (this.canvasKeys = r),
                      i.push(...p),
                      console.log("These are the canvas keys", r, d),
                      0 == this.widgetDataFetched.length
                        ? (this.dashBoardViewMap = structuredClone(d))
                        : (this.dashBoardViewMap.view.body = structuredClone(
                            d.view.body,
                          )),
                      (this.viewMap = structuredClone(d)),
                      console.log("These are the canvas keys", r, d);
                  }
                }),
                  console.log("These are the projection", t, i);
                const a = this.commonService.getUserCredentials(),
                  h = {
                    orgs_id: a.orgId,
                    users_id: a.userId,
                    roles_id: a.roleId,
                    collection: this.collection,
                    fieldViews: i,
                    fields: { ...t, query: `_id eq '${this.resourceId}'` },
                  };
                (this.firstReadFieldViews = i),
                  (this.firstReadProjection = t),
                  this.mockFirstRead(h),
                  console.log("This is the read of second mock", h);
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
                    a = i.result.fields,
                    h = i.result.fieldView;
                  this.getFieldViewIds.forEach((r) => {
                    let w = h.filter((n) => n._id == r)[0];
                    console.log("This is the required fieldView", w),
                      w && this.getWidgetDimensions.push(w?.view[1240]?.layout);
                  }),
                    (this.widgetFields = a.filter((r) => 109 == r.type));
                  let d = this.getCanvasChilds(
                      this.dashBoardViewMap.view.body,
                      this.canvasKeys[0],
                    ),
                    u = Object.keys(d || {});
                  (this.widgetCardFields = a.filter(
                    (r) => 15 == r.type && u.includes(r._id),
                  )),
                    console.log(
                      "These are canvas childs",
                      d,
                      this.widgetCardFields,
                    ),
                    (this.isEmpty = !1),
                    0 == u.length &&
                      ((this.widgetCardFields = []), (this.isBodyLoading = !1)),
                    u.forEach((r) => {
                      Object.keys(this.widgetsViewMap).forEach((n) => {
                        this.widgetsViewMap[n]._id == d[r].viewMapId &&
                          (this.widgetsViewMapPerCard[r] = structuredClone(
                            this.widgetsViewMap[n],
                          ));
                      });
                    }),
                    console.log(
                      "These are the widgets field",
                      this.widgetFields,
                    );
                  let p = [];
                  a.forEach((r) => {
                    "widgets" != r.dbConfig.source && p.push(r);
                  }),
                    (0, l.BD)(this.dashBoardViewMap.view.header, p, h, t),
                    (0, l.BD)(this.dashBoardViewMap.view.body, p, h, t),
                    (this.isHeaderLoading = !1);
                  let I = Object.keys(this.widgetsViewMapPerCard),
                    g = [];
                  a.forEach((r) => {
                    "widgets" == r.dbConfig.source && g.push(r);
                  }),
                    console.log("$WIDGET FIELDVIEWS ", h),
                    I.forEach((r, w) => {
                      let n = this.widgetCardFields.filter(
                        (C) => C._id == r,
                      )[0];
                      console.log(
                        "These are the viewMaps",
                        n,
                        r,
                        this.widgetCardFields,
                      );
                      let b = n.value,
                        f = this.widgetsViewMapPerCard[r],
                        V = t[this.canvasKeys[0]].filter((C) => C._id == b)[0];
                      (this.widgetDataPerId[r] = V),
                        (0, l.BD)(
                          f.view.header,
                          structuredClone(g),
                          structuredClone(h),
                          V,
                        ),
                        console.log(
                          "$running ",
                          structuredClone(f.view.header),
                          a,
                          h,
                        ),
                        (0, l.BD)(f.view.body, g, h, V);
                    }),
                    this.commonService.setWidgetData(this.widgetDataPerId),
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
                      const [a, h, d, u, p] = (0, l.BT)(t.view, {}, []);
                      let I = Object.keys(a);
                      this.widgetFields.forEach((g) => {
                        if (
                          I.includes(g.key) &&
                          !this.widgetDataFetched.includes(i._id)
                        ) {
                          console.log("This is the viewMap", g);
                          let r = i.value,
                            w = [];
                          this.canvasKeys.forEach((v) => {
                            w = e[v].filter((y) => y._id == r);
                          });
                          let n = w[0];
                          console.log("This is the matchWIDGTE", n, g);
                          const b = this.commonService.getUserCredentials(),
                            f = {
                              orgs_id: b.orgId,
                              users_id: b.userId,
                              roles_id: b.roleId,
                              resourceId: n?._id,
                              fields: {},
                            };
                          f.fields[g.key] = 1;
                          let V = `[${n?.parameters?.map((v) => `'${v}'`).join(",")}]`,
                            C = `[${n?.resourceId?.map((v) => `'${v}'`).join(",")}]`;
                          (f.fields.query = `parameters in ${V} and resourceId in ${C} and source eq '${n?.source}' `),
                            (0, l.p)(n.timeRange) ||
                              (f.fields.query += ` and timeRange eq ${n?.timeRange} `),
                            (0, l.p)(n?.mathOperation) ||
                              (f.fields.query += ` and mathOperation eq '${n?.mathOperation}'`),
                            (0, l.p)(n?.interval) ||
                              (f.fields.query += ` and interval eq '${n?.interval}'`),
                            console.log("Second Read Mock Payload", f, n),
                            this._backendService.readWidget(f).subscribe(
                              (v) => {
                                this.widgetDataFetched.push(i._id);
                                let y = v.body.result.data[g.key];
                                (0, l.p)(y.series) &&
                                  (y = { ...y, series: { data: {} } }),
                                  console.log(
                                    "$$ output of second read",
                                    n.options,
                                    v,
                                    g,
                                  ),
                                  (this.widgetData[i._id] = y),
                                  (0, l.DG)(t.view.body, g.key, y),
                                  (this.isHeaderLoading = !1),
                                  (this.isBodyLoading = !1),
                                  console.log(
                                    "This is output of mock second read",
                                    v,
                                    y,
                                  );
                              },
                              (v) => {
                                this.widgetDataFetched.push(i._id),
                                  (this.isHeaderLoading = !1),
                                  (this.isBodyLoading = !1);
                              },
                            );
                        } else
                          this.widgetData[i._id] &&
                            (0, l.DG)(
                              t.view.body,
                              g.key,
                              this.widgetData[i._id],
                            );
                      });
                    }
                  });
              }
              getCanvasChilds(e, i) {
                if (void 0 !== e)
                  for (let t in e) {
                    if (
                      e[t].key == i &&
                      !(0, l.p)(e[t].childs) &&
                      void 0 !== e[t].childs
                    )
                      return e[t].childs;
                    !(0, l.p)(e[t].childs) &&
                      void 0 !== e[t].childs &&
                      this.getCanvasChilds(e[t].childs, i);
                  }
              }
              static #e = (this.ɵfac = function (i) {
                return new (i || o)(
                  s.Y36(k.v),
                  s.Y36(P.v),
                  s.Y36(F.gz),
                  s.Y36(B.uw),
                  s.Y36(E.ux),
                );
              });
              static #i = (this.ɵcmp = s.Xpm({
                type: o,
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
                    s.YNc(1, O, 3, 1, "div", 1),
                    s.YNc(2, K, 2, 1, "div", 2),
                    s.YNc(3, G, 1, 1, "mat-icon", 3),
                    s.YNc(4, q, 2, 0, "div", 4),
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
                        0 ==
                          (null == t.widgetCardFields
                            ? null
                            : t.widgetCardFields.length) && !t.isBodyLoading,
                      ),
                      s.xp6(1),
                      s.Q6J("ngIf", t.isHeaderLoading || t.isBodyLoading));
                },
                dependencies: [D.O5, L.q, S.L, A.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.graphicalViewComponent[_ngcontent-%COMP%]{height:100%;display:block;position:relative}.graphicalViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:140px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.graphicalViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.overlayContainer[_ngcontent-%COMP%]{position:absolute;top:0;left:0;width:100%;height:100%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:50%;left:50%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}',
                ],
              }));
            }
            return o;
          })(),
        },
      ];
      let Z = (() => {
        class o {
          static #e = (this.ɵfac = function (i) {
            return new (i || o)();
          });
          static #i = (this.ɵmod = s.oAB({ type: o }));
          static #t = (this.ɵinj = s.cJS({
            imports: [F.Bz.forChild(U), F.Bz],
          }));
        }
        return o;
      })();
      var $ = c(512),
        j = c(571);
      let Q = (() => {
        class o {
          static #e = (this.ɵfac = function (i) {
            return new (i || o)();
          });
          static #i = (this.ɵmod = s.oAB({ type: o }));
          static #t = (this.ɵinj = s.cJS({ imports: [D.ez, $.h, j.q, Z] }));
        }
        return o;
      })();
    },
  },
]);
