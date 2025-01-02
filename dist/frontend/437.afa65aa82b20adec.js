"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [437],
  {
    5437: (oe, _, M) => {
      M.r(_), M.d(_, { DetailViewModule: () => se });
      var T = M(1896),
        R = M(2181),
        K = M(8937),
        I = M(5500),
        V = M(6970),
        n = M(8612),
        d = M(5879),
        B = M(7700),
        E = M(4658),
        x = M(7462),
        O = M(2939),
        L = M(617),
        G = M(9206),
        A = M(9336);
      let W = (() => {
        class f {
          constructor(e, t, i, s, r) {
            (this.dialogRef = e),
              (this.commonService = t),
              (this.backendService = i),
              (this.router = s),
              (this.snackBar = r),
              (this.forgotPassBtn = {
                name: "Forgot Password",
                key: "forgotPassword",
                theme: {
                  stroke: "transparent !important",
                  color: "#326EE9",
                  "--button-hover-color": "#F8F9FA",
                  "--button-click-color": "#E9ECEF",
                  "--button-disabled-color": "#000000",
                  "font-family": "poppins",
                  "font-weight": "400",
                },
                canEdit: !0,
                valRepresentation: 2,
              }),
              (this.currentPasswordElement = {
                1240: {
                  valRepresentation: 29,
                  layout: { rows: 1, cols: 1, x: 0, y: 10 },
                  theme: {
                    "min-width": "92% !important",
                    "justify-content": "start !important",
                    color: "#212529 !important",
                  },
                  canEdit: !0,
                  visibility: 2,
                  name: "Current Password",
                },
                key: "trpkqhocfr",
                name: "Current Password",
                help: "",
                canEdit: !0,
                isVisible: !0,
                tempfValue: "",
                fValue: "",
              }),
              (this.newPasswordElement = {
                1240: {
                  valRepresentation: 29,
                  layout: { rows: 1, cols: 1, x: 0, y: 10 },
                  theme: {
                    "min-width": "92% !important",
                    "justify-content": "start !important",
                    color: "#212529 !important",
                  },
                  canEdit: !0,
                  visibility: 2,
                  name: "New Password",
                },
                key: "trpkqhocfr",
                name: "New Password",
                help: "",
                canEdit: !0,
                isVisible: !0,
                tempfValue: "",
                fValue: "",
              }),
              (this.updateBtn = {
                name: "Update",
                key: "Update",
                fIcon: "saveBlue",
                theme: {
                  stroke: "#326EE9",
                  color: "#326EE9",
                  "--button-hover-color": "#F8F9FA",
                  "--button-click-color": "#E9ECEF",
                  "--button-disabled-color": "#000000",
                  "font-family": "poppins",
                  "font-weight": "400",
                },
                canEdit: !0,
                valRepresentation: 2,
              });
          }
          updateClicked(e) {
            let t = this.checkPasswordRegex();
            if (
              (console.log("Update clicked", this.newPasswordElement.fValue, t),
              t)
            ) {
              if (t && "" != this.currentPasswordElement.fValue)
                this.commonService.getUserCredentials(),
                  this.snackBar.openFromComponent(
                    I.B,
                    (0, n.Wq)(
                      [{ isSuccess: !0 }],
                      "Waiting for API payload and endpoint",
                    ),
                  ),
                  this.dialogRef.close(),
                  localStorage.clear(),
                  sessionStorage.clear(),
                  this.router.navigate(["/login"]);
              else if ("" == this.currentPasswordElement.fValue)
                return void this.snackBar.openFromComponent(
                  I.B,
                  (0, n.Wq)([], "Current Password field is mandatory."),
                );
            } else
              this.snackBar.openFromComponent(
                I.B,
                (0, n.Wq)(
                  [],
                  "Password should be at least 8 characters long \nContain at least one uppercase letter \nOne lowercase letter \nOne number \nOne special character.",
                  "error",
                ),
              );
          }
          checkPasswordRegex() {
            return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,20}$/.test(
              this.newPasswordElement.fValue,
            );
          }
          forgotClicked() {
            const e = this.commonService.getUserCredentials();
            console.log("forgot Clicked", e.emailId);
            const t = { email: e.emailId, type: "forgot" };
            this.backendService.sendLink(t).subscribe(
              (i) => {
                this.commonService.setAuthDetail(t),
                  this.snackBar.openFromComponent(
                    I.B,
                    (0, n.Wq)(
                      i.data || [{ isSuccess: !0 }],
                      i.body.message,
                      "mail",
                    ),
                  ),
                  this.dialogRef.close(),
                  this.router.navigateByUrl("/verifyMail");
              },
              (i) => {
                this.snackBar.openFromComponent(
                  I.B,
                  (0, n.Wq)([], i.error.message, "mail"),
                );
              },
            );
          }
          close() {
            this.dialogRef.close();
          }
          static #e = (this.ɵfac = function (t) {
            return new (t || f)(
              d.Y36(B.so),
              d.Y36(E.v),
              d.Y36(x.v),
              d.Y36(T.F0),
              d.Y36(O.ux),
            );
          });
          static #i = (this.ɵcmp = d.Xpm({
            type: f,
            selectors: [["app-change-password-modal"]],
            decls: 14,
            vars: 6,
            consts: [
              [1, "wholeModal"],
              [1, "changePasswordModalHeader"],
              [1, "headerLabel"],
              ["svgIcon", "removeUC", 1, "headerCross", 3, "click"],
              [1, "changePasswordModalBody"],
              [1, "textboxContainerDiv"],
              [1, "currentPasswordClass"],
              ["autocomplete", "off", 3, "element", "isChangePassModal"],
              [1, "newPasswordClass"],
              [1, "changePassModalFooter"],
              [1, "inviteButton", 3, "element", "click"],
            ],
            template: function (t, i) {
              1 & t &&
                (d.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                d._uU(3, "Change Password "),
                d.qZA(),
                d.TgZ(4, "mat-icon", 3),
                d.NdJ("click", function () {
                  return i.close();
                }),
                d.qZA()(),
                d.TgZ(5, "div", 4)(6, "div", 5)(7, "div", 6),
                d._UZ(8, "app-textbox", 7),
                d.qZA(),
                d.TgZ(9, "div", 8),
                d._UZ(10, "app-textbox", 7),
                d.qZA()()(),
                d.TgZ(11, "div", 9)(12, "app-button", 10),
                d.NdJ("click", function () {
                  return i.forgotClicked();
                }),
                d.qZA(),
                d.TgZ(13, "app-button", 10),
                d.NdJ("click", function (r) {
                  return i.updateClicked(r);
                }),
                d.qZA()()()),
                2 & t &&
                  (d.xp6(8),
                  d.Q6J("element", i.currentPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  d.xp6(2),
                  d.Q6J("element", i.newPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  d.xp6(2),
                  d.Q6J("element", i.forgotPassBtn),
                  d.xp6(1),
                  d.Q6J("element", i.updateBtn));
            },
            dependencies: [L.Hw, G.r, A.X],
            styles: [
              ".changePasswordModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;position:absolute;top:0;right:0;left:0}.wholeModal[_ngcontent-%COMP%]{height:100%;width:100%;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529;font-size:12px}.changePassModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;padding:0 24px;bottom:0;position:absolute;right:0;left:0}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.changePasswordModalBody[_ngcontent-%COMP%]{min-height:58%;max-height:68%;display:flex;align-items:center;justify-content:center;position:absolute;inset:40px 0}.textboxContainerDiv[_ngcontent-%COMP%]{display:flex;height:70%;flex-direction:column;width:90%;justify-content:space-evenly}",
            ],
          }));
        }
        return f;
      })();
      var q = M(5617),
        F = M(6814),
        j = M(796),
        $ = M(5013);
      function H(f, k) {
        1 & f && d._UZ(0, "app-breadcrumb");
      }
      function U(f, k) {
        if ((1 & f && d._UZ(0, "app-ui-builder", 10), 2 & f)) {
          const e = d.oxw(3);
          d.Q6J("bgColor", "#fff")(
            "gridstackOptions",
            e.gridstackHeaderOptions,
          )("gridsterPolicy", e.genericGridsterPolicy.header)(
            "gridKey",
            "header",
          )("viewMap", e.viewMap)("viewMapId", e.genericViewMapId)(
            "totalColumns",
            12,
          );
        }
      }
      function N(f, k) {
        if (
          (1 & f &&
            (d.TgZ(0, "div", 8),
            d.YNc(1, U, 1, 7, "app-ui-builder", 9),
            d.qZA()),
          2 & f)
        ) {
          const e = d.oxw(2);
          d.xp6(1), d.Q6J("ngIf", e.genericGridsterPolicy.header);
        }
      }
      const Z = function (f) {
        return { height: f, display: "block" };
      };
      function J(f, k) {
        if ((1 & f && d._UZ(0, "app-ui-builder", 11), 2 & f)) {
          const e = d.oxw(2);
          d.Q6J(
            "ngStyle",
            d.VKq(
              13,
              Z,
              e.isMagicModeEnabled ? "auto" : e.genericContainerHeight + "px",
            ),
          )("autoHeight", !0)("bgColor", "#FFFFFF")("tabContainer", !0)(
            "gridsterPolicy",
            e.genericGridsterPolicy.body,
          )("gridKey", "genericBody")("viewMap", e.genericViewMap)(
            "viewMapType",
            e.viewMapType,
          )("viewMapId", e.genericViewMapId + "genericHeader")(
            "totalColumns",
            12,
          )("gridstackOptions", e.gridstackOptions)("sfgData", e.sfgData)(
            "tableData",
            e.tableData,
          );
        }
      }
      function Y(f, k) {
        if ((1 & f && d._UZ(0, "app-ui-builder", 12), 2 & f)) {
          const e = d.oxw(2);
          d.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
            "gridKey",
            "body",
          )("viewMap", e.viewMap)("tabContainer", !0)(
            "viewMapType",
            e.viewMapType,
          )("viewMapId", e.viewMapId + "header")("totalColumns", 12)(
            "gridstackOptions",
            e.gridstackBodyOptions,
          )("autoHeight", !1)("isMagic", e.isMagicModeEnabled);
        }
      }
      function z(f, k) {
        if (
          (1 & f &&
            (d.TgZ(0, "div", 3),
            d.YNc(1, N, 2, 1, "div", 4),
            d.TgZ(2, "div", 5),
            d.YNc(3, J, 1, 15, "app-ui-builder", 6),
            d.YNc(4, Y, 1, 11, "app-ui-builder", 7),
            d.qZA()()),
          2 & f)
        ) {
          const e = d.oxw();
          d.xp6(1),
            d.Q6J("ngIf", !e.isMagicModeEnabled),
            d.xp6(2),
            d.Q6J(
              "ngIf",
              !e.isBodyLoading &&
                e.isPolicyPresent(e.genericGridsterPolicy.body),
            ),
            d.xp6(1),
            d.Q6J(
              "ngIf",
              !e.isBodyLoading && !e.noViewMapFound && e.collectionType,
            );
        }
      }
      function Q(f, k) {
        1 & f && d._UZ(0, "div", 13);
      }
      const X = [
        {
          path: "",
          component: (() => {
            class f {
              sendMsg() {
                this.socketService.sendMessage(
                  this.resourceId,
                  this.resourceId,
                  this.socketConnected,
                );
              }
              ngOnInit() {
                (this.otherViewMapsMappedAgainstFieldId = {}),
                  setTimeout(() => {
                    this.commonService.getDbConfig() &&
                      (this.collectionType =
                        this.commonService.getDbConfig().collectionType),
                      "workflows" == this.collection &&
                        "addRecord" != this.resourceId &&
                        (this.collectionType = !0);
                  }, 500),
                  this.route.url.includes("magic=true") &&
                    (this.isMagicModeEnabled = !0),
                  (this.pageListener = this.commonService
                    .getPageListener()
                    .pipe((0, R.h)((e) => 0 == e || "object" == typeof e))
                    .subscribe((e) => {
                      if (0 == e) {
                        (this.viewMap =
                          this.commonService.getViewDetails().viewMap),
                          (this.viewMapId =
                            this.commonService.getViewDetails().viewMapId),
                          console.log(
                            "get page listener ",
                            e,
                            this.viewMapTypes,
                          );
                        const t = this.commonService.getViewMapMode();
                        this.viewMapTypes.length > 0 && !t
                          ? (this.getViewMap(this.viewMapTypes[0]._id, !0, !1),
                            void 0 !== this.viewMapTypes[1] &&
                              this.getViewMap(this.viewMapTypes[1]._id, !1, !1))
                          : t &&
                            (console.log("$viewMapModeEnabled"),
                            this.getViewMap(
                              this.typeId,
                              "00000000" == this.typeId,
                            ));
                      } else if (e.tabKey && e.viewMapId && e.tabContainerId) {
                        let t = {},
                          i = !1;
                        this.entireTypeViewMap &&
                        this.entireTypeViewMap._id == e.viewMapId
                          ? (t = structuredClone(this.entireTypeViewMap))
                          : this.entireCommonViewMap &&
                            this.entireCommonViewMap._id == e.viewMapId &&
                            ((t = structuredClone(this.entireCommonViewMap)),
                            (i = !0));
                        let s = t.view.body[e.tabContainerId].childs;
                        if (s) {
                          let r = s[e.tabKey].childs;
                          if (r) {
                            let l = {},
                              p = [];
                            (0, n.t0)(r, l, p, "", [], []),
                              this.getTabData("", l, p, e, i),
                              console.log("These are the keys", l, p);
                          }
                        }
                      }
                    })),
                  (this.subscription = this.commonService
                    .getCtaListener()
                    .subscribe((e) => {
                      e.cta &&
                        0 == e.cta.click?.type &&
                        this.ctaFunctionCaller(e);
                    })),
                  (this.viewMapRecordSubscription = this.commonService
                    .getViewmapModeSubscription()
                    .subscribe((e) => {
                      if (!e && this.viewMapMode) {
                        console.log(
                          "$viewmapRecordSubscription url ",
                          this.route.url,
                        );
                        let t = this.route.url;
                        (t = t.replace("detail", "list")),
                          this.route.navigateByUrl(t);
                      }
                      this.viewMapMode = e;
                    })),
                  (this.commonViewMapSubscription = this.commonService
                    .getCommonViewMapSubscription()
                    .subscribe((e) => {
                      e.hasOwnProperty("isCommon") &&
                        (null == this.viewMapTypes &&
                          (this.viewMapTypes.push([]),
                          this.viewMapTypes.push([])),
                        (this.viewMapTypes[0] = { _id: "00000000" }),
                        (this.isGenericSelected = e.isCommon)),
                        e.hasOwnProperty("id") &&
                          null != e.id &&
                          (null == this.viewMapTypes &&
                            (this.viewMapTypes.push([]),
                            this.viewMapTypes.push([])),
                          (this.viewMapTypes[1] = { _id: e.id }),
                          this.getViewMap(e.id, !1, !0));
                    })),
                  this.activatedRoute.queryParams.subscribe((e) => {
                    if (
                      (this.commonService.resetGlobalFormValue(),
                      null != e.resourceType &&
                        (this.resourceType = e.resourceType),
                      null != e.resourceId)
                    )
                      this.resourceId &&
                        this.socketService.leaveRoom(
                          this.collection + this.resourceId,
                          this.socketConnected,
                        ),
                        (this.resourceId = e.resourceId),
                        this.commonService.setResourceID(this.resourceId);
                    else if ("true" != e.magic) {
                      const s = this.route.url.replace("detail", "list");
                      this.route.navigateByUrl(s);
                    }
                    null != e.collection &&
                      ((this.collection = e.collection),
                      "workflows" == this.collection && (this.isWorkflow = !0)),
                      null != e.collectionId &&
                        (this.collectionId = e.collectionId),
                      null != e.typeId && (this.typeId = e.typeId),
                      this.isMagicModeEnabled ||
                        (this.socketConnected = this.socketService.connect(
                          this.commonService,
                          this.collection,
                          this.resourceId,
                        )),
                      null != e.magic && (this.isMagicModeEnabled = e.magic),
                      void 0 !== e.key &&
                        ((this.navigationKey = e.key),
                        this.commonService.setNavigationKey(e.key));
                    const t = this.commonService.getViewMapMode();
                    if (this.isMagicModeEnabled && null == this.resourceId)
                      t &&
                        (console.log("$viewMapModeEnabled"),
                        this.getViewMap(this.typeId, !1));
                    else if ("addRecord" == this.resourceId)
                      this.getViewMap("00000000", !0, !1);
                    else if ("addResource" == this.resourceId)
                      if (
                        null !=
                        this.commonService.getselectElementForAddResource()
                      )
                        this.getViewMap("00000000", !0, !1, !0),
                          this.getViewMap(this.resourceType, !1, !1, !0);
                      else {
                        const r = this.activatedRoute.snapshot.queryParams;
                        this.route.navigate(["list"], {
                          queryParams: {
                            key: this.navigationKey,
                            collection: r.collection,
                            collectionId: r.collectionId,
                            tabId: r.tabId,
                          },
                        });
                      }
                    else this.getViewMap();
                    const i = this.commonService.getNavbarPolicy();
                    if (i && i.body) {
                      const s = i.body;
                      Object.keys(s).forEach((r) => {
                        s[r].key == this.navigationKey &&
                          ((this.collectionType =
                            s[r].dbConfig?.collectionType),
                          "workflows" == this.collection &&
                            "addRecord" != this.resourceId &&
                            (this.collectionType = !0));
                      });
                    }
                  }),
                  (this.getTriggerGetViewMapSubscription = this.commonService
                    .getTriggerGetViewMap()
                    .subscribe((e) => {
                      if (e.length > 0) {
                        this.viewMapTypes = e;
                        let t = [];
                        if (
                          (e.forEach((i) => {
                            t.push(i._id);
                          }),
                          JSON.stringify(t) !=
                            JSON.stringify(this.viewMapDataArray))
                        ) {
                          console.log("trigger getViewMap"),
                            (this.viewMapDataArray = t),
                            this.commonService.getDeveloperMode();
                          const s = this.commonService.getViewMapMode();
                          console.log("$viewMapModeEnabled", s),
                            null != this.resourceId || s
                              ? this.getViewMap(this.typeId, !1)
                              : (this.getViewMap(e[0]._id, !0),
                                void 0 !== e[1] &&
                                  this.getViewMap(e[1]._id, !1),
                                1 == e.length &&
                                  "workflows" != this.collection &&
                                  (this.noViewMapFound = !0));
                        }
                      }
                    })),
                  (this.magicListener = this.commonService
                    .getMagicModeToggle()
                    .subscribe((e) => {
                      "boolean" == typeof e.isMagicEnabled &&
                        (this.isMagicModeEnabled = e.isMagicEnabled);
                    }));
              }
              ngOnDestroy() {
                this.commonService.setOtherViewMaps({});
                for (let e in this.widgetsViewMapPerCardInCommon)
                  this.widgetsViewMapPerCardInCommon[e] = void 0;
                this.socketConnected &&
                  this.socketService.leaveRoom(
                    this.collection + this.resourceId,
                    this.socketConnected,
                  ),
                  this.subscription && this.subscription.unsubscribe(),
                  this.widgetDeleteSubscription &&
                    this.widgetDeleteSubscription.unsubscribe(),
                  this.pageListener && this.pageListener.unsubscribe(),
                  this.magicListener && this.magicListener.unsubscribe(),
                  this.getTriggerGetViewMapSubscription &&
                    (this.getTriggerGetViewMapSubscription.unsubscribe(),
                    this.commonService.setTriggerGetViewMap([])),
                  this.commonViewMapSubscription &&
                    this.commonViewMapSubscription.unsubscribe(),
                  this.commonService.resetGlobalFormValue(),
                  this.applyAffecteeSubscription &&
                    this.applyAffecteeSubscription.unsubscribe(),
                  this.viewMapRecordSubscription &&
                    this.viewMapRecordSubscription.unsubscribe();
              }
              ctaFunctionCaller(e) {
                if (e.cta && e.cta.click.detail?.url)
                  switch (e.cta.click.detail?.url) {
                    case "addWidgetModalInDetail":
                      this.addWidgetModal(e);
                      break;
                    case "addResource":
                      this.addResource(e);
                      break;
                    case "addRecord":
                      this.addRecord(e);
                      break;
                    case "globalSubmit":
                      this.globalSubmit(e);
                      break;
                    case "globalFetch":
                      this.globalFetch(e);
                      break;
                    case "changePassword":
                      this.changePassword(e);
                  }
              }
              constructor(e, t, i, s, r, l, p) {
                (this.backendService = e),
                  (this.commonService = t),
                  (this.route = i),
                  (this.activatedRoute = s),
                  (this.snackBar = r),
                  (this.dialog = l),
                  (this.socketService = p),
                  (this.tableData = {}),
                  (this.sfgData = { sfg_type: "list" }),
                  (this.viewMapId = ""),
                  (this.genericViewMapId = ""),
                  (this.viewMapTypes = []),
                  (this.collectionType = !1),
                  (this.isGenericSelected = !0),
                  (this.genericContainerHeight = 0),
                  (this.isMagicModeEnabled = !1),
                  (this.isBodyLoading = !1),
                  (this.noViewMapFound = !1),
                  (this.otherViewMaps = []),
                  (this.gridsterPolicy = { header: {}, body: {}, footer: {} }),
                  (this.genericGridsterPolicy = {
                    header: {},
                    body: {},
                    footer: {},
                  }),
                  (this.gridstackHeaderOptions = {
                    staticGrid: !0,
                    animate: !1,
                    handle: ".drag",
                    disableDrag: !1,
                    disableResize: !0,
                    cellHeight: 16,
                    margin: 0,
                    float: !0,
                    minRow: 10,
                    acceptWidgets: !1,
                    draggable: { handle: ".drag", scroll: !0 },
                  }),
                  (this.isLoading = !0),
                  (this.isWorkflow = !1),
                  (this.widgetViewMapsInCommon = []),
                  (this.widgetDataPerCanvasKeyInCommon = {}),
                  (this.widgetDataPerCanvasKeyInType = {}),
                  (this.gridstackOptions = {
                    staticGrid: !1,
                    animate: !1,
                    handle: ".drag",
                    disableDrag: !1,
                    disableResize: !0,
                    cellHeight: 16,
                    margin: 0,
                    float: !1,
                    minRow: 10,
                    acceptWidgets: function (g) {
                      let a = g.getAttribute("id") || "0",
                        h = g.querySelector(".grid-stack-content");
                      return "components" == a && "1" == (h ? h.id : "");
                    },
                    draggable: { handle: ".drag", scroll: !0 },
                  }),
                  (this.gridstackBodyOptions = {
                    staticGrid: !1,
                    animate: !1,
                    handle: ".drag",
                    disableDrag: !1,
                    disableResize: !0,
                    cellHeight: 16,
                    margin: 0,
                    float: !1,
                    minRow: 10,
                    acceptWidgets: function (g) {
                      let a = g.getAttribute("id") || "0",
                        h = g.querySelector(".grid-stack-content");
                      return "components" == a && "1" == (h ? h.id : "");
                    },
                    draggable: { handle: ".drag", scroll: !0 },
                  }),
                  (this.otherViewMapsMappedAgainstFieldId = {}),
                  (this.widgetsViewMapPerCardInType = []),
                  (this.widgetDataPerIdInType = []),
                  (this.widgetDataPerIdInCommon = []),
                  (this.widgetCardFieldsInType = []),
                  (this.widgetsViewMapPerCardInCommon = []),
                  (this.widgetViewMapsInType = []),
                  (this.widgetViewMaps = []),
                  (this.viewMapDataArray = []),
                  (this.viewMapMode = !1),
                  (this.developerMode = !1),
                  (this.typeId = ""),
                  (this.applyAffecteeSubscription = this.commonService
                    .getApplyAffectee()
                    .subscribe((g) => {
                      g &&
                        g.field &&
                        !this.isMagicModeEnabled &&
                        ((0, n.E0)(
                          g,
                          this.genericGridsterPolicy,
                          !0,
                          this.commonService,
                        ),
                        0 != Object.keys(this.gridsterPolicy).length &&
                          (0, n.E0)(
                            g,
                            this.gridsterPolicy,
                            !0,
                            this.commonService,
                          ));
                    }));
              }
              getViewMap(e, t, i, s) {
                const r = this.commonService.getUserCredentials();
                let l = {
                  orgs_id: r.orgId,
                  users_id: r.userId,
                  roles_id: r.roleId,
                  source: this.collectionId,
                  viewType: 2,
                };
                (null == i ||
                  ("workflows" == this.collection &&
                    "addRecord" != this.resourceId)) &&
                  (l.resourceId = this.resourceId),
                  null != e &&
                    e.length > 0 &&
                    "workflows" != this.collection &&
                    (l.type = e),
                  this.isMagicModeEnabled ||
                    ((this.isLoading = !0), (this.isBodyLoading = !0)),
                  (this.noViewMapFound = !1),
                  this.backendService.getViewMap(l).subscribe(
                    (p) => {
                      (this.getViewMapResult = p),
                        (this.isBodyLoading = !1),
                        this.processViewMapResponse(p, s, t),
                        (this.noViewMapFound = !1);
                    },
                    (p) => {
                      (this.isLoading = !1),
                        (this.isBodyLoading = !1),
                        (this.noViewMapFound = !0);
                    },
                  );
              }
              processViewMapResponse(e, t, i, s) {
                let r;
                (this.isLoading = !1),
                  null == this.viewMapTypes &&
                    (this.viewMapTypes.push([]), this.viewMapTypes.push([]));
                let l = 0,
                  p = {},
                  g = !1;
                if (
                  (e.result.viewmaps.forEach((a) => {
                    2 == a.viewType && (l += 1);
                  }),
                  (this.noViewMapFound =
                    !this.isMagicModeEnabled &&
                    "workflows" != this.collection &&
                    1 == l &&
                    null == t),
                  e.result.viewmaps.forEach((a) => {
                    "00000000" !== a.vType &&
                    2 == a.viewType &&
                    null == a.resourceId
                      ? ((r = a),
                        (this.viewMapId = a._id),
                        (this.viewMapType = a.vType),
                        (this.entireTypeViewMap = structuredClone(a)),
                        this.commonService.setResourceType(a.vType),
                        (this.viewMapTypes[1] = { _id: a.vType }))
                      : "00000000" == a.vType &&
                          2 == a.viewType &&
                          (null == a.resourceId ||
                            (a.resourceId && "00000000" == a.resourceId))
                        ? ((this.viewMapTypes[0] = { _id: "00000000" }),
                          (p = a),
                          (g = !0),
                          (this.entireCommonViewMap = structuredClone(a)))
                        : 4 == a.viewType
                          ? this.widgetViewMaps.push(structuredClone(a))
                          : 2 == a.viewType &&
                              a.resourceId &&
                              "00000000" != a.resourceId
                            ? ((r = a),
                              (this.viewMapId = a._id),
                              (this.entireTypeViewMap = structuredClone(a)),
                              (this.viewMapType = a.resourceId),
                              (this.viewMapTypes[1] = { _id: a.resourceId }),
                              this.commonService.setResourceType(a.vType))
                            : this.otherViewMaps.push(a);
                  }),
                  null != r)
                ) {
                  if (this.widgetViewMaps.length > 0) {
                    let y = [];
                    (0, n.aH)(this.widgetViewMaps, r.view.body, y),
                      (0, n.aH)(this.widgetViewMaps, r.view.header, y),
                      y.forEach((b) => {
                        let P = this.widgetViewMaps.find((S) => S._id == b);
                        this.widgetViewMapsInType.push(structuredClone(P));
                      }),
                      this.widgetViewMapsInType.forEach((b) => {
                        if (void 0 !== u) {
                          const [P, S, D, re, ne] = (0, n.BT)(
                            b.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          C.push(...S);
                        }
                        (w = { ...w, ...a }), (this.canvasKeysInType = u);
                      });
                  }
                  this.commonService.setCompleteViewMap(r),
                    (this.viewMap = structuredClone(r.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    );
                  const [a, h, o, m, u, c] = (0, n.BT)(
                    this.viewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                    {},
                  );
                  console.log("These are the tab Keys", c);
                  let v = "",
                    w = a,
                    C = h || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, n.YW)(
                      r.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(v, w, C, i, s, c);
                }
                g && this.getGenericViewMap(p, s);
              }
              getGenericViewMap(e, t) {
                this.commonService.getUserCredentials();
                let r = e;
                if (null != r) {
                  if (this.widgetViewMaps.length > 0) {
                    let v = [];
                    (0, n.aH)(this.widgetViewMaps, r.view.body, v),
                      (0, n.aH)(this.widgetViewMaps, r.view.header, v),
                      v.forEach((w) => {
                        let C = this.widgetViewMaps.find((y) => y._id == w);
                        C &&
                          this.widgetViewMapsInCommon.push(structuredClone(C));
                      }),
                      this.widgetViewMapsInCommon.forEach((w) => {
                        if (((this.getFieldViewIds = []), void 0 !== h)) {
                          const [C, y, b, P, S] = (0, n.BT)(
                            w.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          c.push(...y);
                        }
                        (u = { ...u, ...l }), (this.canvasKeysInCommon = h);
                      });
                  }
                  (this.genericViewMapId = r._id),
                    this.commonService.setCompleteViewMap(r),
                    (this.genericViewMap = structuredClone(r.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [l, p, g, a, h, o] = (0, n.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                    {},
                  );
                  let m = "",
                    u = l,
                    c = p || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, n.YW)(
                      r.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(m, u, c, !0, t, o);
                }
              }
              getViewData(e, t, i, s, r, l) {
                let p = (0, n.ZN)(t, "", [], e, "", "", "");
                const g = this.commonService.getUserCredentials(),
                  a = (0, n.p)(r?.readSource) ? 0 : r?.readSource;
                if (Object.keys(p).length > 1) {
                  this.resourceId &&
                    (p = { ...p, query: `_id eq '${this.resourceId}' ` });
                  const h = {
                    orgs_id: g.orgId,
                    users_id: g.userId,
                    roles_id: g.roleId,
                    fields: p,
                    fieldViews: i.filter((o) => null != o),
                    conditionSource: `getSource eq ${a}`,
                    collection: this.collection,
                  };
                  this.isMagicModeEnabled ||
                    ((this.isLoading = !0), (this.isBodyLoading = !0)),
                    this.backendService.readv4(h).subscribe(
                      (o) => {
                        if (
                          ((this.isLoading = !1),
                          (this.isBodyLoading = !1),
                          "addResource" === this.resourceId)
                        ) {
                          const m =
                            this.commonService.getselectElementForAddResource();
                          null != m &&
                            null ==
                              o.result.data[
                                `${this.collection.slice(0, -1)}types_id`
                              ] &&
                            (o.result.data[
                              `${this.collection.slice(0, -1)}types_id`
                            ] = m);
                        }
                        if (
                          (s
                            ? ((this.genericFields = o.result.fields),
                              (this.genericFieldViews = o.result.fieldView),
                              (this.genericdata = o.result.data || {}),
                              this.commonService.setViewInformation(
                                this.genericFields,
                                this.genericFieldViews,
                                this.genericdata,
                                !0,
                              ))
                            : ((this.fields = o.result.fields),
                              (this.fieldViews = o.result.fieldView),
                              (this.data = o.result.data || {}),
                              this.commonService.setViewInformation(
                                this.fields,
                                this.fieldViews,
                                this.data,
                                !1,
                              )),
                          s
                            ? (this.genericGridsterPolicy.header =
                                structuredClone(this.genericViewMap.header))
                            : (this.gridsterPolicy.header = structuredClone(
                                this.viewMap.header,
                              )),
                          s
                            ? (this.genericGridsterPolicy.body =
                                structuredClone(this.genericViewMap.body))
                            : (this.gridsterPolicy.body = structuredClone(
                                this.viewMap.body,
                              )),
                          this.viewMap &&
                            (this.gridsterPolicy.footer = structuredClone(
                              this.viewMap.footer,
                            )),
                          s)
                        ) {
                          if ("addRecord" == this.resourceId) {
                            const m = this.commonService.getNavbarPolicy().body;
                            (0, n.ln)(m, this.navigationKey);
                          }
                          this.makeGenericPolicy(),
                            this.commonService.emitGenericGridster(
                              this.genericGridsterPolicy,
                            ),
                            this.viewMapType ||
                              (this.commonService.emitGridster(
                                this.genericGridsterPolicy,
                              ),
                              (this.isBodyLoading = !1),
                              this.commonService.setMagicModeLoaderListener(
                                !1,
                              ));
                        } else
                          this.makePolicy(),
                            this.commonService.emitGridster(
                              this.gridsterPolicy,
                            ),
                            (this.isBodyLoading = !1),
                            this.commonService.setMagicModeLoaderListener(!1);
                        if (((0, n.fV)(this.commonService), s)) {
                          if (
                            ((this.widgetFieldsInCommon =
                              o.result.fields.filter((c) => 109 == c.fType)),
                            (this.widgetCardFieldsInCommon =
                              o.result.fields.filter((c) => 15 == c.fType)),
                            void 0 !== this.canvasKeysInCommon &&
                              this.canvasKeysInCommon.length > 0)
                          ) {
                            let c = this.getCanvasChilds(
                              this.genericGridsterPolicy.body,
                              this.canvasKeysInCommon[0],
                            );
                            this.canvasKeysInCommon.forEach((w) => {
                              (this.widgetDataPerCanvasKeyInCommon[w] = {}),
                                (this.widgetDataPerCanvasKeyInCommon[w] =
                                  o.result.data[w]);
                            }),
                              Object.keys(c || {}).forEach((w) => {
                                Object.keys(
                                  this.widgetViewMapsInCommon,
                                ).forEach((y) => {
                                  this.widgetViewMapsInCommon[y]._id ==
                                    c[w].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[w] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[y],
                                      ));
                                });
                              });
                          }
                          let m = Object.keys(
                              this.widgetsViewMapPerCardInCommon,
                            ),
                            u = [];
                          o.result.fields.forEach((c) => {
                            "widgets" == c.dbConfig.source && u.push(c);
                          }),
                            m.forEach((c, v) => {
                              let C = this.widgetCardFieldsInCommon.filter(
                                  (P) => P._id == c,
                                )[0].value,
                                y = this.widgetsViewMapPerCardInCommon[c],
                                b = o.result.data[
                                  this.canvasKeysInCommon[0]
                                ].filter((P) => P._id == C)[0];
                              (this.widgetDataPerIdInCommon[c] = b),
                                (0, n.BD)(
                                  y.view.header,
                                  structuredClone(u),
                                  o.result.fieldView,
                                  structuredClone(b),
                                ),
                                (0, n.BD)(
                                  y.view.body,
                                  structuredClone(u),
                                  o.result.fieldView,
                                  b,
                                );
                            }),
                            this.commonService.setWidgetData(
                              this.widgetDataPerIdInCommon,
                            ),
                            this.widgetReadInCommon(o.result.data);
                        } else {
                          if (
                            ((this.widgetFieldsInType = o.result.fields.filter(
                              (c) => 109 == c.fType,
                            )),
                            (this.widgetCardFieldsInType =
                              o.result.fields.filter((c) => 15 == c.fType)),
                            this.canvasKeysInType &&
                              this.canvasKeysInType.length > 0)
                          ) {
                            let c = {};
                            for (let w of this.canvasKeysInType) {
                              let C = this.getCanvasChilds(
                                this.gridsterPolicy.body,
                                w,
                              );
                              c = { ...c, ...C };
                            }
                            Object.keys(c || {}).forEach((w) => {
                              Object.keys(this.widgetViewMapsInType).forEach(
                                (y) => {
                                  this.widgetViewMapsInType[y]._id ==
                                    c[w].viewMapId &&
                                    (this.widgetsViewMapPerCardInType[w] =
                                      structuredClone(
                                        this.widgetViewMapsInType[y],
                                      ));
                                },
                              );
                            }),
                              this.canvasKeysInType.forEach((w) => {
                                (this.widgetDataPerCanvasKeyInType[w] = {}),
                                  (this.widgetDataPerCanvasKeyInType[w] =
                                    o.result.data[w]);
                              });
                          }
                          let m = Object.keys(this.widgetsViewMapPerCardInType),
                            u = [];
                          o.result.fields.forEach((c) => {
                            "widgets" == c.dbConfig.source && u.push(c);
                          }),
                            m.forEach((c, v) => {
                              let C = this.widgetCardFieldsInType.filter(
                                (P) => P._id == c,
                              )[0].value;
                              Array.isArray(C) && (C = C[0]);
                              let y = this.widgetsViewMapPerCardInType[c],
                                b = {};
                              this.canvasKeysInType.forEach((P) => {
                                o.result.data[P].forEach((D) => {
                                  D._id == C && (b = structuredClone(D));
                                });
                              }),
                                (this.widgetDataPerIdInType[c] =
                                  structuredClone(b)),
                                (0, n.BD)(
                                  y.view.header,
                                  structuredClone(u),
                                  structuredClone(o.result.fieldView),
                                  structuredClone(b),
                                ),
                                (0, n.BD)(
                                  y.view.body,
                                  structuredClone(u),
                                  structuredClone(o.result.fieldView),
                                  structuredClone(b),
                                );
                            }),
                            this.commonService.setWidgetData(
                              this.widgetDataPerIdInType,
                            ),
                            this.widgetReadInType(o.result.data);
                        }
                        l &&
                          Object.keys(l).length > 0 &&
                          this.fetchTabData(l, o.result.fieldView);
                      },
                      (o) => {
                        console.log("!! error from read"),
                          this.commonService.setMagicModeLoaderListener(!1),
                          (this.isBodyLoading = !1),
                          (this.isLoading = !1);
                      },
                    );
                } else
                  (this.isBodyLoading = !1),
                    (this.isLoading = !1),
                    s
                      ? ((this.genericGridsterPolicy.header = {}),
                        (this.genericGridsterPolicy.body = {}))
                      : ((this.gridsterPolicy.header = {}),
                        (this.gridsterPolicy.body = {}));
              }
              fetchTabData(e, t) {
                let i = Object.keys(e),
                  s = {};
                for (let r of t)
                  s[r._id] = {
                    x: r.view[1240]?.layout?.x,
                    field_id: r.fields_id,
                  };
                for (let r of i) {
                  let l = e[r],
                    p = "",
                    g = 1 / 0;
                  for (let h of l)
                    null != s[h] &&
                      s[h].x < g &&
                      ((p = s[h].field_id), (g = s[h].x));
                  let a = {
                    tabKey: p,
                    viewMapId: "00000058",
                    tabContainerId: r,
                  };
                  if (a.tabKey && a.viewMapId && a.tabContainerId) {
                    let h = {},
                      o = !1;
                    this.entireTypeViewMap &&
                    this.entireTypeViewMap._id == a.viewMapId
                      ? (h = structuredClone(this.entireTypeViewMap))
                      : this.entireCommonViewMap &&
                        this.entireCommonViewMap._id == a.viewMapId &&
                        ((o = !0),
                        (h = structuredClone(this.entireCommonViewMap)));
                    let m = h.view?.body[a.tabContainerId]?.childs;
                    if (m) {
                      let u = m[a.tabKey].childs;
                      if ((console.log("This is the viewMap", u), u)) {
                        let c = {},
                          v = [];
                        (0, n.t0)(u, c, v, "", [], []),
                          this.getTabData("", c, v, a, o),
                          console.log("These are the keys", c, v, u);
                      }
                    }
                  }
                }
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((t) => {
                  let i = this.widgetsViewMapPerCardInType[t._id];
                  const [s, r, l, p, g] = (0, n.BT)(i.view, {}, []);
                  let a = Object.keys(s);
                  this.widgetFieldsInType.forEach((h) => {
                    if (a.includes(h.key)) {
                      let o = t.value;
                      Array.isArray(o) && (o = o[0]);
                      let m = [];
                      this.canvasKeysInType.forEach((y) => {
                        e[y].forEach((P) => {
                          P._id == o && (m = P);
                        });
                      });
                      let u = m;
                      const c = this.commonService.getUserCredentials(),
                        v = {
                          orgs_id: c.orgId,
                          users_id: c.userId,
                          roles_id: c.roleId,
                          resourceId: u?._id,
                          fields: {},
                        };
                      v.fields[h.key] = 1;
                      let w = `[${u?.parameters?.map((y) => `'${y}'`).join(",")}]`,
                        C = `[${u?.resourceId.map((y) => `'${y}'`).join(",")}]`;
                      (v.fields.query = `parameters in ${w} and timeRange eq ${u?.timeRange} and resourceId in ${C} and source eq '${u?.source}' and mathOperation eq '${u?.mathOperation}'`),
                        this.backendService.readWidget(v).subscribe((y) => {
                          let b = u.options;
                          (b.series.data = y.body.result.data[h.key]),
                            (0, n.DG)(i.view.body, h.key, b),
                            (this.isBodyLoading = !1),
                            this.commonService.setWidgetDataListener(t._id);
                        });
                    }
                  });
                });
              }
              widgetReadInCommon(e) {
                this.widgetCardFieldsInCommon.forEach((t) => {
                  let i = this.widgetsViewMapPerCardInCommon[t._id];
                  const [s, r, l, p, g] = (0, n.BT)(i?.view, {}, []);
                  let a = Object.keys(s);
                  this.widgetFieldsInCommon.forEach((h) => {
                    if (a.includes(h.key)) {
                      console.log("This is the viewMap");
                      let o = t.value,
                        m = [];
                      this.canvasKeysInCommon.forEach((y) => {
                        m = e[y].filter((b) => b._id == o);
                      });
                      let u = m[0];
                      const c = this.commonService.getUserCredentials(),
                        v = {
                          orgs_id: c.orgId,
                          users_id: c.userId,
                          roles_id: c.roleId,
                          resourceId: u?._id,
                          fields: {},
                        };
                      v.fields[h.key] = 1;
                      let w = `[${u?.parameters?.map((y) => `'${y}'`).join(",")}]`,
                        C = `[${u?.resourceId.map((y) => `'${y}'`).join(",")}]`;
                      (v.fields.query = `parameters in ${w} and timeRange eq ${u?.timeRange} and resourceId in ${C} and source eq '${u?.source}' and mathOperation eq '${u?.mathOperation}'`),
                        this.backendService.readWidget(v).subscribe((y) => {
                          let b = u.options;
                          (b.series.data = y.body.result.data[h.key]),
                            (0, n.DG)(i.view.body, h.key, b),
                            (this.isBodyLoading = !1),
                            this.commonService.setWidgetDataListener(t._id);
                        });
                    }
                  });
                });
              }
              getCanvasChilds(e, t) {
                if (void 0 !== e)
                  for (let i in e) {
                    if (
                      e[i].key == t &&
                      !(0, n.p)(e[i].childs) &&
                      void 0 !== e[i].childs
                    )
                      return e[i].childs;
                    if (!(0, n.p)(e[i].childs) && void 0 !== e[i].childs) {
                      let s = this.getCanvasChilds(e[i].childs, t);
                      if (s) return s;
                    }
                  }
              }
              makePolicy() {
                (this.gridsterPolicy.header = structuredClone(
                  this.viewMap.header,
                )),
                  (0, n.BD)(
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
                  this.gridsterPolicy.body &&
                    (0, n.BD)(
                      this.gridsterPolicy.body,
                      this.fields,
                      this.fieldViews,
                      this.data,
                      0,
                      0,
                      0,
                      this.commonService,
                      null,
                      null,
                      null,
                      "body",
                    );
                const e = (0, n.qp)(this.gridsterPolicy.body, "1240", 26, []),
                  t = this.commonService.getMagicMode();
                e.forEach((i) => {
                  const s = (0, n.XK)(i[1240].childs, V.Fv, "1240", t),
                    r = Math.max(s.maxHeight[0], s.maxHeight[1]);
                  i[1240].layout.rows = Math.ceil(1.5 * r) + 5;
                });
              }
              returnChilds(e) {
                return Object.keys(e || {});
              }
              makeGenericPolicy() {
                (this.genericGridsterPolicy.header = structuredClone(
                  this.genericViewMap.header,
                )),
                  (0, n.BD)(
                    this.genericGridsterPolicy.header,
                    this.genericFields,
                    this.genericFieldViews,
                    this.genericdata,
                    0,
                    0,
                    0,
                    this.commonService,
                  ),
                  ("addRecord" === this.resourceId ||
                    "addResource" === this.resourceId) &&
                    Object.keys(this.genericGridsterPolicy.header).forEach(
                      (i) => {
                        if (
                          this.genericGridsterPolicy.header[i] &&
                          "name" === this.genericGridsterPolicy.header[i].key
                        )
                          if ("addRecord" === this.resourceId)
                            (this.genericGridsterPolicy.header[i].fValue =
                              "Add Record"),
                              (this.genericGridsterPolicy.header[
                                i
                              ][1240].fValue = "Add Record");
                          else {
                            const s =
                              this.commonService.getselectElementForAddResource();
                            this.genericGridsterPolicy.header[i] &&
                              (this.genericGridsterPolicy.header[i].fValue =
                                `Add ${s?.name}`),
                              this.genericGridsterPolicy.header[i][1240] &&
                                (this.genericGridsterPolicy.header[
                                  i
                                ][1240].fValue = `Add ${s?.name}`);
                          }
                        else
                          this.genericGridsterPolicy.header[i] &&
                            "fetch" ===
                              this.genericGridsterPolicy.header[i].key &&
                            ("addRecord" === this.resourceId ||
                              "addResource" === this.resourceId) &&
                            (this.genericGridsterPolicy.header[i][1240] &&
                              ((this.genericGridsterPolicy.header[
                                i
                              ][1240].visible.isVisible = !1),
                              (this.genericGridsterPolicy.header[
                                i
                              ][1240].isVisible = !1)),
                            this.genericGridsterPolicy.header[i] &&
                              ((this.genericGridsterPolicy.header[
                                i
                              ].visible.isVisible = !1),
                              (this.genericGridsterPolicy.header[i].isVisible =
                                !1)));
                      },
                    ),
                  (this.genericGridsterPolicy.body = structuredClone(
                    this.genericViewMap.body,
                  )),
                  (0, n.BD)(
                    this.genericGridsterPolicy.body,
                    this.genericFields,
                    this.genericFieldViews,
                    this.genericdata,
                    0,
                    0,
                    0,
                    this.commonService,
                  );
                const e = (0, n.qp)(
                    this.genericGridsterPolicy.body,
                    "1240",
                    26,
                    [],
                  ),
                  t = this.commonService.getMagicMode();
                e.forEach((i) => {
                  const s = (0, n.XK)(i[1240].childs, V.Fv, "1240", t),
                    r = Math.max(s.maxHeight[0], s.maxHeight[1]);
                  (i[1240].layout.rows = Math.ceil(1.5 * r) + 3),
                    (this.genericContainerHeight = 1.5 * r * 16 + 48);
                });
              }
              addRecord(e) {
                if ("addRecord" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  const s = (0, n.zx)(i.oldValue, i.newValue, !1);
                  let r = Object.keys(s),
                    l = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      r,
                    );
                  r.length > 0 &&
                    (l = l.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, r),
                    ));
                  let p = V.an;
                  const g = Object.keys(s);
                  for (let a of g) {
                    const h = l.find((o) => o[a]);
                    if (
                      h &&
                      ((p = (0, n.dl)(h[a], s, a, this.snackBar)), p === V.an)
                    )
                      return;
                  }
                  if (p === V.MR) {
                    const a = this.commonService.getUserCredentials(),
                      h = {
                        orgs_id: a.orgId,
                        users_id: a.userId,
                        roles_id: a.roleId,
                        data: [s],
                        collection: this.collection,
                        viewMapId: this.genericViewMapId,
                        action: 1,
                      };
                    Object.keys(s).length > 0 &&
                      ((this.isBodyLoading = !0),
                      this.backendService.write(h).subscribe(
                        (o) => {
                          let m = (0, n.wI)(o.data);
                          if (m.success) {
                            let u = !1;
                            if (
                              ((this.isBodyLoading = !1),
                              o.data.forEach((c) => {
                                V.UP.includes(c.status) ||
                                  ((u = !0),
                                  this.snackBar.openFromComponent(
                                    I.B,
                                    (0, n.Wq)([], c.message, "write"),
                                  ));
                              }),
                              !u)
                            ) {
                              this.commonService.resetGlobalFormValue();
                              const c =
                                this.activatedRoute.snapshot.queryParams;
                              this.route.navigate(["/list"], {
                                queryParams: {
                                  collection: c.collection,
                                  collectionId: c.collectionId,
                                  tabId: c.tabId,
                                },
                              });
                            }
                          } else
                            (this.isBodyLoading = !1),
                              this.snackBar.openFromComponent(
                                I.B,
                                (0, n.Wq)(
                                  [],
                                  o.data[m.failedIndex || 0].message,
                                  "write",
                                ),
                              );
                        },
                        (o) => {
                          (this.isBodyLoading = !1),
                            this.snackBar.openFromComponent(
                              I.B,
                              (0, n.Wq)([], o.error.message),
                            );
                        },
                      )),
                      console.log("Add Record has been called");
                  } else
                    this.snackBar.openFromComponent(
                      I.B,
                      (0, n.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addResource(e) {
                if ("addResource" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  const s = (0, n.zx)(i.oldValue, i.newValue, !1);
                  let r = Object.keys(s),
                    l = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      r,
                    );
                  r.length > 0 &&
                    (l = l.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, r),
                    ));
                  let p = V.an;
                  const g = Object.keys(s);
                  for (let a of g) {
                    const h = l.find((o) => o[a]);
                    if (
                      h &&
                      ((p = (0, n.dl)(h[a], s, a, this.snackBar)), p === V.an)
                    )
                      return;
                  }
                  if (p === V.MR) {
                    s[
                      this.collection.substring(0, this.collection.length - 1) +
                        "types_id"
                    ] = this.resourceType;
                    const h = this.commonService.getUserCredentials(),
                      o = {
                        orgs_id: h.orgId,
                        users_id: h.userId,
                        roles_id: h.roleId,
                        data: [s],
                        collection: this.collection,
                        viewMapId: [this.genericViewMapId],
                        action: 1,
                        typeId: this.resourceType,
                      };
                    this.viewMapId && o.viewMapId.push(this.viewMapId),
                      Object.keys(s).length > 0 &&
                        (console.log("updated data in global save", o),
                        (this.isBodyLoading = !0),
                        this.backendService.write(o).subscribe(
                          (m) => {
                            let u = (0, n.wI)(m.data);
                            if (u.success) {
                              let c = !1;
                              if (
                                ((this.isBodyLoading = !1),
                                m.data.forEach((v) => {
                                  V.UP.includes(v.status) ||
                                    ((c = !0),
                                    this.snackBar.openFromComponent(
                                      I.B,
                                      (0, n.Wq)([], v.message, "write"),
                                    ));
                                }),
                                c)
                              )
                                (this.isBodyLoading = !1),
                                  this.snackBar.openFromComponent(
                                    I.B,
                                    (0, n.Wq)([], m.data[0].message, "write"),
                                  );
                              else {
                                const v =
                                  this.activatedRoute.snapshot.queryParams;
                                if (
                                  (this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: v.collection,
                                      collectionId: v.collectionId,
                                      tabId: v.tabId,
                                    },
                                  }),
                                  !c)
                                ) {
                                  const w =
                                    this.activatedRoute.snapshot.queryParams;
                                  this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: w.collection,
                                      collectionId: w.collectionId,
                                      tabId: w.tabId,
                                    },
                                  });
                                }
                              }
                            } else
                              (this.isBodyLoading = !1),
                                this.snackBar.openFromComponent(
                                  I.B,
                                  (0, n.Wq)(
                                    [],
                                    m.data[u.failedIndex || 0].message,
                                    "write",
                                  ),
                                );
                          },
                          (m) => {
                            console.log("!! error from updateAPI"),
                              (this.isBodyLoading = !1),
                              this.snackBar.openFromComponent(
                                I.B,
                                (0, n.Wq)([], m.error.message),
                              );
                          },
                        ));
                  } else
                    this.snackBar.openFromComponent(
                      I.B,
                      (0, n.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let t,
                    i,
                    s = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let l = (0, n.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== l && (t = l);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let l = (0, n.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== l && (i = l);
                  }
                  if (void 0 !== t && null == i) {
                    let l = [];
                    Object.keys(t.childs).forEach((g) => {
                      l.push(t.childs[g][1240].layout);
                    }),
                      (s = {
                        widgets: structuredClone(Object.values(t.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: t.key,
                          viewMapId: this.entireCommonViewMap._id,
                          viewMap: this.entireCommonViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: l,
                      });
                  } else if (null == t && void 0 !== i) {
                    let l = [];
                    Object.keys(i.childs).forEach((g) => {
                      l.push(i.childs[g][1240].layout);
                    }),
                      (s = {
                        widgets: structuredClone(Object.values(i.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: i.key,
                          viewMapId: this.entireTypeViewMap._id,
                          viewMap: this.entireTypeViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: l,
                      });
                  } else console.error("No Canvas Found");
                  this.dialog.open(K.I, {
                    height: "75vh",
                    width: "60vw",
                    data: s,
                  });
                }
              }
              changePassword(e) {
                console.log("change password called in detail view"),
                  this.dialog.open(W, { height: "29vh", width: "24vw" });
              }
              globalFetch(e) {
                (this.isBodyLoading = !0),
                  this.processViewMapResponse(this.getViewMapResult, !1, !1, e);
              }
              globalSubmit(e) {
                const t = this.commonService.getGlobalFormValue(),
                  i = (0, n.zx)(t.oldValue, t.newValue);
                console.log("Global Submit has been called");
                let s = Object.keys(i),
                  r = this.findMatchingFields(
                    this.genericGridsterPolicy.body,
                    s,
                  );
                s.length > 0 &&
                  (r = r.concat(
                    this.findMatchingFields(this.gridsterPolicy.body, s),
                  ));
                let l = V.MR;
                if (!this.isMagicModeEnabled) {
                  const g = Object.keys(i);
                  for (let a of g) {
                    const h = r.find((o) => o[a]);
                    if (
                      h &&
                      ((l = (0, n.dl)(h[a], i, a, this.snackBar)), l === V.an)
                    )
                      return;
                  }
                }
                if (0 == Object.keys(i).length)
                  return void this.snackBar.openFromComponent(I.B, {
                    duration: 2e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "No changes to save" },
                  });
                let p = {};
                if (
                  ((p =
                    (0, n.p)(e.partialEdit) || e.partialEdit
                      ? i
                      : (0, n.cg)(t.oldValue, t.newValue)),
                  l === V.MR)
                ) {
                  const g = this.commonService.getUserCredentials();
                  i._id = this.resourceId;
                  let a = {
                    orgs_id: g.orgId,
                    users_id: g.userId,
                    roles_id: g.roleId,
                    data: [p],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId],
                    action: 1,
                  };
                  "workflows" == this.collection && delete a.typeId,
                    this.viewMapId && a.viewMapId.push(this.viewMapId),
                    console.log("updated data in global save", a),
                    (this.isBodyLoading = !0),
                    this.backendService.updateAPI(a).subscribe(
                      (h) => {
                        let o = (0, n.wI)(h.data);
                        if (o.success) {
                          const m = (0, n.nO)(h.data[0].data);
                          (this.data = { ...this.data, ...m }),
                            (this.genericdata = { ...this.genericdata, ...m }),
                            this.viewMap && this.makePolicy(),
                            this.makeGenericPolicy(),
                            this.commonService.resetGlobalFormValue(),
                            (this.isBodyLoading = !1),
                            this.snackBar.openFromComponent(
                              I.B,
                              (0, n.Wq)(h.data, h.message),
                            );
                        } else
                          this.snackBar.openFromComponent(
                            I.B,
                            (0, n.Wq)([], h.data[o.failedIndex || 0].message),
                          );
                      },
                      (h) => {
                        console.log("!! error from updateAPI"),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            I.B,
                            (0, n.Wq)([], ""),
                          );
                      },
                    );
                }
              }
              findMatchingFields(e, t) {
                let i = [];
                for (const s in e) {
                  const r = e[s];
                  let l;
                  if (
                    (r.key &&
                      ((l = t.indexOf(r.key)),
                      -1 !== l && (i.push({ [r.key]: r }), t.splice(l, 1))),
                    r.childs)
                  ) {
                    const p = this.findMatchingFields(r.childs, t);
                    i = i.concat(p);
                  }
                  if (0 === t.length) break;
                }
                return i;
              }
              deleteWidgetField(e) {
                const t = this.commonService.getUserCredentials(),
                  i = {
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
                    collection: "fields",
                    resourceIds: [e._id],
                  };
                (this.isBodyLoading = !0),
                  this.backendService.delete(i).subscribe(
                    (s) => {
                      console.log("!! response from delete"),
                        this.deleteWidgetFieldView(e);
                    },
                    (s) => {
                      console.log("!! error from delete");
                    },
                  );
              }
              deleteWidgetFieldView(e) {
                const t = this.commonService.getUserCredentials();
                this.backendService
                  .delete({
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
                    collection: "fieldviews",
                    resourceIds: [e.fieldviews_id],
                  })
                  .subscribe(
                    (s) => {
                      this.removeWidgetFromViewMap(e);
                    },
                    (s) => {},
                  );
              }
              removeWidgetFromViewMap(e) {
                let i,
                  t = !1;
                if (e.fieldviews_id) {
                  let s = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireCommonViewMap.view.body,
                      e.fieldviews_id,
                    ),
                    r = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireTypeViewMap.view.body,
                      e.fieldviews_id,
                    );
                  if (
                    (s && !r
                      ? ((t = (0, n.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireCommonViewMap))
                      : !s &&
                        r &&
                        ((t = (0, n.QM)(
                          this.entireTypeViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireTypeViewMap)),
                    t)
                  ) {
                    const l = this.commonService.getUserCredentials();
                    this.backendService
                      .updateAPI({
                        orgs_id: l.orgId,
                        users_id: l.userId,
                        roles_id: l.roleId,
                        data: [{ _id: i._id, view: i.view }],
                        action: 1,
                        collection: "viewmaps",
                      })
                      .subscribe(
                        (a) => {
                          let h = (0, n.wI)(a.data);
                          h.success
                            ? this.updateResource(e, i, s, r)
                            : this.snackBar.openFromComponent(
                                I.B,
                                (0, n.Wq)(
                                  [],
                                  a.data[h.failedIndex || 0].message,
                                ),
                              );
                        },
                        (a) => {},
                      );
                  }
                }
              }
              updateResource(e, t, i, s) {
                let p,
                  r = [],
                  l = [];
                i && !s
                  ? ((l = structuredClone(this.widgetCardFieldsInCommon)),
                    (p = this.widgetDataPerCanvasKeyInCommon))
                  : !i &&
                    s &&
                    ((l = structuredClone(this.widgetCardFieldsInType)),
                    (p = this.widgetDataPerCanvasKeyInType));
                let g = {};
                void 0 !== p[e.canvasId] &&
                  p[e.canvasId].forEach((o) => {
                    o._id !== e.resourceId && r.push(o._id);
                  }),
                  (g._id = this.resourceId),
                  (g[e.canvasId] = r);
                const a = this.commonService.getUserCredentials(),
                  h = {
                    orgs_id: a.orgId,
                    users_id: a.userId,
                    roles_id: a.roleId,
                    data: [g],
                    collection: this.collection,
                    viewMapId: t._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (h.typeId = this.viewMapType),
                  this.backendService.updateAPI(h).subscribe(
                    (o) => {
                      let m = (0, n.wI)(o.data);
                      m.success
                        ? (this.isBodyLoading = !1)
                        : this.snackBar.openFromComponent(
                            I.B,
                            (0, n.Wq)([], o.data[m.failedIndex || 0].message),
                          );
                    },
                    (o) => {},
                  );
              }
              checkIfFieldViewIsPresentInViewMap(e, t) {
                for (let i in e)
                  if (
                    e.hasOwnProperty(i) &&
                    (e[i].fieldviews_id === t ||
                      (e[i].childs &&
                        this.checkIfFieldViewIsPresentInViewMap(
                          e[i].childs,
                          t,
                        )))
                  )
                    return !0;
                return !1;
              }
              getTabData(e, t, i, s, r, l) {
                console.log(
                  "$getting generic view map",
                  r,
                  structuredClone(l),
                  s,
                );
                let p = (0, n.ZN)(t, "", [], e, "", "", "");
                const g = this.commonService.getUserCredentials(),
                  a = (0, n.p)(l?.readSource) ? 0 : l?.readSource;
                if (Object.keys(p).length > 1) {
                  const h = {
                    orgs_id: g.orgId,
                    users_id: g.userId,
                    roles_id: g.roleId,
                    fields: { ...p, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: i.filter((o) => null != o),
                    conditionSource: `getSource eq ${a}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(h).subscribe(
                    (o) => {
                      if (
                        (r
                          ? (this.genericFields.concat(o.result.fields),
                            this.genericFieldViews.concat(o.result.fieldView),
                            (this.genericdata = {
                              ...this.genericdata,
                              ...o.result.data,
                            }),
                            this.commonService.setViewInformation(
                              this.genericFields,
                              this.genericFieldViews,
                              this.genericdata,
                              !0,
                            ))
                          : (this.fields.concat(o.result.fields),
                            this.fieldViews.concat(o.result.fieldView),
                            (this.data = { ...this.data, ...o.result.data }),
                            this.commonService.setViewInformation(
                              this.fields,
                              this.fieldViews,
                              this.data,
                              !1,
                            )),
                        r)
                      ) {
                        (0, n.BD)(
                          this.genericGridsterPolicy.body[
                            s.tabContainerId
                          ][1240].childs[s.tabKey].childs,
                          o.result.fields,
                          o.result.fieldView,
                          this.genericdata,
                          0,
                          0,
                          0,
                          this.commonService,
                        );
                        const m = (0, n.qp)(
                            this.genericGridsterPolicy.body[
                              s.tabContainerId
                            ][1240].childs[s.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          u = this.commonService.getMagicMode();
                        m.forEach((c) => {
                          const v = (0, n.XK)(c[1240].childs, V.Fv, "1240", u),
                            w = Math.max(v.maxHeight[0], v.maxHeight[1]);
                          (c[1240].layout.rows = Math.ceil(1.5 * w) + 5),
                            console.log("This is the container object", c);
                        }),
                          (s.type = "policy"),
                          this.commonService.setTabPolicy(s),
                          this.commonService.emitGenericGridster(
                            this.genericGridsterPolicy,
                          ),
                          this.viewMapType ||
                            (this.commonService.emitGridster(
                              this.genericGridsterPolicy,
                            ),
                            this.commonService.setMagicModeLoaderListener(!1));
                      } else {
                        (0, n.BD)(
                          this.gridsterPolicy.body[s.tabContainerId][1240]
                            .childs[s.tabKey].childs,
                          o.result.fields,
                          o.result.fieldView,
                          this.data,
                          0,
                          0,
                          0,
                          this.commonService,
                          null,
                          null,
                          null,
                          "body",
                        );
                        const m = (0, n.qp)(
                            this.gridsterPolicy.body[s.tabContainerId][1240]
                              .childs[s.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          u = this.commonService.getMagicMode();
                        m.forEach((c) => {
                          const v = (0, n.XK)(c[1240].childs, V.Fv, "1240", u),
                            w = Math.max(v.maxHeight[0], v.maxHeight[1]);
                          (c[1240].layout.rows = Math.ceil(1.5 * w) + 5),
                            console.log("This is the container object", c);
                        }),
                          (s.type = "policy"),
                          this.commonService.setTabPolicy(s),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          this.commonService.setMagicModeLoaderListener(!1);
                      }
                      console.log("ADDINGAFECTE"),
                        (0, n.fV)(this.commonService);
                    },
                    (o) => {
                      console.log("!! error from read", o),
                        this.commonService.setMagicModeLoaderListener(!1),
                        (this.isBodyLoading = !1),
                        (this.isLoading = !1);
                    },
                  );
                } else
                  (this.isBodyLoading = !1),
                    (this.isLoading = !1),
                    r
                      ? ((this.genericGridsterPolicy.header = {}),
                        (this.genericGridsterPolicy.body = {}))
                      : ((this.gridsterPolicy.header = {}),
                        (this.gridsterPolicy.body = {}));
              }
              utcToEpoch(e) {
                const t = new Date(e);
                return Math.floor(t.getTime() / 1e3);
              }
              throwError(e) {
                this.snackBar.openFromComponent(I.B, (0, n.Wq)([], e));
              }
              isNumeric(e) {
                return /^\d+$/.test(e);
              }
              isPolicyPresent(e) {
                return Object.keys(e).length > 0;
              }
              static #e = (this.ɵfac = function (t) {
                return new (t || f)(
                  d.Y36(x.v),
                  d.Y36(E.v),
                  d.Y36(T.F0),
                  d.Y36(T.gz),
                  d.Y36(O.ux),
                  d.Y36(B.uw),
                  d.Y36(q.$),
                );
              });
              static #i = (this.ɵcmp = d.Xpm({
                type: f,
                selectors: [["app-detail-view"]],
                decls: 3,
                vars: 3,
                consts: [
                  [4, "ngIf"],
                  ["class", "detailViewComponent", 4, "ngIf"],
                  ["class", "overlayDetailLoader", 4, "ngIf"],
                  [1, "detailViewComponent"],
                  ["class", "headerdetailView", 4, "ngIf"],
                  [1, "bodydetailView"],
                  [
                    "class",
                    "unselectedOverlay",
                    3,
                    "ngStyle",
                    "autoHeight",
                    "bgColor",
                    "tabContainer",
                    "gridsterPolicy",
                    "gridKey",
                    "viewMap",
                    "viewMapType",
                    "viewMapId",
                    "totalColumns",
                    "gridstackOptions",
                    "sfgData",
                    "tableData",
                    4,
                    "ngIf",
                  ],
                  [
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "gridKey",
                    "viewMap",
                    "tabContainer",
                    "viewMapType",
                    "viewMapId",
                    "totalColumns",
                    "gridstackOptions",
                    "autoHeight",
                    "isMagic",
                    4,
                    "ngIf",
                  ],
                  [1, "headerdetailView"],
                  [
                    3,
                    "bgColor",
                    "gridstackOptions",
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
                    "gridstackOptions",
                    "gridsterPolicy",
                    "gridKey",
                    "viewMap",
                    "viewMapId",
                    "totalColumns",
                  ],
                  [
                    1,
                    "unselectedOverlay",
                    3,
                    "ngStyle",
                    "autoHeight",
                    "bgColor",
                    "tabContainer",
                    "gridsterPolicy",
                    "gridKey",
                    "viewMap",
                    "viewMapType",
                    "viewMapId",
                    "totalColumns",
                    "gridstackOptions",
                    "sfgData",
                    "tableData",
                  ],
                  [
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "gridKey",
                    "viewMap",
                    "tabContainer",
                    "viewMapType",
                    "viewMapId",
                    "totalColumns",
                    "gridstackOptions",
                    "autoHeight",
                    "isMagic",
                  ],
                  [1, "overlayDetailLoader"],
                ],
                template: function (t, i) {
                  1 & t &&
                    (d.YNc(0, H, 1, 0, "app-breadcrumb", 0),
                    d.YNc(1, z, 5, 3, "div", 1),
                    d.YNc(2, Q, 1, 0, "div", 2)),
                    2 & t &&
                      (d.Q6J("ngIf", !i.isMagicModeEnabled),
                      d.xp6(1),
                      d.Q6J("ngIf", !i.isBodyLoading),
                      d.xp6(1),
                      d.Q6J("ngIf", i.isBodyLoading));
                },
                dependencies: [F.O5, F.PC, j.q, $.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}',
                ],
              }));
            }
            return f;
          })(),
        },
      ];
      let ee = (() => {
        class f {
          static #e = (this.ɵfac = function (t) {
            return new (t || f)();
          });
          static #i = (this.ɵmod = d.oAB({ type: f }));
          static #t = (this.ɵinj = d.cJS({
            imports: [T.Bz.forChild(X), T.Bz],
          }));
        }
        return f;
      })();
      var ie = M(3421),
        te = M(5253);
      let se = (() => {
        class f {
          static #e = (this.ɵfac = function (t) {
            return new (t || f)();
          });
          static #i = (this.ɵmod = d.oAB({ type: f }));
          static #t = (this.ɵinj = d.cJS({
            imports: [F.ez, ee, te.h, ie.MainModule],
          }));
        }
        return f;
      })();
    },
  },
]);
