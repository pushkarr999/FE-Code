"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [437],
  {
    5437: (oe, E, M) => {
      M.r(E), M.d(E, { DetailViewModule: () => se });
      var k = M(1896),
        B = M(2181),
        R = M(8937),
        b = M(5500),
        V = M(6970),
        r = M(8612),
        d = M(5879),
        _ = M(7700),
        x = M(4658),
        O = M(7462),
        G = M(2939),
        K = M(617),
        L = M(9206),
        A = M(9336);
      let W = (() => {
        class m {
          constructor(e, t, i, s, o) {
            (this.dialogRef = e),
              (this.commonService = t),
              (this.backendService = i),
              (this.router = s),
              (this.snackBar = o),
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
                help: "\u2022 Minimum 6 and Maximum 12 Characters \n             \u2022 Contains 1 uppercase and 1 lowercase letter\n             \u2022 Contains 1 number \n             \u2022 Contains 1 special character",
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
              if (
                t &&
                this.currentPasswordElement.fValue ==
                  this.newPasswordElement.fValue
              )
                this.snackBar.openFromComponent(
                  b.B,
                  (0, r.Wq)(
                    [],
                    "Please enter password that is not matching with the current password",
                  ),
                );
              else if (t && "" != this.currentPasswordElement.fValue) {
                const i = this.commonService.getUserCredentials(),
                  s = {
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    oldPass: this.currentPasswordElement.fValue,
                    newPass: this.newPasswordElement.fValue,
                  };
                console.log("api input", s),
                  this.backendService.changePassword(s).subscribe(
                    (o) => {
                      console.log("resultsuccess", o),
                        this.snackBar.openFromComponent(
                          b.B,
                          (0, r.Wq)(
                            o.data || [{ isSuccess: !0 }],
                            o.body.message,
                            "changePassword",
                          ),
                        ),
                        this.dialogRef.close(),
                        localStorage.clear(),
                        sessionStorage.clear(),
                        this.router.navigate(["/login"]);
                    },
                    (o) => {
                      console.log("error", o),
                        this.snackBar.openFromComponent(
                          b.B,
                          (0, r.Wq)([], o.error.message, "changePassword"),
                        );
                    },
                  );
              } else if ("" == this.currentPasswordElement.fValue)
                return void this.snackBar.openFromComponent(
                  b.B,
                  (0, r.Wq)([], "Current Password field is mandatory."),
                );
            } else
              this.snackBar.openFromComponent(b.B, {
                duration: 5e3,
                horizontalPosition: "start",
                verticalPosition: "bottom",
                data: {
                  isError: !0,
                  title: "Password doesn't satisfy these conditions",
                  message:
                    "\u2022 Minimum 6 and Maximum 12 Characters \n\n             \u2022 Contains 1 uppercase and 1 lowercase letter\n\n             \u2022 Contains 1 number \n\n             \u2022 Contains 1 special character",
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
              });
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
                    b.B,
                    (0, r.Wq)(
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
                  b.B,
                  (0, r.Wq)([], i.error.message, "mail"),
                );
              },
            );
          }
          close() {
            this.dialogRef.close();
          }
          static #e = (this.ɵfac = function (t) {
            return new (t || m)(
              d.Y36(_.so),
              d.Y36(x.v),
              d.Y36(O.v),
              d.Y36(k.F0),
              d.Y36(G.ux),
            );
          });
          static #i = (this.ɵcmp = d.Xpm({
            type: m,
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
                d.NdJ("click", function (o) {
                  return i.updateClicked(o);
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
            dependencies: [K.Hw, L.r, A.X],
            styles: [
              ".changePasswordModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;position:absolute;top:0;right:0;left:0}.wholeModal[_ngcontent-%COMP%]{height:100%;width:100%;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529;font-size:12px}.changePassModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;padding:0 24px;bottom:0;position:absolute;right:0;left:0}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.changePasswordModalBody[_ngcontent-%COMP%]{min-height:58%;max-height:68%;display:flex;align-items:center;justify-content:center;position:absolute;inset:40px 0}.textboxContainerDiv[_ngcontent-%COMP%]{display:flex;height:70%;flex-direction:column;width:90%;justify-content:space-evenly}",
            ],
          }));
        }
        return m;
      })();
      var q = M(5617),
        S = M(6814),
        j = M(796),
        $ = M(5013);
      const H = ["bodyContainer"];
      function U(m, T) {
        1 & m && d._UZ(0, "app-breadcrumb");
      }
      function N(m, T) {
        if ((1 & m && d._UZ(0, "app-ui-builder", 10), 2 & m)) {
          const e = d.oxw(2);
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
      function Z(m, T) {
        if (
          (1 & m &&
            (d.TgZ(0, "div", 8),
            d.YNc(1, N, 1, 7, "app-ui-builder", 9),
            d.qZA()),
          2 & m)
        ) {
          const e = d.oxw();
          d.xp6(1), d.Q6J("ngIf", e.genericGridsterPolicy.header);
        }
      }
      const z = function (m) {
        return { height: m, display: "block" };
      };
      function J(m, T) {
        if ((1 & m && d._UZ(0, "app-ui-builder", 11), 2 & m)) {
          const e = d.oxw();
          d.Q6J(
            "ngStyle",
            d.VKq(
              13,
              z,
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
      function Y(m, T) {
        if ((1 & m && d._UZ(0, "app-ui-builder", 12), 2 & m)) {
          const e = d.oxw();
          d.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
            "gridKey",
            "body",
          )("viewMap", e.viewMap)("tabContainer", !0)(
            "viewMapType",
            e.viewMapType,
          )("viewMapId", e.viewMapId + "header")("totalColumns", 12)(
            "gridstackOptions",
            e.gridstackBodyOptions,
          )("autoHeight", !0)("isMagic", e.isMagicModeEnabled);
        }
      }
      function Q(m, T) {
        1 & m && d._UZ(0, "div", 13);
      }
      const X = [
        {
          path: "",
          component: (() => {
            class m {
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
                      console.log(
                        "$collectionType ",
                        structuredClone(this.collectionType),
                      ),
                      "workflows" == this.collection &&
                        "addRecord" != this.resourceId &&
                        (this.collectionType = !0);
                  }, 500),
                  this.route.url.includes("magic=true") &&
                    (this.isMagicModeEnabled = !0),
                  (this.pageListener = this.commonService
                    .getPageListener()
                    .pipe((0, B.h)((e) => 0 == e || "object" == typeof e))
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
                          let o = s[e.tabKey].childs;
                          if (o) {
                            let c = {},
                              p = [];
                            (0, r.t0)(o, c, p, "", [], []),
                              this.getTabData("", c, p, e, i),
                              console.log("These are the keys", c, p);
                          }
                        }
                      }
                    })),
                  (this.gridInitSubscription = this.commonService
                    .getGridInitialized()
                    .pipe((0, B.h)((e) => e.includes("container")))
                    .subscribe((e) => {
                      "containerInit" == e
                        ? (this.numberOfGridsForLoaderInit += 1)
                        : "containerDestroy" == e
                          ? (this.numberOfGridsForLoaderInit -= 1)
                          : "container" == e &&
                            ((this.gridInits += 1),
                            (this.isBodyLoading = !0),
                            this.bodyContainer &&
                              this.gridInits ==
                                this.numberOfGridsForLoaderInit &&
                              (console.log(
                                "Stop the loader now",
                                this.timeOutId,
                              ),
                              (this.bodyContainer.nativeElement.style.display =
                                "block"),
                              (this.isBodyLoading = !1),
                              clearTimeout(this.timeOutId)));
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
                      clearTimeout(this.timeOutId),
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
                      (this.isMagicModeEnabled =
                        !!this.route.url.includes("magic=true")),
                      this.isMagicModeEnabled ||
                        (this.socketConnected = this.socketService.connect(
                          this.commonService,
                          this.collection,
                          this.resourceId,
                        )),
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
                        const o = this.activatedRoute.snapshot.queryParams;
                        this.route.navigate(["list"], {
                          queryParams: {
                            key: this.navigationKey,
                            collection: o.collection,
                            collectionId: o.collectionId,
                            tabId: o.tabId,
                          },
                        });
                      }
                    else this.getViewMap();
                    const i = this.commonService.getNavbarPolicy();
                    if (i && i.body) {
                      const s = i.body;
                      Object.keys(s).forEach((o) => {
                        s[o].key == this.navigationKey &&
                          ((this.collectionType =
                            s[o].dbConfig?.collectionType),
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
                                  (null == this.typeId
                                    ? this.getViewMap(e[1]._id, !1)
                                    : ((this.collectionType = !0),
                                      this.getViewMap(this.typeId, !1))),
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
                  this.gridInitSubscription &&
                    this.gridInitSubscription.unsubscribe(),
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
                    this.viewMapRecordSubscription.unsubscribe(),
                  clearTimeout(this.timeOutId);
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
                      break;
                    case "navigateToDeviceDetailPage":
                      this.navigateToDeviceDetailPage(e);
                  }
              }
              constructor(e, t, i, s, o, c, p) {
                (this.backendService = e),
                  (this.commonService = t),
                  (this.route = i),
                  (this.activatedRoute = s),
                  (this.snackBar = o),
                  (this.dialog = c),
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
                      let n = g.getAttribute("id") || "0",
                        h = g.querySelector(".grid-stack-content");
                      return "components" == n && "1" == (h ? h.id : "");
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
                      let n = g.getAttribute("id") || "0",
                        h = g.querySelector(".grid-stack-content");
                      return "components" == n && "1" == (h ? h.id : "");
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
                  (this.gridInits = 0),
                  (this.numberOfGridsForLoaderInit = 0),
                  (this.applyAffecteeSubscription = this.commonService
                    .getApplyAffectee()
                    .subscribe((g) => {
                      g &&
                        g.field &&
                        !this.isMagicModeEnabled &&
                        ((0, r.E0)(
                          g,
                          this.genericGridsterPolicy,
                          !0,
                          this.commonService,
                        ),
                        0 != Object.keys(this.gridsterPolicy).length &&
                          (0, r.E0)(
                            g,
                            this.gridsterPolicy,
                            !0,
                            this.commonService,
                          ));
                    }));
              }
              navigateToDeviceDetailPage(e) {
                const i = this.commonService.getNavbarFields().devices;
                let s = `detail?collection=devices&magic=true&tabId=${i}&collectionId=${i}&developer=false&typeId=${this.resourceId}`;
                this.commonService.setDbConfig({ collectionType: !0 }),
                  this.route
                    .navigateByUrl("/loader", { skipLocationChange: !1 })
                    .then(() => {
                      this.route.navigateByUrl(s);
                    });
              }
              getViewMap(e, t, i, s) {
                const o = this.commonService.getUserCredentials();
                let c = {
                  orgs_id: o.orgId,
                  users_id: o.userId,
                  roles_id: o.roleId,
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
                    ((this.isLoading = !0),
                    (this.isBodyLoading = !0),
                    (this.gridInits = 0),
                    this.bodyContainer &&
                      (this.bodyContainer.nativeElement.style.display =
                        "none")),
                  null == this.timeOutId && this.loaderFallBackCondition(),
                  (this.noViewMapFound = !1),
                  this.backendService.getViewMap(c).subscribe(
                    (p) => {
                      (this.getViewMapResult = p),
                        this.processViewMapResponse(p, s, t),
                        (this.noViewMapFound = !1);
                    },
                    (p) => {
                      (this.isLoading = !1), (this.noViewMapFound = !0);
                    },
                  );
              }
              processViewMapResponse(e, t, i, s) {
                let o;
                (this.isLoading = !1),
                  null == this.viewMapTypes &&
                    (this.viewMapTypes.push([]), this.viewMapTypes.push([]));
                let c = 0,
                  p = {},
                  g = !1;
                if (
                  (e.result.viewmaps.forEach((n) => {
                    2 == n.viewType && (c += 1);
                  }),
                  (this.noViewMapFound =
                    !this.isMagicModeEnabled &&
                    "workflows" != this.collection &&
                    1 == c &&
                    null == t),
                  e.result.viewmaps.forEach((n) => {
                    "00000000" !== n.vType &&
                    2 == n.viewType &&
                    null == n.resourceId
                      ? ((o = n),
                        (this.viewMapId = n._id),
                        (this.viewMapType = n.vType),
                        (this.entireTypeViewMap = structuredClone(n)),
                        this.commonService.setResourceType(n.vType),
                        (this.viewMapTypes[1] = { _id: n.vType }))
                      : "00000000" == n.vType &&
                          2 == n.viewType &&
                          (null == n.resourceId ||
                            (n.resourceId && "00000000" == n.resourceId))
                        ? ((this.viewMapTypes[0] = { _id: "00000000" }),
                          (p = n),
                          (g = !0),
                          (this.entireCommonViewMap = structuredClone(n)))
                        : 4 == n.viewType
                          ? this.widgetViewMaps.push(structuredClone(n))
                          : 2 == n.viewType &&
                              n.resourceId &&
                              "00000000" != n.resourceId
                            ? ((o = n),
                              (this.viewMapId = n._id),
                              (this.entireTypeViewMap = structuredClone(n)),
                              (this.viewMapType = n.resourceId),
                              (this.viewMapTypes[1] = { _id: n.resourceId }),
                              this.commonService.setResourceType(n.vType))
                            : this.otherViewMaps.push(n);
                  }),
                  null != o)
                ) {
                  if (this.widgetViewMaps.length > 0) {
                    let y = [];
                    (0, r.aH)(this.widgetViewMaps, o.view.body, y),
                      (0, r.aH)(this.widgetViewMaps, o.view.header, y),
                      y.forEach((I) => {
                        let P = this.widgetViewMaps.find((F) => F._id == I);
                        this.widgetViewMapsInType.push(structuredClone(P));
                      }),
                      this.widgetViewMapsInType.forEach((I) => {
                        if (void 0 !== u) {
                          const [P, F, D, ne, re] = (0, r.BT)(
                            I.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          C.push(...F);
                        }
                        (w = { ...w, ...n }), (this.canvasKeysInType = u);
                      });
                  }
                  this.commonService.setCompleteViewMap(o),
                    (this.viewMap = structuredClone(o.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    );
                  const [n, h, a, f, u, l] = (0, r.BT)(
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
                    w = n,
                    C = h || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, r.YW)(
                      o.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(v, w, C, i, s, l);
                }
                g && this.getGenericViewMap(p, s);
              }
              getGenericViewMap(e, t) {
                this.commonService.getUserCredentials();
                let o = e;
                if (null != o) {
                  if (this.widgetViewMaps.length > 0) {
                    let v = [];
                    (0, r.aH)(this.widgetViewMaps, o.view.body, v),
                      (0, r.aH)(this.widgetViewMaps, o.view.header, v),
                      v.forEach((w) => {
                        let C = this.widgetViewMaps.find((y) => y._id == w);
                        C &&
                          this.widgetViewMapsInCommon.push(structuredClone(C));
                      }),
                      this.widgetViewMapsInCommon.forEach((w) => {
                        if (((this.getFieldViewIds = []), void 0 !== h)) {
                          const [C, y, I, P, F] = (0, r.BT)(
                            w.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          l.push(...y);
                        }
                        (u = { ...u, ...c }), (this.canvasKeysInCommon = h);
                      });
                  }
                  (this.genericViewMapId = o._id),
                    this.commonService.setCompleteViewMap(o),
                    (this.genericViewMap = structuredClone(o.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [c, p, g, n, h, a] = (0, r.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                    {},
                  );
                  let f = "",
                    u = c,
                    l = p || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, r.YW)(
                      o.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(f, u, l, !0, t, a);
                }
              }
              getViewData(e, t, i, s, o, c) {
                let p = (0, r.ZN)(t, "", [], e, "", "", "");
                const g = this.commonService.getUserCredentials(),
                  n = (0, r.p)(o?.readSource) ? 0 : o?.readSource;
                if (Object.keys(p).length > 1) {
                  this.resourceId &&
                    (p = { ...p, query: `_id eq '${this.resourceId}' ` });
                  const h = {
                    orgs_id: g.orgId,
                    users_id: g.userId,
                    roles_id: g.roleId,
                    fields: p,
                    fieldViews: i.filter((a) => null != a),
                    conditionSource: `getSource eq ${n}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(h).subscribe(
                    (a) => {
                      if (
                        ((this.isLoading = !1),
                        "addResource" === this.resourceId)
                      ) {
                        const f =
                          this.commonService.getselectElementForAddResource();
                        null != f &&
                          null ==
                            a.result.data[
                              `${this.collection.slice(0, -1)}types_id`
                            ] &&
                          (a.result.data[
                            `${this.collection.slice(0, -1)}types_id`
                          ] = f);
                      }
                      if (
                        (s
                          ? ((this.genericFields = a.result.fields),
                            (this.genericFieldViews = a.result.fieldView),
                            (this.genericdata = a.result.data || {}),
                            this.commonService.setViewInformation(
                              this.genericFields,
                              this.genericFieldViews,
                              this.genericdata,
                              !0,
                            ))
                          : ((this.fields = a.result.fields),
                            (this.fieldViews = a.result.fieldView),
                            (this.data = a.result.data || {}),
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
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              this.genericViewMap.body,
                            ))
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
                          const f = this.commonService.getNavbarPolicy().body;
                          (0, r.ln)(f, this.navigationKey);
                        }
                        this.makeGenericPolicy(),
                          this.commonService.emitGenericGridster(
                            this.genericGridsterPolicy,
                          ),
                          this.viewMapType ||
                            (this.commonService.emitGridster(
                              this.genericGridsterPolicy,
                            ),
                            this.commonService.setMagicModeLoaderListener(!1));
                      } else
                        this.makePolicy(),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          this.commonService.setMagicModeLoaderListener(!1);
                      if (((0, r.fV)(this.commonService), s)) {
                        if (
                          ((this.widgetFieldsInCommon = a.result.fields.filter(
                            (l) => 109 == l.fType,
                          )),
                          (this.widgetCardFieldsInCommon =
                            a.result.fields.filter((l) => 15 == l.fType)),
                          void 0 !== this.canvasKeysInCommon &&
                            this.canvasKeysInCommon.length > 0)
                        ) {
                          let l = this.getCanvasChilds(
                            this.genericGridsterPolicy.body,
                            this.canvasKeysInCommon[0],
                          );
                          this.canvasKeysInCommon.forEach((w) => {
                            (this.widgetDataPerCanvasKeyInCommon[w] = {}),
                              (this.widgetDataPerCanvasKeyInCommon[w] =
                                a.result.data[w]);
                          }),
                            Object.keys(l || {}).forEach((w) => {
                              Object.keys(this.widgetViewMapsInCommon).forEach(
                                (y) => {
                                  this.widgetViewMapsInCommon[y]._id ==
                                    l[w].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[w] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[y],
                                      ));
                                },
                              );
                            });
                        }
                        let f = Object.keys(this.widgetsViewMapPerCardInCommon),
                          u = [];
                        a.result.fields.forEach((l) => {
                          "widgets" == l.dbConfig.source && u.push(l);
                        }),
                          f.forEach((l, v) => {
                            let C = this.widgetCardFieldsInCommon.filter(
                                (P) => P._id == l,
                              )[0].value,
                              y = this.widgetsViewMapPerCardInCommon[l],
                              I = a.result.data[
                                this.canvasKeysInCommon[0]
                              ].filter((P) => P._id == C)[0];
                            (this.widgetDataPerIdInCommon[l] = I),
                              (0, r.BD)(
                                y.view.header,
                                structuredClone(u),
                                a.result.fieldView,
                                structuredClone(I),
                              ),
                              (0, r.BD)(
                                y.view.body,
                                structuredClone(u),
                                a.result.fieldView,
                                I,
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInCommon,
                          ),
                          this.widgetReadInCommon(a.result.data);
                      } else {
                        if (
                          ((this.widgetFieldsInType = a.result.fields.filter(
                            (l) => 109 == l.fType,
                          )),
                          (this.widgetCardFieldsInType = a.result.fields.filter(
                            (l) => 15 == l.fType,
                          )),
                          this.canvasKeysInType &&
                            this.canvasKeysInType.length > 0)
                        ) {
                          let l = {};
                          for (let w of this.canvasKeysInType) {
                            let C = this.getCanvasChilds(
                              this.gridsterPolicy.body,
                              w,
                            );
                            l = { ...l, ...C };
                          }
                          Object.keys(l || {}).forEach((w) => {
                            Object.keys(this.widgetViewMapsInType).forEach(
                              (y) => {
                                this.widgetViewMapsInType[y]._id ==
                                  l[w].viewMapId &&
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
                                  a.result.data[w]);
                            });
                        }
                        let f = Object.keys(this.widgetsViewMapPerCardInType),
                          u = [];
                        a.result.fields.forEach((l) => {
                          "widgets" == l.dbConfig.source && u.push(l);
                        }),
                          f.forEach((l, v) => {
                            let C = this.widgetCardFieldsInType.filter(
                              (P) => P._id == l,
                            )[0].value;
                            Array.isArray(C) && (C = C[0]);
                            let y = this.widgetsViewMapPerCardInType[l],
                              I = {};
                            this.canvasKeysInType.forEach((P) => {
                              a.result.data[P].forEach((D) => {
                                D._id == C && (I = structuredClone(D));
                              });
                            }),
                              (this.widgetDataPerIdInType[l] =
                                structuredClone(I)),
                              (0, r.BD)(
                                y.view.header,
                                structuredClone(u),
                                structuredClone(a.result.fieldView),
                                structuredClone(I),
                              ),
                              (0, r.BD)(
                                y.view.body,
                                structuredClone(u),
                                structuredClone(a.result.fieldView),
                                structuredClone(I),
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInType,
                          ),
                          this.widgetReadInType(a.result.data);
                      }
                      c &&
                        Object.keys(c).length > 0 &&
                        this.fetchTabData(c, a.result.fieldView);
                    },
                    (a) => {
                      console.log("!! error from read"),
                        this.commonService.setMagicModeLoaderListener(!1),
                        (this.isLoading = !1);
                    },
                  );
                } else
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
                for (let o of t)
                  s[o._id] = {
                    x: o.view[1240]?.layout?.x,
                    field_id: o.fields_id,
                  };
                for (let o of i) {
                  let c = e[o],
                    p = "",
                    g = 1 / 0;
                  for (let h of c)
                    null != s[h] &&
                      s[h].x < g &&
                      ((p = s[h].field_id), (g = s[h].x));
                  let n = {
                    tabKey: p,
                    viewMapId: "00000058",
                    tabContainerId: o,
                  };
                  if (n.tabKey && n.viewMapId && n.tabContainerId) {
                    let h = {},
                      a = !1;
                    this.entireTypeViewMap &&
                    this.entireTypeViewMap._id == n.viewMapId
                      ? (h = structuredClone(this.entireTypeViewMap))
                      : this.entireCommonViewMap &&
                        this.entireCommonViewMap._id == n.viewMapId &&
                        ((a = !0),
                        (h = structuredClone(this.entireCommonViewMap)));
                    let f = h.view?.body[n.tabContainerId]?.childs;
                    if (f) {
                      let u = f[n.tabKey].childs;
                      if ((console.log("This is the viewMap", u), u)) {
                        let l = {},
                          v = [];
                        (0, r.t0)(u, l, v, "", [], []),
                          this.getTabData("", l, v, n, a),
                          console.log("These are the keys", l, v, u);
                      }
                    }
                  }
                }
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((t) => {
                  let i = this.widgetsViewMapPerCardInType[t._id];
                  const [s, o, c, p, g] = (0, r.BT)(i.view, {}, []);
                  let n = Object.keys(s);
                  this.widgetFieldsInType.forEach((h) => {
                    if (n.includes(h.key)) {
                      let a = t.value;
                      Array.isArray(a) && (a = a[0]);
                      let f = [];
                      this.canvasKeysInType.forEach((y) => {
                        e[y].forEach((P) => {
                          P._id == a && (f = P);
                        });
                      });
                      let u = f;
                      const l = this.commonService.getUserCredentials(),
                        v = {
                          orgs_id: l.orgId,
                          users_id: l.userId,
                          roles_id: l.roleId,
                          resourceId: u?._id,
                          fields: {},
                        };
                      v.fields[h.key] = 1;
                      let w = `[${u?.parameters?.map((y) => `'${y}'`).join(",")}]`,
                        C = `[${u?.resourceId.map((y) => `'${y}'`).join(",")}]`;
                      (v.fields.query = `parameters in ${w} and timeRange eq ${u?.timeRange} and resourceId in ${C} and source eq '${u?.source}' and mathOperation eq '${u?.mathOperation}'`),
                        this.backendService.readWidget(v).subscribe((y) => {
                          let I = u.options;
                          (I.series.data = y.body.result.data[h.key]),
                            (0, r.DG)(i.view.body, h.key, I),
                            this.commonService.setWidgetDataListener(t._id);
                        });
                    }
                  });
                });
              }
              widgetReadInCommon(e) {
                this.widgetCardFieldsInCommon.forEach((t) => {
                  let i = this.widgetsViewMapPerCardInCommon[t._id];
                  const [s, o, c, p, g] = (0, r.BT)(i?.view, {}, []);
                  let n = Object.keys(s);
                  this.widgetFieldsInCommon.forEach((h) => {
                    if (n.includes(h.key)) {
                      console.log("This is the viewMap");
                      let a = t.value,
                        f = [];
                      this.canvasKeysInCommon.forEach((y) => {
                        f = e[y].filter((I) => I._id == a);
                      });
                      let u = f[0];
                      const l = this.commonService.getUserCredentials(),
                        v = {
                          orgs_id: l.orgId,
                          users_id: l.userId,
                          roles_id: l.roleId,
                          resourceId: u?._id,
                          fields: {},
                        };
                      v.fields[h.key] = 1;
                      let w = `[${u?.parameters?.map((y) => `'${y}'`).join(",")}]`,
                        C = `[${u?.resourceId.map((y) => `'${y}'`).join(",")}]`;
                      (v.fields.query = `parameters in ${w} and timeRange eq ${u?.timeRange} and resourceId in ${C} and source eq '${u?.source}' and mathOperation eq '${u?.mathOperation}'`),
                        this.backendService.readWidget(v).subscribe((y) => {
                          let I = u.options;
                          (I.series.data = y.body.result.data[h.key]),
                            (0, r.DG)(i.view.body, h.key, I),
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
                      !(0, r.p)(e[i].childs) &&
                      void 0 !== e[i].childs
                    )
                      return e[i].childs;
                    if (!(0, r.p)(e[i].childs) && void 0 !== e[i].childs) {
                      let s = this.getCanvasChilds(e[i].childs, t);
                      if (s) return s;
                    }
                  }
              }
              makePolicy() {
                (this.gridsterPolicy.header = structuredClone(
                  this.viewMap.header,
                )),
                  (0, r.BD)(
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
                    (0, r.BD)(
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
                const e = (0, r.qp)(this.gridsterPolicy.body, "1240", 26, []),
                  t = this.isMagicModeEnabled;
                console.log("$ isMagicEnabled ", t),
                  e.forEach((i) => {
                    const s = (0, r.XK)(i[1240].childs, V.Fv, "1240", t),
                      o = Math.max(s.maxHeight[0], s.maxHeight[1]);
                    i[1240].layout.rows = Math.ceil(1.5 * o) + 5;
                  });
              }
              returnChilds(e) {
                return Object.keys(e || {});
              }
              makeGenericPolicy() {
                (this.genericGridsterPolicy.header = structuredClone(
                  this.genericViewMap.header,
                )),
                  (0, r.BD)(
                    this.genericGridsterPolicy.header,
                    this.genericFields,
                    this.genericFieldViews,
                    this.genericdata,
                    0,
                    0,
                    0,
                    this.commonService,
                  ),
                  Object.keys(this.genericGridsterPolicy.header).forEach(
                    (i) => {
                      if (
                        this.genericGridsterPolicy.header[i] &&
                        "name" === this.genericGridsterPolicy.header[i].key
                      ) {
                        if ("addRecord" === this.resourceId)
                          (this.genericGridsterPolicy.header[i].fValue =
                            "Add Record"),
                            (this.genericGridsterPolicy.header[i][1240].fValue =
                              "Add Record");
                        else if ("addResource" === this.resourceId) {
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
                      } else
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
                  (0, r.BD)(
                    this.genericGridsterPolicy.body,
                    this.genericFields,
                    this.genericFieldViews,
                    this.genericdata,
                    0,
                    0,
                    0,
                    this.commonService,
                  );
                const e = (0, r.qp)(
                    this.genericGridsterPolicy.body,
                    "1240",
                    26,
                    [],
                  ),
                  t = this.isMagicModeEnabled;
                e.forEach((i) => {
                  const s = (0, r.XK)(i[1240].childs, V.Fv, "1240", t),
                    o = Math.max(s.maxHeight[0], s.maxHeight[1]);
                  (i[1240].layout.rows = Math.ceil(1.5 * o) + 3),
                    (this.genericContainerHeight = 1.5 * o * 16 + 48);
                });
              }
              addRecord(e) {
                if ("addRecord" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  const s = (0, r.zx)(i.oldValue, i.newValue, !1);
                  let o = Object.keys(s),
                    c = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      o,
                    );
                  o.length > 0 &&
                    (c = c.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, o),
                    ));
                  let p = V.an;
                  const g = Object.keys(s);
                  for (let n of g) {
                    const h = c.find((a) => a[n]);
                    if (
                      h &&
                      ((p = (0, r.dl)(h[n], s, n, this.snackBar)), p === V.an)
                    )
                      return;
                  }
                  if (p === V.MR) {
                    const n = this.commonService.getUserCredentials(),
                      h = {
                        orgs_id: n.orgId,
                        users_id: n.userId,
                        roles_id: n.roleId,
                        data: [s],
                        collection: this.collection,
                        viewMapId: this.genericViewMapId,
                        action: 1,
                      };
                    Object.keys(s).length > 0 &&
                      ((this.isBodyLoading = !0),
                      this.bodyContainer &&
                        ((this.gridInits = 0),
                        (this.bodyContainer.nativeElement.style.display =
                          "none")),
                      null == this.timeOutId && this.loaderFallBackCondition(),
                      this.backendService.write(h).subscribe(
                        (a) => {
                          let f = (0, r.wI)(a.data);
                          if (f.success) {
                            let u = !1;
                            if (
                              (a.data.forEach((l) => {
                                V.UP.includes(l.status) ||
                                  ((u = !0),
                                  this.snackBar.openFromComponent(
                                    b.B,
                                    (0, r.Wq)([], l.message, "write"),
                                  ));
                              }),
                              !u)
                            ) {
                              this.commonService.resetGlobalFormValue();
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
                            this.snackBar.openFromComponent(
                              b.B,
                              (0, r.Wq)(
                                [],
                                a.data[f.failedIndex || 0].message,
                                "write",
                              ),
                            );
                        },
                        (a) => {
                          this.snackBar.openFromComponent(
                            b.B,
                            (0, r.Wq)([], a.error.message),
                          );
                        },
                      )),
                      console.log("Add Record has been called");
                  } else
                    this.snackBar.openFromComponent(
                      b.B,
                      (0, r.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addResource(e) {
                if ("addResource" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  const s = (0, r.zx)(i.oldValue, i.newValue, !1);
                  let o = Object.keys(s),
                    c = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      o,
                    );
                  o.length > 0 &&
                    (c = c.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, o),
                    ));
                  let p = V.an;
                  const g = Object.keys(s);
                  for (let n of g) {
                    const h = c.find((a) => a[n]);
                    if (
                      h &&
                      ((p = (0, r.dl)(h[n], s, n, this.snackBar)), p === V.an)
                    )
                      return;
                  }
                  if (p === V.MR) {
                    s[
                      this.collection.substring(0, this.collection.length - 1) +
                        "types_id"
                    ] = this.resourceType;
                    const h = this.commonService.getUserCredentials(),
                      a = {
                        orgs_id: h.orgId,
                        users_id: h.userId,
                        roles_id: h.roleId,
                        data: [s],
                        collection: this.collection,
                        viewMapId: [this.genericViewMapId],
                        action: 1,
                        typeId: this.resourceType,
                      };
                    this.viewMapId && a.viewMapId.push(this.viewMapId),
                      Object.keys(s).length > 0 &&
                        (console.log("updated data in global save", a),
                        (this.isBodyLoading = !0),
                        this.bodyContainer &&
                          ((this.gridInits = 0),
                          (this.bodyContainer.nativeElement.style.display =
                            "none")),
                        null == this.timeOutId &&
                          this.loaderFallBackCondition(),
                        this.backendService.write(a).subscribe(
                          (f) => {
                            let u = (0, r.wI)(f.data);
                            if (u.success) {
                              let l = !1;
                              if (
                                (f.data.forEach((v) => {
                                  V.UP.includes(v.status) ||
                                    ((l = !0),
                                    this.snackBar.openFromComponent(
                                      b.B,
                                      (0, r.Wq)([], v.message, "write"),
                                    ));
                                }),
                                l)
                              )
                                this.snackBar.openFromComponent(
                                  b.B,
                                  (0, r.Wq)([], f.data[0].message, "write"),
                                );
                              else {
                                this.snackBar.openFromComponent(
                                  b.B,
                                  (0, r.Wq)(f.data, f.message),
                                );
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
                                  !l)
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
                              this.snackBar.openFromComponent(
                                b.B,
                                (0, r.Wq)(
                                  [],
                                  f.data[u.failedIndex || 0].message,
                                  "write",
                                ),
                              );
                          },
                          (f) => {
                            console.log("!! error from updateAPI"),
                              this.snackBar.openFromComponent(
                                b.B,
                                (0, r.Wq)([], f.error.message),
                              );
                          },
                        ));
                  } else
                    this.snackBar.openFromComponent(
                      b.B,
                      (0, r.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let t,
                    i,
                    s = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let c = (0, r.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== c && (t = c);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let c = (0, r.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== c && (i = c);
                  }
                  if (void 0 !== t && null == i) {
                    let c = [];
                    Object.keys(t.childs).forEach((g) => {
                      c.push(t.childs[g][1240].layout);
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
                    Object.keys(i.childs).forEach((g) => {
                      c.push(i.childs[g][1240].layout);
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
                  this.dialog.open(R.I, {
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
                  this.bodyContainer &&
                    ((this.gridInits = 0),
                    (this.bodyContainer.nativeElement.style.display = "none")),
                  null == this.timeOutId && this.loaderFallBackCondition(),
                  this.processViewMapResponse(this.getViewMapResult, !1, !1, e);
              }
              globalSubmit(e) {
                const t = this.commonService.getGlobalFormValue(),
                  i = (0, r.zx)(t.oldValue, t.newValue);
                console.log("Global Submit has been called");
                let s = Object.keys(i),
                  o = this.findMatchingFields(
                    this.genericGridsterPolicy.body,
                    s,
                  );
                s.length > 0 &&
                  (o = o.concat(
                    this.findMatchingFields(this.gridsterPolicy.body, s),
                  ));
                let c = V.MR;
                if (!this.isMagicModeEnabled) {
                  const g = Object.keys(i);
                  for (let n of g) {
                    const h = o.find((a) => a[n]);
                    if (
                      h &&
                      ((c = (0, r.dl)(h[n], i, n, this.snackBar)), c === V.an)
                    )
                      return;
                  }
                }
                if (0 == Object.keys(i).length)
                  return void this.snackBar.openFromComponent(b.B, {
                    duration: 2e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "No changes to save" },
                  });
                let p = {};
                if (
                  ((p =
                    (0, r.p)(e.partialEdit) || e.partialEdit
                      ? i
                      : (0, r.cg)(t.oldValue, t.newValue)),
                  c === V.MR)
                ) {
                  const g = this.commonService.getUserCredentials();
                  i._id = this.resourceId;
                  let n = {
                    orgs_id: g.orgId,
                    users_id: g.userId,
                    roles_id: g.roleId,
                    data: [p],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId],
                    action: 1,
                  };
                  "workflows" == this.collection && delete n.typeId,
                    this.viewMapId && n.viewMapId.push(this.viewMapId),
                    console.log("updated data in global save", n),
                    (this.isBodyLoading = !0),
                    this.bodyContainer &&
                      ((this.gridInits = 0),
                      (this.bodyContainer.nativeElement.style.display =
                        "none")),
                    null == this.timeOutId && this.loaderFallBackCondition(),
                    this.backendService.updateAPI(n).subscribe(
                      (h) => {
                        let a = (0, r.wI)(h.data);
                        if (a.success) {
                          const f = (0, r.nO)(h.data[0].data);
                          (this.data = { ...this.data, ...f }),
                            (this.genericdata = { ...this.genericdata, ...f }),
                            this.viewMap && this.makePolicy(),
                            this.makeGenericPolicy(),
                            this.commonService.resetGlobalFormValue(),
                            this.snackBar.openFromComponent(
                              b.B,
                              (0, r.Wq)(h.data, h.message),
                            );
                        } else
                          this.snackBar.openFromComponent(
                            b.B,
                            (0, r.Wq)([], h.data[a.failedIndex || 0].message),
                          );
                      },
                      (h) => {
                        console.log("!! error from updateAPI"),
                          this.snackBar.openFromComponent(
                            b.B,
                            (0, r.Wq)([], ""),
                          );
                      },
                    );
                }
              }
              findMatchingFields(e, t) {
                let i = [];
                for (const s in e) {
                  const o = e[s];
                  let c;
                  if (
                    (o.key &&
                      ((c = t.indexOf(o.key)),
                      -1 !== c && (i.push({ [o.key]: o }), t.splice(c, 1))),
                    o.childs)
                  ) {
                    const p = this.findMatchingFields(o.childs, t);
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
                  this.bodyContainer &&
                    ((this.gridInits = 0),
                    (this.bodyContainer.nativeElement.style.display = "none")),
                  null == this.timeOutId && this.loaderFallBackCondition(),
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
                    o = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireTypeViewMap.view.body,
                      e.fieldviews_id,
                    );
                  if (
                    (s && !o
                      ? ((t = (0, r.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireCommonViewMap))
                      : !s &&
                        o &&
                        ((t = (0, r.QM)(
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
                        (n) => {
                          let h = (0, r.wI)(n.data);
                          h.success
                            ? this.updateResource(e, i, s, o)
                            : this.snackBar.openFromComponent(
                                b.B,
                                (0, r.Wq)(
                                  [],
                                  n.data[h.failedIndex || 0].message,
                                ),
                              );
                        },
                        (n) => {},
                      );
                  }
                }
              }
              updateResource(e, t, i, s) {
                let p,
                  o = [],
                  c = [];
                i && !s
                  ? ((c = structuredClone(this.widgetCardFieldsInCommon)),
                    (p = this.widgetDataPerCanvasKeyInCommon))
                  : !i &&
                    s &&
                    ((c = structuredClone(this.widgetCardFieldsInType)),
                    (p = this.widgetDataPerCanvasKeyInType));
                let g = {};
                void 0 !== p[e.canvasId] &&
                  p[e.canvasId].forEach((a) => {
                    a._id !== e.resourceId && o.push(a._id);
                  }),
                  (g._id = this.resourceId),
                  (g[e.canvasId] = o);
                const n = this.commonService.getUserCredentials(),
                  h = {
                    orgs_id: n.orgId,
                    users_id: n.userId,
                    roles_id: n.roleId,
                    data: [g],
                    collection: this.collection,
                    viewMapId: t._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (h.typeId = this.viewMapType),
                  this.backendService.updateAPI(h).subscribe(
                    (a) => {
                      let f = (0, r.wI)(a.data);
                      f.success ||
                        this.snackBar.openFromComponent(
                          b.B,
                          (0, r.Wq)([], a.data[f.failedIndex || 0].message),
                        );
                    },
                    (a) => {},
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
              getTabData(e, t, i, s, o, c) {
                console.log(
                  "$getting generic view map",
                  o,
                  structuredClone(c),
                  s,
                );
                let p = (0, r.ZN)(t, "", [], e, "", "", "");
                const g = this.commonService.getUserCredentials(),
                  n = (0, r.p)(c?.readSource) ? 0 : c?.readSource;
                if (Object.keys(p).length > 1) {
                  const h = {
                    orgs_id: g.orgId,
                    users_id: g.userId,
                    roles_id: g.roleId,
                    fields: { ...p, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: i.filter((a) => null != a),
                    conditionSource: `getSource eq ${n}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(h).subscribe(
                    (a) => {
                      if (
                        (o
                          ? (this.genericFields.concat(a.result.fields),
                            this.genericFieldViews.concat(a.result.fieldView),
                            (this.genericdata = {
                              ...this.genericdata,
                              ...a.result.data,
                            }),
                            this.commonService.setViewInformation(
                              this.genericFields,
                              this.genericFieldViews,
                              this.genericdata,
                              !0,
                            ))
                          : (this.fields.concat(a.result.fields),
                            this.fieldViews.concat(a.result.fieldView),
                            (this.data = { ...this.data, ...a.result.data }),
                            this.commonService.setViewInformation(
                              this.fields,
                              this.fieldViews,
                              this.data,
                              !1,
                            )),
                        o)
                      ) {
                        (0, r.BD)(
                          this.genericGridsterPolicy.body[
                            s.tabContainerId
                          ][1240].childs[s.tabKey].childs,
                          a.result.fields,
                          a.result.fieldView,
                          this.genericdata,
                          0,
                          0,
                          0,
                          this.commonService,
                        );
                        const f = (0, r.qp)(
                            this.genericGridsterPolicy.body[
                              s.tabContainerId
                            ][1240].childs[s.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          u = this.commonService.getMagicMode();
                        f.forEach((l) => {
                          const v = (0, r.XK)(l[1240].childs, V.Fv, "1240", u),
                            w = Math.max(v.maxHeight[0], v.maxHeight[1]);
                          l[1240].layout.rows = Math.ceil(1.5 * w) + 5;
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
                        (0, r.BD)(
                          this.gridsterPolicy.body[s.tabContainerId][1240]
                            .childs[s.tabKey].childs,
                          a.result.fields,
                          a.result.fieldView,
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
                        const f = (0, r.qp)(
                            this.gridsterPolicy.body[s.tabContainerId][1240]
                              .childs[s.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          u = this.commonService.getMagicMode();
                        f.forEach((l) => {
                          const v = (0, r.XK)(l[1240].childs, V.Fv, "1240", u),
                            w = Math.max(v.maxHeight[0], v.maxHeight[1]);
                          l[1240].layout.rows = Math.ceil(1.5 * w) + 5;
                        }),
                          (s.type = "policy"),
                          this.commonService.setTabPolicy(s),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          this.commonService.setMagicModeLoaderListener(!1);
                      }
                      console.log("ADDINGAFECTE"),
                        (0, r.fV)(this.commonService);
                    },
                    (a) => {
                      console.log("!! error from read", a),
                        this.commonService.setMagicModeLoaderListener(!1),
                        (this.isLoading = !1);
                    },
                  );
                } else
                  (this.isLoading = !1),
                    o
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
                this.snackBar.openFromComponent(b.B, (0, r.Wq)([], e));
              }
              isNumeric(e) {
                return /^\d+$/.test(e);
              }
              isPolicyPresent(e) {
                return Object.keys(e).length > 0;
              }
              loaderFallBackCondition() {
                this.timeOutId = setTimeout(() => {
                  this.isBodyLoading &&
                    "block" != this.bodyContainer.nativeElement.style.display &&
                    (this.snackBar.openFromComponent(b.B, {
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
                }, V.Fb);
              }
              static #e = (this.ɵfac = function (t) {
                return new (t || m)(
                  d.Y36(O.v),
                  d.Y36(x.v),
                  d.Y36(k.F0),
                  d.Y36(k.gz),
                  d.Y36(G.ux),
                  d.Y36(_.uw),
                  d.Y36(q.$),
                );
              });
              static #i = (this.ɵcmp = d.Xpm({
                type: m,
                selectors: [["app-detail-view"]],
                viewQuery: function (t, i) {
                  if ((1 & t && d.Gf(H, 5), 2 & t)) {
                    let s;
                    d.iGM((s = d.CRH())) && (i.bodyContainer = s.first);
                  }
                },
                decls: 8,
                vars: 5,
                consts: [
                  [4, "ngIf"],
                  [1, "detailViewComponent"],
                  ["bodyContainer", ""],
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
                  ["class", "overlayDetailLoader", 4, "ngIf"],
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
                    (d.YNc(0, U, 1, 0, "app-breadcrumb", 0),
                    d.TgZ(1, "div", 1, 2),
                    d.YNc(3, Z, 2, 1, "div", 3),
                    d.TgZ(4, "div", 4),
                    d.YNc(5, J, 1, 15, "app-ui-builder", 5),
                    d.YNc(6, Y, 1, 11, "app-ui-builder", 6),
                    d.qZA()(),
                    d.YNc(7, Q, 1, 0, "div", 7)),
                    2 & t &&
                      (d.Q6J("ngIf", !i.isMagicModeEnabled),
                      d.xp6(3),
                      d.Q6J("ngIf", !i.isMagicModeEnabled),
                      d.xp6(2),
                      d.Q6J(
                        "ngIf",
                        i.isPolicyPresent(i.genericGridsterPolicy.body),
                      ),
                      d.xp6(1),
                      d.Q6J("ngIf", !i.noViewMapFound && i.collectionType),
                      d.xp6(1),
                      d.Q6J("ngIf", i.isBodyLoading));
                },
                dependencies: [S.O5, S.PC, j.q, $.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:none}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}',
                ],
              }));
            }
            return m;
          })(),
        },
      ];
      let ee = (() => {
        class m {
          static #e = (this.ɵfac = function (t) {
            return new (t || m)();
          });
          static #i = (this.ɵmod = d.oAB({ type: m }));
          static #t = (this.ɵinj = d.cJS({
            imports: [k.Bz.forChild(X), k.Bz],
          }));
        }
        return m;
      })();
      var ie = M(3421),
        te = M(5253);
      let se = (() => {
        class m {
          static #e = (this.ɵfac = function (t) {
            return new (t || m)();
          });
          static #i = (this.ɵmod = d.oAB({ type: m }));
          static #t = (this.ɵinj = d.cJS({
            imports: [S.ez, ee, te.h, ie.MainModule],
          }));
        }
        return m;
      })();
    },
  },
]);
