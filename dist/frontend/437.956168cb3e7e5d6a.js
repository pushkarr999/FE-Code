"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [437],
  {
    5437: (re, _, M) => {
      M.r(_), M.d(_, { DetailViewModule: () => oe });
      var k = M(1896),
        K = M(2181),
        G = M(8937),
        C = M(5500),
        V = M(6970),
        d = M(8612),
        L = M(268),
        n = M(5879),
        E = M(7700),
        B = M(4658),
        x = M(7462),
        O = M(2939),
        R = M(617),
        A = M(9206),
        W = M(9336);
      let j = (() => {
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
                    C.B,
                    (0, d.Wq)(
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
                  C.B,
                  (0, d.Wq)([], "Current Password field is mandatory."),
                );
            } else
              this.snackBar.openFromComponent(
                C.B,
                (0, d.Wq)(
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
                    C.B,
                    (0, d.Wq)(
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
                  C.B,
                  (0, d.Wq)([], i.error.message, "mail"),
                );
              },
            );
          }
          close() {
            this.dialogRef.close();
          }
          static #e = (this.ɵfac = function (t) {
            return new (t || f)(
              n.Y36(E.so),
              n.Y36(B.v),
              n.Y36(x.v),
              n.Y36(k.F0),
              n.Y36(O.ux),
            );
          });
          static #i = (this.ɵcmp = n.Xpm({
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
                (n.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                n._uU(3, "Change Password "),
                n.qZA(),
                n.TgZ(4, "mat-icon", 3),
                n.NdJ("click", function () {
                  return i.close();
                }),
                n.qZA()(),
                n.TgZ(5, "div", 4)(6, "div", 5)(7, "div", 6),
                n._UZ(8, "app-textbox", 7),
                n.qZA(),
                n.TgZ(9, "div", 8),
                n._UZ(10, "app-textbox", 7),
                n.qZA()()(),
                n.TgZ(11, "div", 9)(12, "app-button", 10),
                n.NdJ("click", function () {
                  return i.forgotClicked();
                }),
                n.qZA(),
                n.TgZ(13, "app-button", 10),
                n.NdJ("click", function (r) {
                  return i.updateClicked(r);
                }),
                n.qZA()()()),
                2 & t &&
                  (n.xp6(8),
                  n.Q6J("element", i.currentPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  n.xp6(2),
                  n.Q6J("element", i.newPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  n.xp6(2),
                  n.Q6J("element", i.forgotPassBtn),
                  n.xp6(1),
                  n.Q6J("element", i.updateBtn));
            },
            dependencies: [R.Hw, A.r, W.X],
            styles: [
              ".changePasswordModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;position:absolute;top:0;right:0;left:0}.wholeModal[_ngcontent-%COMP%]{height:100%;width:100%;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529;font-size:12px}.changePassModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;padding:0 24px;bottom:0;position:absolute;right:0;left:0}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.changePasswordModalBody[_ngcontent-%COMP%]{min-height:58%;max-height:68%;display:flex;align-items:center;justify-content:center;position:absolute;inset:40px 0}.textboxContainerDiv[_ngcontent-%COMP%]{display:flex;height:70%;flex-direction:column;width:90%;justify-content:space-evenly}",
            ],
          }));
        }
        return f;
      })();
      var q = M(5617),
        F = M(6814),
        $ = M(796),
        H = M(5013);
      function U(f, T) {
        1 & f && n._UZ(0, "app-breadcrumb");
      }
      function N(f, T) {
        if ((1 & f && n._UZ(0, "app-ui-builder", 10), 2 & f)) {
          const e = n.oxw(3);
          n.Q6J("bgColor", "#fff")(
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
      function Z(f, T) {
        if (
          (1 & f &&
            (n.TgZ(0, "div", 8),
            n.YNc(1, N, 1, 7, "app-ui-builder", 9),
            n.qZA()),
          2 & f)
        ) {
          const e = n.oxw(2);
          n.xp6(1), n.Q6J("ngIf", e.genericGridsterPolicy.header);
        }
      }
      const Y = function (f) {
        return { height: f, display: "block" };
      };
      function J(f, T) {
        if ((1 & f && n._UZ(0, "app-ui-builder", 11), 2 & f)) {
          const e = n.oxw(2);
          n.Q6J(
            "ngStyle",
            n.VKq(
              13,
              Y,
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
      function z(f, T) {
        if ((1 & f && n._UZ(0, "app-ui-builder", 12), 2 & f)) {
          const e = n.oxw(2);
          n.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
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
      function Q(f, T) {
        if (
          (1 & f &&
            (n.TgZ(0, "div", 3),
            n.YNc(1, Z, 2, 1, "div", 4),
            n.TgZ(2, "div", 5),
            n.YNc(3, J, 1, 15, "app-ui-builder", 6),
            n.YNc(4, z, 1, 11, "app-ui-builder", 7),
            n.qZA()()),
          2 & f)
        ) {
          const e = n.oxw();
          n.xp6(1),
            n.Q6J("ngIf", !e.isMagicModeEnabled),
            n.xp6(2),
            n.Q6J(
              "ngIf",
              !e.isBodyLoading &&
                e.isPolicyPresent(e.genericGridsterPolicy.body),
            ),
            n.xp6(1),
            n.Q6J(
              "ngIf",
              !e.isBodyLoading && !e.noViewMapFound && e.collectionType,
            );
        }
      }
      function X(f, T) {
        1 & f && n._UZ(0, "div", 13);
      }
      const ee = [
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
                    .pipe((0, K.h)((e) => 0 == e || "object" == typeof e))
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
                            let c = {},
                              g = [];
                            (0, d.t0)(r, c, g, "", [], []),
                              this.getTabData("", c, g, e, i),
                              console.log("These are the keys", c, g);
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
              constructor(e, t, i, s, r, c, g) {
                (this.backendService = e),
                  (this.commonService = t),
                  (this.route = i),
                  (this.activatedRoute = s),
                  (this.snackBar = r),
                  (this.dialog = c),
                  (this.socketService = g),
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
                    acceptWidgets: function (u) {
                      let a = u.getAttribute("id") || "0",
                        h = u.querySelector(".grid-stack-content");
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
                    acceptWidgets: function (u) {
                      let a = u.getAttribute("id") || "0",
                        h = u.querySelector(".grid-stack-content");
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
                    .subscribe((u) => {
                      u &&
                        u.field &&
                        !this.isMagicModeEnabled &&
                        ((0, d.E0)(
                          u,
                          this.genericGridsterPolicy,
                          !0,
                          this.commonService,
                        ),
                        0 != Object.keys(this.gridsterPolicy).length &&
                          (0, d.E0)(
                            u,
                            this.gridsterPolicy,
                            !0,
                            this.commonService,
                          ));
                    }));
              }
              getViewMap(e, t, i, s) {
                const r = this.commonService.getUserCredentials();
                let c = {
                  orgs_id: r.orgId,
                  users_id: r.userId,
                  roles_id: r.roleId,
                  source: this.collectionId,
                  viewType: 2,
                };
                (null == i ||
                  ("workflows" == this.collection &&
                    "addRecord" != this.resourceId)) &&
                  (c.resourceId = this.resourceId),
                  null != e &&
                    e.length > 0 &&
                    "workflows" != this.collection &&
                    (c.type = e),
                  this.isMagicModeEnabled ||
                    ((this.isLoading = !0), (this.isBodyLoading = !0)),
                  (this.noViewMapFound = !1),
                  this.backendService.getViewMap(c).subscribe(
                    (g) => {
                      (this.getViewMapResult = g),
                        (this.isBodyLoading = !1),
                        this.processViewMapResponse(g, s, t),
                        (this.noViewMapFound = !1);
                    },
                    (g) => {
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
                let c = 0,
                  g = {},
                  u = !1;
                if (
                  (e.result.viewmaps.forEach((a) => {
                    2 == a.viewType && (c += 1);
                  }),
                  (this.noViewMapFound =
                    !this.isMagicModeEnabled &&
                    "workflows" != this.collection &&
                    1 == c &&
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
                          (g = a),
                          (u = !0),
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
                    let w = [];
                    (0, d.aH)(this.widgetViewMaps, r.view.body, w),
                      (0, d.aH)(this.widgetViewMaps, r.view.header, w),
                      w.forEach((b) => {
                        let P = this.widgetViewMaps.find((S) => S._id == b);
                        this.widgetViewMapsInType.push(structuredClone(P));
                      }),
                      this.widgetViewMapsInType.forEach((b) => {
                        if (void 0 !== p) {
                          const [P, S, D, ne, de] = (0, d.BT)(
                            b.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          I.push(...S);
                        }
                        (y = { ...y, ...a }), (this.canvasKeysInType = p);
                      });
                  }
                  this.commonService.setCompleteViewMap(r),
                    (this.viewMap = structuredClone(r.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    );
                  const [a, h, o, m, p, l] = (0, d.BT)(
                    this.viewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                    {},
                  );
                  console.log("These are the tab Keys", l);
                  let v = "",
                    y = a,
                    I = h || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, d.YW)(
                      r.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(v, y, I, i, s, l);
                }
                u && this.getGenericViewMap(g, s);
              }
              getGenericViewMap(e, t) {
                this.commonService.getUserCredentials();
                let r = e;
                if (null != r) {
                  if (this.widgetViewMaps.length > 0) {
                    let v = [];
                    (0, d.aH)(this.widgetViewMaps, r.view.body, v),
                      (0, d.aH)(this.widgetViewMaps, r.view.header, v),
                      v.forEach((y) => {
                        let I = this.widgetViewMaps.find((w) => w._id == y);
                        I &&
                          this.widgetViewMapsInCommon.push(structuredClone(I));
                      }),
                      this.widgetViewMapsInCommon.forEach((y) => {
                        if (((this.getFieldViewIds = []), void 0 !== h)) {
                          const [I, w, b, P, S] = (0, d.BT)(
                            y.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          l.push(...w);
                        }
                        (p = { ...p, ...c }), (this.canvasKeysInCommon = h);
                      });
                  }
                  (this.genericViewMapId = r._id),
                    this.commonService.setCompleteViewMap(r),
                    (this.genericViewMap = structuredClone(r.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [c, g, u, a, h, o] = (0, d.BT)(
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
                    p = c,
                    l = g || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, d.YW)(
                      r.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(m, p, l, !0, t, o);
                }
              }
              getViewData(e, t, i, s, r, c) {
                let g = (0, d.ZN)(t, "", [], e, "", "", "");
                const u = this.commonService.getUserCredentials(),
                  a = (0, d.p)(r?.readSource) ? 0 : r?.readSource;
                if (Object.keys(g).length > 1) {
                  this.resourceId &&
                    (g = { ...g, query: `_id eq '${this.resourceId}' ` });
                  const h = {
                    orgs_id: u.orgId,
                    users_id: u.userId,
                    roles_id: u.roleId,
                    fields: g,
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
                            (0, d.ln)(m, this.navigationKey);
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
                        if (((0, d.fV)(this.commonService), s)) {
                          if (
                            ((this.widgetFieldsInCommon =
                              o.result.fields.filter((l) => 109 == l.fType)),
                            (this.widgetCardFieldsInCommon =
                              o.result.fields.filter((l) => 15 == l.fType)),
                            void 0 !== this.canvasKeysInCommon &&
                              this.canvasKeysInCommon.length > 0)
                          ) {
                            let l = this.getCanvasChilds(
                              this.genericGridsterPolicy.body,
                              this.canvasKeysInCommon[0],
                            );
                            this.canvasKeysInCommon.forEach((y) => {
                              (this.widgetDataPerCanvasKeyInCommon[y] = {}),
                                (this.widgetDataPerCanvasKeyInCommon[y] =
                                  o.result.data[y]);
                            }),
                              Object.keys(l || {}).forEach((y) => {
                                Object.keys(
                                  this.widgetViewMapsInCommon,
                                ).forEach((w) => {
                                  this.widgetViewMapsInCommon[w]._id ==
                                    l[y].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[y] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[w],
                                      ));
                                });
                              });
                          }
                          let m = Object.keys(
                              this.widgetsViewMapPerCardInCommon,
                            ),
                            p = [];
                          o.result.fields.forEach((l) => {
                            "widgets" == l.dbConfig.source && p.push(l);
                          }),
                            m.forEach((l, v) => {
                              let I = this.widgetCardFieldsInCommon.filter(
                                  (P) => P._id == l,
                                )[0].value,
                                w = this.widgetsViewMapPerCardInCommon[l],
                                b = o.result.data[
                                  this.canvasKeysInCommon[0]
                                ].filter((P) => P._id == I)[0];
                              (this.widgetDataPerIdInCommon[l] = b),
                                (0, d.BD)(
                                  w.view.header,
                                  structuredClone(p),
                                  o.result.fieldView,
                                  structuredClone(b),
                                ),
                                (0, d.BD)(
                                  w.view.body,
                                  structuredClone(p),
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
                              (l) => 109 == l.fType,
                            )),
                            (this.widgetCardFieldsInType =
                              o.result.fields.filter((l) => 15 == l.fType)),
                            this.canvasKeysInType &&
                              this.canvasKeysInType.length > 0)
                          ) {
                            let l = {};
                            for (let y of this.canvasKeysInType) {
                              let I = this.getCanvasChilds(
                                this.gridsterPolicy.body,
                                y,
                              );
                              l = { ...l, ...I };
                            }
                            Object.keys(l || {}).forEach((y) => {
                              Object.keys(this.widgetViewMapsInType).forEach(
                                (w) => {
                                  this.widgetViewMapsInType[w]._id ==
                                    l[y].viewMapId &&
                                    (this.widgetsViewMapPerCardInType[y] =
                                      structuredClone(
                                        this.widgetViewMapsInType[w],
                                      ));
                                },
                              );
                            }),
                              this.canvasKeysInType.forEach((y) => {
                                (this.widgetDataPerCanvasKeyInType[y] = {}),
                                  (this.widgetDataPerCanvasKeyInType[y] =
                                    o.result.data[y]);
                              });
                          }
                          let m = Object.keys(this.widgetsViewMapPerCardInType),
                            p = [];
                          o.result.fields.forEach((l) => {
                            "widgets" == l.dbConfig.source && p.push(l);
                          }),
                            m.forEach((l, v) => {
                              let I = this.widgetCardFieldsInType.filter(
                                (P) => P._id == l,
                              )[0].value;
                              Array.isArray(I) && (I = I[0]);
                              let w = this.widgetsViewMapPerCardInType[l],
                                b = {};
                              this.canvasKeysInType.forEach((P) => {
                                o.result.data[P].forEach((D) => {
                                  D._id == I && (b = structuredClone(D));
                                });
                              }),
                                (this.widgetDataPerIdInType[l] =
                                  structuredClone(b)),
                                (0, d.BD)(
                                  w.view.header,
                                  structuredClone(p),
                                  structuredClone(o.result.fieldView),
                                  structuredClone(b),
                                ),
                                (0, d.BD)(
                                  w.view.body,
                                  structuredClone(p),
                                  structuredClone(o.result.fieldView),
                                  structuredClone(b),
                                );
                            }),
                            this.commonService.setWidgetData(
                              this.widgetDataPerIdInType,
                            ),
                            this.widgetReadInType(o.result.data);
                        }
                        c &&
                          Object.keys(c).length > 0 &&
                          this.fetchTabData(c, o.result.fieldView);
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
                  let c = e[r],
                    g = "",
                    u = 1 / 0;
                  for (let h of c)
                    null != s[h] &&
                      s[h].x < u &&
                      ((g = s[h].field_id), (u = s[h].x));
                  let a = {
                    tabKey: g,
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
                      let p = m[a.tabKey].childs;
                      if ((console.log("This is the viewMap", p), p)) {
                        let l = {},
                          v = [];
                        (0, d.t0)(p, l, v, "", [], []),
                          this.getTabData("", l, v, a, o),
                          console.log("These are the keys", l, v, p);
                      }
                    }
                  }
                }
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((t) => {
                  let i = this.widgetsViewMapPerCardInType[t._id];
                  const [s, r, c, g, u] = (0, d.BT)(i.view, {}, []);
                  let a = Object.keys(s);
                  this.widgetFieldsInType.forEach((h) => {
                    if (a.includes(h.key)) {
                      let o = t.value;
                      Array.isArray(o) && (o = o[0]);
                      let m = [];
                      this.canvasKeysInType.forEach((w) => {
                        e[w].forEach((P) => {
                          P._id == o && (m = P);
                        });
                      });
                      let p = m;
                      const l = this.commonService.getUserCredentials(),
                        v = {
                          orgs_id: l.orgId,
                          users_id: l.userId,
                          roles_id: l.roleId,
                          resourceId: p?._id,
                          fields: {},
                        };
                      v.fields[h.key] = 1;
                      let y = `[${p?.parameters?.map((w) => `'${w}'`).join(",")}]`,
                        I = `[${p?.resourceId.map((w) => `'${w}'`).join(",")}]`;
                      (v.fields.query = `parameters in ${y} and timeRange eq ${p?.timeRange} and resourceId in ${I} and source eq '${p?.source}' and mathOperation eq '${p?.mathOperation}'`),
                        this.backendService.readWidget(v).subscribe((w) => {
                          let b = p.options;
                          (b.series.data = w.body.result.data[h.key]),
                            (0, d.DG)(i.view.body, h.key, b),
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
                  const [s, r, c, g, u] = (0, d.BT)(i?.view, {}, []);
                  let a = Object.keys(s);
                  this.widgetFieldsInCommon.forEach((h) => {
                    if (a.includes(h.key)) {
                      console.log("This is the viewMap");
                      let o = t.value,
                        m = [];
                      this.canvasKeysInCommon.forEach((w) => {
                        m = e[w].filter((b) => b._id == o);
                      });
                      let p = m[0];
                      const l = this.commonService.getUserCredentials(),
                        v = {
                          orgs_id: l.orgId,
                          users_id: l.userId,
                          roles_id: l.roleId,
                          resourceId: p?._id,
                          fields: {},
                        };
                      v.fields[h.key] = 1;
                      let y = `[${p?.parameters?.map((w) => `'${w}'`).join(",")}]`,
                        I = `[${p?.resourceId.map((w) => `'${w}'`).join(",")}]`;
                      (v.fields.query = `parameters in ${y} and timeRange eq ${p?.timeRange} and resourceId in ${I} and source eq '${p?.source}' and mathOperation eq '${p?.mathOperation}'`),
                        this.backendService.readWidget(v).subscribe((w) => {
                          let b = p.options;
                          (b.series.data = w.body.result.data[h.key]),
                            (0, d.DG)(i.view.body, h.key, b),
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
                      !(0, d.p)(e[i].childs) &&
                      void 0 !== e[i].childs
                    )
                      return e[i].childs;
                    if (!(0, d.p)(e[i].childs) && void 0 !== e[i].childs) {
                      let s = this.getCanvasChilds(e[i].childs, t);
                      if (s) return s;
                    }
                  }
              }
              makePolicy() {
                (this.gridsterPolicy.header = structuredClone(
                  this.viewMap.header,
                )),
                  (0, d.BD)(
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
                    (0, d.BD)(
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
                const e = (0, d.qp)(this.gridsterPolicy.body, "1240", 26, []),
                  t = this.commonService.getMagicMode();
                e.forEach((i) => {
                  const s = (0, d.XK)(i[1240].childs, V.Fv, "1240", t),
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
                  (0, d.BD)(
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
                  (0, d.BD)(
                    this.genericGridsterPolicy.body,
                    this.genericFields,
                    this.genericFieldViews,
                    this.genericdata,
                    0,
                    0,
                    0,
                    this.commonService,
                  );
                const e = (0, d.qp)(
                    this.genericGridsterPolicy.body,
                    "1240",
                    26,
                    [],
                  ),
                  t = this.commonService.getMagicMode();
                e.forEach((i) => {
                  const s = (0, d.XK)(i[1240].childs, V.Fv, "1240", t),
                    r = Math.max(s.maxHeight[0], s.maxHeight[1]);
                  (i[1240].layout.rows = Math.ceil(1.5 * r) + 3),
                    (this.genericContainerHeight = 1.5 * r * 16 + 48);
                });
              }
              addRecord(e) {
                if ("addRecord" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  const s = (0, d.zx)(i.oldValue, i.newValue, !1);
                  let r = Object.keys(s),
                    c = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      r,
                    );
                  r.length > 0 &&
                    (c = c.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, r),
                    ));
                  let g = V.an;
                  const u = Object.keys(s);
                  for (let a of u) {
                    const h = c.find((o) => o[a]);
                    if (
                      h &&
                      ((g = (0, d.dl)(h[a], s, a, this.snackBar)), g === V.an)
                    )
                      return;
                  }
                  if (g === V.MR) {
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
                          if ((0, d.wI)(o.data)) {
                            let m = !1;
                            if (
                              ((this.isBodyLoading = !1),
                              o.data.forEach((p) => {
                                p.status === L.WY &&
                                  ((m = !0),
                                  this.snackBar.openFromComponent(
                                    C.B,
                                    (0, d.Wq)([], p.message, "write"),
                                  ));
                              }),
                              !m)
                            ) {
                              this.commonService.resetGlobalFormValue();
                              const p =
                                this.activatedRoute.snapshot.queryParams;
                              this.route.navigate(["/list"], {
                                queryParams: {
                                  collection: p.collection,
                                  collectionId: p.collectionId,
                                  tabId: p.tabId,
                                },
                              });
                            }
                          } else
                            (this.isBodyLoading = !1),
                              this.snackBar.openFromComponent(
                                C.B,
                                (0, d.Wq)([], o.data[0].message, "write"),
                              );
                        },
                        (o) => {
                          (this.isBodyLoading = !1),
                            this.snackBar.openFromComponent(
                              C.B,
                              (0, d.Wq)([], o.error.message),
                            );
                        },
                      )),
                      console.log("Add Record has been called");
                  } else
                    this.snackBar.openFromComponent(
                      C.B,
                      (0, d.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addResource(e) {
                if ("addResource" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  const s = (0, d.zx)(i.oldValue, i.newValue, !1);
                  let r = Object.keys(s),
                    c = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      r,
                    );
                  r.length > 0 &&
                    (c = c.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, r),
                    ));
                  let g = V.an;
                  const u = Object.keys(s);
                  for (let a of u) {
                    const h = c.find((o) => o[a]);
                    if (
                      h &&
                      ((g = (0, d.dl)(h[a], s, a, this.snackBar)), g === V.an)
                    )
                      return;
                  }
                  if (g === V.MR) {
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
                            if ((0, d.wI)(m.data)) {
                              let p = !1;
                              if (
                                ((this.isBodyLoading = !1),
                                m.data.forEach((l) => {
                                  V.UP.includes(l.status) ||
                                    ((p = !0),
                                    this.snackBar.openFromComponent(
                                      C.B,
                                      (0, d.Wq)([], l.message, "write"),
                                    ));
                                }),
                                !p)
                              ) {
                                const l =
                                  this.activatedRoute.snapshot.queryParams;
                                this.route.navigate(["/list"], {
                                  queryParams: {
                                    collection: l.collection,
                                    collectionId: l.collectionId,
                                    tabId: l.tabId,
                                  },
                                });
                              }
                            } else
                              (this.isBodyLoading = !1),
                                this.snackBar.openFromComponent(
                                  C.B,
                                  (0, d.Wq)([], m.data[0].message, "write"),
                                );
                          },
                          (m) => {
                            console.log("!! error from updateAPI"),
                              (this.isBodyLoading = !1),
                              this.snackBar.openFromComponent(
                                C.B,
                                (0, d.Wq)([], m.error.message),
                              );
                          },
                        ));
                  } else
                    this.snackBar.openFromComponent(
                      C.B,
                      (0, d.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let t,
                    i,
                    s = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let c = (0, d.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== c && (t = c);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let c = (0, d.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== c && (i = c);
                  }
                  if (void 0 !== t && null == i) {
                    let c = [];
                    Object.keys(t.childs).forEach((u) => {
                      c.push(t.childs[u][1240].layout);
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
                        existingWidgetDimension: c,
                      });
                  } else if (null == t && void 0 !== i) {
                    let c = [];
                    Object.keys(i.childs).forEach((u) => {
                      c.push(i.childs[u][1240].layout);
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
                        existingWidgetDimension: c,
                      });
                  } else console.error("No Canvas Found");
                  this.dialog.open(G.I, {
                    height: "75vh",
                    width: "60vw",
                    data: s,
                  });
                }
              }
              changePassword(e) {
                console.log("change password called in detail view"),
                  this.dialog.open(j, { height: "29vh", width: "24vw" });
              }
              globalFetch(e) {
                (this.isBodyLoading = !0),
                  this.processViewMapResponse(this.getViewMapResult, !1, !1, e);
              }
              globalSubmit(e) {
                const t = this.commonService.getGlobalFormValue(),
                  i = (0, d.zx)(t.oldValue, t.newValue);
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
                let c = V.MR;
                if (!this.isMagicModeEnabled) {
                  const u = Object.keys(i);
                  for (let a of u) {
                    const h = r.find((o) => o[a]);
                    if (
                      h &&
                      ((c = (0, d.dl)(h[a], i, a, this.snackBar)), c === V.an)
                    )
                      return;
                  }
                }
                if (0 == Object.keys(i).length)
                  return void this.snackBar.openFromComponent(C.B, {
                    duration: 2e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "No changes to save" },
                  });
                let g = {};
                if (
                  ((g =
                    (0, d.p)(e.partialEdit) || e.partialEdit
                      ? i
                      : (0, d.cg)(t.oldValue, t.newValue)),
                  c === V.MR)
                ) {
                  const u = this.commonService.getUserCredentials();
                  i._id = this.resourceId;
                  let a = {
                    orgs_id: u.orgId,
                    users_id: u.userId,
                    roles_id: u.roleId,
                    data: [g],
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
                        const o = (0, d.nO)(h.data[0].data);
                        (this.data = { ...this.data, ...o }),
                          (this.genericdata = { ...this.genericdata, ...o }),
                          this.viewMap && this.makePolicy(),
                          this.makeGenericPolicy(),
                          this.commonService.resetGlobalFormValue(),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            C.B,
                            (0, d.Wq)(h.data, h.message),
                          );
                      },
                      (h) => {
                        console.log("!! error from updateAPI"),
                          (this.isBodyLoading = !1),
                          this.snackBar.openFromComponent(
                            C.B,
                            (0, d.Wq)([], ""),
                          );
                      },
                    );
                }
              }
              findMatchingFields(e, t) {
                let i = [];
                for (const s in e) {
                  const r = e[s];
                  let c;
                  if (
                    (r.key &&
                      ((c = t.indexOf(r.key)),
                      -1 !== c && (i.push({ [r.key]: r }), t.splice(c, 1))),
                    r.childs)
                  ) {
                    const g = this.findMatchingFields(r.childs, t);
                    i = i.concat(g);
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
                      ? ((t = (0, d.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireCommonViewMap))
                      : !s &&
                        r &&
                        ((t = (0, d.QM)(
                          this.entireTypeViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireTypeViewMap)),
                    t)
                  ) {
                    const c = this.commonService.getUserCredentials();
                    this.backendService
                      .updateAPI({
                        orgs_id: c.orgId,
                        users_id: c.userId,
                        roles_id: c.roleId,
                        data: [{ _id: i._id, view: i.view }],
                        action: 1,
                        collection: "viewmaps",
                      })
                      .subscribe(
                        (a) => {
                          this.updateResource(e, i, s, r);
                        },
                        (a) => {},
                      );
                  }
                }
              }
              updateResource(e, t, i, s) {
                let g,
                  r = [],
                  c = [];
                i && !s
                  ? ((c = structuredClone(this.widgetCardFieldsInCommon)),
                    (g = this.widgetDataPerCanvasKeyInCommon))
                  : !i &&
                    s &&
                    ((c = structuredClone(this.widgetCardFieldsInType)),
                    (g = this.widgetDataPerCanvasKeyInType));
                let u = {};
                void 0 !== g[e.canvasId] &&
                  g[e.canvasId].forEach((o) => {
                    o._id !== e.resourceId && r.push(o._id);
                  }),
                  (u._id = this.resourceId),
                  (u[e.canvasId] = r);
                const a = this.commonService.getUserCredentials(),
                  h = {
                    orgs_id: a.orgId,
                    users_id: a.userId,
                    roles_id: a.roleId,
                    data: [u],
                    collection: this.collection,
                    viewMapId: t._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (h.typeId = this.viewMapType),
                  this.backendService.updateAPI(h).subscribe(
                    (o) => {
                      this.isBodyLoading = !1;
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
              getTabData(e, t, i, s, r, c) {
                console.log(
                  "$getting generic view map",
                  r,
                  structuredClone(c),
                  s,
                );
                let g = (0, d.ZN)(t, "", [], e, "", "", "");
                const u = this.commonService.getUserCredentials(),
                  a = (0, d.p)(c?.readSource) ? 0 : c?.readSource;
                if (Object.keys(g).length > 1) {
                  const h = {
                    orgs_id: u.orgId,
                    users_id: u.userId,
                    roles_id: u.roleId,
                    fields: { ...g, query: `_id eq '${this.resourceId}' ` },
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
                        (0, d.BD)(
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
                        const m = (0, d.qp)(
                            this.genericGridsterPolicy.body[
                              s.tabContainerId
                            ][1240].childs[s.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          p = this.commonService.getMagicMode();
                        m.forEach((l) => {
                          const v = (0, d.XK)(l[1240].childs, V.Fv, "1240", p),
                            y = Math.max(v.maxHeight[0], v.maxHeight[1]);
                          (l[1240].layout.rows = Math.ceil(1.5 * y) + 5),
                            console.log("This is the container object", l);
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
                        (0, d.BD)(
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
                        const m = (0, d.qp)(
                            this.gridsterPolicy.body[s.tabContainerId][1240]
                              .childs[s.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          p = this.commonService.getMagicMode();
                        m.forEach((l) => {
                          const v = (0, d.XK)(l[1240].childs, V.Fv, "1240", p),
                            y = Math.max(v.maxHeight[0], v.maxHeight[1]);
                          (l[1240].layout.rows = Math.ceil(1.5 * y) + 5),
                            console.log("This is the container object", l);
                        }),
                          (s.type = "policy"),
                          this.commonService.setTabPolicy(s),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          this.commonService.setMagicModeLoaderListener(!1);
                      }
                      console.log("ADDINGAFECTE"),
                        (0, d.fV)(this.commonService);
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
                this.snackBar.openFromComponent(C.B, (0, d.Wq)([], e));
              }
              isNumeric(e) {
                return /^\d+$/.test(e);
              }
              isPolicyPresent(e) {
                return Object.keys(e).length > 0;
              }
              static #e = (this.ɵfac = function (t) {
                return new (t || f)(
                  n.Y36(x.v),
                  n.Y36(B.v),
                  n.Y36(k.F0),
                  n.Y36(k.gz),
                  n.Y36(O.ux),
                  n.Y36(E.uw),
                  n.Y36(q.$),
                );
              });
              static #i = (this.ɵcmp = n.Xpm({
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
                    (n.YNc(0, U, 1, 0, "app-breadcrumb", 0),
                    n.YNc(1, Q, 5, 3, "div", 1),
                    n.YNc(2, X, 1, 0, "div", 2)),
                    2 & t &&
                      (n.Q6J("ngIf", !i.isMagicModeEnabled),
                      n.xp6(1),
                      n.Q6J("ngIf", !i.isBodyLoading),
                      n.xp6(1),
                      n.Q6J("ngIf", i.isBodyLoading));
                },
                dependencies: [F.O5, F.PC, $.q, H.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}',
                ],
              }));
            }
            return f;
          })(),
        },
      ];
      let ie = (() => {
        class f {
          static #e = (this.ɵfac = function (t) {
            return new (t || f)();
          });
          static #i = (this.ɵmod = n.oAB({ type: f }));
          static #t = (this.ɵinj = n.cJS({
            imports: [k.Bz.forChild(ee), k.Bz],
          }));
        }
        return f;
      })();
      var te = M(3421),
        se = M(5253);
      let oe = (() => {
        class f {
          static #e = (this.ɵfac = function (t) {
            return new (t || f)();
          });
          static #i = (this.ɵmod = n.oAB({ type: f }));
          static #t = (this.ɵinj = n.cJS({
            imports: [F.ez, ie, se.h, te.MainModule],
          }));
        }
        return f;
      })();
    },
  },
]);
