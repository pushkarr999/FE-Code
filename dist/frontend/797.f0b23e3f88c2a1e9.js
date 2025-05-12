"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [797],
  {
    5797: (le, x, I) => {
      I.r(x), I.d(x, { DetailViewModule: () => de });
      var F = I(1896);
      function B(f, S, e, s, i, t, o) {
        try {
          var a = f[t](o),
            d = a.value;
        } catch (c) {
          return void e(c);
        }
        a.done ? S(d) : Promise.resolve(d).then(s, i);
      }
      var _ = I(2181),
        H = I(8937),
        b = I(5500),
        M = I(6970),
        n = I(8612),
        u = I(5879),
        G = I(7700),
        A = I(4658),
        R = I(7462),
        O = I(2939),
        L = I(617),
        q = I(9206),
        U = I(9336);
      let W = (() => {
        class f {
          constructor(e, s, i, t, o) {
            (this.dialogRef = e),
              (this.commonService = s),
              (this.backendService = i),
              (this.router = t),
              (this.snackBar = o),
              (this.forgotPassBtn = {
                edit: { isEditable: !0 },
                name: "Forgot Password",
                key: "forgotPassword",
                1240: {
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
                  edit: { isEditable: !0 },
                  valRepresentation: 2,
                },
              }),
              (this.currentPasswordElement = {
                1240: {
                  valRepresentation: 29,
                  layout: { rows: 1, cols: 1, x: 0, y: 10 },
                  theme: {
                    "min-width": "92% !important",
                    "justify-content": "start !important",
                  },
                  edit: { isEditable: !0 },
                  visibility: 2,
                  name: "Current Password",
                },
                key: "trpkqhocfr",
                name: "Current Password",
                help: "",
                edit: { isEditable: !0 },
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
                  },
                  edit: { isEditable: !0 },
                  visibility: 2,
                  name: "New Password",
                },
                key: "trpkqhocfr",
                name: "New Password",
                help: "\u2022 Minimum 8 and Maximum 24 Characters \n             \u2022 Contains 1 uppercase and 1 lowercase letter\n             \u2022 Contains 1 number \n             \u2022 Contains 1 special character",
                edit: { isEditable: !0 },
                isVisible: !0,
                tempfValue: "",
                fValue: "",
              }),
              (this.updateBtn = {
                edit: { isEditable: !0 },
                name: "Update",
                key: "Update",
                1240: {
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
                  edit: { isEditable: !0 },
                  valRepresentation: 2,
                },
              });
          }
          updateClicked(e) {
            let s = this.checkPasswordRegex();
            if (
              (console.log("Update clicked", this.newPasswordElement.fValue, s),
              s)
            ) {
              if (
                s &&
                this.currentPasswordElement.fValue ==
                  this.newPasswordElement.fValue
              )
                this.snackBar.openFromComponent(
                  b.B,
                  (0, n.Wq)(
                    [],
                    "Please enter password that is not matching with the current password",
                  ),
                );
              else if (s && "" != this.currentPasswordElement.fValue) {
                const i = this.commonService.getUserCredentials(),
                  t = {
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    oldPass: this.currentPasswordElement.fValue,
                    newPass: this.newPasswordElement.fValue,
                  };
                console.log("api input", t),
                  this.backendService.changePassword(t).subscribe(
                    (o) => {
                      console.log("resultsuccess", o),
                        this.snackBar.openFromComponent(
                          b.B,
                          (0, n.Wq)(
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
                          (0, n.Wq)([], o.error.message, "changePassword"),
                        );
                    },
                  );
              } else if ("" == this.currentPasswordElement.fValue)
                return void this.snackBar.openFromComponent(
                  b.B,
                  (0, n.Wq)([], "Current Password field is mandatory."),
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
                    "\u2022 Minimum 8 and Maximum 24 Characters \n\n             \u2022 Contains 1 uppercase and 1 lowercase letter\n\n             \u2022 Contains 1 number \n\n             \u2022 Contains 1 special character",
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
            return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,24}$/.test(
              this.newPasswordElement.fValue,
            );
          }
          forgotClicked() {
            const e = this.commonService.getUserCredentials();
            console.log("forgot Clicked", e.emailId);
            const s = { email: e.emailId, type: "forgot" };
            this.backendService.sendLink(s).subscribe(
              (i) => {
                this.commonService.setAuthDetail(s),
                  this.snackBar.openFromComponent(
                    b.B,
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
                  b.B,
                  (0, n.Wq)([], i.error.message, "mail"),
                );
              },
            );
          }
          close() {
            this.dialogRef.close();
          }
          static #e = (this.ɵfac = function (s) {
            return new (s || f)(
              u.Y36(G.so),
              u.Y36(A.v),
              u.Y36(R.v),
              u.Y36(F.F0),
              u.Y36(O.ux),
            );
          });
          static #i = (this.ɵcmp = u.Xpm({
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
              [
                "autocomplete",
                "new-password",
                3,
                "element",
                "isChangePassModal",
              ],
              [1, "newPasswordClass"],
              [1, "changePassModalFooter"],
              [1, "inviteButton", 3, "element", "click"],
            ],
            template: function (s, i) {
              1 & s &&
                (u.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                u._uU(3, "Change Password "),
                u.qZA(),
                u.TgZ(4, "mat-icon", 3),
                u.NdJ("click", function () {
                  return i.close();
                }),
                u.qZA()(),
                u.TgZ(5, "div", 4)(6, "div", 5)(7, "div", 6),
                u._UZ(8, "app-textbox", 7),
                u.qZA(),
                u.TgZ(9, "div", 8),
                u._UZ(10, "app-textbox", 7),
                u.qZA()()(),
                u.TgZ(11, "div", 9)(12, "app-button", 10),
                u.NdJ("click", function () {
                  return i.forgotClicked();
                }),
                u.qZA(),
                u.TgZ(13, "app-button", 10),
                u.NdJ("click", function (o) {
                  return i.updateClicked(o);
                }),
                u.qZA()()()),
                2 & s &&
                  (u.xp6(8),
                  u.Q6J("element", i.currentPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  u.xp6(2),
                  u.Q6J("element", i.newPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  u.xp6(2),
                  u.Q6J("element", i.forgotPassBtn),
                  u.xp6(1),
                  u.Q6J("element", i.updateBtn));
            },
            dependencies: [L.Hw, q.r, U.X],
            styles: [
              ".changePasswordModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;position:absolute;top:0;right:0;left:0}.wholeModal[_ngcontent-%COMP%]{height:100%;width:100%;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529;font-size:12px}.changePassModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;padding:0 24px;bottom:0;position:absolute;right:0;left:0}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.changePasswordModalBody[_ngcontent-%COMP%]{min-height:58%;max-height:68%;display:flex;align-items:center;justify-content:center;position:absolute;inset:40px 0}.textboxContainerDiv[_ngcontent-%COMP%]{display:flex;height:70%;flex-direction:column;width:90%;justify-content:space-evenly}",
            ],
          }));
        }
        return f;
      })();
      var T = I(1960),
        $ = I(5617),
        E = I(6814),
        j = I(7767),
        N = I(796),
        z = I(5013);
      const Z = ["bodyContainer"];
      function Y(f, S) {
        1 & f && u._UZ(0, "app-breadcrumb");
      }
      function J(f, S) {
        if ((1 & f && u._UZ(0, "app-ui-builder", 11), 2 & f)) {
          const e = u.oxw(2);
          u.Q6J("bgColor", "#fff")(
            "gridstackOptions",
            e.gridstackHeaderOptions,
          )("gridsterPolicy", e.genericGridsterPolicy.header)(
            "gridKey",
            "header",
          )("autoHeight", !0)("viewMap", e.viewMap)(
            "viewMapId",
            e.genericViewMapId,
          )("totalColumns", 12);
        }
      }
      function X(f, S) {
        if (
          (1 & f &&
            (u.TgZ(0, "div", 9),
            u.YNc(1, J, 1, 8, "app-ui-builder", 10),
            u.qZA()),
          2 & f)
        ) {
          const e = u.oxw();
          u.xp6(1), u.Q6J("ngIf", e.genericGridsterPolicy.header);
        }
      }
      function Q(f, S) {
        if (
          (1 & f &&
            (u.TgZ(0, "div", 12), u._UZ(1, "app-preview-window", 13), u.qZA()),
          2 & f)
        ) {
          const e = u.oxw();
          u.xp6(1), u.Q6J("widgetTypeId", e.viewMapType);
        }
      }
      const ee = function (f, S, e, s) {
        return {
          height: f,
          display: "block",
          "box-shadow": S,
          position: e,
          "z-index": s,
        };
      };
      function ie(f, S) {
        if ((1 & f && u._UZ(0, "app-ui-builder", 14), 2 & f)) {
          const e = u.oxw();
          u.Q6J(
            "ngStyle",
            u.l5B(
              13,
              ee,
              e.isMagicModeEnabled ? "auto" : e.genericContainerHeight + "px",
              !e.noViewMapFound && e.collectionType
                ? "rgba(0, 0, 0, 0.16) 0px 0px 4px 0px"
                : "",
              !e.noViewMapFound && e.collectionType ? "relative" : "",
              !e.noViewMapFound && e.collectionType ? 2 : "",
            ),
          )("autoHeight", !0)("bgColor", "#FFFFFF")("tabContainer", !0)(
            "gridsterPolicy",
            e.genericGridsterPolicy.body,
          )("gridKey", "genericBody")("viewMap", e.genericViewMap)(
            "viewMapId",
            e.genericViewMapId + "genericHeader",
          )("totalColumns", 12)("gridstackOptions", e.gridstackOptions)(
            "sfgData",
            e.sfgData,
          )("tableData", e.tableData)("typeId", e.viewMapType);
        }
      }
      function te(f, S) {
        if ((1 & f && u._UZ(0, "app-ui-builder", 15), 2 & f)) {
          const e = u.oxw();
          u.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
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
      function se(f, S) {
        1 & f && u._UZ(0, "div", 16);
      }
      const oe = [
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
                    1 == this.commonService.getMagicModeAccess() &&
                    (this.isMagicModeEnabled = !0),
                  (this.pageListener = this.commonService
                    .getPageListener()
                    .pipe((0, _.h)((e) => 0 == e || "object" == typeof e))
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
                        const s = this.commonService.getViewMapMode();
                        this.viewMapTypes.length > 0 && !s
                          ? (this.getViewMap(this.viewMapTypes[0]._id, !0, !1),
                            void 0 !== this.viewMapTypes[1] &&
                              this.getViewMap(this.viewMapTypes[1]._id, !1, !1))
                          : s &&
                            (console.log("$viewMapModeEnabled"),
                            this.getViewMap(
                              this.typeId,
                              "00000000" == this.typeId,
                            ));
                      } else if (e.tabKey && e.viewMapId && e.tabContainerId) {
                        let s = {},
                          i = !1;
                        this.entireTypeViewMap &&
                        this.entireTypeViewMap._id == e.viewMapId
                          ? (s = structuredClone(this.entireTypeViewMap))
                          : this.entireCommonViewMap &&
                            this.entireCommonViewMap._id == e.viewMapId &&
                            ((s = structuredClone(this.entireCommonViewMap)),
                            (i = !0));
                        let t = s.view.body[e.tabContainerId].childs;
                        if (t) {
                          let o = t[e.tabKey]?.childs;
                          if (o) {
                            let a = {},
                              d = [];
                            (0, n.t0)(o, a, d, "", [], []),
                              this.getTabData("", a, d, e, i);
                          }
                        }
                      }
                    })),
                  (this.gridInitSubscription = this.commonService
                    .getGridInitialized()
                    .pipe((0, _.h)((e) => null != e && e.includes("container")))
                    .subscribe((e) => {
                      if ("containerInit" == e)
                        this.numberOfGridsForLoaderInit += 1;
                      else if ("containerDestroy" == e)
                        this.numberOfGridsForLoaderInit -= 1;
                      else if (
                        "container" == e &&
                        ((this.gridInits += 1),
                        (this.isBodyLoading = !0),
                        this.bodyContainer &&
                          this.gridInits == this.numberOfGridsForLoaderInit)
                      )
                        if (
                          (console.log("Stop the loader now", this.timeOutId),
                          1 == this.collectionType)
                        ) {
                          let s = Object.keys(
                              this.entireCommonViewMap?.view?.body,
                            ).length,
                            i = 0;
                          this.entireTypeViewMap &&
                            (i = Object.keys(
                              this.entireTypeViewMap?.view?.body,
                            ).length),
                            s + i == this.numberOfGridsForLoaderInit &&
                              ((this.bodyContainer.nativeElement.style.opacity =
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
                              clearTimeout(this.timeOutId));
                        } else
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
                        let s = this.route.url;
                        (s = s.replace("detail", "list")),
                          this.route.navigateByUrl(s);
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
                          this.collectionId && this.getViewMap(e.id, !1, !0));
                    })),
                  (this.activatedRouteSubscription =
                    this.activatedRoute.queryParams.subscribe((e) => {
                      if (
                        (console.log("Activated trigger in params ", e),
                        this.commonService.resetGlobalFormValue(),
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
                        const t = this.route.url.replace("detail", "list");
                        console.log("Reeplacing url here!!!!", t),
                          this.route.navigateByUrl(t);
                      }
                      null != e.collection &&
                        ((this.collection = e.collection),
                        "workflows" == this.collection &&
                          (this.isWorkflow = !0)),
                        null != e.collectionId &&
                          (this.collectionId = e.collectionId),
                        null != e.typeId && (this.typeId = e.typeId),
                        null != e.tabId &&
                          this.commonService.setPreviousUrl(e.tabId),
                        (this.isMagicModeEnabled = !(
                          !this.route.url.includes("magic=true") ||
                          1 != this.commonService.getMagicModeAccess()
                        )),
                        this.isMagicModeEnabled ||
                          (this.socketConnected = this.socketService.connect(
                            this.commonService,
                            this.collection,
                            this.resourceId,
                          )),
                        void 0 !== e.key &&
                          ((this.navigationKey = e.key),
                          this.commonService.setNavigationKey(e.key)),
                        null != this.resourceId &&
                          "addResource" != this.resourceId &&
                          "addRecord" != this.resourceId &&
                          this.getViewMap();
                      const s = this.commonService.getViewMapMode();
                      if (this.isMagicModeEnabled && null == this.resourceId)
                        s &&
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
                          let a = this.commonService.getDeveloperMode(),
                            d = this.commonService.getDeveloperAccess();
                          1 == a &&
                            0 == d &&
                            ((a = !1),
                            this.commonService.setDeveloperModeSubscription(a)),
                            setTimeout(() => {
                              this.route.navigate(["list"], {
                                queryParams: {
                                  key: this.navigationKey,
                                  collection: o.collection,
                                  developer: a,
                                  collectionId: o.collectionId,
                                  tabId: o.tabId,
                                  magic: this.isMagicModeEnabled
                                    ? this.isMagicModeEnabled
                                    : null,
                                },
                              }),
                                console.log(
                                  "routing to list view",
                                  structuredClone(this.isMagicModeEnabled),
                                );
                            }, 100);
                        }
                      const i = this.commonService.getNavbarPolicy();
                      if (i && i.body) {
                        const t = i.body;
                        Object.keys(t).forEach((o) => {
                          t[o].key == this.navigationKey &&
                            ((this.collectionType =
                              t[o].dbConfig?.collectionType),
                            "workflows" == this.collection &&
                              "addRecord" != this.resourceId &&
                              (this.collectionType = !0));
                        });
                      }
                    })),
                  (this.getTriggerGetViewMapSubscription = this.commonService
                    .getTriggerGetViewMap()
                    .subscribe((e) => {
                      if (e.length > 0) {
                        this.viewMapTypes = e;
                        let s = [];
                        if (
                          (e.forEach((i) => {
                            s.push(i._id);
                          }),
                          JSON.stringify(s) !=
                            JSON.stringify(this.viewMapDataArray))
                        ) {
                          console.log("trigger getViewMap", e),
                            (this.viewMapDataArray = s);
                          let i = this.commonService.getDeveloperMode(),
                            t = this.commonService.getDeveloperAccess();
                          1 == i &&
                            0 == t &&
                            ((i = !1),
                            this.commonService.setDeveloperModeSubscription(i));
                          const o = this.commonService.getViewMapMode();
                          null != this.resourceId || o
                            ? this.getViewMap(this.typeId, !1)
                            : (this.collection.includes("workflows") ||
                                this.getViewMap(e[0]._id, !0),
                              void 0 !== e[1] && this.getViewMap(e[1]._id, !1),
                              1 == e.length &&
                                "workflows" != this.collection &&
                                (this.noViewMapFound = !0));
                        }
                      }
                    })),
                  (this.updateDataInPolicySubscription = this.commonService
                    .getUpdateDataInPolicyListener()
                    .subscribe((e) => {
                      if (
                        (console.log("This is the updated data", e),
                        "field" == e.type ||
                          "form_global_fields" == e.type ||
                          "form_fields" == e.type)
                      ) {
                        let s = !0;
                        const i = (0, n.xV)(e.data);
                        for (let t of this.genericFields)
                          if (t._id == e.data._id) {
                            s = !0;
                            let o = Object.keys(i);
                            for (let a of o)
                              if (
                                "object" != typeof i[a] ||
                                Array.isArray(i[a])
                              )
                                t[a] = i[a];
                              else
                                for (let d of Object.keys(i[a]))
                                  t[a][d] = i[a][d];
                          }
                        if (this.fields)
                          for (let t of this.fields)
                            if (t._id == e.data._id) {
                              s = !1;
                              let o = Object.keys(i);
                              for (let a of o)
                                if (
                                  "object" != typeof i[a] ||
                                  Array.isArray(i[a])
                                )
                                  t[a] = i[a];
                                else
                                  for (let d of Object.keys(i[a]))
                                    t[a][d] = i[a][d];
                            }
                        if (s) {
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
                          const t = (0, n.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            o = this.commonService.getMagicMode();
                          t.forEach((c) => {
                            const r = (0, n.XK)(
                                c[1240].childs,
                                M.Fv,
                                "1240",
                                o,
                                this.commonService,
                              ),
                              h = Math.max(r.maxHeight[0], r.maxHeight[1]);
                            (c[1240].layout.rows = Math.ceil(1.5 * h) + 3),
                              (this.genericContainerHeight = 1.5 * h * 16 + 48);
                          });
                          let a = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let c of a)
                            if (
                              104 == this.genericGridsterPolicy.body[c].fType
                            ) {
                              let r =
                                this.genericGridsterPolicy.body[c]?.[1240]
                                  ?.layout?.rows;
                              d += r;
                            }
                          for (let c of a)
                            101 == this.genericGridsterPolicy.body[c].fType &&
                              (this.genericGridsterPolicy.body[
                                c
                              ][1240].layout.y = d);
                        } else {
                          (0, n.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const t = (0, n.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            o = this.commonService.getMagicMode();
                          t.forEach((a) => {
                            const d = (0, n.XK)(
                                a[1240].childs,
                                M.Fv,
                                "1240",
                                o,
                                this.commonService,
                              ),
                              c = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            a[1240].layout.rows = Math.ceil(1.5 * c) + 5;
                          });
                        }
                      }
                      if (
                        "fieldView" == e.type ||
                        "form_global_fieldviews" == e.type ||
                        "form_fieldviews" == e.type
                      ) {
                        let s = !0;
                        for (let i of this.genericFieldViews)
                          i._id == e.data._id &&
                            ((s = !0), i.view && (i.view = e.data.view));
                        if (this.fieldViews)
                          for (let i of this.fieldViews)
                            i._id == e.data._id &&
                              ((s = !1), i.view && (i.view = e.data.view));
                        if (s) {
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
                          const i = (0, n.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((d) => {
                            const c = (0, n.XK)(
                                d[1240].childs,
                                M.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              r = Math.max(c.maxHeight[0], c.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * r) + 3),
                              (this.genericContainerHeight = 1.5 * r * 16 + 48);
                          });
                          let o = Object.keys(this.genericGridsterPolicy.body),
                            a = 0;
                          for (let d of o)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let c =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              a += c;
                            }
                          for (let d of o)
                            101 == this.genericGridsterPolicy.body[d].fType &&
                              (this.genericGridsterPolicy.body[
                                d
                              ][1240].layout.y = a);
                        } else {
                          (0, n.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const i = (0, n.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((o) => {
                            const a = (0, n.XK)(
                                o[1240].childs,
                                M.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              d = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            o[1240].layout.rows = Math.ceil(1.5 * d) + 5;
                          });
                        }
                      }
                      if ("reorder" == e.type) {
                        let s;
                        for (let i of this.genericFieldViews)
                          for (let t of e.data.update)
                            i._id == t.data._id &&
                              ((s = !0), i.view && (i.view = t.data.view));
                        if (this.fieldViews)
                          for (let i of this.fieldViews)
                            for (let t of e.data.update)
                              i._id == t.data._id &&
                                ((s = !1), i.view && (i.view = t.data.view));
                        if (1 == s) {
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
                          const i = (0, n.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((d) => {
                            const c = (0, n.XK)(
                                d[1240].childs,
                                M.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              r = Math.max(c.maxHeight[0], c.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * r) + 3),
                              (this.genericContainerHeight = 1.5 * r * 16 + 48);
                          });
                          let o = Object.keys(this.genericGridsterPolicy.body),
                            a = 0;
                          for (let d of o)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let c =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              a += c;
                            }
                          for (let d of o)
                            101 == this.genericGridsterPolicy.body[d].fType &&
                              (this.genericGridsterPolicy.body[
                                d
                              ][1240].layout.y = a);
                        } else if (0 == s) {
                          (0, n.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const i = (0, n.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((o) => {
                            const a = (0, n.XK)(
                                o[1240].childs,
                                M.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              d = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            o[1240].layout.rows = Math.ceil(1.5 * d) + 5;
                          });
                        } else {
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
                          const i = this.commonService.getMagicMode();
                          (0, n.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((a) => {
                            const d = (0, n.XK)(
                                a[1240].childs,
                                M.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              c = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            (a[1240].layout.rows = Math.ceil(1.5 * c) + 3),
                              (this.genericContainerHeight = 1.5 * c * 16 + 48);
                          }),
                            (0, n.BD)(
                              this.gridsterPolicy.body,
                              this.fields,
                              this.fieldViews,
                              this.data,
                              0,
                              0,
                              0,
                              this.commonService,
                            ),
                            (0, n.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ).forEach((a) => {
                              const d = (0, n.XK)(
                                  a[1240].childs,
                                  M.Fv,
                                  "1240",
                                  i,
                                  this.commonService,
                                ),
                                c = Math.max(d.maxHeight[0], d.maxHeight[1]);
                              a[1240].layout.rows = Math.ceil(1.5 * c) + 5;
                            });
                        }
                      }
                      if ("create" == e.type) {
                        let i,
                          s = e.data.viewMap;
                        if (s._id == this.entireCommonViewMap._id) {
                          if (
                            ((this.genericGridsterPolicy.body = structuredClone(
                              s.view.body,
                            )),
                            this.genericFields)
                          ) {
                            let t = e.data.field;
                            for (let o of t) this.genericFields.push(o.data);
                          }
                          if (this.genericFieldViews) {
                            let t = e.data.fieldViews;
                            for (let o of t)
                              this.genericFieldViews.push(o.data);
                          }
                        } else {
                          if (
                            ((this.gridsterPolicy.body = structuredClone(
                              s.view.body,
                            )),
                            this.fields)
                          ) {
                            let t = e.data.field;
                            for (let o of t) this.fields.push(o.data);
                          }
                          if (this.fieldViews) {
                            let t = e.data.fieldViews;
                            for (let o of t) this.fieldViews.push(o.data);
                          }
                        }
                        for (let t of this.genericFieldViews)
                          for (let o of e.data.update)
                            t._id == o.data._id &&
                              ((i = !0), t.view && (t.view = o.data.view));
                        if (this.fieldViews)
                          for (let t of this.fieldViews)
                            for (let o of e.data.update)
                              t._id == o.data._id &&
                                ((i = !1), t.view && (t.view = o.data.view));
                        if ((console.log("found in generic", i), 1 == i)) {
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
                          const t = (0, n.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            o = this.commonService.getMagicMode();
                          t.forEach((c) => {
                            const r = (0, n.XK)(
                                c[1240].childs,
                                M.Fv,
                                "1240",
                                o,
                                this.commonService,
                              ),
                              h = Math.max(r.maxHeight[0], r.maxHeight[1]);
                            (c[1240].layout.rows = Math.ceil(1.5 * h) + 3),
                              (this.genericContainerHeight = 1.5 * h * 16 + 48);
                          });
                          let a = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let c of a)
                            if (
                              104 == this.genericGridsterPolicy.body[c].fType
                            ) {
                              let r =
                                this.genericGridsterPolicy.body[c]?.[1240]
                                  ?.layout?.rows;
                              d += r;
                            }
                          for (let c of a)
                            101 == this.genericGridsterPolicy.body[c].fType &&
                              (this.genericGridsterPolicy.body[
                                c
                              ][1240].layout.y = d);
                        } else if (0 == i) {
                          (0, n.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const t = (0, n.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            o = this.commonService.getMagicMode();
                          t.forEach((a) => {
                            const d = (0, n.XK)(
                                a[1240].childs,
                                M.Fv,
                                "1240",
                                o,
                                this.commonService,
                              ),
                              c = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            a[1240].layout.rows = Math.ceil(1.5 * c) + 3;
                          });
                        } else {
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
                          const t = this.commonService.getMagicMode();
                          (0, n.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((r) => {
                            const h = (0, n.XK)(
                                r[1240].childs,
                                M.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              l = Math.max(h.maxHeight[0], h.maxHeight[1]);
                            (r[1240].layout.rows = Math.ceil(1.5 * l) + 3),
                              (this.genericContainerHeight = 1.5 * l * 16 + 48);
                          });
                          let a = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let r of a)
                            if (
                              104 == this.genericGridsterPolicy.body[r].fType
                            ) {
                              let h =
                                this.genericGridsterPolicy.body[r]?.[1240]
                                  ?.layout?.rows;
                              d += h;
                            }
                          for (let r of a)
                            101 == this.genericGridsterPolicy.body[r].fType &&
                              (this.genericGridsterPolicy.body[
                                r
                              ][1240].layout.y = d);
                          (0, n.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          ),
                            (0, n.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ).forEach((r) => {
                              const h = (0, n.XK)(
                                  r[1240].childs,
                                  M.Fv,
                                  "1240",
                                  t,
                                  this.commonService,
                                ),
                                l = Math.max(h.maxHeight[0], h.maxHeight[1]);
                              r[1240].layout.rows = Math.ceil(1.5 * l) + 5;
                            });
                        }
                      }
                      if ("delete" == e.type) {
                        let i,
                          s = e.data.viewMap;
                        s._id == this.entireCommonViewMap._id
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              s.view.body,
                            ))
                          : (this.gridsterPolicy.body = structuredClone(
                              s.view.body,
                            ));
                        for (let t of this.genericFieldViews)
                          for (let o of e.data.fieldViews)
                            t._id == o.data._id &&
                              ((i = !0), t.view && (t.view = o.data.view));
                        if (this.fieldViews)
                          for (let t of this.fieldViews)
                            for (let o of e.data.fieldViews)
                              t._id == o.data._id &&
                                ((i = !1), t.view && (t.view = o.data.view));
                        if ((console.log("found in generic", i), 1 == i)) {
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
                          const t = (0, n.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            o = this.commonService.getMagicMode();
                          t.forEach((c) => {
                            const r = (0, n.XK)(
                                c[1240].childs,
                                M.Fv,
                                "1240",
                                o,
                                this.commonService,
                              ),
                              h = Math.max(r.maxHeight[0], r.maxHeight[1]);
                            (c[1240].layout.rows = Math.ceil(1.5 * h) + 3),
                              (this.genericContainerHeight = 1.5 * h * 16 + 48);
                          });
                          let a = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let c of a)
                            if (
                              104 == this.genericGridsterPolicy.body[c].fType
                            ) {
                              let r =
                                this.genericGridsterPolicy.body[c]?.[1240]
                                  ?.layout?.rows;
                              d += r;
                            }
                          for (let c of a)
                            101 == this.genericGridsterPolicy.body[c].fType &&
                              (this.genericGridsterPolicy.body[
                                c
                              ][1240].layout.y = d);
                        } else if (0 == i) {
                          (0, n.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const t = (0, n.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            o = this.commonService.getMagicMode();
                          t.forEach((a) => {
                            const d = (0, n.XK)(
                                a[1240].childs,
                                M.Fv,
                                "1240",
                                o,
                                this.commonService,
                              ),
                              c = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            a[1240].layout.rows = Math.ceil(1.5 * c) + 5;
                          });
                        } else {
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
                          const t = this.commonService.getMagicMode();
                          (0, n.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((r) => {
                            const h = (0, n.XK)(
                                r[1240].childs,
                                M.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              l = Math.max(h.maxHeight[0], h.maxHeight[1]);
                            (r[1240].layout.rows = Math.ceil(1.5 * l) + 3),
                              (this.genericContainerHeight = 1.5 * l * 16 + 48);
                          });
                          let a = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let r of a)
                            if (
                              104 == this.genericGridsterPolicy.body[r].fType
                            ) {
                              let h =
                                this.genericGridsterPolicy.body[r]?.[1240]
                                  ?.layout?.rows;
                              d += h;
                            }
                          for (let r of a)
                            101 == this.genericGridsterPolicy.body[r].fType &&
                              (this.genericGridsterPolicy.body[
                                r
                              ][1240].layout.y = d);
                          (0, n.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          ),
                            (0, n.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ).forEach((r) => {
                              const h = (0, n.XK)(
                                  r[1240].childs,
                                  M.Fv,
                                  "1240",
                                  t,
                                  this.commonService,
                                ),
                                l = Math.max(h.maxHeight[0], h.maxHeight[1]);
                              r[1240].layout.rows = Math.ceil(1.5 * l) + 5;
                            });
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
                this.commonService.setResourceID(""),
                  this.commonService.setOtherViewMaps({});
                for (let e in this.widgetsViewMapPerCardInCommon)
                  this.widgetsViewMapPerCardInCommon[e] = void 0;
                this.socketConnected &&
                  this.socketService.leaveRoom(
                    this.collection + this.resourceId,
                    this.socketConnected,
                  ),
                  this.updateDataInPolicySubscription &&
                    this.updateDataInPolicySubscription.unsubscribe(),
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
                  this.activatedRouteSubscription &&
                    this.activatedRouteSubscription.unsubscribe(),
                  this.commonViewMapSubscription &&
                    this.commonViewMapSubscription.unsubscribe(),
                  this.commonService.resetGlobalFormValue(),
                  this.applyAffecteeSubscription &&
                    this.applyAffecteeSubscription.unsubscribe(),
                  this.viewMapRecordSubscription &&
                    this.viewMapRecordSubscription.unsubscribe(),
                  this.commonService.setSelectedElementKey({
                    key: "",
                    grid: "",
                    gridKey: "",
                  }),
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
                    case "publishAsset":
                      this.publishAsset(e);
                      break;
                    case "updateAsset":
                      this.updateAsset(e);
                      break;
                    case "changePassword":
                      this.changePassword(e);
                      break;
                    case "navigateToDeviceDetailPage":
                      this.navigateToDeviceDetailPage(e);
                      break;
                    case "runTest":
                      this.runTest(e);
                      break;
                    case "showReport":
                      this.showReport(e);
                      break;
                    case "exportDetail":
                      this.exportData(e);
                      break;
                    case "sendCommand":
                      this.sendCommand(e);
                  }
              }
              constructor(e, s, i, t, o, a, d) {
                var c = this;
                (this.backendService = e),
                  (this.commonService = s),
                  (this.route = i),
                  (this.activatedRoute = t),
                  (this.snackBar = o),
                  (this.dialog = a),
                  (this.socketService = d),
                  (this.tableData = {}),
                  (this.sfgData = { sfg_type: "list" }),
                  (this.snackBarRef = null),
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
                    acceptWidgets: function (r) {
                      let h = r.getAttribute("id") || "0",
                        l = r.querySelector(".grid-stack-content");
                      return "components" == h && "1" == (l ? l.id : "");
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
                    acceptWidgets: function (r) {
                      let h = r.getAttribute("id") || "0",
                        l = r.querySelector(".grid-stack-content");
                      return "components" == h && "1" == (l ? l.id : "");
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
                  (this.nameField = null),
                  (this.gridInits = 0),
                  (this.numberOfGridsForLoaderInit = 0),
                  (this.runTest = (function () {
                    var r = (function K(f) {
                      return function () {
                        var S = this,
                          e = arguments;
                        return new Promise(function (s, i) {
                          var t = f.apply(S, e);
                          function o(d) {
                            B(t, s, i, o, a, "next", d);
                          }
                          function a(d) {
                            B(t, s, i, o, a, "throw", d);
                          }
                          o(void 0);
                        });
                      };
                    })(function* (h) {
                      let l;
                      const m = c.commonService.getGlobalFormValue(),
                        g = m.oldValue.commonForm1.name,
                        p = m.newValue.commonForm1.subtestnametwo
                          ? m.newValue.commonForm1.subtestnametwo
                          : m.oldValue.commonForm1.subtestnametwo;
                      console.log("runTest for:", g, p, m),
                        c.snackBar.openFromComponent(b.B, {
                          duration: 3e4,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Loading...",
                            message: `${g}: ${p}`,
                          },
                        });
                      try {
                        const y = yield fetch(
                          window.location.protocol +
                            "//" +
                            window.location.hostname +
                            "/api/runPlaywrightTests",
                          {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              testName: g,
                              subTestName: p,
                            }),
                          },
                        );
                        if (y.ok) {
                          const w = yield y.json();
                          (c.reportHtml = w.report),
                            (l = w.result),
                            console.log(
                              "Test started successfully",
                              y,
                              c.reportHtml,
                            ),
                            c.snackBar.openFromComponent(b.B, {
                              duration: 5e3,
                              horizontalPosition: "start",
                              verticalPosition: "bottom",
                              data: {
                                isSuccess: l.includes("passed"),
                                isError: l.includes("failed"),
                                title: `${l}`,
                                message:
                                  p && p.length > 0 && "none" != p
                                    ? `${g}: ${p}`
                                    : `${g}`,
                              },
                            });
                        } else {
                          const w = yield y.json();
                          console.error("Error:", w),
                            alert("Test failed: " + w.details || 0);
                        }
                      } catch (y) {
                        console.error("Request failed:", y);
                      }
                    });
                    return function (h) {
                      return r.apply(this, arguments);
                    };
                  })()),
                  (this.applyAffecteeSubscription = this.commonService
                    .getApplyAffectee()
                    .subscribe((r) => {
                      r &&
                        r.field &&
                        !this.isMagicModeEnabled &&
                        (console.log("THIS IS THE DATA", r),
                        (0, n.E0)(
                          r,
                          this.genericGridsterPolicy,
                          this.commonService,
                          !0,
                        ));
                    }));
              }
              sendCommand(e) {
                const s = { _id: this.resourceId };
                (s[e.key + ""] = 1),
                  e.fType == M.Pf.STRING && (s[e.key + ""] = "1");
                const i = this.commonService.getUserCredentials();
                this.backendService
                  .updateAPI({
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    data: [s],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId, this.viewMapId],
                    action: 1,
                  })
                  .subscribe(
                    (o) => {
                      (0, n.wI)(o.data),
                        this.snackBar.openFromComponent(b.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Command Sent Successfully",
                          },
                        });
                    },
                    (o) => {
                      this.snackBar.openFromComponent(
                        b.B,
                        (0, n.Wq)([], o.error.message),
                      );
                    },
                  );
              }
              accumulateProperties(e) {
                const s = {};
                for (const i of Object.values(e))
                  if (i && "object" == typeof i)
                    for (const [t, o] of Object.entries(i))
                      null != o && (s[t] = o);
                return s;
              }
              exportData(e) {
                const s = this.commonService.getGlobalFormValue();
                console.log("Export has been called ", s),
                  this.commonService.getGlobalFormValue();
                let t = this.accumulateProperties(s.newValue);
                console.log("export new data", t);
                let o = t;
                (0, n.t1)(this.genericGridsterPolicy.body, o),
                  (0, n.t1)(this.gridsterPolicy.body, o);
                const a = this.commonService.getUserCredentials();
                (o._id = this.resourceId),
                  console.log("Export has been called ", o);
                let d = {
                  orgs_id: a.orgId,
                  users_id: a.userId,
                  roles_id: a.roleId,
                  reporttypes_id: this.viewMapType,
                  data: o,
                  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                };
                console.log("$reportData ", d, o, this.genericGridsterPolicy),
                  (this.snackBarRef = this.snackBar.openFromComponent(b.B, {
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "Exporting Report..." },
                  })),
                  this.backendService.export(d).subscribe(
                    (c) => {
                      console.log("success", c);
                      const r = c.headers.get("Content-Disposition");
                      let h = "default_name.xlsx";
                      if (r) {
                        const g = r.match(/filename="?([^"]+)"?/);
                        console.log("$contentDisposition ", r, g),
                          g && g[1] && (h = g[1]);
                      }
                      this.snackBarRef && this.snackBarRef.dismiss();
                      const l = window.URL.createObjectURL(c.body),
                        m = document.createElement("a");
                      (m.href = l),
                        (m.download = h),
                        m.click(),
                        window.URL.revokeObjectURL(l),
                        this.snackBar.openFromComponent(b.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Data Exported Successfully",
                          },
                        });
                    },
                    (c) => {
                      console.log("error", c),
                        this.extractErrorMessage(c.error),
                        (this.snackBarRef = this.snackBar.openFromComponent(
                          b.B,
                          {
                            horizontalPosition: "start",
                            verticalPosition: "bottom",
                            duration: 5e3,
                            data: {
                              isError: !0,
                              title: "Error while Exporting Report",
                            },
                          },
                        ));
                    },
                  );
              }
              extractErrorMessage(e) {
                const s = new FileReader();
                (s.onload = () => {
                  try {
                    const i = JSON.parse(s.result);
                    console.error("Error message:", i.message),
                      this.snackBar.openFromComponent(b.B, {
                        duration: 5e3,
                        horizontalPosition: "start",
                        verticalPosition: "bottom",
                        data: {
                          isError: !0,
                          title: "Something went wrong",
                          message: i.message || "Error",
                        },
                      });
                  } catch (i) {
                    console.error("Error parsing the error response:", i);
                  }
                }),
                  (s.onerror = () => {
                    console.error("Error reading the Blob error response");
                  }),
                  s.readAsText(e);
              }
              updateAsset(e) {
                const s = this.commonService.getGlobalFormValue(),
                  i = (0, n.zx)(s.oldValue, s.newValue),
                  c =
                    (Object.keys(i),
                    (0, n.cg)(s.oldValue, s.newValue),
                    this.commonService
                      .getNavbarFieldsData()
                      .find((h) => h.key == this.collection)
                      ?.name?.slice(0, -1));
                this.dialog
                  .open(T.v, {
                    height: "10rem",
                    width: "27rem",
                    data: {
                      header: "Update " + c,
                      bodyText: `Are you sure you want to update this ${c}? This action is irreversible.`,
                      footerBtn: {
                        name: "Update",
                        key: "saveCurrentFilter",
                        edit: { isEditable: !0 },
                        1240: {
                          name: "Update",
                          key: "saveCurrentFilter",
                          disabled: !1,
                          theme: {
                            "font-family": "poppins",
                            "--btn-hover-color": "#F8F9FA",
                            "--btn-click-color": "#E9ECEF",
                            "--button-disabled-color": "yellow  ",
                          },
                          fIcon: "update",
                          valRepresentation: 2,
                        },
                      },
                    },
                  })
                  .afterClosed()
                  .subscribe((h) => {
                    if (!(0, n.p)(h)) {
                      const l = this.commonService.getUserCredentials();
                      let m = {
                        orgs_id: l.orgId,
                        users_id: l.userId,
                        roles_id: l.roleId,
                        source: this.collection,
                        resource_id: this.resourceId,
                      };
                      console.log("calling import Api"),
                        (this.isBodyLoading = !0),
                        (this.bodyContainer.nativeElement.style.display =
                          "none"),
                        this.backendService.importResourceType(m).subscribe(
                          (g) => {
                            console.log("$Asset successfully Updated ", g),
                              (this.isBodyLoading = !1),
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
                              208 != g.status
                                ? (this.snackBar.openFromComponent(b.B, {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {
                                      isSuccess: !0,
                                      title: `${c} Updated Successfully`,
                                    },
                                  }),
                                  this.globalFetch({}))
                                : this.snackBar.openFromComponent(b.B, {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {
                                      isInfo: !0,
                                      title: `${c} is up to date`,
                                    },
                                  });
                          },
                          (g) => {
                            (this.isBodyLoading = !1),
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
                              console.log("$Asset update error", g),
                              this.snackBar.openFromComponent(
                                b.B,
                                (0, n.Wq)(
                                  [],
                                  g.error?.message || "An Error occurred ",
                                ),
                              );
                          },
                        );
                    }
                  });
              }
              publishAsset(e) {
                const s = this.commonService.getGlobalFormValue(),
                  i = (0, n.zx)(s.oldValue, s.newValue),
                  t = Object.keys(i),
                  o = (0, n.cg)(s.oldValue, s.newValue);
                this.commonService
                  .getNavbarFieldsData()
                  .find((r) => r.key == this.collection)
                  ?.name?.slice(0, -1),
                  console.log("publishing asset ", i, o, s),
                  t.length > 0
                    ? this.dialog
                        .open(T.v, {
                          height: "10rem",
                          width: "27rem",
                          data: {
                            header: "Data is not saved",
                            bodyText:
                              "You are trying to publish asset without saving the changes, Kindly save before publishing",
                            footerBtn: {
                              name: "Publish Anyway",
                              key: "saveCurrentFilter",
                              edit: { isEditable: !0 },
                              disabled: !1,
                              theme: {
                                "font-family": "poppins",
                                "--btn-hover-color": "#F8F9FA",
                                "--btn-click-color": "#E9ECEF",
                                border: "1px solid #326EE9 !important",
                              },
                              valRepresentation: 2,
                              1240: {
                                name: "Publish Anyway",
                                key: "saveCurrentFilter",
                                disabled: !1,
                                theme: {
                                  "font-family": "poppins",
                                  "--btn-hover-color": "#F8F9FA",
                                  "--btn-click-color": "#E9ECEF",
                                  border: "1px solid #326EE9 !important",
                                },
                                valRepresentation: 2,
                              },
                            },
                          },
                        })
                        .afterClosed()
                        .subscribe((h) => {
                          (0, n.p)(h) || this.callExportApi(o);
                        })
                    : this.dialog
                        .open(T.v, {
                          height: "10rem",
                          width: "27rem",
                          data: {
                            header: "Publish Record",
                            bodyText:
                              "Are you sure you want to publish this asset? Once published, it will be accessible to users.",
                            footerBtn: {
                              name: "Publish",
                              key: "saveCurrentFilter",
                              edit: { isEditable: !0 },
                              disabled: !1,
                              theme: {
                                "font-family": "poppins",
                                "--btn-hover-color": "#F8F9FA",
                                "--btn-click-color": "#E9ECEF",
                                "--button-disabled-color": "yellow  ",
                              },
                              fIcon: "publish",
                              valRepresentation: 2,
                              1240: {
                                name: "Publish",
                                key: "saveCurrentFilter",
                                disabled: !1,
                                theme: {
                                  "font-family": "poppins",
                                  "--btn-hover-color": "#F8F9FA",
                                  "--btn-click-color": "#E9ECEF",
                                  "--button-disabled-color": "yellow  ",
                                },
                                fIcon: "publish",
                                valRepresentation: 2,
                              },
                            },
                          },
                        })
                        .afterClosed()
                        .subscribe((h) => {
                          (0, n.p)(h) || this.callExportApi(o);
                        });
              }
              callExportApi(e) {
                console.log("$CALLEXPORT API ", e);
                const s = this.commonService.getUserCredentials(),
                  o = this.commonService
                    .getNavbarFieldsData()
                    .find((d) => d.key == this.collection)
                    ?.name?.slice(0, -1);
                let a = {
                  orgs_id: s.orgId,
                  users_id: s.userId,
                  roles_id: s.roleId,
                  source: this.collection,
                  resource_id: this.resourceId,
                };
                (this.bodyContainer.nativeElement.style.display = "none"),
                  (this.isBodyLoading = !0),
                  this.backendService.publishAsset(a).subscribe(
                    (d) => {
                      console.log("$Asset successfully published ", d),
                        (this.bodyContainer.nativeElement.style.opacity = "0"),
                        (this.bodyContainer.nativeElement.style.display =
                          "block"),
                        setTimeout(() => {
                          (this.bodyContainer.nativeElement.style.transition =
                            "opacity 0.3s ease-in-out"),
                            (this.bodyContainer.nativeElement.style.opacity =
                              "1");
                        }, 10),
                        (this.isBodyLoading = !1),
                        this.snackBar.openFromComponent(b.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: `${o} Published Successfully`,
                          },
                        });
                      const c = this.activatedRoute.snapshot.queryParams;
                      let r = this.commonService.getDeveloperMode();
                      this.route.navigate(["/list"], {
                        queryParams: {
                          collection: c.collection,
                          collectionId: c.collectionId,
                          tabId: c.tabId,
                          developer: r,
                        },
                      });
                    },
                    (d) => {
                      console.log("$Asset published error", d),
                        (this.bodyContainer.nativeElement.style.opacity = "0"),
                        (this.bodyContainer.nativeElement.style.display =
                          "block"),
                        setTimeout(() => {
                          (this.bodyContainer.nativeElement.style.transition =
                            "opacity 0.3s ease-in-out"),
                            (this.bodyContainer.nativeElement.style.opacity =
                              "1");
                        }, 10),
                        (this.isBodyLoading = !1),
                        this.snackBar.openFromComponent(
                          b.B,
                          (0, n.Wq)(
                            [],
                            d.error?.message || "An Error occurred ",
                          ),
                        );
                    },
                  );
              }
              navigateToDeviceDetailPage(e) {
                let s = this.commonService.getDeveloperMode(),
                  i = this.commonService.getDeveloperAccess();
                1 == s &&
                  0 == i &&
                  ((s = !1),
                  this.commonService.setDeveloperModeSubscription(s));
                const o = this.commonService.getNavbarFields().devices;
                let a = `detail?collection=devices&magic=true&tabId=${o}&collectionId=${o}&developer=${s}&typeId=${this.resourceId}`;
                this.commonService.setDbConfig({ collectionType: !0 }),
                  this.commonService.setMagicModeToggle({ isMagicEnabled: !0 }),
                  this.route
                    .navigateByUrl("/loader", { skipLocationChange: !1 })
                    .then(() => {
                      this.route.navigateByUrl(a);
                    });
              }
              getViewMap(e, s, i, t) {
                const o = this.commonService.getUserCredentials();
                let a = {
                  orgs_id: o.orgId,
                  users_id: o.userId,
                  roles_id: o.roleId,
                  source: this.collectionId,
                  viewType: 2,
                };
                (null == i ||
                  ("workflows" == this.collection &&
                    "addRecord" != this.resourceId)) &&
                  (a.resourceId =
                    "workflows" == this.collection &&
                    "addRecord" != this.resourceId
                      ? null != this.resourceId
                        ? this.resourceId
                        : e
                      : this.resourceId),
                  null != e &&
                    e.length > 0 &&
                    "workflows" != this.collection &&
                    (a.type = e),
                  0 != s &&
                    1 != i &&
                    ((this.isLoading = !0),
                    (this.isBodyLoading = !0),
                    (this.gridInits = 0),
                    this.bodyContainer &&
                      (this.bodyContainer.nativeElement.style.display =
                        "none")),
                  null == this.timeOutId && this.loaderFallBackCondition(),
                  (this.noViewMapFound = !1),
                  this.backendService.getViewMap(a).subscribe(
                    (d) => {
                      (this.getViewMapResult = d),
                        this.processViewMapResponse(d, t, s),
                        (this.noViewMapFound = !1);
                    },
                    (d) => {
                      (this.isLoading = !1), (this.noViewMapFound = !0);
                    },
                  );
              }
              processViewMapResponse(e, s, i, t) {
                let o;
                (this.isLoading = !1),
                  null == this.viewMapTypes &&
                    (this.viewMapTypes.push([]), this.viewMapTypes.push([]));
                let a = 0,
                  d = {},
                  c = !1;
                if (
                  (e.result.viewmaps.forEach((r) => {
                    2 == r.viewType && (a += 1);
                  }),
                  (this.noViewMapFound =
                    !this.isMagicModeEnabled &&
                    "workflows" != this.collection &&
                    1 == a &&
                    null == s),
                  e.result.viewmaps.forEach((r) => {
                    "00000000" !== r.vType &&
                    2 == r.viewType &&
                    null == r.resourceId
                      ? ((o = r),
                        (this.viewMapId = r._id),
                        (this.viewMapType = r.vType),
                        (this.entireTypeViewMap = structuredClone(r)),
                        this.commonService.setResourceType(r.vType),
                        (this.typeReadSource = r.readSource),
                        (this.viewMapTypes[1] = { _id: r.vType }))
                      : "00000000" == r.vType &&
                          2 == r.viewType &&
                          (null == r.resourceId ||
                            (r.resourceId && "00000000" == r.resourceId))
                        ? ((this.viewMapTypes[0] = { _id: "00000000" }),
                          (d = r),
                          (c = !0),
                          (this.commonReadSource = r.readSource),
                          (this.entireCommonViewMap = structuredClone(r)))
                        : 4 == r.viewType
                          ? this.widgetViewMaps.push(structuredClone(r))
                          : 2 == r.viewType &&
                              r.resourceId &&
                              "00000000" != r.resourceId
                            ? ((o = r),
                              (this.viewMapId = r._id),
                              (this.entireTypeViewMap = structuredClone(r)),
                              (this.viewMapType = r.resourceId),
                              (this.viewMapTypes[1] = { _id: r.resourceId }),
                              this.commonService.setResourceType(r.vType))
                            : this.otherViewMaps.push(r);
                  }),
                  null != o)
                ) {
                  if (this.widgetViewMaps.length > 0) {
                    let v = [];
                    (0, n.aH)(this.widgetViewMaps, o.view.body, v),
                      (0, n.aH)(this.widgetViewMaps, o.view.header, v),
                      v.forEach((V) => {
                        let P = this.widgetViewMaps.find((k) => k._id == V);
                        this.widgetViewMapsInType.push(structuredClone(P));
                      }),
                      this.widgetViewMapsInType.forEach((V) => {
                        if (void 0 !== g) {
                          const [P, k, D, he, ue] = (0, n.BT)(
                            V.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          C.push(...k);
                        }
                        (w = { ...w, ...r }), (this.canvasKeysInType = g);
                      });
                  }
                  this.commonService.setCompleteViewMap(o),
                    (this.viewMap = structuredClone(o.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    );
                  const [r, h, l, m, g, p] = (0, n.BT)(
                    this.viewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                    {},
                  );
                  console.log("These are the tab Keys", p);
                  let y = "",
                    w = r,
                    C = h || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, n.YW)(
                      o.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(y, w, C, i, t, p);
                }
                c && this.getGenericViewMap(d, t);
              }
              getGenericViewMap(e, s) {
                this.commonService.getUserCredentials();
                let o = e;
                if (null != o) {
                  if (this.widgetViewMaps.length > 0) {
                    let y = [];
                    (0, n.aH)(this.widgetViewMaps, o.view.body, y),
                      (0, n.aH)(this.widgetViewMaps, o.view.header, y),
                      y.forEach((w) => {
                        let C = this.widgetViewMaps.find((v) => v._id == w);
                        C &&
                          this.widgetViewMapsInCommon.push(structuredClone(C));
                      }),
                      this.widgetViewMapsInCommon.forEach((w) => {
                        if (((this.getFieldViewIds = []), void 0 !== h)) {
                          const [C, v, V, P, k] = (0, n.BT)(
                            w.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          p.push(...v);
                        }
                        (g = { ...g, ...a }), (this.canvasKeysInCommon = h);
                      });
                  }
                  (this.genericViewMapId = o._id),
                    this.commonService.setCompleteViewMap(o),
                    (this.genericViewMap = structuredClone(o.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [a, d, c, r, h, l] = (0, n.BT)(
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
                    g = a,
                    p = d || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, n.YW)(
                      o.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(m, g, p, !0, s, l);
                }
              }
              getViewData(e, s, i, t, o, a) {
                let d = (0, n.ZN)(s, "", [], e, "", "", "");
                const c = this.commonService.getUserCredentials(),
                  r = (0, n.p)(o?.readSource) ? 0 : o?.readSource;
                if (Object.keys(d).length > 1) {
                  d = this.resourceId
                    ? { ...d, query: `_id eq '${this.resourceId}' ` }
                    : { ...d, query: "_id eq 'readResource' " };
                  const h = {
                    orgs_id: c.orgId,
                    users_id: c.userId,
                    roles_id: c.roleId,
                    fields: d,
                    fieldViews: i.filter((l) => null != l),
                    conditionSource: `getSource eq ${t && null != this.commonReadSource ? this.commonReadSource : null != this.typeReadSource ? this.typeReadSource : r}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(h).subscribe(
                    (l) => {
                      if (
                        ((this.isLoading = !1),
                        "addResource" === this.resourceId)
                      ) {
                        const m =
                          this.commonService.getselectElementForAddResource();
                        null != m &&
                          null ==
                            l.result.data[
                              `${this.collection.slice(0, -1)}types_id`
                            ] &&
                          (l.result.data[
                            `${this.collection.slice(0, -1)}types_id`
                          ] = m),
                          null != m &&
                            null == l.result.data.uniquecode &&
                            (l.result.data.uniquecode = m.uniquecode);
                      }
                      if (
                        (t
                          ? ((this.genericFields = l.result.fields),
                            (this.genericFieldViews = l.result.fieldView),
                            (this.genericdata = l.result.data || {}),
                            this.commonService.setViewInformation(
                              this.genericFields,
                              this.genericFieldViews,
                              this.genericdata,
                              !0,
                            ))
                          : ((this.fields = l.result.fields),
                            (this.fieldViews = l.result.fieldView),
                            (this.data = l.result.data || {}),
                            this.commonService.setViewInformation(
                              this.fields,
                              this.fieldViews,
                              this.data,
                              !1,
                            )),
                        t
                          ? (this.genericGridsterPolicy.header =
                              structuredClone(this.genericViewMap.header))
                          : (this.gridsterPolicy.header = structuredClone(
                              this.viewMap.header,
                            )),
                        t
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
                        t)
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
                            this.commonService.setMagicModeLoaderListener(!1));
                      } else
                        this.makePolicy(),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          this.commonService.setMagicModeLoaderListener(!1);
                      if (((0, n.fV)(this.commonService), t)) {
                        if (
                          ((this.widgetFieldsInCommon = l.result.fields.filter(
                            (p) => 109 == p.fType,
                          )),
                          (this.widgetCardFieldsInCommon =
                            l.result.fields.filter((p) => 15 == p.fType)),
                          void 0 !== this.canvasKeysInCommon &&
                            this.canvasKeysInCommon.length > 0)
                        ) {
                          let p = this.getCanvasChilds(
                            this.genericGridsterPolicy.body,
                            this.canvasKeysInCommon[0],
                          );
                          this.canvasKeysInCommon.forEach((w) => {
                            (this.widgetDataPerCanvasKeyInCommon[w] = {}),
                              (this.widgetDataPerCanvasKeyInCommon[w] =
                                l.result.data[w]);
                          }),
                            Object.keys(p || {}).forEach((w) => {
                              Object.keys(this.widgetViewMapsInCommon).forEach(
                                (v) => {
                                  this.widgetViewMapsInCommon[v]._id ==
                                    p[w].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[w] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[v],
                                      ));
                                },
                              );
                            });
                        }
                        let m = Object.keys(this.widgetsViewMapPerCardInCommon),
                          g = [];
                        l.result.fields.forEach((p) => {
                          "widgets" == p.dbConfig.source && g.push(p);
                        }),
                          m.forEach((p, y) => {
                            let C = this.widgetCardFieldsInCommon.filter(
                                (P) => P._id == p,
                              )[0].value,
                              v = this.widgetsViewMapPerCardInCommon[p],
                              V = l.result.data[
                                this.canvasKeysInCommon[0]
                              ].filter((P) => P._id == C)[0];
                            (this.widgetDataPerIdInCommon[p] = V),
                              (0, n.BD)(
                                v.view.header,
                                structuredClone(g),
                                l.result.fieldView,
                                structuredClone(V),
                              ),
                              (0, n.BD)(
                                v.view.body,
                                structuredClone(g),
                                l.result.fieldView,
                                V,
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInCommon,
                          );
                      } else {
                        if (
                          ((this.widgetFieldsInType = l.result.fields.filter(
                            (p) => 109 == p.fType,
                          )),
                          (this.widgetCardFieldsInType = l.result.fields.filter(
                            (p) => 15 == p.fType,
                          )),
                          console.log(
                            "Canvas Keys in type ",
                            this.canvasKeysInType,
                          ),
                          this.canvasKeysInType &&
                            this.canvasKeysInType.length > 0)
                        ) {
                          let p = {};
                          for (let w of this.canvasKeysInType) {
                            let C = this.getCanvasChilds(
                              this.gridsterPolicy.body,
                              w,
                            );
                            p = { ...p, ...C };
                          }
                          Object.keys(p || {}).forEach((w) => {
                            Object.keys(this.widgetViewMapsInType).forEach(
                              (v) => {
                                this.widgetViewMapsInType[v]._id ==
                                  p[w].viewMapId &&
                                  (this.widgetsViewMapPerCardInType[w] =
                                    structuredClone(
                                      this.widgetViewMapsInType[v],
                                    ));
                              },
                            );
                          }),
                            this.canvasKeysInType.forEach((w) => {
                              (this.widgetDataPerCanvasKeyInType[w] = {}),
                                (this.widgetDataPerCanvasKeyInType[w] =
                                  l.result.data[w]);
                            });
                        }
                        let m = Object.keys(this.widgetsViewMapPerCardInType),
                          g = [];
                        l.result.fields.forEach((p) => {
                          "widgets" == p.dbConfig.source && g.push(p);
                        }),
                          m.forEach((p, y) => {
                            let C = this.widgetCardFieldsInType.filter(
                              (P) => P._id == p,
                            )[0].value;
                            Array.isArray(C) && (C = C[0]);
                            let v = this.widgetsViewMapPerCardInType[p],
                              V = {};
                            this.canvasKeysInType.forEach((P) => {
                              l.result.data[P].forEach((D) => {
                                D._id == C && (V = structuredClone(D));
                              });
                            }),
                              (this.widgetDataPerIdInType[p] =
                                structuredClone(V)),
                              (0, n.BD)(
                                v.view.header,
                                structuredClone(g),
                                structuredClone(l.result.fieldView),
                                structuredClone(V),
                              ),
                              (0, n.BD)(
                                v.view.body,
                                structuredClone(g),
                                structuredClone(l.result.fieldView),
                                structuredClone(V),
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInType,
                          ),
                          this.widgetReadInType(l.result.data);
                      }
                      t
                        ? this.restoreLayoutOfGenericPolicy()
                        : this.restoreLayoutOfTypePolicy(),
                        a &&
                          Object.keys(a).length > 0 &&
                          this.fetchTabData(a, l.result.fieldView),
                        this.genericGridsterPolicy &&
                          ((this.foundValueTypeField = (0, n.ln)(
                            this.genericGridsterPolicy.body,
                            "valueType",
                          )),
                          this.commonService.setLabelButtonValueType(
                            this.foundValueTypeField?.fValue,
                          ),
                          console.log(
                            "foundValues",
                            this.genericGridsterPolicy.body,
                            this.foundValueTypeField,
                          ));
                    },
                    (l) => {
                      console.log("!! error from read"),
                        this.commonService.setMagicModeLoaderListener(!1),
                        (this.isLoading = !1);
                    },
                  );
                } else
                  (this.isLoading = !1),
                    t
                      ? ((this.genericGridsterPolicy.header = {}),
                        (this.genericGridsterPolicy.body = {}))
                      : ((this.gridsterPolicy.header = {}),
                        (this.gridsterPolicy.body = {}));
              }
              fetchTabData(e, s) {
                let i = Object.keys(e),
                  t = {};
                for (let o of s)
                  t[o._id] = {
                    x: o.view[1240]?.layout?.x,
                    field_id: o.fields_id,
                  };
                for (let o of i) {
                  let a = e[o],
                    d = "",
                    c = 1 / 0;
                  for (let h of a)
                    null != t[h] &&
                      t[h].x < c &&
                      ((d = t[h].field_id), (c = t[h].x));
                  let r = {
                    tabKey: d,
                    viewMapId: "00000058",
                    tabContainerId: o,
                  };
                  if (r.tabKey && r.viewMapId && r.tabContainerId) {
                    let h = {},
                      l = !1;
                    this.entireTypeViewMap &&
                    this.entireTypeViewMap._id == r.viewMapId
                      ? (h = structuredClone(this.entireTypeViewMap))
                      : this.entireCommonViewMap &&
                        this.entireCommonViewMap._id == r.viewMapId &&
                        ((l = !0),
                        (h = structuredClone(this.entireCommonViewMap)));
                    let m = h.view?.body[r.tabContainerId]?.childs;
                    if (m) {
                      let g = m[r.tabKey].childs;
                      if ((console.log("This is the viewMap", g), g)) {
                        let p = {},
                          y = [];
                        (0, n.t0)(g, p, y, "", [], []),
                          this.getTabData("", p, y, r, l),
                          console.log("These are the keys", p, y, g);
                      }
                    }
                  }
                }
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((s) => {
                  let i = this.widgetsViewMapPerCardInType[s._id];
                  const [t, o, a, d, c] = (0, n.BT)(i.view, {}, []);
                  let r = Object.keys(t);
                  this.widgetFieldsInType.forEach((h) => {
                    if (r.includes(h.key)) {
                      let l = s.value;
                      Array.isArray(l) && (l = l[0]);
                      let m = [];
                      this.canvasKeysInType.forEach((v) => {
                        e[v].forEach((P) => {
                          P._id == l && (m = P);
                        });
                      });
                      let g = m;
                      const p = this.commonService.getUserCredentials(),
                        y = {
                          orgs_id: p.orgId,
                          users_id: p.userId,
                          roles_id: p.roleId,
                          resourceId: g?._id,
                          fields: {},
                        };
                      y.fields[h.key] = 1;
                      let w = `[${g?.parameters?.map((v) => `'${v}'`).join(",")}]`,
                        C = `[${g?.resourceId.map((v) => `'${v}'`).join(",")}]`;
                      (y.fields.query = `parameters in ${w} and timeRange eq ${g?.timeRange} and resourceId in ${C} and source eq '${g?.source}' and mathOperation eq '${g?.mathOperation}'`),
                        this.backendService.readWidget(y).subscribe((v) => {
                          let V = g.options;
                          (V.series.data = v.body.result.data[h.key]),
                            (0, n.DG)(i.view.body, h.key, V),
                            this.commonService.setWidgetDataListener(s._id);
                        });
                    }
                  });
                });
              }
              widgetReadInCommon(e) {
                this.widgetCardFieldsInCommon.forEach((s) => {
                  let i = this.widgetsViewMapPerCardInCommon[s._id];
                  console.log("widgetCardViewMap ", i);
                  const [t, o, a, d, c] = (0, n.BT)(i?.view, {}, []);
                  let r = Object.keys(t);
                  this.widgetFieldsInCommon.forEach((h) => {
                    if (r.includes(h.key)) {
                      console.log("This is the viewMap");
                      let l = s.value,
                        m = [];
                      this.canvasKeysInCommon.forEach((v) => {
                        m = e[v].filter((V) => V._id == l);
                      });
                      let g = m[0];
                      const p = this.commonService.getUserCredentials(),
                        y = {
                          orgs_id: p.orgId,
                          users_id: p.userId,
                          roles_id: p.roleId,
                          resourceId: g?._id,
                          fields: {},
                        };
                      y.fields[h.key] = 1;
                      let w = `[${g?.parameters?.map((v) => `'${v}'`).join(",")}]`,
                        C = `[${g?.resourceId.map((v) => `'${v}'`).join(",")}]`;
                      (y.fields.query = `parameters in ${w} and timeRange eq ${g?.timeRange} and resourceId in ${C} and source eq '${g?.source}' and mathOperation eq '${g?.mathOperation}'`),
                        this.backendService.readWidget(y).subscribe((v) => {
                          let V = g.options;
                          (V.series.data = v.body.result.data[h.key]),
                            (0, n.DG)(i.view.body, h.key, V),
                            this.commonService.setWidgetDataListener(s._id);
                        });
                    }
                  });
                });
              }
              getCanvasChilds(e, s) {
                if (void 0 !== e)
                  for (let i in e) {
                    if (
                      e[i].key == s &&
                      !(0, n.p)(e[i].childs) &&
                      void 0 !== e[i].childs
                    )
                      return e[i].childs;
                    if (!(0, n.p)(e[i].childs) && void 0 !== e[i].childs) {
                      let t = this.getCanvasChilds(e[i].childs, s);
                      if (t) return t;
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
              }
              returnChilds(e) {
                return Object.keys(e || {});
              }
              restoreLayoutOfGenericPolicy() {
                const e = (0, n.qp)(
                    this.genericGridsterPolicy.body,
                    "1240",
                    26,
                    [],
                  ),
                  s = this.isMagicModeEnabled;
                e.forEach((i) => {
                  const t = (0, n.XK)(
                      i[1240].childs,
                      M.Fv,
                      "1240",
                      s,
                      this.commonService,
                    ),
                    o = Math.max(t.maxHeight[0], t.maxHeight[1]);
                  (i[1240].layout.rows = Math.ceil(1.5 * o) + 3),
                    (this.genericContainerHeight = 1.5 * o * 16 + 48);
                });
              }
              restoreLayoutOfTypePolicy() {
                if (this.gridsterPolicy.body) {
                  const e = (0, n.qp)(this.gridsterPolicy.body, "1240", 26, []),
                    s = this.isMagicModeEnabled;
                  e.forEach((i) => {
                    const t = (0, n.XK)(
                        i[1240].childs,
                        M.Fv,
                        "1240",
                        s,
                        this.commonService,
                      ),
                      o = Math.max(t.maxHeight[0], t.maxHeight[1]);
                    i[1240].layout.rows = Math.ceil(1.5 * o) + 5;
                  });
                }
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
                  Object.keys(this.genericGridsterPolicy.header).forEach(
                    (e) => {
                      if (
                        this.genericGridsterPolicy.header[e] &&
                        "name" === this.genericGridsterPolicy.header[e].key
                      ) {
                        if ("addRecord" === this.resourceId)
                          (this.genericGridsterPolicy.header[e].fValue =
                            "Add Record"),
                            (this.genericGridsterPolicy.header[e][1240].fValue =
                              "Add Record");
                        else if ("addResource" === this.resourceId) {
                          const s =
                            this.commonService.getselectElementForAddResource();
                          this.genericGridsterPolicy.header[e] &&
                            (this.genericGridsterPolicy.header[e].fValue =
                              `Add ${s?.name}`),
                            this.genericGridsterPolicy.header[e][1240] &&
                              (this.genericGridsterPolicy.header[
                                e
                              ][1240].fValue = `Add ${s?.name}`);
                        }
                        this.nameField = this.genericGridsterPolicy.header[e];
                      } else
                        this.genericGridsterPolicy.header[e] &&
                          "fetch" ===
                            this.genericGridsterPolicy.header[e].key &&
                          ("addRecord" === this.resourceId ||
                            "addResource" === this.resourceId) &&
                          this.genericGridsterPolicy.header[e][1240] &&
                          (this.genericGridsterPolicy.header[
                            e
                          ][1240].isVisible = !1);
                    },
                  ),
                  console.log("Detail component.ts nameField ", this.nameField),
                  null != this.nameField &&
                    !this.isMagicModeEnabled &&
                    this.setBreadCrumb(
                      { name: this.nameField.fValue },
                      this.route.url.slice(
                        this.route.url.indexOf("/") + 1,
                        this.route.url.indexOf("?"),
                      ),
                      this.activatedRoute.snapshot.queryParams,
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
                    null,
                    null,
                    null,
                    "genericBody",
                  );
              }
              addRecord(e) {
                if ("addRecord" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  const t = (0, n.zx)(i.oldValue, i.newValue, !1);
                  let o = Object.keys(t),
                    a = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      o,
                    );
                  o.length > 0 &&
                    (a = a.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, o),
                    ));
                  let d = M.an;
                  const c = Object.keys(t);
                  for (let r of c) {
                    const h = a.find((l) => l[r]);
                    if (
                      h &&
                      ((d = (0, n.dl)(h[r], t, r, this.snackBar)), d === M.an)
                    )
                      return;
                  }
                  if (d === M.MR) {
                    const r = this.commonService.getUserCredentials(),
                      h = {
                        orgs_id: r.orgId,
                        users_id: r.userId,
                        roles_id: r.roleId,
                        data: [t],
                        collection: this.collection,
                        viewMapId: this.genericViewMapId,
                        action: 1,
                      };
                    Object.keys(t).length > 0 &&
                      ((this.isBodyLoading = !0),
                      this.bodyContainer &&
                        ((this.gridInits = 0),
                        (this.bodyContainer.nativeElement.style.display =
                          "none")),
                      null == this.timeOutId && this.loaderFallBackCondition(),
                      this.backendService.write(h).subscribe(
                        (l) => {
                          let m = (0, n.wI)(l.data);
                          if (m.success) {
                            let g = !1;
                            if (
                              (l.data.forEach((p) => {
                                M.UP.includes(p.status) ||
                                  ((g = !0),
                                  this.snackBar.openFromComponent(
                                    b.B,
                                    (0, n.Wq)([], p.message, "write"),
                                  ));
                              }),
                              !g)
                            ) {
                              this.commonService.resetGlobalFormValue();
                              const p =
                                this.activatedRoute.snapshot.queryParams;
                              let y = this.commonService.getDeveloperMode(),
                                w = this.commonService.getDeveloperAccess();
                              1 == y &&
                                0 == w &&
                                ((y = !1),
                                this.commonService.setDeveloperModeSubscription(
                                  y,
                                )),
                                this.snackBar.openFromComponent(
                                  b.B,
                                  (0, n.Wq)(l.data, l.message),
                                ),
                                this.route.navigate(["/list"], {
                                  queryParams: {
                                    collection: p.collection,
                                    collectionId: p.collectionId,
                                    tabId: p.tabId,
                                    developer: y,
                                  },
                                });
                            }
                          } else
                            (this.isBodyLoading = !1),
                              this.bodyContainer &&
                                ((this.bodyContainer.nativeElement.style.opacity =
                                  "0"),
                                (this.bodyContainer.nativeElement.style.display =
                                  "block"),
                                setTimeout(() => {
                                  (this.bodyContainer.nativeElement.style.transition =
                                    "opacity 0.3s ease-in-out"),
                                    (this.bodyContainer.nativeElement.style.opacity =
                                      "1");
                                }, 10)),
                              this.snackBar.openFromComponent(
                                b.B,
                                (0, n.Wq)(
                                  [],
                                  l.data[m.failedIndex || 0].message,
                                  "write",
                                ),
                              );
                        },
                        (l) => {
                          this.snackBar.openFromComponent(
                            b.B,
                            (0, n.Wq)([], l.error.message),
                          );
                        },
                      )),
                      console.log("Add Record has been called");
                  } else
                    this.snackBar.openFromComponent(
                      b.B,
                      (0, n.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addResource(e) {
                if ("addResource" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  const t = (0, n.zx)(i.oldValue, i.newValue, !1);
                  let o = Object.keys(t),
                    a = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      o,
                    );
                  o.length > 0 &&
                    (a = a.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, o),
                    ));
                  let d = M.an;
                  const c = Object.keys(t);
                  for (let r of c) {
                    const h = a.find((l) => l[r]);
                    if (
                      h &&
                      ((d = (0, n.dl)(h[r], t, r, this.snackBar)), d === M.an)
                    )
                      return;
                  }
                  if (d === M.MR) {
                    t[
                      this.collection.substring(0, this.collection.length - 1) +
                        "types_id"
                    ] = this.resourceType;
                    const h = this.commonService.getUserCredentials(),
                      l = {
                        orgs_id: h.orgId,
                        users_id: h.userId,
                        roles_id: h.roleId,
                        data: [t],
                        collection: this.collection,
                        viewMapId: [this.genericViewMapId],
                        action: 1,
                        typeId: this.resourceType,
                      };
                    this.viewMapId && l.viewMapId.push(this.viewMapId),
                      Object.keys(t).length > 0 &&
                        (console.log("updated data in global save", l),
                        (this.isBodyLoading = !0),
                        this.bodyContainer &&
                          ((this.gridInits = 0),
                          (this.bodyContainer.nativeElement.style.display =
                            "none")),
                        null == this.timeOutId &&
                          this.loaderFallBackCondition(),
                        this.backendService.write(l).subscribe(
                          (m) => {
                            let g = (0, n.wI)(m.data);
                            if (g.success) {
                              let p = !1,
                                y = this.commonService.getDeveloperMode(),
                                w = this.commonService.getDeveloperAccess();
                              if (
                                (1 == y &&
                                  0 == w &&
                                  ((y = !1),
                                  this.commonService.setDeveloperModeSubscription(
                                    y,
                                  )),
                                m.data.forEach((C) => {
                                  M.UP.includes(C.status) ||
                                    ((p = !0),
                                    this.snackBar.openFromComponent(
                                      b.B,
                                      (0, n.Wq)([], C.message, "write"),
                                    ));
                                }),
                                p)
                              )
                                this.snackBar.openFromComponent(
                                  b.B,
                                  (0, n.Wq)([], m.data[0].message, "write"),
                                );
                              else {
                                this.snackBar.openFromComponent(
                                  b.B,
                                  (0, n.Wq)(m.data, m.message),
                                );
                                const C =
                                  this.activatedRoute.snapshot.queryParams;
                                if (
                                  (this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: C.collection,
                                      collectionId: C.collectionId,
                                      tabId: C.tabId,
                                      developer: y,
                                    },
                                  }),
                                  !p)
                                ) {
                                  const v =
                                    this.activatedRoute.snapshot.queryParams;
                                  this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: v.collection,
                                      collectionId: v.collectionId,
                                      tabId: v.tabId,
                                      developer: y,
                                    },
                                  });
                                }
                              }
                            } else
                              (this.isBodyLoading = !1),
                                this.bodyContainer &&
                                  ((this.bodyContainer.nativeElement.style.opacity =
                                    "0"),
                                  (this.bodyContainer.nativeElement.style.display =
                                    "block"),
                                  setTimeout(() => {
                                    (this.bodyContainer.nativeElement.style.transition =
                                      "opacity 0.3s ease-in-out"),
                                      (this.bodyContainer.nativeElement.style.opacity =
                                        "1");
                                  }, 10)),
                                this.snackBar.openFromComponent(
                                  b.B,
                                  (0, n.Wq)(
                                    [],
                                    m.data[g.failedIndex || 0].message,
                                    "write",
                                  ),
                                );
                          },
                          (m) => {
                            console.log("!! error from updateAPI"),
                              this.snackBar.openFromComponent(
                                b.B,
                                (0, n.Wq)([], m.error.message),
                              );
                          },
                        ));
                  } else
                    this.snackBar.openFromComponent(
                      b.B,
                      (0, n.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let s,
                    i,
                    t = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let a = (0, n.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== a && (s = a);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let a = (0, n.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== a && (i = a);
                  }
                  if (void 0 !== s && null == i) {
                    let a = [];
                    Object.keys(s.childs).forEach((c) => {
                      a.push(s.childs[c][1240].layout);
                    }),
                      (t = {
                        widgets: structuredClone(Object.values(s.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: s.key,
                          viewMapId: this.entireCommonViewMap._id,
                          viewMap: this.entireCommonViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: a,
                      });
                  } else if (null == s && void 0 !== i) {
                    let a = [];
                    Object.keys(i.childs).forEach((c) => {
                      a.push(i.childs[c][1240].layout);
                    }),
                      (t = {
                        widgets: structuredClone(Object.values(i.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: i.key,
                          viewMapId: this.entireTypeViewMap._id,
                          viewMap: this.entireTypeViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: a,
                      });
                  } else console.error("No Canvas Found");
                  this.dialog.open(H.I, {
                    height: "75vh",
                    width: "60vw",
                    data: t,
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
                const s = this.commonService.getGlobalFormValue(),
                  i = (0, n.zx)(s.oldValue, s.newValue);
                console.log("Global Submit has been called", s);
                let t = Object.keys(i),
                  o = this.findMatchingFields(
                    this.genericGridsterPolicy.body,
                    t,
                  );
                t.length > 0 &&
                  (o = o.concat(
                    this.findMatchingFields(this.gridsterPolicy.body, t),
                  ));
                let a = M.MR;
                if (!this.isMagicModeEnabled) {
                  const c = Object.keys(i);
                  for (let r of c) {
                    const h = o.find((l) => l[r]);
                    if (
                      h &&
                      ((a = (0, n.dl)(h[r], i, r, this.snackBar)), a === M.an)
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
                let d = {};
                if (
                  ((d =
                    (0, n.p)(e.partialEdit) || e.partialEdit
                      ? i
                      : (0, n.cg)(s.oldValue, s.newValue)),
                  a === M.MR)
                ) {
                  const c = this.commonService.getUserCredentials();
                  i._id = this.resourceId;
                  let r = {
                    orgs_id: c.orgId,
                    users_id: c.userId,
                    roles_id: c.roleId,
                    data: [d],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId],
                    action: 1,
                  };
                  this.viewMapId && r.viewMapId.push(this.viewMapId),
                    console.log("updated data in global save", r),
                    (this.isBodyLoading = !0),
                    this.bodyContainer &&
                      ((this.gridInits = 0),
                      (this.bodyContainer.nativeElement.style.display =
                        "none")),
                    null == this.timeOutId && this.loaderFallBackCondition(),
                    this.backendService.updateAPI(r).subscribe(
                      (h) => {
                        let l = (0, n.wI)(h.data);
                        if (l.success) {
                          const m = h.data[0].data;
                          (this.data = { ...this.data, ...m }),
                            (this.genericdata = { ...this.genericdata, ...m }),
                            this.viewMap &&
                              (this.makePolicy(),
                              this.restoreLayoutOfTypePolicy()),
                            this.makeGenericPolicy(),
                            this.restoreLayoutOfGenericPolicy(),
                            this.commonService.resetGlobalFormValue(),
                            this.snackBar.openFromComponent(
                              b.B,
                              (0, n.Wq)(h.data, h.message),
                            );
                        } else
                          this.snackBar.openFromComponent(
                            b.B,
                            (0, n.Wq)([], h.data[l.failedIndex || 0].message),
                          );
                      },
                      (h) => {
                        console.log("!! error from updateAPI"),
                          (this.isBodyLoading = !1),
                          this.bodyContainer &&
                            ((this.bodyContainer.nativeElement.style.opacity =
                              "0"),
                            (this.bodyContainer.nativeElement.style.display =
                              "block"),
                            setTimeout(() => {
                              (this.bodyContainer.nativeElement.style.transition =
                                "opacity 0.3s ease-in-out"),
                                (this.bodyContainer.nativeElement.style.opacity =
                                  "1");
                            }, 10)),
                          this.snackBar.openFromComponent(
                            b.B,
                            (0, n.Wq)([], ""),
                          );
                      },
                    );
                }
              }
              findMatchingFields(e, s) {
                let i = [];
                for (const t in e) {
                  const o = e[t];
                  let a;
                  if (
                    (o.key &&
                      ((a = s.indexOf(o.key)),
                      -1 !== a && (i.push({ [o.key]: o }), s.splice(a, 1))),
                    o.childs)
                  ) {
                    const d = this.findMatchingFields(o.childs, s);
                    i = i.concat(d);
                  }
                  if (0 === s.length) break;
                }
                return i;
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
                (this.isBodyLoading = !0),
                  this.bodyContainer &&
                    ((this.gridInits = 0),
                    (this.bodyContainer.nativeElement.style.display = "none")),
                  null == this.timeOutId && this.loaderFallBackCondition(),
                  this.backendService.delete(i).subscribe(
                    (t) => {
                      console.log("!! response from delete"),
                        this.deleteWidgetFieldView(e);
                    },
                    (t) => {
                      console.log("!! error from delete");
                    },
                  );
              }
              deleteWidgetFieldView(e) {
                const s = this.commonService.getUserCredentials();
                this.backendService
                  .delete({
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                    collection: "fieldviews",
                    resourceIds: [e.fieldviews_id],
                  })
                  .subscribe(
                    (t) => {
                      this.removeWidgetFromViewMap(e);
                    },
                    (t) => {},
                  );
              }
              removeWidgetFromViewMap(e) {
                let i,
                  s = !1;
                if (e.fieldviews_id) {
                  let t = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireCommonViewMap.view.body,
                      e.fieldviews_id,
                    ),
                    o = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireTypeViewMap.view.body,
                      e.fieldviews_id,
                    );
                  if (
                    (t && !o
                      ? ((s = (0, n.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireCommonViewMap))
                      : !t &&
                        o &&
                        ((s = (0, n.QM)(
                          this.entireTypeViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireTypeViewMap)),
                    s)
                  ) {
                    const a = this.commonService.getUserCredentials();
                    this.backendService
                      .updateAPI({
                        orgs_id: a.orgId,
                        users_id: a.userId,
                        roles_id: a.roleId,
                        data: [{ _id: i._id, view: i.view }],
                        action: 1,
                        collection: "viewmaps",
                      })
                      .subscribe(
                        (r) => {
                          let h = (0, n.wI)(r.data);
                          h.success
                            ? this.updateResource(e, i, t, o)
                            : this.snackBar.openFromComponent(
                                b.B,
                                (0, n.Wq)(
                                  [],
                                  r.data[h.failedIndex || 0].message,
                                ),
                              );
                        },
                        (r) => {},
                      );
                  }
                }
              }
              updateResource(e, s, i, t) {
                let d,
                  o = [],
                  a = [];
                i && !t
                  ? ((a = structuredClone(this.widgetCardFieldsInCommon)),
                    (d = this.widgetDataPerCanvasKeyInCommon))
                  : !i &&
                    t &&
                    ((a = structuredClone(this.widgetCardFieldsInType)),
                    (d = this.widgetDataPerCanvasKeyInType));
                let c = {};
                void 0 !== d[e.canvasId] &&
                  d[e.canvasId].forEach((l) => {
                    l._id !== e.resourceId && o.push(l._id);
                  }),
                  (c._id = this.resourceId),
                  (c[e.canvasId] = o);
                const r = this.commonService.getUserCredentials(),
                  h = {
                    orgs_id: r.orgId,
                    users_id: r.userId,
                    roles_id: r.roleId,
                    data: [c],
                    collection: this.collection,
                    viewMapId: s._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (h.typeId = this.viewMapType),
                  this.backendService.updateAPI(h).subscribe(
                    (l) => {
                      let m = (0, n.wI)(l.data);
                      m.success ||
                        this.snackBar.openFromComponent(
                          b.B,
                          (0, n.Wq)([], l.data[m.failedIndex || 0].message),
                        );
                    },
                    (l) => {},
                  );
              }
              checkIfFieldViewIsPresentInViewMap(e, s) {
                for (let i in e)
                  if (
                    e.hasOwnProperty(i) &&
                    (e[i].fieldviews_id === s ||
                      (e[i].childs &&
                        this.checkIfFieldViewIsPresentInViewMap(
                          e[i].childs,
                          s,
                        )))
                  )
                    return !0;
                return !1;
              }
              getTabData(e, s, i, t, o, a) {
                console.log(
                  "$getting generic view map",
                  o,
                  structuredClone(a),
                  t,
                );
                let d = (0, n.ZN)(s, "", [], e, "", "", "");
                const c = this.commonService.getUserCredentials(),
                  r = (0, n.p)(a?.readSource) ? 0 : a?.readSource;
                if (Object.keys(d).length > 1) {
                  const h = {
                    orgs_id: c.orgId,
                    users_id: c.userId,
                    roles_id: c.roleId,
                    fields: { ...d, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: i.filter((l) => null != l),
                    conditionSource: `getSource eq ${r}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(h).subscribe(
                    (l) => {
                      if (
                        (o
                          ? (this.genericFields.concat(l.result.fields),
                            this.genericFieldViews.concat(l.result.fieldView),
                            (this.genericdata = {
                              ...this.genericdata,
                              ...l.result.data,
                            }),
                            this.commonService.setViewInformation(
                              this.genericFields,
                              this.genericFieldViews,
                              this.genericdata,
                              !0,
                            ))
                          : (this.fields.concat(l.result.fields),
                            this.fieldViews.concat(l.result.fieldView),
                            (this.data = { ...this.data, ...l.result.data }),
                            this.commonService.setViewInformation(
                              this.fields,
                              this.fieldViews,
                              this.data,
                              !1,
                            )),
                        o)
                      ) {
                        (0, n.BD)(
                          this.genericGridsterPolicy.body[
                            t.tabContainerId
                          ][1240].childs[t.tabKey].childs,
                          l.result.fields,
                          l.result.fieldView,
                          this.genericdata,
                          0,
                          0,
                          0,
                          this.commonService,
                        );
                        const m = (0, n.qp)(
                            this.genericGridsterPolicy.body[
                              t.tabContainerId
                            ][1240].childs[t.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          g = this.commonService.getMagicMode();
                        m.forEach((p) => {
                          const y = (0, n.XK)(
                              p[1240].childs,
                              M.Fv,
                              "1240",
                              g,
                              this.commonService,
                            ),
                            w = Math.max(y.maxHeight[0], y.maxHeight[1]);
                          p[1240].layout.rows = Math.ceil(1.5 * w) + 5;
                        }),
                          (t.type = "policy"),
                          this.commonService.setTabPolicy(t),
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
                          this.gridsterPolicy.body[t.tabContainerId][1240]
                            .childs[t.tabKey].childs,
                          l.result.fields,
                          l.result.fieldView,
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
                            this.gridsterPolicy.body[t.tabContainerId][1240]
                              .childs[t.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          g = this.commonService.getMagicMode();
                        m.forEach((p) => {
                          const y = (0, n.XK)(
                              p[1240].childs,
                              M.Fv,
                              "1240",
                              g,
                              this.commonService,
                            ),
                            w = Math.max(y.maxHeight[0], y.maxHeight[1]);
                          p[1240].layout.rows = Math.ceil(1.5 * w) + 5;
                        }),
                          (t.type = "policy"),
                          console.log("SETTING TAB POLICY", t),
                          this.commonService.setTabPolicy(t),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          this.commonService.setMagicModeLoaderListener(!1);
                      }
                      console.log("ADDINGAFECTE"),
                        (0, n.fV)(this.commonService);
                    },
                    (l) => {
                      console.log("!! error from read", l),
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
                const s = new Date(e);
                return Math.floor(s.getTime() / 1e3);
              }
              throwError(e) {
                this.snackBar.openFromComponent(b.B, (0, n.Wq)([], e));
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
                      ((this.bodyContainer.nativeElement.style.opacity = "0"),
                      (this.bodyContainer.nativeElement.style.display =
                        "block"),
                      setTimeout(() => {
                        (this.bodyContainer.nativeElement.style.transition =
                          "opacity 0.3s ease-in-out"),
                          (this.bodyContainer.nativeElement.style.opacity =
                            "1");
                      }, 10)));
                }, M.Fb);
              }
              setBreadCrumb(e, s, i, t) {
                const o = { name: e.name, url: s, params: i };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  console.log(
                    "Main component.ts common setBreadCrumb ",
                    this.breadcrumb,
                    " crumb ",
                    o,
                  ),
                  (0, n.kT)(
                    this.route.url,
                    this.breadcrumb[this.breadcrumb.length - 2],
                  ))
                )
                  console.log("Detail component common if condition"),
                    (t =
                      JSON.parse(sessionStorage.getItem("poppedItem")) || []),
                    t?.push(this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.breadcrumb = this.breadcrumb.splice(
                      0,
                      this.breadcrumb.length - 1,
                    ));
                else {
                  const a = this.breadcrumb[this.breadcrumb.length - 1],
                    d = this.breadcrumb[this.breadcrumb.length - 2];
                  console.log("Detail component else common is here", a),
                    (!this.breadcrumb.length ||
                      (a &&
                        o &&
                        a.params.collectionId != o.params.collectionId) ||
                      a.params.tabId != o.params.tabId ||
                      (d && "graphical" == d.url && o.url == a.url) ||
                      (o.url != a.url &&
                        o.params.collectionId == a.params.collectionId)) &&
                      (console.log(
                        "Detail component.ts common else inside if stasified",
                      ),
                      ((d && "graphical" == d.url && o.url == a.url) ||
                        (a.params.collectionId != o.params.collectionId &&
                          a.params.tabId != o.params.tabId)) &&
                        this.breadcrumb.pop(),
                      console.log(
                        "Detail component.ts common breadcrumb ",
                        this.breadcrumb,
                      ),
                      this.breadcrumb.push(o));
                }
                this.commonService.setBreadcrumb(this.breadcrumb, t);
              }
              showReport(e) {
                if (this.reportHtml) {
                  const s = new Blob([this.reportHtml], { type: "text/html" }),
                    i = URL.createObjectURL(s);
                  window.open(i, "_blank");
                } else
                  this.snackBar.openFromComponent(b.B, {
                    duration: 5e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: {
                      isError: !0,
                      title: "No report available",
                      message: "Run a test first.",
                    },
                  });
              }
              static #e = (this.ɵfac = function (s) {
                return new (s || f)(
                  u.Y36(R.v),
                  u.Y36(A.v),
                  u.Y36(F.F0),
                  u.Y36(F.gz),
                  u.Y36(O.ux),
                  u.Y36(G.uw),
                  u.Y36($.$),
                );
              });
              static #i = (this.ɵcmp = u.Xpm({
                type: f,
                selectors: [["app-detail-view"]],
                viewQuery: function (s, i) {
                  if ((1 & s && u.Gf(Z, 5), 2 & s)) {
                    let t;
                    u.iGM((t = u.CRH())) && (i.bodyContainer = t.first);
                  }
                },
                decls: 9,
                vars: 6,
                consts: [
                  [1, "detailViewComponent"],
                  ["bodyContainer", ""],
                  [4, "ngIf"],
                  ["class", "headerdetailView", 4, "ngIf"],
                  [1, "bodydetailView"],
                  ["class", "previewWindow", 4, "ngIf"],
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
                    "viewMapId",
                    "totalColumns",
                    "gridstackOptions",
                    "sfgData",
                    "tableData",
                    "typeId",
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
                    "autoHeight",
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
                    "autoHeight",
                    "viewMap",
                    "viewMapId",
                    "totalColumns",
                  ],
                  [1, "previewWindow"],
                  [3, "widgetTypeId"],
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
                    "viewMapId",
                    "totalColumns",
                    "gridstackOptions",
                    "sfgData",
                    "tableData",
                    "typeId",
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
                template: function (s, i) {
                  1 & s &&
                    (u.TgZ(0, "div", 0, 1),
                    u.YNc(2, Y, 1, 0, "app-breadcrumb", 2),
                    u.YNc(3, X, 2, 1, "div", 3),
                    u.TgZ(4, "div", 4),
                    u.YNc(5, Q, 2, 1, "div", 5),
                    u.YNc(6, ie, 1, 18, "app-ui-builder", 6),
                    u.YNc(7, te, 1, 11, "app-ui-builder", 7),
                    u.qZA()(),
                    u.YNc(8, se, 1, 0, "div", 8)),
                    2 & s &&
                      (u.xp6(2),
                      u.Q6J("ngIf", !i.isMagicModeEnabled),
                      u.xp6(1),
                      u.Q6J("ngIf", !i.isMagicModeEnabled),
                      u.xp6(2),
                      u.Q6J("ngIf", i.viewMapType && "widgets" == i.collection),
                      u.xp6(1),
                      u.Q6J(
                        "ngIf",
                        i.isPolicyPresent(i.genericGridsterPolicy.body),
                      ),
                      u.xp6(1),
                      u.Q6J("ngIf", !i.noViewMapFound && i.collectionType),
                      u.xp6(1),
                      u.Q6J("ngIf", i.isBodyLoading));
                },
                dependencies: [E.O5, E.PC, j.g, N.q, z.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:none}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:3}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.previewWindow[_ngcontent-%COMP%]{position:sticky;top:0;z-index:3;height:17rem;margin-bottom:1rem}',
                ],
              }));
            }
            return f;
          })(),
        },
      ];
      let re = (() => {
        class f {
          static #e = (this.ɵfac = function (s) {
            return new (s || f)();
          });
          static #i = (this.ɵmod = u.oAB({ type: f }));
          static #t = (this.ɵinj = u.cJS({
            imports: [F.Bz.forChild(oe), F.Bz],
          }));
        }
        return f;
      })();
      var ae = I(7375),
        ne = I(9478);
      let de = (() => {
        class f {
          static #e = (this.ɵfac = function (s) {
            return new (s || f)();
          });
          static #i = (this.ɵmod = u.oAB({ type: f }));
          static #t = (this.ɵinj = u.cJS({
            imports: [E.ez, re, ne.h, ae.MainModule],
          }));
        }
        return f;
      })();
    },
  },
]);
