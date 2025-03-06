"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [797],
  {
    5797: (ae, D, C) => {
      C.r(D), C.d(D, { DetailViewModule: () => re });
      var k = C(1896);
      function E(y, S, e, o, i, t, s) {
        try {
          var a = y[t](s),
            d = a.value;
        } catch (l) {
          return void e(l);
        }
        a.done ? S(d) : Promise.resolve(d).then(o, i);
      }
      var _ = C(2181),
        H = C(8937),
        b = C(5500),
        M = C(6970),
        n = C(8612),
        u = C(5879),
        G = C(7700),
        B = C(4658),
        K = C(7462),
        O = C(2939),
        A = C(617),
        L = C(9206),
        q = C(9336);
      let W = (() => {
        class y {
          constructor(e, o, i, t, s) {
            (this.dialogRef = e),
              (this.commonService = o),
              (this.backendService = i),
              (this.router = t),
              (this.snackBar = s),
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
                edit: { isEditable: !0 },
                valRepresentation: 2,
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
                help: "\u2022 Minimum 8 and Maximum 12 Characters \n             \u2022 Contains 1 uppercase and 1 lowercase letter\n             \u2022 Contains 1 number \n             \u2022 Contains 1 special character",
                edit: { isEditable: !0 },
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
                edit: { isEditable: !0 },
                valRepresentation: 2,
              });
          }
          updateClicked(e) {
            let o = this.checkPasswordRegex();
            if (
              (console.log("Update clicked", this.newPasswordElement.fValue, o),
              o)
            ) {
              if (
                o &&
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
              else if (o && "" != this.currentPasswordElement.fValue) {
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
                    (s) => {
                      console.log("resultsuccess", s),
                        this.snackBar.openFromComponent(
                          b.B,
                          (0, n.Wq)(
                            s.data || [{ isSuccess: !0 }],
                            s.body.message,
                            "changePassword",
                          ),
                        ),
                        this.dialogRef.close(),
                        localStorage.clear(),
                        sessionStorage.clear(),
                        this.router.navigate(["/login"]);
                    },
                    (s) => {
                      console.log("error", s),
                        this.snackBar.openFromComponent(
                          b.B,
                          (0, n.Wq)([], s.error.message, "changePassword"),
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
                    "\u2022 Minimum 8 and Maximum 12 Characters \n\n             \u2022 Contains 1 uppercase and 1 lowercase letter\n\n             \u2022 Contains 1 number \n\n             \u2022 Contains 1 special character",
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
            const o = { email: e.emailId, type: "forgot" };
            this.backendService.sendLink(o).subscribe(
              (i) => {
                this.commonService.setAuthDetail(o),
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
          static #e = (this.ɵfac = function (o) {
            return new (o || y)(
              u.Y36(G.so),
              u.Y36(B.v),
              u.Y36(K.v),
              u.Y36(k.F0),
              u.Y36(O.ux),
            );
          });
          static #i = (this.ɵcmp = u.Xpm({
            type: y,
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
            template: function (o, i) {
              1 & o &&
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
                u.NdJ("click", function (s) {
                  return i.updateClicked(s);
                }),
                u.qZA()()()),
                2 & o &&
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
            dependencies: [A.Hw, L.r, q.X],
            styles: [
              ".changePasswordModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;position:absolute;top:0;right:0;left:0}.wholeModal[_ngcontent-%COMP%]{height:100%;width:100%;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529;font-size:12px}.changePassModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;padding:0 24px;bottom:0;position:absolute;right:0;left:0}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.changePasswordModalBody[_ngcontent-%COMP%]{min-height:58%;max-height:68%;display:flex;align-items:center;justify-content:center;position:absolute;inset:40px 0}.textboxContainerDiv[_ngcontent-%COMP%]{display:flex;height:70%;flex-direction:column;width:90%;justify-content:space-evenly}",
            ],
          }));
        }
        return y;
      })();
      var U = C(5617),
        T = C(6814),
        $ = C(796),
        j = C(5013);
      const N = ["bodyContainer"];
      function Y(y, S) {
        1 & y && u._UZ(0, "app-breadcrumb");
      }
      function Z(y, S) {
        if ((1 & y && u._UZ(0, "app-ui-builder", 10), 2 & y)) {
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
      function z(y, S) {
        if (
          (1 & y &&
            (u.TgZ(0, "div", 8),
            u.YNc(1, Z, 1, 8, "app-ui-builder", 9),
            u.qZA()),
          2 & y)
        ) {
          const e = u.oxw();
          u.xp6(1), u.Q6J("ngIf", e.genericGridsterPolicy.header);
        }
      }
      const J = function (y, S, e, o) {
        return {
          height: y,
          display: "block",
          "box-shadow": S,
          position: e,
          "z-index": o,
        };
      };
      function X(y, S) {
        if ((1 & y && u._UZ(0, "app-ui-builder", 11), 2 & y)) {
          const e = u.oxw();
          u.Q6J(
            "ngStyle",
            u.l5B(
              13,
              J,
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
      function Q(y, S) {
        if ((1 & y && u._UZ(0, "app-ui-builder", 12), 2 & y)) {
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
      function ee(y, S) {
        1 & y && u._UZ(0, "div", 13);
      }
      const ie = [
        {
          path: "",
          component: (() => {
            class y {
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
                        const o = this.commonService.getViewMapMode();
                        this.viewMapTypes.length > 0 && !o
                          ? (this.getViewMap(this.viewMapTypes[0]._id, !0, !1),
                            void 0 !== this.viewMapTypes[1] &&
                              this.getViewMap(this.viewMapTypes[1]._id, !1, !1))
                          : o &&
                            (console.log("$viewMapModeEnabled"),
                            this.getViewMap(
                              this.typeId,
                              "00000000" == this.typeId,
                            ));
                      } else if (e.tabKey && e.viewMapId && e.tabContainerId) {
                        let o = {},
                          i = !1;
                        this.entireTypeViewMap &&
                        this.entireTypeViewMap._id == e.viewMapId
                          ? (o = structuredClone(this.entireTypeViewMap))
                          : this.entireCommonViewMap &&
                            this.entireCommonViewMap._id == e.viewMapId &&
                            ((o = structuredClone(this.entireCommonViewMap)),
                            (i = !0));
                        let t = o.view.body[e.tabContainerId].childs;
                        if (t) {
                          let s = t[e.tabKey]?.childs;
                          if (s) {
                            let a = {},
                              d = [];
                            (0, n.t0)(s, a, d, "", [], []),
                              this.getTabData("", a, d, e, i);
                          }
                        }
                      }
                    })),
                  (this.gridInitSubscription = this.commonService
                    .getGridInitialized()
                    .pipe((0, _.h)((e) => null != e && e.includes("container")))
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
                        let o = this.route.url;
                        (o = o.replace("detail", "list")),
                          this.route.navigateByUrl(o);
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
                        console.log("Reeplacing url here!!!!"),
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
                          this.commonService.setNavigationKey(e.key)),
                        null != this.resourceId &&
                          "addResource" != this.resourceId &&
                          "addRecord" != this.resourceId &&
                          this.getViewMap();
                      const o = this.commonService.getViewMapMode();
                      if (this.isMagicModeEnabled && null == this.resourceId)
                        o &&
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
                          const s = this.activatedRoute.snapshot.queryParams;
                          let a = this.commonService.getDeveloperMode();
                          this.route.navigate(["list"], {
                            queryParams: {
                              key: this.navigationKey,
                              collection: s.collection,
                              developer: a,
                              collectionId: s.collectionId,
                              tabId: s.tabId,
                            },
                          });
                        }
                      const i = this.commonService.getNavbarPolicy();
                      if (i && i.body) {
                        const t = i.body;
                        Object.keys(t).forEach((s) => {
                          t[s].key == this.navigationKey &&
                            ((this.collectionType =
                              t[s].dbConfig?.collectionType),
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
                        let o = [];
                        if (
                          (e.forEach((i) => {
                            o.push(i._id);
                          }),
                          JSON.stringify(o) !=
                            JSON.stringify(this.viewMapDataArray))
                        ) {
                          console.log("trigger getViewMap", e),
                            (this.viewMapDataArray = o),
                            this.commonService.getDeveloperMode();
                          const t = this.commonService.getViewMapMode();
                          null != this.resourceId || t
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
                        let o = !0;
                        const i = (0, n.xV)(e.data);
                        for (let t of this.genericFields)
                          if (t._id == e.data._id) {
                            o = !0;
                            let s = Object.keys(i);
                            for (let a of s)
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
                              o = !1;
                              let s = Object.keys(i);
                              for (let a of s)
                                if (
                                  "object" != typeof i[a] ||
                                  Array.isArray(i[a])
                                )
                                  t[a] = i[a];
                                else
                                  for (let d of Object.keys(i[a]))
                                    t[a][d] = i[a][d];
                            }
                        if (o) {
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
                            s = this.commonService.getMagicMode();
                          t.forEach((l) => {
                            const r = (0, n.XK)(
                                l[1240].childs,
                                M.Fv,
                                "1240",
                                s,
                                this.commonService,
                              ),
                              h = Math.max(r.maxHeight[0], r.maxHeight[1]);
                            (l[1240].layout.rows = Math.ceil(1.5 * h) + 3),
                              (this.genericContainerHeight = 1.5 * h * 16 + 48);
                          });
                          let a = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let l of a)
                            if (
                              104 == this.genericGridsterPolicy.body[l].fType
                            ) {
                              let r =
                                this.genericGridsterPolicy.body[l]?.[1240]
                                  ?.layout?.rows;
                              d += r;
                            }
                          for (let l of a)
                            101 == this.genericGridsterPolicy.body[l].fType &&
                              (this.genericGridsterPolicy.body[
                                l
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
                            s = this.commonService.getMagicMode();
                          t.forEach((a) => {
                            const d = (0, n.XK)(
                                a[1240].childs,
                                M.Fv,
                                "1240",
                                s,
                                this.commonService,
                              ),
                              l = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            a[1240].layout.rows = Math.ceil(1.5 * l) + 5;
                          });
                        }
                      }
                      if (
                        "fieldView" == e.type ||
                        "form_global_fieldviews" == e.type ||
                        "form_fieldviews" == e.type
                      ) {
                        let o = !0;
                        for (let i of this.genericFieldViews)
                          i._id == e.data._id &&
                            ((o = !0), i.view && (i.view = e.data.view));
                        if (this.fieldViews)
                          for (let i of this.fieldViews)
                            i._id == e.data._id &&
                              ((o = !1), i.view && (i.view = e.data.view));
                        if (o) {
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
                            const l = (0, n.XK)(
                                d[1240].childs,
                                M.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              r = Math.max(l.maxHeight[0], l.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * r) + 3),
                              (this.genericContainerHeight = 1.5 * r * 16 + 48);
                          });
                          let s = Object.keys(this.genericGridsterPolicy.body),
                            a = 0;
                          for (let d of s)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let l =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              a += l;
                            }
                          for (let d of s)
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
                          i.forEach((s) => {
                            const a = (0, n.XK)(
                                s[1240].childs,
                                M.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              d = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            s[1240].layout.rows = Math.ceil(1.5 * d) + 5;
                          });
                        }
                      }
                      if ("reorder" == e.type) {
                        let o;
                        for (let i of this.genericFieldViews)
                          for (let t of e.data.update)
                            i._id == t.data._id &&
                              ((o = !0), i.view && (i.view = t.data.view));
                        if (this.fieldViews)
                          for (let i of this.fieldViews)
                            for (let t of e.data.fieldViews)
                              i._id == t.data._id &&
                                ((o = !1), i.view && (i.view = t.data.view));
                        if (1 == o) {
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
                            const l = (0, n.XK)(
                                d[1240].childs,
                                M.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              r = Math.max(l.maxHeight[0], l.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * r) + 3),
                              (this.genericContainerHeight = 1.5 * r * 16 + 48);
                          });
                          let s = Object.keys(this.genericGridsterPolicy.body),
                            a = 0;
                          for (let d of s)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let l =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              a += l;
                            }
                          for (let d of s)
                            101 == this.genericGridsterPolicy.body[d].fType &&
                              (this.genericGridsterPolicy.body[
                                d
                              ][1240].layout.y = a);
                        } else if (0 == o) {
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
                          i.forEach((s) => {
                            const a = (0, n.XK)(
                                s[1240].childs,
                                M.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              d = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            s[1240].layout.rows = Math.ceil(1.5 * d) + 5;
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
                              l = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            (a[1240].layout.rows = Math.ceil(1.5 * l) + 3),
                              (this.genericContainerHeight = 1.5 * l * 16 + 48);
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
                                l = Math.max(d.maxHeight[0], d.maxHeight[1]);
                              a[1240].layout.rows = Math.ceil(1.5 * l) + 5;
                            });
                        }
                      }
                      if ("create" == e.type) {
                        let i,
                          o = e.data.viewMap;
                        if (o._id == this.entireCommonViewMap._id) {
                          if (
                            ((this.genericGridsterPolicy.body = structuredClone(
                              o.view.body,
                            )),
                            this.genericFields)
                          ) {
                            let t = e.data.field;
                            for (let s of t) this.genericFields.push(s.data);
                          }
                          if (this.genericFieldViews) {
                            let t = e.data.fieldViews;
                            for (let s of t)
                              this.genericFieldViews.push(s.data);
                          }
                        } else {
                          if (
                            ((this.gridsterPolicy.body = structuredClone(
                              o.view.body,
                            )),
                            this.fields)
                          ) {
                            let t = e.data.field;
                            for (let s of t) this.fields.push(s.data);
                          }
                          if (this.fieldViews) {
                            let t = e.data.fieldViews;
                            for (let s of t) this.fieldViews.push(s.data);
                          }
                        }
                        for (let t of this.genericFieldViews)
                          for (let s of e.data.update)
                            t._id == s.data._id &&
                              ((i = !0), t.view && (t.view = s.data.view));
                        if (this.fieldViews)
                          for (let t of this.fieldViews)
                            for (let s of e.data.update)
                              t._id == s.data._id &&
                                ((i = !1), t.view && (t.view = s.data.view));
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
                            s = this.commonService.getMagicMode();
                          t.forEach((l) => {
                            const r = (0, n.XK)(
                                l[1240].childs,
                                M.Fv,
                                "1240",
                                s,
                                this.commonService,
                              ),
                              h = Math.max(r.maxHeight[0], r.maxHeight[1]);
                            (l[1240].layout.rows = Math.ceil(1.5 * h) + 3),
                              (this.genericContainerHeight = 1.5 * h * 16 + 48);
                          });
                          let a = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let l of a)
                            if (
                              104 == this.genericGridsterPolicy.body[l].fType
                            ) {
                              let r =
                                this.genericGridsterPolicy.body[l]?.[1240]
                                  ?.layout?.rows;
                              d += r;
                            }
                          for (let l of a)
                            101 == this.genericGridsterPolicy.body[l].fType &&
                              (this.genericGridsterPolicy.body[
                                l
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
                            s = this.commonService.getMagicMode();
                          t.forEach((a) => {
                            const d = (0, n.XK)(
                                a[1240].childs,
                                M.Fv,
                                "1240",
                                s,
                                this.commonService,
                              ),
                              l = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            a[1240].layout.rows = Math.ceil(1.5 * l) + 3;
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
                              c = Math.max(h.maxHeight[0], h.maxHeight[1]);
                            (r[1240].layout.rows = Math.ceil(1.5 * c) + 3),
                              (this.genericContainerHeight = 1.5 * c * 16 + 48);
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
                                c = Math.max(h.maxHeight[0], h.maxHeight[1]);
                              r[1240].layout.rows = Math.ceil(1.5 * c) + 5;
                            });
                        }
                      }
                      if ("delete" == e.type) {
                        let i,
                          o = e.data.viewMap;
                        o._id == this.entireCommonViewMap._id
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              o.view.body,
                            ))
                          : (this.gridsterPolicy.body = structuredClone(
                              o.view.body,
                            ));
                        for (let t of this.genericFieldViews)
                          for (let s of e.data.fieldViews)
                            t._id == s.data._id &&
                              ((i = !0), t.view && (t.view = s.data.view));
                        if (this.fieldViews)
                          for (let t of this.fieldViews)
                            for (let s of e.data.fieldViews)
                              t._id == s.data._id &&
                                ((i = !1), t.view && (t.view = s.data.view));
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
                            s = this.commonService.getMagicMode();
                          t.forEach((l) => {
                            const r = (0, n.XK)(
                                l[1240].childs,
                                M.Fv,
                                "1240",
                                s,
                                this.commonService,
                              ),
                              h = Math.max(r.maxHeight[0], r.maxHeight[1]);
                            (l[1240].layout.rows = Math.ceil(1.5 * h) + 3),
                              (this.genericContainerHeight = 1.5 * h * 16 + 48);
                          });
                          let a = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let l of a)
                            if (
                              104 == this.genericGridsterPolicy.body[l].fType
                            ) {
                              let r =
                                this.genericGridsterPolicy.body[l]?.[1240]
                                  ?.layout?.rows;
                              d += r;
                            }
                          for (let l of a)
                            101 == this.genericGridsterPolicy.body[l].fType &&
                              (this.genericGridsterPolicy.body[
                                l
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
                            s = this.commonService.getMagicMode();
                          t.forEach((a) => {
                            const d = (0, n.XK)(
                                a[1240].childs,
                                M.Fv,
                                "1240",
                                s,
                                this.commonService,
                              ),
                              l = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            a[1240].layout.rows = Math.ceil(1.5 * l) + 5;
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
                              c = Math.max(h.maxHeight[0], h.maxHeight[1]);
                            (r[1240].layout.rows = Math.ceil(1.5 * c) + 3),
                              (this.genericContainerHeight = 1.5 * c * 16 + 48);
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
                                c = Math.max(h.maxHeight[0], h.maxHeight[1]);
                              r[1240].layout.rows = Math.ceil(1.5 * c) + 5;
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
              constructor(e, o, i, t, s, a, d) {
                var l = this;
                (this.backendService = e),
                  (this.commonService = o),
                  (this.route = i),
                  (this.activatedRoute = t),
                  (this.snackBar = s),
                  (this.dialog = a),
                  (this.socketService = d),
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
                    acceptWidgets: function (r) {
                      let h = r.getAttribute("id") || "0",
                        c = r.querySelector(".grid-stack-content");
                      return "components" == h && "1" == (c ? c.id : "");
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
                        c = r.querySelector(".grid-stack-content");
                      return "components" == h && "1" == (c ? c.id : "");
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
                    var r = (function R(y) {
                      return function () {
                        var S = this,
                          e = arguments;
                        return new Promise(function (o, i) {
                          var t = y.apply(S, e);
                          function s(d) {
                            E(t, o, i, s, a, "next", d);
                          }
                          function a(d) {
                            E(t, o, i, s, a, "throw", d);
                          }
                          s(void 0);
                        });
                      };
                    })(function* (h) {
                      let c;
                      const p = l.commonService.getGlobalFormValue(),
                        f = p.oldValue.commonForm1.name,
                        g = p.newValue.commonForm1.subtestnametwo
                          ? p.newValue.commonForm1.subtestnametwo
                          : p.oldValue.commonForm1.subtestnametwo;
                      console.log("runTest for:", f, g, p),
                        l.snackBar.openFromComponent(b.B, {
                          duration: 3e4,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Loading...",
                            message: `${f}: ${g}`,
                          },
                        });
                      try {
                        const w = yield fetch(
                          window.location.protocol +
                            "//" +
                            window.location.hostname +
                            "/api/runPlaywrightTests",
                          {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              testName: f,
                              subTestName: g,
                            }),
                          },
                        );
                        if (w.ok) {
                          const m = yield w.json();
                          (l.reportHtml = m.report),
                            (c = m.result),
                            console.log(
                              "Test started successfully",
                              w,
                              l.reportHtml,
                            ),
                            l.snackBar.openFromComponent(b.B, {
                              duration: 5e3,
                              horizontalPosition: "start",
                              verticalPosition: "bottom",
                              data: {
                                isSuccess: c.includes("passed"),
                                isError: c.includes("failed"),
                                title: `${c}`,
                                message:
                                  g && g.length > 0 && "none" != g
                                    ? `${f}: ${g}`
                                    : `${f}`,
                              },
                            });
                        } else {
                          const m = yield w.json();
                          console.error("Error:", m),
                            alert("Test failed: " + m.details || 0);
                        }
                      } catch (w) {
                        console.error("Request failed:", w);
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
                const o = { _id: this.resourceId };
                (o[e.key + ""] = 1),
                  e.fType == M.Pf.STRING && (o[e.key + ""] = "1");
                const i = this.commonService.getUserCredentials();
                this.backendService
                  .updateAPI({
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    data: [o],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId, this.viewMapId],
                    action: 1,
                  })
                  .subscribe(
                    (s) => {
                      (0, n.wI)(s.data),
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
                    (s) => {
                      this.snackBar.openFromComponent(
                        b.B,
                        (0, n.Wq)([], s.error.message),
                      );
                    },
                  );
              }
              exportData(e) {
                const o = this.commonService.getGlobalFormValue();
                console.log("Export has been called ", o),
                  this.commonService.getGlobalFormValue();
                let t = {};
                (t = (0, n.cg)(o.oldValue, o.newValue)),
                  (0, n.t1)(this.genericGridsterPolicy.body, t),
                  (0, n.t1)(this.gridsterPolicy.body, t);
                const s = this.commonService.getUserCredentials();
                let a = {
                  orgs_id: s.orgId,
                  users_id: s.userId,
                  roles_id: s.roleId,
                  reporttypes_id: this.viewMapType,
                  data: t,
                };
                console.log("$reportData ", a, t, this.genericGridsterPolicy),
                  this.backendService.export(a).subscribe(
                    (d) => {
                      console.log("success", d);
                      const l = d.headers.get("Content-Disposition");
                      let r = "default_name.xlsx";
                      if (l) {
                        const p = l.match(/filename="?([^"]+)"?/);
                        console.log("$contentDisposition ", l, p),
                          p && p[1] && (r = p[1]);
                      }
                      const h = window.URL.createObjectURL(d.body),
                        c = document.createElement("a");
                      (c.href = h),
                        (c.download = r),
                        c.click(),
                        window.URL.revokeObjectURL(h),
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
                    (d) => {
                      console.log("error", d),
                        this.extractErrorMessage(d.error);
                    },
                  );
              }
              extractErrorMessage(e) {
                const o = new FileReader();
                (o.onload = () => {
                  try {
                    const i = JSON.parse(o.result);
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
                  (o.onerror = () => {
                    console.error("Error reading the Blob error response");
                  }),
                  o.readAsText(e);
              }
              navigateToDeviceDetailPage(e) {
                let o = this.commonService.getDeveloperMode();
                const t = this.commonService.getNavbarFields().devices;
                let s = `detail?collection=devices&magic=true&tabId=${t}&collectionId=${t}&developer=${o}&typeId=${this.resourceId}`;
                this.commonService.setDbConfig({ collectionType: !0 }),
                  this.route
                    .navigateByUrl("/loader", { skipLocationChange: !1 })
                    .then(() => {
                      this.route.navigateByUrl(s);
                    });
              }
              getViewMap(e, o, i, t) {
                const s = this.commonService.getUserCredentials();
                let a = {
                  orgs_id: s.orgId,
                  users_id: s.userId,
                  roles_id: s.roleId,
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
                  0 != o &&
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
                        this.processViewMapResponse(d, t, o),
                        (this.noViewMapFound = !1);
                    },
                    (d) => {
                      (this.isLoading = !1), (this.noViewMapFound = !0);
                    },
                  );
              }
              processViewMapResponse(e, o, i, t) {
                let s;
                (this.isLoading = !1),
                  null == this.viewMapTypes &&
                    (this.viewMapTypes.push([]), this.viewMapTypes.push([]));
                let a = 0,
                  d = {},
                  l = !1;
                if (
                  (e.result.viewmaps.forEach((r) => {
                    2 == r.viewType && (a += 1);
                  }),
                  (this.noViewMapFound =
                    !this.isMagicModeEnabled &&
                    "workflows" != this.collection &&
                    1 == a &&
                    null == o),
                  e.result.viewmaps.forEach((r) => {
                    "00000000" !== r.vType &&
                    2 == r.viewType &&
                    null == r.resourceId
                      ? ((s = r),
                        (this.viewMapId = r._id),
                        (this.viewMapType = r.vType),
                        (this.entireTypeViewMap = structuredClone(r)),
                        this.commonService.setResourceType(r.vType),
                        (this.viewMapTypes[1] = { _id: r.vType }))
                      : "00000000" == r.vType &&
                          2 == r.viewType &&
                          (null == r.resourceId ||
                            (r.resourceId && "00000000" == r.resourceId))
                        ? ((this.viewMapTypes[0] = { _id: "00000000" }),
                          (d = r),
                          (l = !0),
                          (this.entireCommonViewMap = structuredClone(r)))
                        : 4 == r.viewType
                          ? this.widgetViewMaps.push(structuredClone(r))
                          : 2 == r.viewType &&
                              r.resourceId &&
                              "00000000" != r.resourceId
                            ? ((s = r),
                              (this.viewMapId = r._id),
                              (this.entireTypeViewMap = structuredClone(r)),
                              (this.viewMapType = r.resourceId),
                              (this.viewMapTypes[1] = { _id: r.resourceId }),
                              this.commonService.setResourceType(r.vType))
                            : this.otherViewMaps.push(r);
                  }),
                  null != s)
                ) {
                  if (this.widgetViewMaps.length > 0) {
                    let v = [];
                    (0, n.aH)(this.widgetViewMaps, s.view.body, v),
                      (0, n.aH)(this.widgetViewMaps, s.view.header, v),
                      v.forEach((V) => {
                        let P = this.widgetViewMaps.find((F) => F._id == V);
                        this.widgetViewMapsInType.push(structuredClone(P));
                      }),
                      this.widgetViewMapsInType.forEach((V) => {
                        if (void 0 !== f) {
                          const [P, F, x, de, ce] = (0, n.BT)(
                            V.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          I.push(...F);
                        }
                        (m = { ...m, ...r }), (this.canvasKeysInType = f);
                      });
                  }
                  this.commonService.setCompleteViewMap(s),
                    (this.viewMap = structuredClone(s.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    );
                  const [r, h, c, p, f, g] = (0, n.BT)(
                    this.viewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                    {},
                  );
                  console.log("These are the tab Keys", g);
                  let w = "",
                    m = r,
                    I = h || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, n.YW)(
                      s.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(w, m, I, i, t, g);
                }
                l && this.getGenericViewMap(d, t);
              }
              getGenericViewMap(e, o) {
                this.commonService.getUserCredentials();
                let s = e;
                if (null != s) {
                  if (this.widgetViewMaps.length > 0) {
                    let w = [];
                    (0, n.aH)(this.widgetViewMaps, s.view.body, w),
                      (0, n.aH)(this.widgetViewMaps, s.view.header, w),
                      w.forEach((m) => {
                        let I = this.widgetViewMaps.find((v) => v._id == m);
                        I &&
                          this.widgetViewMapsInCommon.push(structuredClone(I));
                      }),
                      this.widgetViewMapsInCommon.forEach((m) => {
                        if (((this.getFieldViewIds = []), void 0 !== h)) {
                          const [I, v, V, P, F] = (0, n.BT)(
                            m.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          g.push(...v);
                        }
                        (f = { ...f, ...a }), (this.canvasKeysInCommon = h);
                      });
                  }
                  (this.genericViewMapId = s._id),
                    this.commonService.setCompleteViewMap(s),
                    (this.genericViewMap = structuredClone(s.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [a, d, l, r, h, c] = (0, n.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                    {},
                  );
                  let p = "",
                    f = a,
                    g = d || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, n.YW)(
                      s.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(p, f, g, !0, o, c);
                }
              }
              getViewData(e, o, i, t, s, a) {
                let d = (0, n.ZN)(o, "", [], e, "", "", "");
                const l = this.commonService.getUserCredentials(),
                  r = (0, n.p)(s?.readSource) ? 0 : s?.readSource;
                if (Object.keys(d).length > 1) {
                  d = this.resourceId
                    ? { ...d, query: `_id eq '${this.resourceId}' ` }
                    : { ...d, query: "_id eq 'readResource' " };
                  const h = {
                    orgs_id: l.orgId,
                    users_id: l.userId,
                    roles_id: l.roleId,
                    fields: d,
                    fieldViews: i.filter((c) => null != c),
                    conditionSource: `getSource eq ${r}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(h).subscribe(
                    (c) => {
                      if (
                        ((this.isLoading = !1),
                        "addResource" === this.resourceId)
                      ) {
                        const p =
                          this.commonService.getselectElementForAddResource();
                        null != p &&
                          null ==
                            c.result.data[
                              `${this.collection.slice(0, -1)}types_id`
                            ] &&
                          (c.result.data[
                            `${this.collection.slice(0, -1)}types_id`
                          ] = p),
                          null != p &&
                            null == c.result.data.uniquecode &&
                            (c.result.data.uniquecode = p.uniquecode);
                      }
                      if (
                        (t
                          ? ((this.genericFields = c.result.fields),
                            (this.genericFieldViews = c.result.fieldView),
                            (this.genericdata = c.result.data || {}),
                            this.commonService.setViewInformation(
                              this.genericFields,
                              this.genericFieldViews,
                              this.genericdata,
                              !0,
                            ))
                          : ((this.fields = c.result.fields),
                            (this.fieldViews = c.result.fieldView),
                            (this.data = c.result.data || {}),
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
                          const p = this.commonService.getNavbarPolicy().body;
                          (0, n.ln)(p, this.navigationKey);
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
                          ((this.widgetFieldsInCommon = c.result.fields.filter(
                            (g) => 109 == g.fType,
                          )),
                          (this.widgetCardFieldsInCommon =
                            c.result.fields.filter((g) => 15 == g.fType)),
                          void 0 !== this.canvasKeysInCommon &&
                            this.canvasKeysInCommon.length > 0)
                        ) {
                          let g = this.getCanvasChilds(
                            this.genericGridsterPolicy.body,
                            this.canvasKeysInCommon[0],
                          );
                          this.canvasKeysInCommon.forEach((m) => {
                            (this.widgetDataPerCanvasKeyInCommon[m] = {}),
                              (this.widgetDataPerCanvasKeyInCommon[m] =
                                c.result.data[m]);
                          }),
                            Object.keys(g || {}).forEach((m) => {
                              Object.keys(this.widgetViewMapsInCommon).forEach(
                                (v) => {
                                  this.widgetViewMapsInCommon[v]._id ==
                                    g[m].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[m] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[v],
                                      ));
                                },
                              );
                            });
                        }
                        let p = Object.keys(this.widgetsViewMapPerCardInCommon),
                          f = [];
                        c.result.fields.forEach((g) => {
                          "widgets" == g.dbConfig.source && f.push(g);
                        }),
                          p.forEach((g, w) => {
                            let I = this.widgetCardFieldsInCommon.filter(
                                (P) => P._id == g,
                              )[0].value,
                              v = this.widgetsViewMapPerCardInCommon[g],
                              V = c.result.data[
                                this.canvasKeysInCommon[0]
                              ].filter((P) => P._id == I)[0];
                            (this.widgetDataPerIdInCommon[g] = V),
                              (0, n.BD)(
                                v.view.header,
                                structuredClone(f),
                                c.result.fieldView,
                                structuredClone(V),
                              ),
                              (0, n.BD)(
                                v.view.body,
                                structuredClone(f),
                                c.result.fieldView,
                                V,
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInCommon,
                          ),
                          this.widgetReadInCommon(c.result.data);
                      } else {
                        if (
                          ((this.widgetFieldsInType = c.result.fields.filter(
                            (g) => 109 == g.fType,
                          )),
                          (this.widgetCardFieldsInType = c.result.fields.filter(
                            (g) => 15 == g.fType,
                          )),
                          console.log(
                            "Canvas Keys in type ",
                            this.canvasKeysInType,
                          ),
                          this.canvasKeysInType &&
                            this.canvasKeysInType.length > 0)
                        ) {
                          let g = {};
                          for (let m of this.canvasKeysInType) {
                            let I = this.getCanvasChilds(
                              this.gridsterPolicy.body,
                              m,
                            );
                            g = { ...g, ...I };
                          }
                          Object.keys(g || {}).forEach((m) => {
                            Object.keys(this.widgetViewMapsInType).forEach(
                              (v) => {
                                this.widgetViewMapsInType[v]._id ==
                                  g[m].viewMapId &&
                                  (this.widgetsViewMapPerCardInType[m] =
                                    structuredClone(
                                      this.widgetViewMapsInType[v],
                                    ));
                              },
                            );
                          }),
                            this.canvasKeysInType.forEach((m) => {
                              (this.widgetDataPerCanvasKeyInType[m] = {}),
                                (this.widgetDataPerCanvasKeyInType[m] =
                                  c.result.data[m]);
                            });
                        }
                        let p = Object.keys(this.widgetsViewMapPerCardInType),
                          f = [];
                        c.result.fields.forEach((g) => {
                          "widgets" == g.dbConfig.source && f.push(g);
                        }),
                          p.forEach((g, w) => {
                            let I = this.widgetCardFieldsInType.filter(
                              (P) => P._id == g,
                            )[0].value;
                            Array.isArray(I) && (I = I[0]);
                            let v = this.widgetsViewMapPerCardInType[g],
                              V = {};
                            this.canvasKeysInType.forEach((P) => {
                              c.result.data[P].forEach((x) => {
                                x._id == I && (V = structuredClone(x));
                              });
                            }),
                              (this.widgetDataPerIdInType[g] =
                                structuredClone(V)),
                              (0, n.BD)(
                                v.view.header,
                                structuredClone(f),
                                structuredClone(c.result.fieldView),
                                structuredClone(V),
                              ),
                              (0, n.BD)(
                                v.view.body,
                                structuredClone(f),
                                structuredClone(c.result.fieldView),
                                structuredClone(V),
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInType,
                          ),
                          this.widgetReadInType(c.result.data);
                      }
                      a &&
                        Object.keys(a).length > 0 &&
                        this.fetchTabData(a, c.result.fieldView),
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
                    (c) => {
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
              fetchTabData(e, o) {
                let i = Object.keys(e),
                  t = {};
                for (let s of o)
                  t[s._id] = {
                    x: s.view[1240]?.layout?.x,
                    field_id: s.fields_id,
                  };
                for (let s of i) {
                  let a = e[s],
                    d = "",
                    l = 1 / 0;
                  for (let h of a)
                    null != t[h] &&
                      t[h].x < l &&
                      ((d = t[h].field_id), (l = t[h].x));
                  let r = {
                    tabKey: d,
                    viewMapId: "00000058",
                    tabContainerId: s,
                  };
                  if (r.tabKey && r.viewMapId && r.tabContainerId) {
                    let h = {},
                      c = !1;
                    this.entireTypeViewMap &&
                    this.entireTypeViewMap._id == r.viewMapId
                      ? (h = structuredClone(this.entireTypeViewMap))
                      : this.entireCommonViewMap &&
                        this.entireCommonViewMap._id == r.viewMapId &&
                        ((c = !0),
                        (h = structuredClone(this.entireCommonViewMap)));
                    let p = h.view?.body[r.tabContainerId]?.childs;
                    if (p) {
                      let f = p[r.tabKey].childs;
                      if ((console.log("This is the viewMap", f), f)) {
                        let g = {},
                          w = [];
                        (0, n.t0)(f, g, w, "", [], []),
                          this.getTabData("", g, w, r, c),
                          console.log("These are the keys", g, w, f);
                      }
                    }
                  }
                }
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((o) => {
                  let i = this.widgetsViewMapPerCardInType[o._id];
                  const [t, s, a, d, l] = (0, n.BT)(i.view, {}, []);
                  let r = Object.keys(t);
                  this.widgetFieldsInType.forEach((h) => {
                    if (r.includes(h.key)) {
                      let c = o.value;
                      Array.isArray(c) && (c = c[0]);
                      let p = [];
                      this.canvasKeysInType.forEach((v) => {
                        e[v].forEach((P) => {
                          P._id == c && (p = P);
                        });
                      });
                      let f = p;
                      const g = this.commonService.getUserCredentials(),
                        w = {
                          orgs_id: g.orgId,
                          users_id: g.userId,
                          roles_id: g.roleId,
                          resourceId: f?._id,
                          fields: {},
                        };
                      w.fields[h.key] = 1;
                      let m = `[${f?.parameters?.map((v) => `'${v}'`).join(",")}]`,
                        I = `[${f?.resourceId.map((v) => `'${v}'`).join(",")}]`;
                      (w.fields.query = `parameters in ${m} and timeRange eq ${f?.timeRange} and resourceId in ${I} and source eq '${f?.source}' and mathOperation eq '${f?.mathOperation}'`),
                        this.backendService.readWidget(w).subscribe((v) => {
                          let V = f.options;
                          (V.series.data = v.body.result.data[h.key]),
                            (0, n.DG)(i.view.body, h.key, V),
                            this.commonService.setWidgetDataListener(o._id);
                        });
                    }
                  });
                });
              }
              widgetReadInCommon(e) {
                this.widgetCardFieldsInCommon.forEach((o) => {
                  let i = this.widgetsViewMapPerCardInCommon[o._id];
                  const [t, s, a, d, l] = (0, n.BT)(i?.view, {}, []);
                  let r = Object.keys(t);
                  this.widgetFieldsInCommon.forEach((h) => {
                    if (r.includes(h.key)) {
                      console.log("This is the viewMap");
                      let c = o.value,
                        p = [];
                      this.canvasKeysInCommon.forEach((v) => {
                        p = e[v].filter((V) => V._id == c);
                      });
                      let f = p[0];
                      const g = this.commonService.getUserCredentials(),
                        w = {
                          orgs_id: g.orgId,
                          users_id: g.userId,
                          roles_id: g.roleId,
                          resourceId: f?._id,
                          fields: {},
                        };
                      w.fields[h.key] = 1;
                      let m = `[${f?.parameters?.map((v) => `'${v}'`).join(",")}]`,
                        I = `[${f?.resourceId.map((v) => `'${v}'`).join(",")}]`;
                      (w.fields.query = `parameters in ${m} and timeRange eq ${f?.timeRange} and resourceId in ${I} and source eq '${f?.source}' and mathOperation eq '${f?.mathOperation}'`),
                        this.backendService.readWidget(w).subscribe((v) => {
                          let V = f.options;
                          (V.series.data = v.body.result.data[h.key]),
                            (0, n.DG)(i.view.body, h.key, V),
                            this.commonService.setWidgetDataListener(o._id);
                        });
                    }
                  });
                });
              }
              getCanvasChilds(e, o) {
                if (void 0 !== e)
                  for (let i in e) {
                    if (
                      e[i].key == o &&
                      !(0, n.p)(e[i].childs) &&
                      void 0 !== e[i].childs
                    )
                      return e[i].childs;
                    if (!(0, n.p)(e[i].childs) && void 0 !== e[i].childs) {
                      let t = this.getCanvasChilds(e[i].childs, o);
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
                const e = (0, n.qp)(this.gridsterPolicy.body, "1240", 26, []),
                  o = this.isMagicModeEnabled;
                e.forEach((i) => {
                  const t = (0, n.XK)(
                      i[1240].childs,
                      M.Fv,
                      "1240",
                      o,
                      this.commonService,
                    ),
                    s = Math.max(t.maxHeight[0], t.maxHeight[1]);
                  i[1240].layout.rows = Math.ceil(1.5 * s) + 5;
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
                          const t =
                            this.commonService.getselectElementForAddResource();
                          this.genericGridsterPolicy.header[i] &&
                            (this.genericGridsterPolicy.header[i].fValue =
                              `Add ${t?.name}`),
                            this.genericGridsterPolicy.header[i][1240] &&
                              (this.genericGridsterPolicy.header[
                                i
                              ][1240].fValue = `Add ${t?.name}`);
                        }
                        this.nameField = this.genericGridsterPolicy.header[i];
                      } else
                        this.genericGridsterPolicy.header[i] &&
                          "fetch" ===
                            this.genericGridsterPolicy.header[i].key &&
                          ("addRecord" === this.resourceId ||
                            "addResource" === this.resourceId) &&
                          this.genericGridsterPolicy.header[i][1240] &&
                          (this.genericGridsterPolicy.header[
                            i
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
                const e = (0, n.qp)(
                    this.genericGridsterPolicy.body,
                    "1240",
                    26,
                    [],
                  ),
                  o = this.isMagicModeEnabled;
                e.forEach((i) => {
                  const t = (0, n.XK)(
                      i[1240].childs,
                      M.Fv,
                      "1240",
                      o,
                      this.commonService,
                    ),
                    s = Math.max(t.maxHeight[0], t.maxHeight[1]);
                  (i[1240].layout.rows = Math.ceil(1.5 * s) + 3),
                    (this.genericContainerHeight = 1.5 * s * 16 + 48);
                });
              }
              addRecord(e) {
                if ("addRecord" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  const t = (0, n.zx)(i.oldValue, i.newValue, !1);
                  let s = Object.keys(t),
                    a = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      s,
                    );
                  s.length > 0 &&
                    (a = a.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, s),
                    ));
                  let d = M.an;
                  const l = Object.keys(t);
                  for (let r of l) {
                    const h = a.find((c) => c[r]);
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
                        (c) => {
                          let p = (0, n.wI)(c.data);
                          if (p.success) {
                            let f = !1;
                            if (
                              (c.data.forEach((g) => {
                                M.UP.includes(g.status) ||
                                  ((f = !0),
                                  this.snackBar.openFromComponent(
                                    b.B,
                                    (0, n.Wq)([], g.message, "write"),
                                  ));
                              }),
                              !f)
                            ) {
                              this.commonService.resetGlobalFormValue();
                              const g =
                                this.activatedRoute.snapshot.queryParams;
                              let w = this.commonService.getDeveloperMode();
                              this.snackBar.openFromComponent(
                                b.B,
                                (0, n.Wq)(c.data, c.message),
                              ),
                                this.route.navigate(["/list"], {
                                  queryParams: {
                                    collection: g.collection,
                                    collectionId: g.collectionId,
                                    tabId: g.tabId,
                                    developer: w,
                                  },
                                });
                            }
                          } else
                            this.snackBar.openFromComponent(
                              b.B,
                              (0, n.Wq)(
                                [],
                                c.data[p.failedIndex || 0].message,
                                "write",
                              ),
                            );
                        },
                        (c) => {
                          this.snackBar.openFromComponent(
                            b.B,
                            (0, n.Wq)([], c.error.message),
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
                  let s = Object.keys(t),
                    a = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      s,
                    );
                  s.length > 0 &&
                    (a = a.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, s),
                    ));
                  let d = M.an;
                  const l = Object.keys(t);
                  for (let r of l) {
                    const h = a.find((c) => c[r]);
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
                      c = {
                        orgs_id: h.orgId,
                        users_id: h.userId,
                        roles_id: h.roleId,
                        data: [t],
                        collection: this.collection,
                        viewMapId: [this.genericViewMapId],
                        action: 1,
                        typeId: this.resourceType,
                      };
                    this.viewMapId && c.viewMapId.push(this.viewMapId),
                      Object.keys(t).length > 0 &&
                        (console.log("updated data in global save", c),
                        (this.isBodyLoading = !0),
                        this.bodyContainer &&
                          ((this.gridInits = 0),
                          (this.bodyContainer.nativeElement.style.display =
                            "none")),
                        null == this.timeOutId &&
                          this.loaderFallBackCondition(),
                        this.backendService.write(c).subscribe(
                          (p) => {
                            let f = (0, n.wI)(p.data);
                            if (f.success) {
                              let g = !1,
                                w = this.commonService.getDeveloperMode();
                              if (
                                (p.data.forEach((m) => {
                                  M.UP.includes(m.status) ||
                                    ((g = !0),
                                    this.snackBar.openFromComponent(
                                      b.B,
                                      (0, n.Wq)([], m.message, "write"),
                                    ));
                                }),
                                g)
                              )
                                this.snackBar.openFromComponent(
                                  b.B,
                                  (0, n.Wq)([], p.data[0].message, "write"),
                                );
                              else {
                                this.snackBar.openFromComponent(
                                  b.B,
                                  (0, n.Wq)(p.data, p.message),
                                );
                                const m =
                                  this.activatedRoute.snapshot.queryParams;
                                if (
                                  (this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: m.collection,
                                      collectionId: m.collectionId,
                                      tabId: m.tabId,
                                      developer: w,
                                    },
                                  }),
                                  !g)
                                ) {
                                  const I =
                                    this.activatedRoute.snapshot.queryParams;
                                  this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: I.collection,
                                      collectionId: I.collectionId,
                                      tabId: I.tabId,
                                      developer: w,
                                    },
                                  });
                                }
                              }
                            } else
                              this.snackBar.openFromComponent(
                                b.B,
                                (0, n.Wq)(
                                  [],
                                  p.data[f.failedIndex || 0].message,
                                  "write",
                                ),
                              );
                          },
                          (p) => {
                            console.log("!! error from updateAPI"),
                              this.snackBar.openFromComponent(
                                b.B,
                                (0, n.Wq)([], p.error.message),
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
                  let o,
                    i,
                    t = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let a = (0, n.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== a && (o = a);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let a = (0, n.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== a && (i = a);
                  }
                  if (void 0 !== o && null == i) {
                    let a = [];
                    Object.keys(o.childs).forEach((l) => {
                      a.push(o.childs[l][1240].layout);
                    }),
                      (t = {
                        widgets: structuredClone(Object.values(o.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: o.key,
                          viewMapId: this.entireCommonViewMap._id,
                          viewMap: this.entireCommonViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: a,
                      });
                  } else if (null == o && void 0 !== i) {
                    let a = [];
                    Object.keys(i.childs).forEach((l) => {
                      a.push(i.childs[l][1240].layout);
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
                const o = this.commonService.getGlobalFormValue(),
                  i = (0, n.zx)(o.oldValue, o.newValue);
                console.log("Global Submit has been called");
                let t = Object.keys(i),
                  s = this.findMatchingFields(
                    this.genericGridsterPolicy.body,
                    t,
                  );
                t.length > 0 &&
                  (s = s.concat(
                    this.findMatchingFields(this.gridsterPolicy.body, t),
                  ));
                let a = M.MR;
                if (!this.isMagicModeEnabled) {
                  const l = Object.keys(i);
                  for (let r of l) {
                    const h = s.find((c) => c[r]);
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
                      : (0, n.cg)(o.oldValue, o.newValue)),
                  a === M.MR)
                ) {
                  const l = this.commonService.getUserCredentials();
                  i._id = this.resourceId;
                  let r = {
                    orgs_id: l.orgId,
                    users_id: l.userId,
                    roles_id: l.roleId,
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
                        let c = (0, n.wI)(h.data);
                        if (c.success) {
                          const p = (0, n.nO)(h.data[0].data);
                          (this.data = { ...this.data, ...p }),
                            (this.genericdata = { ...this.genericdata, ...p }),
                            this.viewMap && this.makePolicy(),
                            this.makeGenericPolicy(),
                            this.commonService.resetGlobalFormValue(),
                            this.snackBar.openFromComponent(
                              b.B,
                              (0, n.Wq)(h.data, h.message),
                            );
                        } else
                          this.snackBar.openFromComponent(
                            b.B,
                            (0, n.Wq)([], h.data[c.failedIndex || 0].message),
                          );
                      },
                      (h) => {
                        console.log("!! error from updateAPI"),
                          (this.isBodyLoading = !1),
                          this.bodyContainer &&
                            (this.bodyContainer.nativeElement.style.display =
                              "block"),
                          this.snackBar.openFromComponent(
                            b.B,
                            (0, n.Wq)([], ""),
                          );
                      },
                    );
                }
              }
              findMatchingFields(e, o) {
                let i = [];
                for (const t in e) {
                  const s = e[t];
                  let a;
                  if (
                    (s.key &&
                      ((a = o.indexOf(s.key)),
                      -1 !== a && (i.push({ [s.key]: s }), o.splice(a, 1))),
                    s.childs)
                  ) {
                    const d = this.findMatchingFields(s.childs, o);
                    i = i.concat(d);
                  }
                  if (0 === o.length) break;
                }
                return i;
              }
              deleteWidgetField(e) {
                const o = this.commonService.getUserCredentials(),
                  i = {
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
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
                const o = this.commonService.getUserCredentials();
                this.backendService
                  .delete({
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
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
                  o = !1;
                if (e.fieldviews_id) {
                  let t = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireCommonViewMap.view.body,
                      e.fieldviews_id,
                    ),
                    s = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireTypeViewMap.view.body,
                      e.fieldviews_id,
                    );
                  if (
                    (t && !s
                      ? ((o = (0, n.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireCommonViewMap))
                      : !t &&
                        s &&
                        ((o = (0, n.QM)(
                          this.entireTypeViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireTypeViewMap)),
                    o)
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
                            ? this.updateResource(e, i, t, s)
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
              updateResource(e, o, i, t) {
                let d,
                  s = [],
                  a = [];
                i && !t
                  ? ((a = structuredClone(this.widgetCardFieldsInCommon)),
                    (d = this.widgetDataPerCanvasKeyInCommon))
                  : !i &&
                    t &&
                    ((a = structuredClone(this.widgetCardFieldsInType)),
                    (d = this.widgetDataPerCanvasKeyInType));
                let l = {};
                void 0 !== d[e.canvasId] &&
                  d[e.canvasId].forEach((c) => {
                    c._id !== e.resourceId && s.push(c._id);
                  }),
                  (l._id = this.resourceId),
                  (l[e.canvasId] = s);
                const r = this.commonService.getUserCredentials(),
                  h = {
                    orgs_id: r.orgId,
                    users_id: r.userId,
                    roles_id: r.roleId,
                    data: [l],
                    collection: this.collection,
                    viewMapId: o._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (h.typeId = this.viewMapType),
                  this.backendService.updateAPI(h).subscribe(
                    (c) => {
                      let p = (0, n.wI)(c.data);
                      p.success ||
                        this.snackBar.openFromComponent(
                          b.B,
                          (0, n.Wq)([], c.data[p.failedIndex || 0].message),
                        );
                    },
                    (c) => {},
                  );
              }
              checkIfFieldViewIsPresentInViewMap(e, o) {
                for (let i in e)
                  if (
                    e.hasOwnProperty(i) &&
                    (e[i].fieldviews_id === o ||
                      (e[i].childs &&
                        this.checkIfFieldViewIsPresentInViewMap(
                          e[i].childs,
                          o,
                        )))
                  )
                    return !0;
                return !1;
              }
              getTabData(e, o, i, t, s, a) {
                console.log(
                  "$getting generic view map",
                  s,
                  structuredClone(a),
                  t,
                );
                let d = (0, n.ZN)(o, "", [], e, "", "", "");
                const l = this.commonService.getUserCredentials(),
                  r = (0, n.p)(a?.readSource) ? 0 : a?.readSource;
                if (Object.keys(d).length > 1) {
                  const h = {
                    orgs_id: l.orgId,
                    users_id: l.userId,
                    roles_id: l.roleId,
                    fields: { ...d, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: i.filter((c) => null != c),
                    conditionSource: `getSource eq ${r}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(h).subscribe(
                    (c) => {
                      if (
                        (s
                          ? (this.genericFields.concat(c.result.fields),
                            this.genericFieldViews.concat(c.result.fieldView),
                            (this.genericdata = {
                              ...this.genericdata,
                              ...c.result.data,
                            }),
                            this.commonService.setViewInformation(
                              this.genericFields,
                              this.genericFieldViews,
                              this.genericdata,
                              !0,
                            ))
                          : (this.fields.concat(c.result.fields),
                            this.fieldViews.concat(c.result.fieldView),
                            (this.data = { ...this.data, ...c.result.data }),
                            this.commonService.setViewInformation(
                              this.fields,
                              this.fieldViews,
                              this.data,
                              !1,
                            )),
                        s)
                      ) {
                        (0, n.BD)(
                          this.genericGridsterPolicy.body[
                            t.tabContainerId
                          ][1240].childs[t.tabKey].childs,
                          c.result.fields,
                          c.result.fieldView,
                          this.genericdata,
                          0,
                          0,
                          0,
                          this.commonService,
                        );
                        const p = (0, n.qp)(
                            this.genericGridsterPolicy.body[
                              t.tabContainerId
                            ][1240].childs[t.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          f = this.commonService.getMagicMode();
                        p.forEach((g) => {
                          const w = (0, n.XK)(
                              g[1240].childs,
                              M.Fv,
                              "1240",
                              f,
                              this.commonService,
                            ),
                            m = Math.max(w.maxHeight[0], w.maxHeight[1]);
                          g[1240].layout.rows = Math.ceil(1.5 * m) + 5;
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
                          c.result.fields,
                          c.result.fieldView,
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
                        const p = (0, n.qp)(
                            this.gridsterPolicy.body[t.tabContainerId][1240]
                              .childs[t.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          f = this.commonService.getMagicMode();
                        p.forEach((g) => {
                          const w = (0, n.XK)(
                              g[1240].childs,
                              M.Fv,
                              "1240",
                              f,
                              this.commonService,
                            ),
                            m = Math.max(w.maxHeight[0], w.maxHeight[1]);
                          g[1240].layout.rows = Math.ceil(1.5 * m) + 5;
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
                    (c) => {
                      console.log("!! error from read", c),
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
              utcToEpoch(e) {
                const o = new Date(e);
                return Math.floor(o.getTime() / 1e3);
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
                      (this.bodyContainer.nativeElement.style.display =
                        "block"));
                }, M.Fb);
              }
              setBreadCrumb(e, o, i, t) {
                const s = { name: e.name, url: o, params: i };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  console.log(
                    "Main component.ts common setBreadCrumb ",
                    this.breadcrumb,
                    " crumb ",
                    s,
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
                        s &&
                        a.params.collectionId != s.params.collectionId) ||
                      a.params.tabId != s.params.tabId ||
                      (d && "graphical" == d.url && s.url == a.url) ||
                      (s.url != a.url &&
                        s.params.collectionId == a.params.collectionId)) &&
                      (console.log(
                        "Detail component.ts common else inside if stasified",
                      ),
                      ((d && "graphical" == d.url && s.url == a.url) ||
                        (a.params.collectionId != s.params.collectionId &&
                          a.params.tabId != s.params.tabId)) &&
                        this.breadcrumb.pop(),
                      console.log(
                        "Detail component.ts common breadcrumb ",
                        this.breadcrumb,
                      ),
                      this.breadcrumb.push(s));
                }
                this.commonService.setBreadcrumb(this.breadcrumb, t);
              }
              showReport(e) {
                if (this.reportHtml) {
                  const o = new Blob([this.reportHtml], { type: "text/html" }),
                    i = URL.createObjectURL(o);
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
              static #e = (this.ɵfac = function (o) {
                return new (o || y)(
                  u.Y36(K.v),
                  u.Y36(B.v),
                  u.Y36(k.F0),
                  u.Y36(k.gz),
                  u.Y36(O.ux),
                  u.Y36(G.uw),
                  u.Y36(U.$),
                );
              });
              static #i = (this.ɵcmp = u.Xpm({
                type: y,
                selectors: [["app-detail-view"]],
                viewQuery: function (o, i) {
                  if ((1 & o && u.Gf(N, 5), 2 & o)) {
                    let t;
                    u.iGM((t = u.CRH())) && (i.bodyContainer = t.first);
                  }
                },
                decls: 8,
                vars: 5,
                consts: [
                  [1, "detailViewComponent"],
                  ["bodyContainer", ""],
                  [4, "ngIf"],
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
                template: function (o, i) {
                  1 & o &&
                    (u.TgZ(0, "div", 0, 1),
                    u.YNc(2, Y, 1, 0, "app-breadcrumb", 2),
                    u.YNc(3, z, 2, 1, "div", 3),
                    u.TgZ(4, "div", 4),
                    u.YNc(5, X, 1, 18, "app-ui-builder", 5),
                    u.YNc(6, Q, 1, 11, "app-ui-builder", 6),
                    u.qZA()(),
                    u.YNc(7, ee, 1, 0, "div", 7)),
                    2 & o &&
                      (u.xp6(2),
                      u.Q6J("ngIf", !i.isMagicModeEnabled),
                      u.xp6(1),
                      u.Q6J("ngIf", !i.isMagicModeEnabled),
                      u.xp6(2),
                      u.Q6J(
                        "ngIf",
                        i.isPolicyPresent(i.genericGridsterPolicy.body),
                      ),
                      u.xp6(1),
                      u.Q6J("ngIf", !i.noViewMapFound && i.collectionType),
                      u.xp6(1),
                      u.Q6J("ngIf", i.isBodyLoading));
                },
                dependencies: [T.O5, T.PC, $.q, j.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:none}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:3}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}',
                ],
              }));
            }
            return y;
          })(),
        },
      ];
      let te = (() => {
        class y {
          static #e = (this.ɵfac = function (o) {
            return new (o || y)();
          });
          static #i = (this.ɵmod = u.oAB({ type: y }));
          static #t = (this.ɵinj = u.cJS({
            imports: [k.Bz.forChild(ie), k.Bz],
          }));
        }
        return y;
      })();
      var se = C(7375),
        oe = C(5181);
      let re = (() => {
        class y {
          static #e = (this.ɵfac = function (o) {
            return new (o || y)();
          });
          static #i = (this.ɵmod = u.oAB({ type: y }));
          static #t = (this.ɵinj = u.cJS({
            imports: [T.ez, te, oe.h, se.MainModule],
          }));
        }
        return y;
      })();
    },
  },
]);
