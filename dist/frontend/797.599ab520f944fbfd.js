"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [797],
  {
    5797: (he, $, I) => {
      I.r($), I.d($, { DetailViewModule: () => ce });
      var E = I(1896);
      function G(C, S, e, l, s, r, i) {
        try {
          var t = C[r](i),
            a = t.value;
        } catch (d) {
          return void e(d);
        }
        t.done ? S(a) : Promise.resolve(a).then(l, s);
      }
      var A = I(2181),
        K = I(8937),
        M = I(5500),
        w = I(6970),
        n = I(2426),
        m = I(5879),
        B = I(7700),
        O = I(4658),
        R = I(7462),
        H = I(2939),
        L = I(617),
        N = I(9206),
        U = I(9336);
      let W = (() => {
        class C {
          constructor(e, l, s, r, i) {
            (this.dialogRef = e),
              (this.commonService = l),
              (this.backendService = s),
              (this.router = r),
              (this.snackBar = i),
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
            let l = this.checkPasswordRegex();
            if (
              (console.log("Update clicked", this.newPasswordElement.fValue, l),
              l)
            ) {
              if (
                l &&
                this.currentPasswordElement.fValue ==
                  this.newPasswordElement.fValue
              )
                this.snackBar.openFromComponent(
                  M.B,
                  (0, n.Wq)(
                    [],
                    "Please enter password that is not matching with the current password",
                  ),
                );
              else if (l && "" != this.currentPasswordElement.fValue) {
                const s = this.commonService.getUserCredentials(),
                  r = {
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                    oldPass: this.currentPasswordElement.fValue,
                    newPass: this.newPasswordElement.fValue,
                  };
                console.log("api input", r),
                  this.backendService.changePassword(r).subscribe(
                    (i) => {
                      console.log("resultsuccess", i),
                        this.snackBar.openFromComponent(
                          M.B,
                          (0, n.Wq)(
                            i.data || [{ isSuccess: !0 }],
                            i.body.message,
                            "changePassword",
                          ),
                        ),
                        this.dialogRef.close(),
                        localStorage.clear(),
                        sessionStorage.clear(),
                        this.router.navigate(["/login"]);
                    },
                    (i) => {
                      console.log("error", i),
                        this.snackBar.openFromComponent(
                          M.B,
                          (0, n.Wq)([], i.error.message, "changePassword"),
                        );
                    },
                  );
              } else if ("" == this.currentPasswordElement.fValue)
                return void this.snackBar.openFromComponent(
                  M.B,
                  (0, n.Wq)([], "Current Password field is mandatory."),
                );
            } else
              this.snackBar.openFromComponent(M.B, {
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
            const l = { email: e.emailId, type: "forgot" };
            this.backendService.sendLink(l).subscribe(
              (s) => {
                this.commonService.setAuthDetail(l),
                  this.snackBar.openFromComponent(
                    M.B,
                    (0, n.Wq)(
                      s.data || [{ isSuccess: !0 }],
                      s.body.message,
                      "mail",
                    ),
                  ),
                  this.dialogRef.close(),
                  this.router.navigateByUrl("/verifyMail");
              },
              (s) => {
                this.snackBar.openFromComponent(
                  M.B,
                  (0, n.Wq)([], s.error.message, "mail"),
                );
              },
            );
          }
          close() {
            this.dialogRef.close();
          }
          static #e = (this.ɵfac = function (l) {
            return new (l || C)(
              m.Y36(B.so),
              m.Y36(O.v),
              m.Y36(R.v),
              m.Y36(E.F0),
              m.Y36(H.ux),
            );
          });
          static #i = (this.ɵcmp = m.Xpm({
            type: C,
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
            template: function (l, s) {
              1 & l &&
                (m.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                m._uU(3, "Change Password "),
                m.qZA(),
                m.TgZ(4, "mat-icon", 3),
                m.NdJ("click", function () {
                  return s.close();
                }),
                m.qZA()(),
                m.TgZ(5, "div", 4)(6, "div", 5)(7, "div", 6),
                m._UZ(8, "app-textbox", 7),
                m.qZA(),
                m.TgZ(9, "div", 8),
                m._UZ(10, "app-textbox", 7),
                m.qZA()()(),
                m.TgZ(11, "div", 9)(12, "app-button", 10),
                m.NdJ("click", function () {
                  return s.forgotClicked();
                }),
                m.qZA(),
                m.TgZ(13, "app-button", 10),
                m.NdJ("click", function (i) {
                  return s.updateClicked(i);
                }),
                m.qZA()()()),
                2 & l &&
                  (m.xp6(8),
                  m.Q6J("element", s.currentPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  m.xp6(2),
                  m.Q6J("element", s.newPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  m.xp6(2),
                  m.Q6J("element", s.forgotPassBtn),
                  m.xp6(1),
                  m.Q6J("element", s.updateBtn));
            },
            dependencies: [L.Hw, N.r, U.X],
            styles: [
              ".changePasswordModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;position:absolute;top:0;right:0;left:0}.wholeModal[_ngcontent-%COMP%]{height:100%;width:100%;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529;font-size:12px}.changePassModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;padding:0 24px;bottom:0;position:absolute;right:0;left:0}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.changePasswordModalBody[_ngcontent-%COMP%]{min-height:58%;max-height:68%;display:flex;align-items:center;justify-content:center;position:absolute;inset:40px 0}.textboxContainerDiv[_ngcontent-%COMP%]{display:flex;height:70%;flex-direction:column;width:90%;justify-content:space-evenly}",
            ],
          }));
        }
        return C;
      })();
      var T = I(1960),
        j = I(5617),
        x = I(6814),
        z = I(7767),
        Y = I(796),
        Z = I(5013);
      const J = ["bodyContainer"];
      function X(C, S) {
        1 & C && m._UZ(0, "app-breadcrumb");
      }
      function Q(C, S) {
        if ((1 & C && m._UZ(0, "app-ui-builder", 11), 2 & C)) {
          const e = m.oxw(2);
          m.Q6J("bgColor", "#fff")(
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
      function ee(C, S) {
        if (
          (1 & C &&
            (m.TgZ(0, "div", 9),
            m.YNc(1, Q, 1, 8, "app-ui-builder", 10),
            m.qZA()),
          2 & C)
        ) {
          const e = m.oxw();
          m.xp6(1), m.Q6J("ngIf", e.genericGridsterPolicy.header);
        }
      }
      function ie(C, S) {
        if (
          (1 & C &&
            (m.TgZ(0, "div", 12), m._UZ(1, "app-preview-window", 13), m.qZA()),
          2 & C)
        ) {
          const e = m.oxw();
          m.xp6(1), m.Q6J("widgetTypeId", e.viewMapType);
        }
      }
      const te = function (C, S, e, l) {
        return {
          height: C,
          display: "block",
          "box-shadow": S,
          position: e,
          "z-index": l,
        };
      };
      function se(C, S) {
        if ((1 & C && m._UZ(0, "app-ui-builder", 14), 2 & C)) {
          const e = m.oxw();
          m.Q6J(
            "ngStyle",
            m.l5B(
              13,
              te,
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
      function oe(C, S) {
        if ((1 & C && m._UZ(0, "app-ui-builder", 15), 2 & C)) {
          const e = m.oxw();
          m.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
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
      function ae(C, S) {
        1 & C && m._UZ(0, "div", 16);
      }
      const re = [
        {
          path: "",
          component: (() => {
            class C {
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
                    .pipe((0, A.h)((e) => 0 == e || "object" == typeof e))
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
                        const l = this.commonService.getViewMapMode();
                        this.viewMapTypes.length > 0 && !l
                          ? (this.getViewMap(this.viewMapTypes[0]._id, !0, !1),
                            void 0 !== this.viewMapTypes[1] &&
                              this.getViewMap(this.viewMapTypes[1]._id, !1, !1))
                          : l &&
                            (console.log("$viewMapModeEnabled"),
                            this.getViewMap(
                              this.typeId,
                              "00000000" == this.typeId,
                            ));
                      } else if (e.tabKey && e.viewMapId && e.tabContainerId) {
                        let l = {},
                          s = !1;
                        this.entireTypeViewMap &&
                        this.entireTypeViewMap._id == e.viewMapId
                          ? (l = structuredClone(this.entireTypeViewMap))
                          : this.entireCommonViewMap &&
                            this.entireCommonViewMap._id == e.viewMapId &&
                            ((l = structuredClone(this.entireCommonViewMap)),
                            (s = !0));
                        let r = l.view.body[e.tabContainerId].childs;
                        if (r) {
                          let i = r[e.tabKey]?.childs;
                          if (i) {
                            let t = {},
                              a = [];
                            (0, n.t0)(i, t, a, "", [], []),
                              this.getTabData("", t, a, e, s);
                          }
                        }
                      }
                    })),
                  (this.gridInitSubscription = this.commonService
                    .getGridInitialized()
                    .pipe((0, A.h)((e) => null != e && e.includes("container")))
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
                          let l = Object.keys(
                              this.entireCommonViewMap?.view?.body,
                            ).length,
                            s = 0;
                          this.entireTypeViewMap &&
                            (s = Object.keys(
                              this.entireTypeViewMap?.view?.body,
                            ).length),
                            l + s == this.numberOfGridsForLoaderInit &&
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
                  (this.hardcodeAffectedSubscription = this.commonService
                    .getHardCodeAffected()
                    .subscribe((e) => {
                      if (null == e?.type)
                        switch (this.genericdata.uniquecode) {
                          case "UT_METE4043":
                            e.type = "meterlog";
                            break;
                          case "UT_MATR3483":
                            e.type = "matrix";
                            break;
                          case "UT_GAUG3620":
                            e.type = "gaugeWidget";
                            break;
                          case "UT_LINE9007":
                            e.type = "lineWidget";
                            break;
                          case "UT_PIE 2861":
                            e.type = "pieWidget";
                            break;
                          case "UT_CARD2392":
                            e.type = "cardWidget";
                            break;
                          default:
                            e.type = void 0;
                        }
                      ("load" == e.action ? setTimeout : (s) => s())(() => {
                        if ("valuechange" != e.type) {
                          let s = function (i, t, a = 2) {
                            if (i.hasOwnProperty(t)) return [i[t], !0];
                            if (a > 0)
                              for (const d in i)
                                if ("object" == typeof i[d] && null !== i[d]) {
                                  const [o, c] = s(i[d], t, a - 1);
                                  if (c) return [o, !0];
                                }
                            return [void 0, !1];
                          };
                          if (
                            (console.log(
                              "affected triggered hardcode",
                              structuredClone(e),
                              /^src\d+$/.test(e.changed),
                              w.H4.includes(e.type),
                            ),
                            "reprtResSrc" == e.changed && "meterlog" == e.type)
                          ) {
                            let i = (0, n.ln)(
                                this.genericGridsterPolicy.body,
                                "dtType",
                              ),
                              t = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "filters",
                              ),
                              a = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "paramVal",
                              ),
                              d = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "fieldVal",
                              ),
                              o = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "datatype",
                              );
                            if ("change" == e.action) {
                              (i[1240].fValue = []),
                                (i.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "dtType",
                                }),
                                (this.data.dtType = []),
                                (t[1240].fValue = ""),
                                (t.fValue = ""),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  key: "filters",
                                }),
                                (this.data.filters = ""),
                                (a[1240].fValue = []),
                                (a.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "paramVal",
                                }),
                                (this.data.paramVal = []),
                                (d[1240].fValue = []),
                                (d.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "fieldVal",
                                }),
                                (this.data.fieldVal = []);
                              let c =
                                this.commonService.getGlobalFormValue().newValue
                                  .commonfilters || {};
                              (c.dtType = []),
                                this.commonService.setGlobalFormNewValue(
                                  "commonfilters",
                                  c,
                                ),
                                (c =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.reportfilters23 || {}),
                                (c.filters = ""),
                                this.commonService.setGlobalFormNewValue(
                                  "reportfilters23",
                                  c,
                                ),
                                (c =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.column || {}),
                                (c.paramVal = []),
                                (c.fieldVal = []),
                                this.commonService.setGlobalFormNewValue(
                                  "column",
                                  c,
                                );
                            }
                            if (
                              (console.log(
                                "THIS IS FIELD FILTERS",
                                structuredClone(t),
                              ),
                              e.value)
                            ) {
                              (i.edit.isEditable = !0),
                                (t.edit.isEditable = !0),
                                (d.edit.isEditable = !0);
                              let c = this.commonService
                                .getNavbarFieldsData()
                                .find((h) => h._id == e.value);
                              if (c) {
                                console.log(
                                  "$HARDCODE AFFECTED matching type12",
                                  c,
                                );
                                let h = [],
                                  f = this.commonService.getGlobalFormValue(),
                                  u = f.newValue.commonfilters.dtType,
                                  g = f.oldValue.commonfilters.dtType;
                                if (
                                  f.newValue.commonfilters?.hasOwnProperty(
                                    "dtType",
                                  )
                                )
                                  (h = u), h.length > 0 && h.push("00000000");
                                else if (g) {
                                  g.length > 0 && (h = ["00000000"]);
                                  for (let p of g)
                                    p._id
                                      ? h.push(p._id)
                                      : "object" != typeof p && h.push(p);
                                }
                                if (c.dbConfig?.collectionType) {
                                  (i.edit.isEditable = !0),
                                    (t.edit.isEditable = !0),
                                    (i.relation.source =
                                      c.key?.slice(0, -1) + "types");
                                  let p = [c.key];
                                  for (let b of h) p.push(b + "_pd");
                                  h.length > 0
                                    ? ((t.relation.expr = `typeId in [${h.map((b) => `'${b?._id || b?.key || b}'`)}] and dbConfig.source in [${p.filter((b) => "" !== b).map((b) => `'${b}'`)}] and key nin ['check','name','_id']`),
                                      (d.relation.expr = `typeId in [${h.map((b) => `'${b?._id || b?.key || b}'`)}] and dbConfig.source eq '${c.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`))
                                    : ((t.relation.expr = `dbConfig.source in [${p.filter((b) => "" !== b).map((b) => `'${b}'`)}] and key nin ['check','name','_id']`),
                                      (d.relation.expr = `dbConfig.source eq '${c.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`)),
                                    console.log(
                                      "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                    );
                                } else if (
                                  null != c.relation &&
                                  c.relation.source
                                ) {
                                  let p = this.commonService
                                    .getNavbarFieldsData()
                                    .find((b) => b.key == c?.relation?.source);
                                  if (
                                    (console.log(
                                      "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                      p,
                                    ),
                                    p && p.dbConfig?.collectionType)
                                  ) {
                                    (i.edit.isEditable = !0),
                                      (t.edit.isEditable = !0),
                                      (i.relation.source =
                                        p.key?.slice(0, -1) + "types");
                                    let b = [c.key];
                                    for (let y of h) b.push(y + "_pd");
                                    h.length > 0
                                      ? ((t.relation.expr = `typeId in [${h.map((y) => `'${y?._id || y?.key || y}'`)}] and dbConfig.source in [${b.filter((y) => "" !== y).map((y) => `'${y}'`)}] and key nin ['check','name','_id']`),
                                        (d.relation.expr = `typeId in [${h.map((y) => `'${y?._id || y?.key || y}'`)}] and dbConfig.source eq '${c.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`))
                                      : ((t.relation.expr = `dbConfig.source in [${b.filter((y) => "" !== y).map((y) => `'${y}'`)}] and key nin ['check','name','_id']`),
                                        (d.relation.expr = `dbConfig.source eq '${c.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`));
                                  } else
                                    (i.edit.isEditable = !1),
                                      (i.relation.source = "fields"),
                                      (t.relation.expr = `dbConfig.source eq '${c.key}' and key nin ['check','name','_id']`),
                                      (d.relation.expr = `dbConfig.source eq '${c.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                } else
                                  (i.edit.isEditable = !1),
                                    (i.relation.source = "fields"),
                                    (t.relation.expr = `dbConfig.source eq '${c.key}' and key nin ['check','name','_id']`);
                                c && "devices" == c.key
                                  ? ((a.edit.isEditable = !0),
                                    (o.edit.isEditable = !0))
                                  : ((a.edit.isEditable = !1),
                                    (o.edit.isEditable = !1));
                              }
                            } else
                              (i.edit.isEditable = !1),
                                (t.edit.isEditable = !1),
                                (a.edit.isEditable = !1),
                                (d.edit.isEditable = !1),
                                (o.edit.isEditable = !1),
                                (i.relation.source = "fields");
                          }
                          if ("dtType" == e.changed && "meterlog" == e.type) {
                            let i = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "filters",
                              ),
                              t = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "fieldVal",
                              );
                            if ("change" == e.action) {
                              (i[1240].fValue = ""),
                                (i.fValue = ""),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  key: "filters",
                                }),
                                (this.data.filters = []),
                                (t[1240].fValue = []),
                                (t.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "fieldVal",
                                }),
                                (this.data.fieldVal = []);
                              let u =
                                this.commonService.getGlobalFormValue().newValue
                                  .reportfilters23 || {};
                              (u.filters = ""),
                                this.commonService.setGlobalFormNewValue(
                                  "reportfilters23",
                                  u,
                                ),
                                (u =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.column || {}),
                                (u.fieldVal = []),
                                this.commonService.setGlobalFormNewValue(
                                  "column",
                                  u,
                                );
                            }
                            let a = "",
                              d = "",
                              o = this.commonService.getGlobalFormValue(),
                              c = o.newValue.commonfilters.reprtResSrc,
                              h = o.oldValue.commonfilters.reprtResSrc;
                            d = o.newValue.commonfilters?.hasOwnProperty(
                              "reprtResSrc",
                            )
                              ? c
                              : h;
                            let f = this.commonService
                              .getNavbarFieldsData()
                              .find((u) => u._id == d);
                            if (
                              (f && (a = f.key),
                              e.value && Array.isArray(e.value))
                            ) {
                              let u = structuredClone(e.value);
                              u.length > 0 && u.push("00000000");
                              let g = [a];
                              if ("devices" == a)
                                for (let p of u)
                                  g.push(
                                    "object" == typeof p
                                      ? p._id + "_pd"
                                      : p + "_pd",
                                  );
                              u.length > 0
                                ? ((i.relation.expr = `typeId in [${u.map((p) => `'${p?._id || p?.key || p}'`)}] and dbConfig.source in [${g.filter((p) => "" !== p).map((p) => `'${p}'`)}] and key nin ['check','name','_id']`),
                                  (t.relation.expr = `typeId in [${u.map((p) => `'${p?._id || p?.key || p}'`)}] and dbConfig.source eq '${a}' and key nin ['time','id'] and dbConfig.dbType eq 1`))
                                : ((i.relation.expr = `dbConfig.source in [${g.filter((p) => "" !== p).map((p) => `'${p}'`)}] and key nin ['check','name','_id']`),
                                  (t.relation.expr = `dbConfig.source eq '${a}' and key nin ['time','id'] and dbConfig.dbType eq 1`));
                            } else
                              (i.relation.expr = `dbConfig.source eq '${a}' and key nin ['check','name','_id']`),
                                (t.relation.expr = `dbConfig.source eq '${a}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                          }
                          if (
                            "reprtResSrc" == e.changed &&
                            "matrix" == e.type
                          ) {
                            let i = (0, n.ln)(
                                this.genericGridsterPolicy.body,
                                "dtType",
                              ),
                              t = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "filters",
                              ),
                              a = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "paramVal",
                              ),
                              d = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "fieldVal",
                              ),
                              o = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "rowValues",
                              ),
                              c = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "columnValues",
                              ),
                              h = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "operation",
                              );
                            if ("change" == e.action) {
                              (i[1240].fValue = []),
                                (i.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "dtType",
                                }),
                                (this.data.dtType = []),
                                (t[1240].fValue = ""),
                                (t.fValue = ""),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  key: "filters",
                                }),
                                (this.data.filters = ""),
                                (h[1240].fValue = ""),
                                (h.fValue = ""),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  key: "operation",
                                }),
                                (this.data.operation = ""),
                                (a[1240].fValue = []),
                                (a.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "paramVal",
                                }),
                                (this.data.paramVal = []),
                                (d[1240].fValue = []),
                                (d.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "fieldVal",
                                }),
                                (this.data.fieldVal = []),
                                (o[1240].fValue = []),
                                (o.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "rowValues",
                                }),
                                (this.data.rowValues = []),
                                (c[1240].fValue = []),
                                (c.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "columnValues",
                                }),
                                (this.data.columnValues = []);
                              let f =
                                this.commonService.getGlobalFormValue().newValue
                                  .commonfilters || {};
                              (f.dtType = []),
                                this.commonService.setGlobalFormNewValue(
                                  "commonfilters",
                                  f,
                                ),
                                (f =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.filtersform123 || {}),
                                (f.filters = ""),
                                (f.operation = ""),
                                this.commonService.setGlobalFormNewValue(
                                  "filtersform123",
                                  f,
                                ),
                                (f =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.columns123 || {}),
                                (f.columnValues = []),
                                this.commonService.setGlobalFormNewValue(
                                  "columns123",
                                  f,
                                ),
                                (f =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.rows123 || {}),
                                (f.rowValues = []),
                                this.commonService.setGlobalFormNewValue(
                                  "rows123",
                                  f,
                                ),
                                (f =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.values123 || {}),
                                (f.paramVal = []),
                                (f.fieldVal = []),
                                this.commonService.setGlobalFormNewValue(
                                  "values123",
                                  f,
                                );
                            }
                            if (e.value) {
                              i.edit.isEditable = !0;
                              let f = this.commonService
                                .getNavbarFieldsData()
                                .find((u) => u._id == e.value);
                              if (f) {
                                console.log(
                                  "$HARDCODE AFFECTED matching type12",
                                  f,
                                );
                                let u = [],
                                  g = this.commonService.getGlobalFormValue(),
                                  p = g.newValue.commonfilters.dtType,
                                  b = g.oldValue.commonfilters.dtType;
                                if (
                                  g.newValue.commonfilters?.hasOwnProperty(
                                    "dtType",
                                  )
                                )
                                  (u = p), u.length > 0 && u.push("00000000");
                                else if (b) {
                                  b.length > 0 && (u = ["00000000"]);
                                  for (let y of b)
                                    y._id
                                      ? u.push(y._id)
                                      : "object" != typeof y && u.push(y);
                                }
                                if (f.dbConfig?.collectionType) {
                                  (i.edit.isEditable = !0),
                                    (i.relation.source =
                                      f.key?.slice(0, -1) + "types");
                                  let y = [f.key];
                                  for (let v of u) y.push(v + "_pd");
                                  u.length > 0
                                    ? ((t.relation.expr = `typeId in [${u.map((v) => `'${v?._id || v?.key || v}'`)}] and dbConfig.source in [${y.filter((v) => "" !== v).map((v) => `'${v}'`)}] and key nin ['check','name','_id']`),
                                      (d.relation.expr = `typeId in [${u.map((v) => `'${v?._id || v?.key || v}'`)}] and dbConfig.source eq '${f.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`))
                                    : ((t.relation.expr = `dbConfig.source in [${y.filter((v) => "" !== v).map((v) => `'${v}'`)}] and key nin ['check','name','_id']`),
                                      (d.relation.expr = `dbConfig.source eq '${f.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`)),
                                    console.log(
                                      "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                    );
                                } else if (
                                  null != f.relation &&
                                  f.relation.source
                                ) {
                                  let y = this.commonService
                                    .getNavbarFieldsData()
                                    .find((v) => v.key == f?.relation?.source);
                                  if (
                                    (console.log(
                                      "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                      y,
                                    ),
                                    y && y.dbConfig?.collectionType)
                                  ) {
                                    (i.edit.isEditable = !0),
                                      (i.relation.source =
                                        y.key?.slice(0, -1) + "types");
                                    let v = [f.key];
                                    for (let V of u) v.push(V + "_pd");
                                    u.length > 0
                                      ? ((t.relation.expr = `typeId in [${u.map((V) => `'${V?._id || V?.key || V}'`)}] and dbConfig.source in [${v.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id']`),
                                        (d.relation.expr = `typeId in [${u.map((V) => `'${V?._id || V?.key || V}'`)}] and dbConfig.source eq '${f.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`))
                                      : ((t.relation.expr = `dbConfig.source in [${v.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id']`),
                                        (d.relation.expr = `dbConfig.source eq '${f.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`));
                                  } else
                                    (i.edit.isEditable = !1),
                                      (i.relation.source = "fields"),
                                      (t.relation.expr = `dbConfig.source eq '${f.key}' and key nin ['check','name','_id']`),
                                      (d.relation.expr = `dbConfig.source eq '${f.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                } else
                                  (i.edit.isEditable = !1),
                                    (i.relation.source = "fields"),
                                    (t.relation.expr = `dbConfig.source eq '${f.key}' and key nin ['check','name','_id']`);
                                (a.edit.isEditable = !(
                                  !f ||
                                  ("devices" != f.key &&
                                    "consumptions" != f.key)
                                )),
                                  (h.edit.isEditable = !(
                                    !f || "devices" != f.key
                                  )),
                                  f && "devices" == f.key
                                    ? u.length > 0
                                      ? ((o.relation.expr = `typeId in [${u.map((y) => `'${y?._id || y?.key || y}'`)}] and key nin ['name','time','id'] and dbConfig.dbType eq 1`),
                                        (c.relation.expr = `typeId in [${u.map((y) => `'${y?._id || y?.key || y}'`)}] and key nin ['name','time','id'] and dbConfig.dbType eq 1`))
                                      : ((o.relation.expr =
                                          "key nin ['name','time','id'] and dbConfig.dbType eq 1"),
                                        (c.relation.expr =
                                          "key nin ['name','time','id'] and dbConfig.dbType eq 1"))
                                    : ((c.relation.expr = `dbConfig.source eq '${f.key}'`),
                                      (o.relation.expr = `dbConfig.source eq '${f.key}'`));
                              }
                            } else
                              (i.edit.isEditable = !1),
                                (a.edit.isEditable = !1),
                                (i.relation.source = "fields");
                          }
                          if ("dtType" == e.changed && "matrix" == e.type) {
                            let i = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "filters",
                              ),
                              t = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "fieldVal",
                              ),
                              a = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "rowValues",
                              ),
                              d = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "columnValues",
                              );
                            if ("change" == e.action) {
                              (i[1240].fValue = ""),
                                (i.fValue = ""),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  key: "filters",
                                }),
                                (this.data.filters = ""),
                                (t[1240].fValue = []),
                                (t.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "fieldVal",
                                }),
                                (this.data.fieldVal = []),
                                (a[1240].fValue = []),
                                (a.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "rowValues",
                                }),
                                (this.data.rowValues = []),
                                (d[1240].fValue = []),
                                (d.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "columnValues",
                                }),
                                (this.data.columnValues = []);
                              let p =
                                this.commonService.getGlobalFormValue().newValue
                                  .filtersform123 || {};
                              (p.filters = ""),
                                this.commonService.setGlobalFormNewValue(
                                  "filtersform123",
                                  p,
                                ),
                                (p =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.columns123 || {}),
                                (p.columnValues = []),
                                this.commonService.setGlobalFormNewValue(
                                  "columns123",
                                  p,
                                ),
                                (p =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.rows123 || {}),
                                (p.rowValues = []),
                                this.commonService.setGlobalFormNewValue(
                                  "rows123",
                                  p,
                                ),
                                (p =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.values123 || {}),
                                (p.fieldVal = []),
                                this.commonService.setGlobalFormNewValue(
                                  "values123",
                                  p,
                                );
                            }
                            let o = "",
                              c = "",
                              h = this.commonService.getGlobalFormValue(),
                              f = h.newValue.commonfilters.reprtResSrc,
                              u = h.oldValue.commonfilters.reprtResSrc;
                            c = h.newValue.commonfilters.hasOwnProperty(
                              "reprtResSrc",
                            )
                              ? f
                              : u;
                            let g = this.commonService
                              .getNavbarFieldsData()
                              .find((p) => p._id == c);
                            if (
                              (g && (o = g.key),
                              e.value && Array.isArray(e.value))
                            ) {
                              let p = structuredClone(e.value);
                              p.length > 0 && p.push("00000000");
                              let b = [o];
                              if ("devices" == o)
                                for (let y of p)
                                  b.push(
                                    "object" == typeof y
                                      ? y._id + "_pd"
                                      : y + "_pd",
                                  );
                              p.length > 0
                                ? ((i.relation.expr = `typeId in [${p.map((y) => `'${y?._id || y?.key || y}'`)}] and dbConfig.source in [${b.filter((y) => "" !== y).map((y) => `'${y}'`)}] and key nin ['check','name','_id']`),
                                  (t.relation.expr = `typeId in [${p.map((y) => `'${y?._id || y?.key || y}'`)}] and dbConfig.source eq '${o}' and key nin ['time','id'] and dbConfig.dbType eq 1`))
                                : ((i.relation.expr = `dbConfig.source in [${b.filter((y) => "" !== y).map((y) => `'${y}'`)}] and key nin ['check','name','_id']`),
                                  (t.relation.expr = `dbConfig.source eq '${o}' and key nin ['time','id'] and dbConfig.dbType eq 1`)),
                                o && "devices" == o
                                  ? p.length > 0
                                    ? ((d.relation.expr = `typeId in [${p.map((y) => `'${y?._id || y?.key || y}'`)}] and key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12]`),
                                      (a.relation.expr = `typeId in [${p.map((y) => `'${y?._id || y?.key || y}'`)}] and key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12]`))
                                    : ((d.relation.expr =
                                        "key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12]"),
                                      (a.relation.expr =
                                        "key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12]"))
                                  : ((d.relation.expr = `dbConfig.source eq '${o}'`),
                                    (a.relation.expr = `dbConfig.source eq '${o}'`));
                            } else
                              (i.relation.expr = `dbConfig.source eq '${o}' and key nin ['check','name','_id']`),
                                (t.relation.expr = `dbConfig.source eq '${o}' and key nin ['time','id'] and dbConfig.dbType eq 1`),
                                o && "devices" == o
                                  ? ((a.relation.expr =
                                      "key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12]"),
                                    (d.relation.expr =
                                      "key nin ['time','id','name'] and dbConfig.dbType eq 1 and fType nin [12]"))
                                  : ((d.relation.expr = `dbConfig.source eq '${o}'`),
                                    (a.relation.expr = `dbConfig.source eq '${o}'`));
                          }
                          let r = w.sI[e.type];
                          if (
                            /^src\d+$/.test(e.changed) &&
                            w.H4.includes(e.type)
                          ) {
                            let i = parseInt(
                                (e.changed.match(/\d+$/) || [])[0],
                                10,
                              ),
                              t = [],
                              a = this.commonService.getGlobalFormValue(),
                              [d, o] = s(a.newValue, `srcTyp${i}`),
                              [c, h] = s(a.oldValue, `srcTyp${i}`);
                            if (o) t = d;
                            else if (c)
                              for (let u of c)
                                u._id
                                  ? t.push(u._id)
                                  : "object" != typeof u && t.push(u);
                            let f = w.sI[e.type];
                            if ("change" == e.action) {
                              const u = {
                                [`srcTyp${i}`]: { value: [] },
                                [`resExpr${i}`]: { value: "" },
                                [`resId${i}`]: { value: [] },
                                [`params${i}`]: { value: "" },
                                [`flds${i}`]: { value: "" },
                                [`isExpr${i}`]: { value: !1 },
                              };
                              Object.keys(u).forEach((k) => {
                                let D = (0, n.ln)(this.gridsterPolicy.body, k);
                                (D[1240].fValue = u[k].value),
                                  (D.fValue = u[k].value),
                                  (this.data[k] = u[k].value);
                                let _ =
                                  this.commonService.getGlobalFormValue()
                                    .newValue[`${f[i]}`] || {};
                                (_[k] = u[k].value),
                                  this.commonService.setGlobalFormNewValue(
                                    `${f[i]}`,
                                    _,
                                  ),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: u[k].value,
                                    key: k,
                                  });
                              });
                              let p = `resId${i}`,
                                y = (0, n.ln)(this.gridsterPolicy.body, p),
                                v = this.commonService
                                  .getNavbarFieldsData()
                                  .find((k) => k._id == e.value);
                              (y.relation.source = v?.key), (p = `srcTyp${i}`);
                              let V = (0, n.ln)(this.gridsterPolicy.body, p);
                              console.log("Src change detected", V, v),
                                V &&
                                  v &&
                                  (V.edit.isEditable =
                                    v.dbConfig?.collectionType);
                              let P =
                                this.commonService.getGlobalFormValue()
                                  .newValue[`${f[i]}`] || {};
                              (P[`srcTyp${i}`] = []),
                                this.commonService.setGlobalFormNewValue(
                                  `${f[i]}`,
                                  P,
                                ),
                                (p = `resExpr${i}`),
                                ((0, n.ln)(
                                  this.gridsterPolicy.body,
                                  p,
                                ).relation.expr =
                                  t && Array.isArray(t) && t.length > 0
                                    ? `typeId in [${t?.map((k) => `'${k?._id || k?.key || k}'`)}] and dbConfig.source in ['${v?.key}'] and key nin ['check','name','_id']`
                                    : `dbConfig.source in ['${v?.key}'] and key nin ['check','name','_id']`);
                            } else if ("load" == e.action) {
                              Object.keys({
                                [`srcTyp${i}`]: { value: [] },
                                [`resExpr${i}`]: { value: "" },
                                [`resId${i}`]: { value: [] },
                                [`params${i}`]: { value: "" },
                                [`flds${i}`]: { value: "" },
                                [`isExpr${i}`]: { value: !1 },
                              }).forEach((F) => {
                                (0, n.ln)(this.gridsterPolicy.body, F);
                              });
                              let y,
                                p = `srcTyp${i}`,
                                b = (0, n.ln)(this.gridsterPolicy.body, p);
                              (y = this.commonService
                                .getNavbarFieldsData()
                                .find((F) => F._id == e.value)),
                                b && y && null != e.value
                                  ? ((b.edit.isEditable =
                                      y.dbConfig?.collectionType),
                                    (b[1240].edit.isEditable =
                                      y.dbConfig?.collectionType))
                                  : null == e.value &&
                                    ((b.edit.isEditable = !1),
                                    (b[1240].edit.isEditable = !1)),
                                (p = `resExpr${i}`);
                              let v = (0, n.ln)(this.gridsterPolicy.body, p);
                              (p = `resId${i}`),
                                ((0, n.ln)(
                                  this.gridsterPolicy.body,
                                  p,
                                ).relation.source = y?.key),
                                (v.relation.expr =
                                  t && Array.isArray(t) && t.length > 0
                                    ? `typeId in [${t?.map((F) => `'${F?._id || F?.key || F}'`)}] and dbConfig.source in ['${y?.key}'] and key nin ['check','name','_id']`
                                    : `dbConfig.source in ['${y?.key}'] and key nin ['check','name','_id']`);
                            }
                          } else if (
                            /^srcTyp\d+$/.test(e.changed) &&
                            w.H4.includes(e.type) &&
                            "change" == e.action
                          ) {
                            let i = "",
                              t = parseInt(
                                (e.changed.match(/\d+$/) || [])[0],
                                10,
                              ),
                              a = this.commonService.getGlobalFormValue(),
                              [d, o] = s(a.newValue, `src${t}`),
                              [c, h] = s(a.oldValue, `src${t}`);
                            o ? (i = d) : c && (i = c);
                            let f = this.commonService
                                .getNavbarFieldsData()
                                .find((v) => v._id == i),
                              u = `resId${t}`,
                              p = (0, n.ln)(this.gridsterPolicy.body, u);
                            this.commonService.setHardCodeAffected({
                              type: "valuechange",
                              value: "",
                              key: u,
                            });
                            let b = f?.key?.slice(0, -1) + "types_id";
                            (p.relation.expr = `${b} in [${e.value.map((v) => `'${v?._id || v?.key || v}'`)}]`),
                              (u = `resExpr${t}`);
                            let y = (0, n.ln)(this.gridsterPolicy.body, u);
                            y &&
                              (y.relation.expr = `typeId in ['00000000', ${e.value.map((v) => `'${v?._id || v?.key || v}'`)}]`),
                              console.log("resId1 ", p);
                          } else if (
                            /^srcTyp\d+$/.test(e.changed) &&
                            w.H4.includes(e.type) &&
                            "load" == e.action
                          ) {
                            let i = parseInt(
                                (e.changed.match(/\d+$/) || [])[0],
                                10,
                              ),
                              t = "",
                              a = this.commonService.getGlobalFormValue(),
                              [d, o] = s(a.newValue, `src${i}`),
                              [c, h] = s(a.oldValue, `src${i}`);
                            o ? (t = d) : c && (t = c);
                            let f = this.commonService
                                .getNavbarFieldsData()
                                .find((y) => y._id == t),
                              u = `resExpr${i}`,
                              g = (0, n.ln)(this.gridsterPolicy.body, u);
                            g &&
                              (g.relation.expr = `typeId in ['00000000', ${e?.value?.map((y) => `'${y?._id || y?.key || y}'`)}] and dbConfig.source in ['${f?.key}'] and key nin ['check','name','_id']`),
                              (u = `resId${i}`),
                              ((0, n.ln)(
                                this.gridsterPolicy.body,
                                u,
                              ).relation.expr =
                                `typeId in [${e?.value?.map((y) => `'${y?._id || y?.key || y}'`)}]`);
                          } else if (
                            /^isExpr\d+$/.test(e.changed) &&
                            w.H4.includes(e.type) &&
                            "change" == e.action
                          ) {
                            let i = parseInt(
                                (e.changed.match(/\d+$/) || [])[0],
                                10,
                              ),
                              t = (0, n.ln)(
                                this.gridsterPolicy.body,
                                `resExpr${i}`,
                              ),
                              a = (0, n.ln)(
                                this.gridsterPolicy.body,
                                `resId${i}`,
                              );
                            t &&
                              ((t.edit.isEditable = e.value),
                              (t[1240].edit.isEditable = e.value),
                              e.value ||
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  key: `resExpr${i}`,
                                })),
                              a &&
                                ((a.edit.isEditable = !e.value),
                                (a[1240].edit.isEditable = !e.value)),
                              console.log("$toggle ResExpr1 ", t);
                          } else if (
                            /^isExpr\d+$/.test(e.changed) &&
                            w.H4.includes(e.type) &&
                            "load" == e.action
                          ) {
                            let i = parseInt(
                                (e.changed.match(/\d+$/) || [])[0],
                                10,
                              ),
                              t = (0, n.ln)(
                                this.gridsterPolicy.body,
                                `resExpr${i}`,
                              ),
                              a = (0, n.ln)(
                                this.gridsterPolicy.body,
                                `resId${i}`,
                              );
                            t &&
                              ((t.edit.isEditable = e.value),
                              (t[1240].edit.isEditable = e.value)),
                              a &&
                                ((a.edit.isEditable = !e.value),
                                (a[1240].edit.isEditable = !e.value)),
                              console.log("$toggle ResExpr1 ", t);
                          } else if (
                            /^params\d+$/.test(e.changed) &&
                            w.H4.includes(e.type) &&
                            "change" == e.action
                          ) {
                            let i = parseInt(
                                (e.changed.match(/\d+$/) || [])[0],
                                10,
                              ),
                              t = `flds${i}`,
                              a = "",
                              d = (0, n.ln)(this.gridsterPolicy.body, t);
                            (d[1240].fValue = a),
                              (d.fValue = a),
                              (this.data[t] = a);
                            let o =
                              this.commonService.getGlobalFormValue().newValue[
                                `${r[i]}`
                              ] || {};
                            (o[t] = a),
                              this.commonService.setGlobalFormNewValue(
                                `${r[i]}`,
                                o,
                              ),
                              this.commonService.setHardCodeAffected({
                                type: "valuechange",
                                value: a,
                                key: t,
                              });
                          } else if (
                            "timeRange" == e.changed &&
                            w.H4.includes(e.type) &&
                            "change" == e.action
                          ) {
                            const i = (0, n.WJ)(e.value, 0);
                            console.log("$hardcoe timerange value ", e, i);
                            let t = "interval1",
                              a = "",
                              d = (0, n.ln)(this.gridsterPolicy.body, t);
                            const o = structuredClone(
                              (0, n.Xz)(i.start, i.stop, d.valueOptions),
                            );
                            console.log("hardcoded time ", o, d),
                              this.commonService.setHardCodeAffected({
                                type: "valuechange",
                                value: a,
                                key: t,
                              });
                          } else if (
                            /^showBaseline\d+$/.test(e.changed) &&
                            w.H4.includes(e.type)
                          ) {
                            if ("load" == e.action) {
                              let i = parseInt(
                                  (e.changed.match(/\d+$/) || [])[0],
                                  10,
                                ),
                                a = (0, n.ln)(
                                  this.gridsterPolicy.body,
                                  `baselineType${i}`,
                                ),
                                d = (0, n.ln)(
                                  this.gridsterPolicy.body,
                                  `baselineValue${i}`,
                                ),
                                o = (0, n.ln)(
                                  this.gridsterPolicy.body,
                                  `baselineType${i}`,
                                ).fValue;
                              0 == e.value
                                ? ((a.edit.isEditable = !1),
                                  (a[1240].edit.isEditable = !1),
                                  "fixedvalue" == o
                                    ? (console.log(
                                        "This is the value of baseline type ",
                                        o,
                                      ),
                                      (d.edit.isEditable = !0),
                                      (d[1240].edit.isEditable = !0))
                                    : ((d.edit.isEditable = !1),
                                      (d[1240].edit.isEditable = !1)))
                                : ((a.edit.isEditable = !0),
                                  (a[1240].edit.isEditable = !0),
                                  "fixedvalue" == o
                                    ? (console.log(
                                        "This is the value of baseline type ",
                                        o,
                                      ),
                                      (d.edit.isEditable = !0),
                                      (d[1240].edit.isEditable = !0))
                                    : ((d.edit.isEditable = !1),
                                      (d[1240].edit.isEditable = !1)));
                            } else if ("change" == e.action) {
                              let i = parseInt(
                                  (e.changed.match(/\d+$/) || [])[0],
                                  10,
                                ),
                                a = (0, n.ln)(
                                  this.gridsterPolicy.body,
                                  `baselineType${i}`,
                                ),
                                d = (0, n.ln)(
                                  this.gridsterPolicy.body,
                                  `baselineValue${i}`,
                                );
                              (0, n.ln)(
                                this.gridsterPolicy.body,
                                `baselineType${i}`,
                              ),
                                0 == e.value
                                  ? ((a.edit.isEditable = !1),
                                    (a[1240].edit.isEditable = !1),
                                    (d.edit.isEditable = !1),
                                    (d[1240].edit.isEditable = !1),
                                    (d.fValue = ""),
                                    (d[1240].fValue = ""),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: "",
                                      key: `baselineType${i}`,
                                    }),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: "",
                                      key: `baselineValue${i}`,
                                    }))
                                  : ((a.edit.isEditable = !0),
                                    (a[1240].edit.isEditable = !0),
                                    (d.edit.isEditable = !1),
                                    (d[1240].edit.isEditable = !1));
                            }
                          } else if (
                            /^baselineType\d+$/.test(e.changed) &&
                            w.H4.includes(e.type)
                          ) {
                            let i = parseInt(
                              (e.changed.match(/\d+$/) || [])[0],
                              10,
                            );
                            if ("load" == e.action) {
                              let t = (0, n.ln)(
                                this.gridsterPolicy.body,
                                `baselineValue${i}`,
                              );
                              "fixedvalue" == e.value
                                ? ((t.edit.isEditable = !0),
                                  (t[1240].edit.isEditable = !0))
                                : ((t.edit.isEditable = !1),
                                  (t[1240].edit.isEditable = !1));
                            } else if ("change" == e.action) {
                              let t = (0, n.ln)(
                                this.gridsterPolicy.body,
                                `baselineValue${i}`,
                              );
                              "fixedvalue" == e.value
                                ? ((t.edit.isEditable = !0),
                                  (t[1240].edit.isEditable = !0))
                                : ((t.edit.isEditable = !1),
                                  (t[1240].edit.isEditable = !1));
                            }
                          } else if (
                            "mOp1" == e.changed &&
                            w.H4.includes(e.type)
                          )
                            if ("load" == e.action) {
                              let i = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "mOpApp1",
                              );
                              e.value && null != e.value
                                ? ((i.edit.isEditable = !0),
                                  (i[1240].edit.isEditable = !0))
                                : ((i.edit.isEditable = !1),
                                  (i[1240].edit.isEditable = !1));
                            } else if ("change" == e.action) {
                              let i = (0, n.ln)(
                                this.gridsterPolicy.body,
                                "mOpApp1",
                              );
                              e.value && null != e.value
                                ? ((i.edit.isEditable = !0),
                                  (i[1240].edit.isEditable = !0))
                                : ((i.edit.isEditable = !1),
                                  (i[1240].edit.isEditable = !1));
                            }
                        }
                      });
                    })),
                  (this.viewMapRecordSubscription = this.commonService
                    .getViewmapModeSubscription()
                    .subscribe((e) => {
                      if (!e && this.viewMapMode) {
                        console.log(
                          "$viewmapRecordSubscription url ",
                          this.route.url,
                        );
                        let l = this.route.url;
                        (l = l.replace("detail", "list")),
                          this.route.navigateByUrl(l);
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
                        const r = this.route.url.replace("detail", "list");
                        console.log("Reeplacing url here!!!!", r),
                          this.route.navigateByUrl(r);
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
                      const l = this.commonService.getViewMapMode();
                      if (this.isMagicModeEnabled && null == this.resourceId)
                        l &&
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
                          const i = this.activatedRoute.snapshot.queryParams;
                          let t = this.commonService.getDeveloperMode(),
                            a = this.commonService.getDeveloperAccess();
                          1 == t &&
                            0 == a &&
                            ((t = !1),
                            this.commonService.setDeveloperModeSubscription(t)),
                            setTimeout(() => {
                              this.route.navigate(["list"], {
                                queryParams: {
                                  key: this.navigationKey,
                                  collection: i.collection,
                                  developer: t,
                                  collectionId: i.collectionId,
                                  tabId: i.tabId,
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
                      const s = this.commonService.getNavbarPolicy();
                      if (s && s.body) {
                        const r = s.body;
                        Object.keys(r).forEach((i) => {
                          r[i].key == this.navigationKey &&
                            ((this.collectionType =
                              r[i].dbConfig?.collectionType),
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
                        let l = [];
                        if (
                          (e.forEach((s) => {
                            l.push(s._id);
                          }),
                          JSON.stringify(l) !=
                            JSON.stringify(this.viewMapDataArray))
                        ) {
                          console.log("trigger getViewMap", e),
                            (this.viewMapDataArray = l);
                          let s = this.commonService.getDeveloperMode(),
                            r = this.commonService.getDeveloperAccess();
                          1 == s &&
                            0 == r &&
                            ((s = !1),
                            this.commonService.setDeveloperModeSubscription(s));
                          const i = this.commonService.getViewMapMode();
                          null != this.resourceId || i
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
                        let l = !0;
                        const s = (0, n.xV)(e.data);
                        for (let r of this.genericFields)
                          if (r._id == e.data._id) {
                            l = !0;
                            let i = Object.keys(s);
                            for (let t of i)
                              if (
                                "object" != typeof s[t] ||
                                Array.isArray(s[t])
                              )
                                r[t] = s[t];
                              else
                                for (let a of Object.keys(s[t]))
                                  r[t][a] = s[t][a];
                          }
                        if (this.fields)
                          for (let r of this.fields)
                            if (r._id == e.data._id) {
                              l = !1;
                              let i = Object.keys(s);
                              for (let t of i)
                                if (
                                  "object" != typeof s[t] ||
                                  Array.isArray(s[t])
                                )
                                  r[t] = s[t];
                                else
                                  for (let a of Object.keys(s[t]))
                                    r[t][a] = s[t][a];
                            }
                        if (l) {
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
                          const r = (0, n.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          r.forEach((d) => {
                            const o = (0, n.XK)(
                                d[1240].childs,
                                w.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              c = Math.max(o.maxHeight[0], o.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * c) + 3),
                              (this.genericContainerHeight = 1.5 * c * 16 + 48);
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            a = 0;
                          for (let d of t)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let o =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              a += o;
                            }
                          for (let d of t)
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
                          const r = (0, n.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          r.forEach((t) => {
                            const a = (0, n.XK)(
                                t[1240].childs,
                                w.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              d = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            t[1240].layout.rows = Math.ceil(1.5 * d) + 5;
                          });
                        }
                      }
                      if (
                        "fieldView" == e.type ||
                        "form_global_fieldviews" == e.type ||
                        "form_fieldviews" == e.type
                      ) {
                        let l = !0;
                        for (let s of this.genericFieldViews)
                          s._id == e.data._id &&
                            ((l = !0), s.view && (s.view = e.data.view));
                        if (this.fieldViews)
                          for (let s of this.fieldViews)
                            s._id == e.data._id &&
                              ((l = !1), s.view && (s.view = e.data.view));
                        if (l) {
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
                          const s = (0, n.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            r = this.commonService.getMagicMode();
                          s.forEach((a) => {
                            const d = (0, n.XK)(
                                a[1240].childs,
                                w.Fv,
                                "1240",
                                r,
                                this.commonService,
                              ),
                              o = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            (a[1240].layout.rows = Math.ceil(1.5 * o) + 3),
                              (this.genericContainerHeight = 1.5 * o * 16 + 48);
                          });
                          let i = Object.keys(this.genericGridsterPolicy.body),
                            t = 0;
                          for (let a of i)
                            if (
                              104 == this.genericGridsterPolicy.body[a].fType
                            ) {
                              let d =
                                this.genericGridsterPolicy.body[a]?.[1240]
                                  ?.layout?.rows;
                              t += d;
                            }
                          for (let a of i)
                            101 == this.genericGridsterPolicy.body[a].fType &&
                              (this.genericGridsterPolicy.body[
                                a
                              ][1240].layout.y = t);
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
                          const s = (0, n.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            r = this.commonService.getMagicMode();
                          s.forEach((i) => {
                            const t = (0, n.XK)(
                                i[1240].childs,
                                w.Fv,
                                "1240",
                                r,
                                this.commonService,
                              ),
                              a = Math.max(t.maxHeight[0], t.maxHeight[1]);
                            i[1240].layout.rows = Math.ceil(1.5 * a) + 5;
                          });
                        }
                      }
                      if ("reorder" == e.type) {
                        let l;
                        for (let s of this.genericFieldViews)
                          for (let r of e.data.update)
                            s._id == r.data._id &&
                              ((l = !0), s.view && (s.view = r.data.view));
                        if (this.fieldViews)
                          for (let s of this.fieldViews)
                            for (let r of e.data.update)
                              s._id == r.data._id &&
                                ((l = !1), s.view && (s.view = r.data.view));
                        if (1 == l) {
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
                          const s = (0, n.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            r = this.commonService.getMagicMode();
                          s.forEach((a) => {
                            const d = (0, n.XK)(
                                a[1240].childs,
                                w.Fv,
                                "1240",
                                r,
                                this.commonService,
                              ),
                              o = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            (a[1240].layout.rows = Math.ceil(1.5 * o) + 3),
                              (this.genericContainerHeight = 1.5 * o * 16 + 48);
                          });
                          let i = Object.keys(this.genericGridsterPolicy.body),
                            t = 0;
                          for (let a of i)
                            if (
                              104 == this.genericGridsterPolicy.body[a].fType
                            ) {
                              let d =
                                this.genericGridsterPolicy.body[a]?.[1240]
                                  ?.layout?.rows;
                              t += d;
                            }
                          for (let a of i)
                            101 == this.genericGridsterPolicy.body[a].fType &&
                              (this.genericGridsterPolicy.body[
                                a
                              ][1240].layout.y = t);
                        } else if (0 == l) {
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
                          const s = (0, n.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            r = this.commonService.getMagicMode();
                          s.forEach((i) => {
                            const t = (0, n.XK)(
                                i[1240].childs,
                                w.Fv,
                                "1240",
                                r,
                                this.commonService,
                              ),
                              a = Math.max(t.maxHeight[0], t.maxHeight[1]);
                            i[1240].layout.rows = Math.ceil(1.5 * a) + 5;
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
                          const s = this.commonService.getMagicMode();
                          (0, n.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((t) => {
                            const a = (0, n.XK)(
                                t[1240].childs,
                                w.Fv,
                                "1240",
                                s,
                                this.commonService,
                              ),
                              d = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            (t[1240].layout.rows = Math.ceil(1.5 * d) + 3),
                              (this.genericContainerHeight = 1.5 * d * 16 + 48);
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
                            ).forEach((t) => {
                              const a = (0, n.XK)(
                                  t[1240].childs,
                                  w.Fv,
                                  "1240",
                                  s,
                                  this.commonService,
                                ),
                                d = Math.max(a.maxHeight[0], a.maxHeight[1]);
                              t[1240].layout.rows = Math.ceil(1.5 * d) + 5;
                            });
                        }
                      }
                      if ("create" == e.type) {
                        let s,
                          l = e.data.viewMap;
                        if (l._id == this.entireCommonViewMap._id) {
                          if (
                            ((this.genericGridsterPolicy.body = structuredClone(
                              l.view.body,
                            )),
                            this.genericFields)
                          ) {
                            let r = e.data.field;
                            for (let i of r) this.genericFields.push(i.data);
                          }
                          if (this.genericFieldViews) {
                            let r = e.data.fieldViews;
                            for (let i of r)
                              this.genericFieldViews.push(i.data);
                          }
                        } else {
                          if (
                            ((this.gridsterPolicy.body = structuredClone(
                              l.view.body,
                            )),
                            this.fields)
                          ) {
                            let r = e.data.field;
                            for (let i of r) this.fields.push(i.data);
                          }
                          if (this.fieldViews) {
                            let r = e.data.fieldViews;
                            for (let i of r) this.fieldViews.push(i.data);
                          }
                        }
                        for (let r of this.genericFieldViews)
                          for (let i of e.data.update)
                            r._id == i.data._id &&
                              ((s = !0), r.view && (r.view = i.data.view));
                        if (this.fieldViews)
                          for (let r of this.fieldViews)
                            for (let i of e.data.update)
                              r._id == i.data._id &&
                                ((s = !1), r.view && (r.view = i.data.view));
                        if ((console.log("found in generic", s), 1 == s)) {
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
                          const r = (0, n.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          r.forEach((d) => {
                            const o = (0, n.XK)(
                                d[1240].childs,
                                w.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              c = Math.max(o.maxHeight[0], o.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * c) + 3),
                              (this.genericContainerHeight = 1.5 * c * 16 + 48);
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            a = 0;
                          for (let d of t)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let o =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              a += o;
                            }
                          for (let d of t)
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
                          const r = (0, n.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          r.forEach((t) => {
                            const a = (0, n.XK)(
                                t[1240].childs,
                                w.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              d = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            t[1240].layout.rows = Math.ceil(1.5 * d) + 3;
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
                          const r = this.commonService.getMagicMode();
                          (0, n.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((o) => {
                            const c = (0, n.XK)(
                                o[1240].childs,
                                w.Fv,
                                "1240",
                                r,
                                this.commonService,
                              ),
                              h = Math.max(c.maxHeight[0], c.maxHeight[1]);
                            (o[1240].layout.rows = Math.ceil(1.5 * h) + 3),
                              (this.genericContainerHeight = 1.5 * h * 16 + 48);
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            a = 0;
                          for (let o of t)
                            if (
                              104 == this.genericGridsterPolicy.body[o].fType
                            ) {
                              let c =
                                this.genericGridsterPolicy.body[o]?.[1240]
                                  ?.layout?.rows;
                              a += c;
                            }
                          for (let o of t)
                            101 == this.genericGridsterPolicy.body[o].fType &&
                              (this.genericGridsterPolicy.body[
                                o
                              ][1240].layout.y = a);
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
                            ).forEach((o) => {
                              const c = (0, n.XK)(
                                  o[1240].childs,
                                  w.Fv,
                                  "1240",
                                  r,
                                  this.commonService,
                                ),
                                h = Math.max(c.maxHeight[0], c.maxHeight[1]);
                              o[1240].layout.rows = Math.ceil(1.5 * h) + 5;
                            });
                        }
                      }
                      if ("delete" == e.type) {
                        let s,
                          l = e.data.viewMap;
                        l._id == this.entireCommonViewMap._id
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              l.view.body,
                            ))
                          : (this.gridsterPolicy.body = structuredClone(
                              l.view.body,
                            ));
                        for (let r of this.genericFieldViews)
                          for (let i of e.data.fieldViews)
                            r._id == i.data._id &&
                              ((s = !0), r.view && (r.view = i.data.view));
                        if (this.fieldViews)
                          for (let r of this.fieldViews)
                            for (let i of e.data.fieldViews)
                              r._id == i.data._id &&
                                ((s = !1), r.view && (r.view = i.data.view));
                        if ((console.log("found in generic", s), 1 == s)) {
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
                          const r = (0, n.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          r.forEach((d) => {
                            const o = (0, n.XK)(
                                d[1240].childs,
                                w.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              c = Math.max(o.maxHeight[0], o.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * c) + 3),
                              (this.genericContainerHeight = 1.5 * c * 16 + 48);
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            a = 0;
                          for (let d of t)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let o =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              a += o;
                            }
                          for (let d of t)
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
                          const r = (0, n.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          r.forEach((t) => {
                            const a = (0, n.XK)(
                                t[1240].childs,
                                w.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              d = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            t[1240].layout.rows = Math.ceil(1.5 * d) + 5;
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
                          const r = this.commonService.getMagicMode();
                          (0, n.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((o) => {
                            const c = (0, n.XK)(
                                o[1240].childs,
                                w.Fv,
                                "1240",
                                r,
                                this.commonService,
                              ),
                              h = Math.max(c.maxHeight[0], c.maxHeight[1]);
                            (o[1240].layout.rows = Math.ceil(1.5 * h) + 3),
                              (this.genericContainerHeight = 1.5 * h * 16 + 48);
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            a = 0;
                          for (let o of t)
                            if (
                              104 == this.genericGridsterPolicy.body[o].fType
                            ) {
                              let c =
                                this.genericGridsterPolicy.body[o]?.[1240]
                                  ?.layout?.rows;
                              a += c;
                            }
                          for (let o of t)
                            101 == this.genericGridsterPolicy.body[o].fType &&
                              (this.genericGridsterPolicy.body[
                                o
                              ][1240].layout.y = a);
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
                            ).forEach((o) => {
                              const c = (0, n.XK)(
                                  o[1240].childs,
                                  w.Fv,
                                  "1240",
                                  r,
                                  this.commonService,
                                ),
                                h = Math.max(c.maxHeight[0], c.maxHeight[1]);
                              o[1240].layout.rows = Math.ceil(1.5 * h) + 5;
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
                  this.commonService.setWidgetInformation({}),
                  this.commonService.resetWidgetOptions(),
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
                  this.hardcodeAffectedSubscription &&
                    this.hardcodeAffectedSubscription.unsubscribe(),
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
              constructor(e, l, s, r, i, t, a) {
                var d = this;
                (this.backendService = e),
                  (this.commonService = l),
                  (this.route = s),
                  (this.activatedRoute = r),
                  (this.snackBar = i),
                  (this.dialog = t),
                  (this.socketService = a),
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
                    acceptWidgets: function (o) {
                      let c = o.getAttribute("id") || "0",
                        h = o.querySelector(".grid-stack-content");
                      return "components" == c && "1" == (h ? h.id : "");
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
                    acceptWidgets: function (o) {
                      let c = o.getAttribute("id") || "0",
                        h = o.querySelector(".grid-stack-content");
                      return "components" == c && "1" == (h ? h.id : "");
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
                    var o = (function q(C) {
                      return function () {
                        var S = this,
                          e = arguments;
                        return new Promise(function (l, s) {
                          var r = C.apply(S, e);
                          function i(a) {
                            G(r, l, s, i, t, "next", a);
                          }
                          function t(a) {
                            G(r, l, s, i, t, "throw", a);
                          }
                          i(void 0);
                        });
                      };
                    })(function* (c) {
                      let h;
                      const f = d.commonService.getGlobalFormValue(),
                        u = f.oldValue.commonForm1.name,
                        g = f.newValue.commonForm1.subtestnametwo
                          ? f.newValue.commonForm1.subtestnametwo
                          : f.oldValue.commonForm1.subtestnametwo;
                      console.log("runTest for:", u, g, f),
                        d.snackBar.openFromComponent(M.B, {
                          duration: 3e4,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Loading...",
                            message: `${u}: ${g}`,
                          },
                        });
                      try {
                        const p = yield fetch(
                          window.location.protocol +
                            "//" +
                            window.location.hostname +
                            "/api/runPlaywrightTests",
                          {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              testName: u,
                              subTestName: g,
                            }),
                          },
                        );
                        if (p.ok) {
                          const b = yield p.json();
                          (d.reportHtml = b.report),
                            (h = b.result),
                            console.log(
                              "Test started successfully",
                              p,
                              d.reportHtml,
                            ),
                            d.snackBar.openFromComponent(M.B, {
                              duration: 5e3,
                              horizontalPosition: "start",
                              verticalPosition: "bottom",
                              data: {
                                isSuccess: h.includes("passed"),
                                isError: h.includes("failed"),
                                title: `${h}`,
                                message:
                                  g && g.length > 0 && "none" != g
                                    ? `${u}: ${g}`
                                    : `${u}`,
                              },
                            });
                        } else {
                          const b = yield p.json();
                          console.error("Error:", b),
                            alert("Test failed: " + b.details || 0);
                        }
                      } catch (p) {
                        console.error("Request failed:", p);
                      }
                    });
                    return function (c) {
                      return o.apply(this, arguments);
                    };
                  })()),
                  (this.applyAffecteeSubscription = this.commonService
                    .getApplyAffectee()
                    .subscribe((o) => {
                      o &&
                        o.field &&
                        !this.isMagicModeEnabled &&
                        (console.log("THIS IS THE DATA", o),
                        (0, n.E0)(
                          o,
                          this.genericGridsterPolicy,
                          this.commonService,
                          !0,
                        ));
                    }));
              }
              sendCommand(e) {
                const l = { _id: this.resourceId };
                (l[e.key + ""] = 1),
                  e.fType == w.Pf.STRING && (l[e.key + ""] = "1");
                const s = this.commonService.getUserCredentials();
                this.backendService
                  .updateAPI({
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                    data: [l],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId, this.viewMapId],
                    action: 1,
                  })
                  .subscribe(
                    (i) => {
                      (0, n.wI)(i.data),
                        this.snackBar.openFromComponent(M.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Command Sent Successfully",
                          },
                        });
                    },
                    (i) => {
                      this.snackBar.openFromComponent(
                        M.B,
                        (0, n.Wq)([], i.error.message),
                      );
                    },
                  );
              }
              accumulateProperties(e) {
                const l = {};
                for (const s of Object.values(e))
                  if (s && "object" == typeof s)
                    for (const [r, i] of Object.entries(s))
                      null != i && (l[r] = i);
                return l;
              }
              exportData(e) {
                const l = this.commonService.getGlobalFormValue();
                console.log("Export has been called ", l),
                  this.commonService.getGlobalFormValue();
                let r = this.accumulateProperties(l.newValue);
                console.log("export new data", r);
                let i = r;
                (0, n.t1)(this.genericGridsterPolicy.body, i),
                  (0, n.t1)(this.gridsterPolicy.body, i);
                const t = this.commonService.getUserCredentials();
                (i._id = this.resourceId),
                  console.log("Export has been called ", i);
                let a = {
                  orgs_id: t.orgId,
                  users_id: t.userId,
                  roles_id: t.roleId,
                  reporttypes_id: this.viewMapType,
                  data: i,
                  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                };
                console.log("$reportData ", a, i, this.genericGridsterPolicy),
                  (this.snackBarRef = this.snackBar.openFromComponent(M.B, {
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "Exporting Report..." },
                  })),
                  this.backendService.export(a).subscribe(
                    (d) => {
                      console.log("success", d);
                      const o = d.headers.get("Content-Disposition");
                      let c = "default_name.xlsx";
                      if (o) {
                        const u = o.match(/filename="?([^"]+)"?/);
                        console.log("$contentDisposition ", o, u),
                          u && u[1] && (c = u[1]);
                      }
                      this.snackBarRef && this.snackBarRef.dismiss();
                      const h = window.URL.createObjectURL(d.body),
                        f = document.createElement("a");
                      (f.href = h),
                        (f.download = c),
                        f.click(),
                        window.URL.revokeObjectURL(h),
                        this.snackBar.openFromComponent(M.B, {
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
                        this.extractErrorMessage(d.error),
                        (this.snackBarRef = this.snackBar.openFromComponent(
                          M.B,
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
                const l = new FileReader();
                (l.onload = () => {
                  try {
                    const s = JSON.parse(l.result);
                    console.error("Error message:", s.message),
                      this.snackBar.openFromComponent(M.B, {
                        duration: 5e3,
                        horizontalPosition: "start",
                        verticalPosition: "bottom",
                        data: {
                          isError: !0,
                          title: "Something went wrong",
                          message: s.message || "Error",
                        },
                      });
                  } catch (s) {
                    console.error("Error parsing the error response:", s);
                  }
                }),
                  (l.onerror = () => {
                    console.error("Error reading the Blob error response");
                  }),
                  l.readAsText(e);
              }
              updateAsset(e) {
                const l = this.commonService.getGlobalFormValue(),
                  s = (0, n.zx)(l.oldValue, l.newValue),
                  d =
                    (Object.keys(s),
                    (0, n.cg)(l.oldValue, l.newValue),
                    this.commonService
                      .getNavbarFieldsData()
                      .find((c) => c.key == this.collection)
                      ?.name?.slice(0, -1));
                this.dialog
                  .open(T.v, {
                    height: "10rem",
                    width: "27rem",
                    data: {
                      header: "Update " + d,
                      bodyText: `Are you sure you want to update this ${d}? This action is irreversible.`,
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
                          isVisible: !0,
                          valRepresentation: 2,
                        },
                      },
                    },
                  })
                  .afterClosed()
                  .subscribe((c) => {
                    if (!(0, n.p)(c)) {
                      const h = this.commonService.getUserCredentials();
                      let f = {
                        orgs_id: h.orgId,
                        users_id: h.userId,
                        roles_id: h.roleId,
                        source: this.collection,
                        resource_id: this.resourceId,
                      };
                      console.log("calling import Api"),
                        (this.isBodyLoading = !0),
                        (this.bodyContainer.nativeElement.style.display =
                          "none"),
                        this.backendService.importResourceType(f).subscribe(
                          (u) => {
                            console.log("$Asset successfully Updated ", u),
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
                              208 != u.status
                                ? (this.snackBar.openFromComponent(M.B, {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {
                                      isSuccess: !0,
                                      title: `${d} Updated Successfully`,
                                    },
                                  }),
                                  this.globalFetch({}))
                                : this.snackBar.openFromComponent(M.B, {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {
                                      isInfo: !0,
                                      title: `${d} is up to date`,
                                    },
                                  });
                          },
                          (u) => {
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
                              console.log("$Asset update error", u),
                              this.snackBar.openFromComponent(
                                M.B,
                                (0, n.Wq)(
                                  [],
                                  u.error?.message || "An Error occurred ",
                                ),
                              );
                          },
                        );
                    }
                  });
              }
              publishAsset(e) {
                const l = this.commonService.getGlobalFormValue(),
                  s = (0, n.zx)(l.oldValue, l.newValue),
                  r = Object.keys(s),
                  i = (0, n.cg)(l.oldValue, l.newValue);
                this.commonService
                  .getNavbarFieldsData()
                  .find((o) => o.key == this.collection)
                  ?.name?.slice(0, -1),
                  console.log("publishing asset ", s, i, l),
                  r.length > 0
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
                                isVisible: !0,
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
                        .subscribe((c) => {
                          (0, n.p)(c) || this.callExportApi(i);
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
                                isVisible: !0,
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
                        .subscribe((c) => {
                          (0, n.p)(c) || this.callExportApi(i);
                        });
              }
              callExportApi(e) {
                console.log("$CALLEXPORT API ", e);
                const l = this.commonService.getUserCredentials(),
                  i = this.commonService
                    .getNavbarFieldsData()
                    .find((a) => a.key == this.collection)
                    ?.name?.slice(0, -1);
                let t = {
                  orgs_id: l.orgId,
                  users_id: l.userId,
                  roles_id: l.roleId,
                  source: this.collection,
                  resource_id: this.resourceId,
                };
                (this.bodyContainer.nativeElement.style.display = "none"),
                  (this.isBodyLoading = !0),
                  this.backendService.publishAsset(t).subscribe(
                    (a) => {
                      console.log("$Asset successfully published ", a),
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
                        this.snackBar.openFromComponent(M.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: `${i} Published Successfully`,
                          },
                        });
                      const d = this.activatedRoute.snapshot.queryParams;
                      let o = this.commonService.getDeveloperMode();
                      this.route.navigate(["/list"], {
                        queryParams: {
                          collection: d.collection,
                          collectionId: d.collectionId,
                          tabId: d.tabId,
                          developer: o,
                        },
                      });
                    },
                    (a) => {
                      console.log("$Asset published error", a),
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
                          M.B,
                          (0, n.Wq)(
                            [],
                            a.error?.message || "An Error occurred ",
                          ),
                        );
                    },
                  );
              }
              navigateToDeviceDetailPage(e) {
                let l = this.commonService.getDeveloperMode(),
                  s = this.commonService.getDeveloperAccess();
                1 == l &&
                  0 == s &&
                  ((l = !1),
                  this.commonService.setDeveloperModeSubscription(l));
                const i = this.commonService.getNavbarFields().devices;
                let t = `detail?collection=devices&magic=true&tabId=${i}&collectionId=${i}&developer=${l}&typeId=${this.resourceId}`;
                this.commonService.setDbConfig({ collectionType: !0 }),
                  this.commonService.setMagicModeToggle({ isMagicEnabled: !0 }),
                  this.route
                    .navigateByUrl("/loader", { skipLocationChange: !1 })
                    .then(() => {
                      this.route.navigateByUrl(t);
                    });
              }
              getViewMap(e, l, s, r) {
                const i = this.commonService.getUserCredentials();
                let t = {
                  orgs_id: i.orgId,
                  users_id: i.userId,
                  roles_id: i.roleId,
                  source: this.collectionId,
                  viewType: 2,
                };
                (null == s ||
                  ("workflows" == this.collection &&
                    "addRecord" != this.resourceId)) &&
                  (t.resourceId =
                    "workflows" == this.collection &&
                    "addRecord" != this.resourceId
                      ? null != this.resourceId
                        ? this.resourceId
                        : e
                      : this.resourceId),
                  null != e &&
                    e.length > 0 &&
                    "workflows" != this.collection &&
                    (t.type = e),
                  0 != l &&
                    1 != s &&
                    ((this.isLoading = !0),
                    (this.isBodyLoading = !0),
                    (this.gridInits = 0),
                    this.bodyContainer &&
                      (this.bodyContainer.nativeElement.style.display =
                        "none")),
                  null == this.timeOutId && this.loaderFallBackCondition(),
                  (this.noViewMapFound = !1),
                  this.backendService.getViewMap(t).subscribe(
                    (a) => {
                      (this.getViewMapResult = a),
                        this.processViewMapResponse(a, r, l),
                        (this.noViewMapFound = !1);
                    },
                    (a) => {
                      (this.isLoading = !1), (this.noViewMapFound = !0);
                    },
                  );
              }
              processViewMapResponse(e, l, s, r) {
                let i;
                (this.isLoading = !1),
                  null == this.viewMapTypes &&
                    (this.viewMapTypes.push([]), this.viewMapTypes.push([]));
                let t = 0,
                  a = {},
                  d = !1;
                if (
                  (e.result.viewmaps.forEach((o) => {
                    2 == o.viewType && (t += 1);
                  }),
                  (this.noViewMapFound =
                    !this.isMagicModeEnabled &&
                    "workflows" != this.collection &&
                    1 == t &&
                    null == l),
                  e.result.viewmaps.forEach((o) => {
                    "00000000" !== o.vType &&
                    2 == o.viewType &&
                    null == o.resourceId
                      ? ((i = o),
                        (this.viewMapId = o._id),
                        (this.viewMapType = o.vType),
                        (this.entireTypeViewMap = structuredClone(o)),
                        this.commonService.setResourceType(o.vType),
                        (this.typeReadSource = o.readSource),
                        (this.viewMapTypes[1] = { _id: o.vType }))
                      : "00000000" == o.vType &&
                          2 == o.viewType &&
                          (null == o.resourceId ||
                            (o.resourceId && "00000000" == o.resourceId))
                        ? ((this.viewMapTypes[0] = { _id: "00000000" }),
                          (a = o),
                          (d = !0),
                          (this.commonReadSource = o.readSource),
                          (this.entireCommonViewMap = structuredClone(o)))
                        : 4 == o.viewType
                          ? this.widgetViewMaps.push(structuredClone(o))
                          : 2 == o.viewType &&
                              o.resourceId &&
                              "00000000" != o.resourceId
                            ? ((i = o),
                              (this.viewMapId = o._id),
                              (this.entireTypeViewMap = structuredClone(o)),
                              (this.viewMapType = o.resourceId),
                              (this.viewMapTypes[1] = { _id: o.resourceId }),
                              this.commonService.setResourceType(o.vType))
                            : this.otherViewMaps.push(o);
                  }),
                  null != i)
                ) {
                  if (this.widgetViewMaps.length > 0) {
                    let v = [];
                    (0, n.aH)(this.widgetViewMaps, i.view.body, v),
                      (0, n.aH)(this.widgetViewMaps, i.view.header, v),
                      v.forEach((V) => {
                        let P = this.widgetViewMaps.find((F) => F._id == V);
                        this.widgetViewMapsInType.push(structuredClone(P));
                      }),
                      this.widgetViewMapsInType.forEach((V) => {
                        if (void 0 !== u) {
                          const [P, F, k, D, _] = (0, n.BT)(
                            V.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          y.push(...F);
                        }
                        (b = { ...b, ...o }), (this.canvasKeysInType = u);
                      });
                  }
                  this.commonService.setCompleteViewMap(i),
                    (this.viewMap = structuredClone(i.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    );
                  const [o, c, h, f, u, g] = (0, n.BT)(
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
                  let p = "",
                    b = o,
                    y = c || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, n.YW)(
                      i.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(p, b, y, s, r, g);
                }
                d && this.getGenericViewMap(a, r);
              }
              getGenericViewMap(e, l) {
                this.commonService.getUserCredentials();
                let i = e;
                if (null != i) {
                  if (this.widgetViewMaps.length > 0) {
                    let p = [];
                    (0, n.aH)(this.widgetViewMaps, i.view.body, p),
                      (0, n.aH)(this.widgetViewMaps, i.view.header, p),
                      p.forEach((b) => {
                        let y = this.widgetViewMaps.find((v) => v._id == b);
                        y &&
                          this.widgetViewMapsInCommon.push(structuredClone(y));
                      }),
                      this.widgetViewMapsInCommon.forEach((b) => {
                        if (((this.getFieldViewIds = []), void 0 !== c)) {
                          const [y, v, V, P, F] = (0, n.BT)(
                            b.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          g.push(...v);
                        }
                        (u = { ...u, ...t }), (this.canvasKeysInCommon = c);
                      });
                  }
                  (this.genericViewMapId = i._id),
                    this.commonService.setCompleteViewMap(i),
                    (this.genericViewMap = structuredClone(i.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [t, a, d, o, c, h] = (0, n.BT)(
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
                    u = t,
                    g = a || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, n.YW)(
                      i.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(f, u, g, !0, l, h);
                }
              }
              getViewData(e, l, s, r, i, t) {
                let a = (0, n.ZN)(l, "", [], e, "", "", "");
                const d = this.commonService.getUserCredentials(),
                  o = (0, n.p)(i?.readSource) ? 0 : i?.readSource;
                if (Object.keys(a).length > 1) {
                  a = this.resourceId
                    ? { ...a, query: `_id eq '${this.resourceId}' ` }
                    : { ...a, query: "_id eq 'readResource' " };
                  const c = {
                    orgs_id: d.orgId,
                    users_id: d.userId,
                    roles_id: d.roleId,
                    fields: a,
                    fieldViews: s.filter((h) => null != h),
                    conditionSource: `getSource eq ${r && null != this.commonReadSource ? this.commonReadSource : null != this.typeReadSource ? this.typeReadSource : o}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(c).subscribe(
                    (h) => {
                      if (
                        ((this.isLoading = !1),
                        "addResource" === this.resourceId)
                      ) {
                        const f =
                          this.commonService.getselectElementForAddResource();
                        console.log("SELECTED ELEMENT", f),
                          null != f &&
                            null ==
                              h.result.data[
                                `${this.collection.slice(0, -1)}types_id`
                              ] &&
                            (h.result.data[
                              `${this.collection.slice(0, -1)}types_id`
                            ] = f),
                          null != f &&
                            null == h.result.data.uniquecode &&
                            (h.result.data.uniquecode = f.uniquecode);
                      }
                      if (
                        (r
                          ? ((this.genericFields = h.result.fields),
                            (this.genericFieldViews = h.result.fieldView),
                            (this.genericdata = h.result.data || {}),
                            this.commonService.setViewInformation(
                              this.genericFields,
                              this.genericFieldViews,
                              this.genericdata,
                              !0,
                            ))
                          : ((this.fields = h.result.fields),
                            (this.fieldViews = h.result.fieldView),
                            (this.data = h.result.data || {}),
                            this.commonService.setViewInformation(
                              this.fields,
                              this.fieldViews,
                              this.data,
                              !1,
                            )),
                        r
                          ? (this.genericGridsterPolicy.header =
                              structuredClone(this.genericViewMap.header))
                          : (this.gridsterPolicy.header = structuredClone(
                              this.viewMap.header,
                            )),
                        r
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
                        r)
                      ) {
                        if ("addRecord" == this.resourceId) {
                          const f = this.commonService.getNavbarPolicy().body;
                          (0, n.ln)(f, this.navigationKey);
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
                      if (((0, n.fV)(this.commonService), r)) {
                        if (
                          ((this.widgetFieldsInCommon = h.result.fields.filter(
                            (g) => 109 == g.fType,
                          )),
                          (this.widgetCardFieldsInCommon =
                            h.result.fields.filter((g) => 15 == g.fType)),
                          void 0 !== this.canvasKeysInCommon &&
                            this.canvasKeysInCommon.length > 0)
                        ) {
                          let g = this.getCanvasChilds(
                            this.genericGridsterPolicy.body,
                            this.canvasKeysInCommon[0],
                          );
                          this.canvasKeysInCommon.forEach((b) => {
                            (this.widgetDataPerCanvasKeyInCommon[b] = {}),
                              (this.widgetDataPerCanvasKeyInCommon[b] =
                                h.result.data[b]);
                          }),
                            Object.keys(g || {}).forEach((b) => {
                              Object.keys(this.widgetViewMapsInCommon).forEach(
                                (v) => {
                                  this.widgetViewMapsInCommon[v]._id ==
                                    g[b].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[b] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[v],
                                      ));
                                },
                              );
                            });
                        }
                        let f = Object.keys(this.widgetsViewMapPerCardInCommon),
                          u = [];
                        h.result.fields.forEach((g) => {
                          "widgets" == g.dbConfig.source && u.push(g);
                        }),
                          f.forEach((g, p) => {
                            let y = this.widgetCardFieldsInCommon.filter(
                                (P) => P._id == g,
                              )[0].value,
                              v = this.widgetsViewMapPerCardInCommon[g],
                              V = h.result.data[
                                this.canvasKeysInCommon[0]
                              ].filter((P) => P._id == y)[0];
                            (this.widgetDataPerIdInCommon[g] = V),
                              (0, n.BD)(
                                v.view.header,
                                structuredClone(u),
                                h.result.fieldView,
                                structuredClone(V),
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInCommon,
                          );
                      } else {
                        if (
                          ((this.widgetFieldsInType = h.result.fields.filter(
                            (g) => 109 == g.fType,
                          )),
                          (this.widgetCardFieldsInType = h.result.fields.filter(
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
                          for (let b of this.canvasKeysInType) {
                            let y = this.getCanvasChilds(
                              this.gridsterPolicy.body,
                              b,
                            );
                            g = { ...g, ...y };
                          }
                          Object.keys(g || {}).forEach((b) => {
                            Object.keys(this.widgetViewMapsInType).forEach(
                              (v) => {
                                this.widgetViewMapsInType[v]._id ==
                                  g[b].viewMapId &&
                                  (this.widgetsViewMapPerCardInType[b] =
                                    structuredClone(
                                      this.widgetViewMapsInType[v],
                                    ));
                              },
                            );
                          }),
                            this.canvasKeysInType.forEach((b) => {
                              (this.widgetDataPerCanvasKeyInType[b] = {}),
                                (this.widgetDataPerCanvasKeyInType[b] =
                                  h.result.data[b]);
                            });
                        }
                        let f = Object.keys(this.widgetsViewMapPerCardInType),
                          u = [];
                        h.result.fields.forEach((g) => {
                          "widgets" == g.dbConfig.source && u.push(g);
                        }),
                          f.forEach((g, p) => {
                            let y = this.widgetCardFieldsInType.filter(
                              (P) => P._id == g,
                            )[0].value;
                            Array.isArray(y) && (y = y[0]);
                            let v = this.widgetsViewMapPerCardInType[g],
                              V = {};
                            this.canvasKeysInType.forEach((P) => {
                              h.result.data[P].forEach((k) => {
                                k._id == y && (V = structuredClone(k));
                              });
                            }),
                              (this.widgetDataPerIdInType[g] =
                                structuredClone(V)),
                              (0, n.BD)(
                                v.view.header,
                                structuredClone(u),
                                structuredClone(h.result.fieldView),
                                structuredClone(V),
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInType,
                          ),
                          this.widgetReadInType(h.result.data);
                      }
                      r
                        ? this.restoreLayoutOfGenericPolicy()
                        : this.restoreLayoutOfTypePolicy(),
                        t &&
                          Object.keys(t).length > 0 &&
                          this.fetchTabData(t, h.result.fieldView),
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
                    (h) => {
                      console.log("!! error from read"),
                        this.commonService.setMagicModeLoaderListener(!1),
                        (this.isLoading = !1);
                    },
                  );
                } else
                  (this.isLoading = !1),
                    r
                      ? ((this.genericGridsterPolicy.header = {}),
                        (this.genericGridsterPolicy.body = {}))
                      : ((this.gridsterPolicy.header = {}),
                        (this.gridsterPolicy.body = {}));
              }
              fetchTabData(e, l) {
                let s = Object.keys(e),
                  r = {};
                for (let i of l)
                  r[i._id] = {
                    x: i.view[1240]?.layout?.x,
                    field_id: i.fields_id,
                  };
                for (let i of s) {
                  let t = e[i],
                    a = "",
                    d = 1 / 0;
                  for (let c of t)
                    null != r[c] &&
                      r[c].x < d &&
                      ((a = r[c].field_id), (d = r[c].x));
                  let o = {
                    tabKey: a,
                    viewMapId: "00000058",
                    tabContainerId: i,
                  };
                  if (o.tabKey && o.viewMapId && o.tabContainerId) {
                    let c = {},
                      h = !1;
                    this.entireTypeViewMap &&
                    this.entireTypeViewMap._id == o.viewMapId
                      ? (c = structuredClone(this.entireTypeViewMap))
                      : this.entireCommonViewMap &&
                        this.entireCommonViewMap._id == o.viewMapId &&
                        ((h = !0),
                        (c = structuredClone(this.entireCommonViewMap)));
                    let f = c.view?.body[o.tabContainerId]?.childs;
                    if (f) {
                      let u = f[o.tabKey].childs;
                      if ((console.log("This is the viewMap", u), u)) {
                        let g = {},
                          p = [];
                        (0, n.t0)(u, g, p, "", [], []),
                          this.getTabData("", g, p, o, h),
                          console.log("These are the keys", g, p, u);
                      }
                    }
                  }
                }
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((l) => {
                  let s = this.widgetsViewMapPerCardInType[l._id];
                  const [r, i, t, a, d] = (0, n.BT)(s.view, {}, []);
                  let o = Object.keys(r);
                  this.widgetFieldsInType.forEach((c) => {
                    if (o.includes(c.key)) {
                      let h = l.value;
                      Array.isArray(h) && (h = h[0]);
                      let f = [];
                      this.canvasKeysInType.forEach((v) => {
                        e[v].forEach((P) => {
                          P._id == h && (f = P);
                        });
                      });
                      let u = f;
                      const g = this.commonService.getUserCredentials(),
                        p = {
                          orgs_id: g.orgId,
                          users_id: g.userId,
                          roles_id: g.roleId,
                          resourceId: u?._id,
                          fields: {},
                        };
                      p.fields[c.key] = 1;
                      let b = `[${u?.parameters?.map((v) => `'${v}'`).join(",")}]`,
                        y = `[${u?.resourceId.map((v) => `'${v}'`).join(",")}]`;
                      (p.fields.query = `parameters in ${b} and timeRange eq ${u?.timeRange} and resourceId in ${y} and source eq '${u?.source}' and mathOperation eq '${u?.mathOperation}'`),
                        this.backendService.readWidget(p).subscribe((v) => {
                          let V = u.options;
                          (V.series.data = v.body.result.data[c.key]),
                            (0, n.DG)(s.view.body, c.key, V),
                            this.commonService.setWidgetDataListener(l._id);
                        });
                    }
                  });
                });
              }
              widgetReadInCommon(e) {
                this.widgetCardFieldsInCommon.forEach((l) => {
                  let s = this.widgetsViewMapPerCardInCommon[l._id];
                  console.log("widgetCardViewMap ", s);
                  const [r, i, t, a, d] = (0, n.BT)(s?.view, {}, []);
                  let o = Object.keys(r);
                  this.widgetFieldsInCommon.forEach((c) => {
                    if (o.includes(c.key)) {
                      console.log("This is the viewMap");
                      let h = l.value,
                        f = [];
                      this.canvasKeysInCommon.forEach((v) => {
                        f = e[v].filter((V) => V._id == h);
                      });
                      let u = f[0];
                      const g = this.commonService.getUserCredentials(),
                        p = {
                          orgs_id: g.orgId,
                          users_id: g.userId,
                          roles_id: g.roleId,
                          resourceId: u?._id,
                          fields: {},
                        };
                      p.fields[c.key] = 1;
                      let b = `[${u?.parameters?.map((v) => `'${v}'`).join(",")}]`,
                        y = `[${u?.resourceId.map((v) => `'${v}'`).join(",")}]`;
                      (p.fields.query = `parameters in ${b} and timeRange eq ${u?.timeRange} and resourceId in ${y} and source eq '${u?.source}' and mathOperation eq '${u?.mathOperation}'`),
                        this.backendService.readWidget(p).subscribe((v) => {
                          let V = u.options;
                          (V.series.data = v.body.result.data[c.key]),
                            (0, n.DG)(s.view.body, c.key, V),
                            this.commonService.setWidgetDataListener(l._id);
                        });
                    }
                  });
                });
              }
              getCanvasChilds(e, l) {
                if (void 0 !== e)
                  for (let s in e) {
                    if (
                      e[s].key == l &&
                      !(0, n.p)(e[s].childs) &&
                      void 0 !== e[s].childs
                    )
                      return e[s].childs;
                    if (!(0, n.p)(e[s].childs) && void 0 !== e[s].childs) {
                      let r = this.getCanvasChilds(e[s].childs, l);
                      if (r) return r;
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
                  l = this.isMagicModeEnabled;
                e.forEach((s) => {
                  const r = (0, n.XK)(
                      s[1240].childs,
                      w.Fv,
                      "1240",
                      l,
                      this.commonService,
                    ),
                    i = Math.max(r.maxHeight[0], r.maxHeight[1]);
                  (s[1240].layout.rows = Math.ceil(1.5 * i) + 3),
                    (this.genericContainerHeight = 1.5 * i * 16 + 48);
                });
              }
              restoreLayoutOfTypePolicy() {
                if (this.gridsterPolicy.body) {
                  const e = (0, n.qp)(this.gridsterPolicy.body, "1240", 26, []),
                    l = this.isMagicModeEnabled;
                  e.forEach((s) => {
                    const r = (0, n.XK)(
                        s[1240].childs,
                        w.Fv,
                        "1240",
                        l,
                        this.commonService,
                      ),
                      i = Math.max(r.maxHeight[0], r.maxHeight[1]);
                    s[1240].layout.rows = Math.ceil(1.5 * i) + 5;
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
                          const l =
                            this.commonService.getselectElementForAddResource();
                          this.genericGridsterPolicy.header[e] &&
                            (this.genericGridsterPolicy.header[e].fValue =
                              `Add ${l?.name}`),
                            this.genericGridsterPolicy.header[e][1240] &&
                              (this.genericGridsterPolicy.header[
                                e
                              ][1240].fValue = `Add ${l?.name}`);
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
                  let s = this.commonService.getGlobalFormValue();
                  const r = (0, n.zx)(s.oldValue, s.newValue, !1);
                  let i = Object.keys(r),
                    t = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      i,
                    );
                  i.length > 0 &&
                    (t = t.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, i),
                    ));
                  let a = w.an;
                  const d = Object.keys(r);
                  for (let o of d) {
                    const c = t.find((h) => h[o]);
                    if (
                      c &&
                      ((a = (0, n.dl)(c[o], r, o, this.snackBar)), a === w.an)
                    )
                      return;
                  }
                  if (a === w.MR) {
                    const o = this.commonService.getUserCredentials(),
                      c = {
                        orgs_id: o.orgId,
                        users_id: o.userId,
                        roles_id: o.roleId,
                        data: [r],
                        collection: this.collection,
                        viewMapId: this.genericViewMapId,
                        action: 1,
                      };
                    Object.keys(r).length > 0 &&
                      ((this.isBodyLoading = !0),
                      this.bodyContainer &&
                        ((this.gridInits = 0),
                        (this.bodyContainer.nativeElement.style.display =
                          "none")),
                      null == this.timeOutId && this.loaderFallBackCondition(),
                      this.backendService.write(c).subscribe(
                        (h) => {
                          let f = (0, n.wI)(h.data);
                          if (f.success) {
                            let u = !1;
                            if (
                              (h.data.forEach((g) => {
                                w.UP.includes(g.status) ||
                                  ((u = !0),
                                  this.snackBar.openFromComponent(
                                    M.B,
                                    (0, n.Wq)([], g.message, "write"),
                                  ));
                              }),
                              !u)
                            ) {
                              this.commonService.resetGlobalFormValue();
                              const g =
                                this.activatedRoute.snapshot.queryParams;
                              let p = this.commonService.getDeveloperMode(),
                                b = this.commonService.getDeveloperAccess();
                              1 == p &&
                                0 == b &&
                                ((p = !1),
                                this.commonService.setDeveloperModeSubscription(
                                  p,
                                )),
                                this.snackBar.openFromComponent(
                                  M.B,
                                  (0, n.Wq)(h.data, h.message),
                                ),
                                this.route.navigate(["/list"], {
                                  queryParams: {
                                    collection: g.collection,
                                    collectionId: g.collectionId,
                                    tabId: g.tabId,
                                    developer: p,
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
                                M.B,
                                (0, n.Wq)(
                                  [],
                                  h.data[f.failedIndex || 0].message,
                                  "write",
                                ),
                              );
                        },
                        (h) => {
                          this.snackBar.openFromComponent(
                            M.B,
                            (0, n.Wq)([], h.error.message),
                          );
                        },
                      )),
                      console.log("Add Record has been called");
                  } else
                    this.snackBar.openFromComponent(
                      M.B,
                      (0, n.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addResource(e) {
                if ("addResource" == this.resourceId) {
                  let s = this.commonService.getGlobalFormValue();
                  const r = (0, n.zx)(s.oldValue, s.newValue, !1);
                  console.log(
                    "THESE ARE THE VALUES FROM FORM",
                    s.oldValue,
                    s.newValue,
                    r,
                  );
                  let i = Object.keys(r),
                    t = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      i,
                    );
                  i.length > 0 &&
                    (t = t.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, i),
                    ));
                  let a = w.an;
                  const d = Object.keys(r);
                  for (let o of d) {
                    const c = t.find((h) => h[o]);
                    if (
                      c &&
                      ((a = (0, n.dl)(c[o], r, o, this.snackBar)), a === w.an)
                    )
                      return;
                  }
                  if (a === w.MR) {
                    r[
                      this.collection.substring(0, this.collection.length - 1) +
                        "types_id"
                    ] = this.resourceType;
                    const c = this.commonService.getUserCredentials(),
                      h = {
                        orgs_id: c.orgId,
                        users_id: c.userId,
                        roles_id: c.roleId,
                        data: [r],
                        collection: this.collection,
                        viewMapId: [this.genericViewMapId],
                        action: 1,
                        typeId: this.resourceType,
                      };
                    this.viewMapId && h.viewMapId.push(this.viewMapId),
                      Object.keys(r).length > 0 &&
                        (console.log("updated data in global save", h),
                        (this.isBodyLoading = !0),
                        this.bodyContainer &&
                          ((this.gridInits = 0),
                          (this.bodyContainer.nativeElement.style.display =
                            "none")),
                        null == this.timeOutId &&
                          this.loaderFallBackCondition(),
                        this.backendService.write(h).subscribe(
                          (f) => {
                            let u = (0, n.wI)(f.data);
                            if (u.success) {
                              let g = !1,
                                p = this.commonService.getDeveloperMode(),
                                b = this.commonService.getDeveloperAccess();
                              if (
                                (1 == p &&
                                  0 == b &&
                                  ((p = !1),
                                  this.commonService.setDeveloperModeSubscription(
                                    p,
                                  )),
                                f.data.forEach((y) => {
                                  w.UP.includes(y.status) ||
                                    ((g = !0),
                                    this.snackBar.openFromComponent(
                                      M.B,
                                      (0, n.Wq)([], y.message, "write"),
                                    ));
                                }),
                                g)
                              )
                                this.snackBar.openFromComponent(
                                  M.B,
                                  (0, n.Wq)([], f.data[0].message, "write"),
                                );
                              else {
                                this.snackBar.openFromComponent(
                                  M.B,
                                  (0, n.Wq)(f.data, f.message),
                                );
                                const y =
                                  this.activatedRoute.snapshot.queryParams;
                                if (
                                  (this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: y.collection,
                                      collectionId: y.collectionId,
                                      tabId: y.tabId,
                                      developer: p,
                                    },
                                  }),
                                  !g)
                                ) {
                                  const v =
                                    this.activatedRoute.snapshot.queryParams;
                                  this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: v.collection,
                                      collectionId: v.collectionId,
                                      tabId: v.tabId,
                                      developer: p,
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
                                  M.B,
                                  (0, n.Wq)(
                                    [],
                                    f.data[u.failedIndex || 0].message,
                                    "write",
                                  ),
                                );
                          },
                          (f) => {
                            console.log("!! error from updateAPI"),
                              this.snackBar.openFromComponent(
                                M.B,
                                (0, n.Wq)([], f.error.message),
                              );
                          },
                        ));
                  } else
                    this.snackBar.openFromComponent(
                      M.B,
                      (0, n.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let l,
                    s,
                    r = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let t = (0, n.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== t && (l = t);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let t = (0, n.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== t && (s = t);
                  }
                  if (void 0 !== l && null == s) {
                    let t = [];
                    Object.keys(l.childs).forEach((d) => {
                      t.push(l.childs[d][1240].layout);
                    }),
                      (r = {
                        widgets: structuredClone(Object.values(l.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: l.key,
                          viewMapId: this.entireCommonViewMap._id,
                          viewMap: this.entireCommonViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: t,
                      });
                  } else if (null == l && void 0 !== s) {
                    let t = [];
                    Object.keys(s.childs).forEach((d) => {
                      t.push(s.childs[d][1240].layout);
                    }),
                      (r = {
                        widgets: structuredClone(Object.values(s.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: s.key,
                          viewMapId: this.entireTypeViewMap._id,
                          viewMap: this.entireTypeViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: t,
                      });
                  } else console.error("No Canvas Found");
                  this.dialog.open(K.I, {
                    height: "75vh",
                    width: "60vw",
                    data: r,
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
                const l = this.commonService.getGlobalFormValue(),
                  s = (0, n.zx)(l.oldValue, l.newValue);
                console.log("Global Submit has been called", l);
                let r = Object.keys(s),
                  i = this.findMatchingFields(
                    this.genericGridsterPolicy.body,
                    r,
                  );
                r.length > 0 &&
                  (i = i.concat(
                    this.findMatchingFields(this.gridsterPolicy.body, r),
                  ));
                let t = w.MR;
                if (!this.isMagicModeEnabled) {
                  const d = Object.keys(s);
                  for (let o of d) {
                    const c = i.find((h) => h[o]);
                    if (
                      c &&
                      ((t = (0, n.dl)(c[o], s, o, this.snackBar)), t === w.an)
                    )
                      return;
                  }
                }
                if (0 == Object.keys(s).length)
                  return void this.snackBar.openFromComponent(M.B, {
                    duration: 2e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "No changes to save" },
                  });
                let a = {};
                if (
                  ((a =
                    (0, n.p)(e.partialEdit) || e.partialEdit
                      ? s
                      : (0, n.cg)(l.oldValue, l.newValue)),
                  t === w.MR)
                ) {
                  const d = this.commonService.getUserCredentials();
                  s._id = this.resourceId;
                  let o = {
                    orgs_id: d.orgId,
                    users_id: d.userId,
                    roles_id: d.roleId,
                    data: [a],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId],
                    action: 1,
                  };
                  this.viewMapId && o.viewMapId.push(this.viewMapId),
                    console.log("updated data in global save", o),
                    (this.isBodyLoading = !0),
                    this.bodyContainer &&
                      ((this.gridInits = 0),
                      (this.bodyContainer.nativeElement.style.display =
                        "none")),
                    null == this.timeOutId && this.loaderFallBackCondition(),
                    this.backendService.updateAPI(o).subscribe(
                      (c) => {
                        let h = (0, n.wI)(c.data);
                        if (h.success) {
                          const f = c.data[0].data;
                          (this.data = { ...this.data, ...f }),
                            (this.genericdata = { ...this.genericdata, ...f }),
                            this.viewMap &&
                              (this.makePolicy(),
                              this.restoreLayoutOfTypePolicy()),
                            this.makeGenericPolicy(),
                            this.restoreLayoutOfGenericPolicy(),
                            this.commonService.resetGlobalFormValue(),
                            this.snackBar.openFromComponent(
                              M.B,
                              (0, n.Wq)(c.data, c.message),
                            );
                        } else
                          this.snackBar.openFromComponent(
                            M.B,
                            (0, n.Wq)([], c.data[h.failedIndex || 0].message),
                          );
                      },
                      (c) => {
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
                            M.B,
                            (0, n.Wq)([], ""),
                          );
                      },
                    );
                }
              }
              findMatchingFields(e, l) {
                let s = [];
                for (const r in e) {
                  const i = e[r];
                  let t;
                  if (
                    (i.key &&
                      ((t = l.indexOf(i.key)),
                      -1 !== t && (s.push({ [i.key]: i }), l.splice(t, 1))),
                    i.childs)
                  ) {
                    const a = this.findMatchingFields(i.childs, l);
                    s = s.concat(a);
                  }
                  if (0 === l.length) break;
                }
                return s;
              }
              deleteWidgetField(e) {
                const l = this.commonService.getUserCredentials(),
                  s = {
                    orgs_id: l.orgId,
                    users_id: l.userId,
                    roles_id: l.roleId,
                    collection: "fields",
                    resourceIds: [e._id],
                  };
                (this.isBodyLoading = !0),
                  this.bodyContainer &&
                    ((this.gridInits = 0),
                    (this.bodyContainer.nativeElement.style.display = "none")),
                  null == this.timeOutId && this.loaderFallBackCondition(),
                  this.backendService.delete(s).subscribe(
                    (r) => {
                      console.log("!! response from delete"),
                        this.deleteWidgetFieldView(e);
                    },
                    (r) => {
                      console.log("!! error from delete");
                    },
                  );
              }
              deleteWidgetFieldView(e) {
                const l = this.commonService.getUserCredentials();
                this.backendService
                  .delete({
                    orgs_id: l.orgId,
                    users_id: l.userId,
                    roles_id: l.roleId,
                    collection: "fieldviews",
                    resourceIds: [e.fieldviews_id],
                  })
                  .subscribe(
                    (r) => {
                      this.removeWidgetFromViewMap(e);
                    },
                    (r) => {},
                  );
              }
              removeWidgetFromViewMap(e) {
                let s,
                  l = !1;
                if (e.fieldviews_id) {
                  let r = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireCommonViewMap.view.body,
                      e.fieldviews_id,
                    ),
                    i = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireTypeViewMap.view.body,
                      e.fieldviews_id,
                    );
                  if (
                    (r && !i
                      ? ((l = (0, n.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (s = this.entireCommonViewMap))
                      : !r &&
                        i &&
                        ((l = (0, n.QM)(
                          this.entireTypeViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (s = this.entireTypeViewMap)),
                    l)
                  ) {
                    const t = this.commonService.getUserCredentials();
                    this.backendService
                      .updateAPI({
                        orgs_id: t.orgId,
                        users_id: t.userId,
                        roles_id: t.roleId,
                        data: [{ _id: s._id, view: s.view }],
                        action: 1,
                        collection: "viewmaps",
                      })
                      .subscribe(
                        (o) => {
                          let c = (0, n.wI)(o.data);
                          c.success
                            ? this.updateResource(e, s, r, i)
                            : this.snackBar.openFromComponent(
                                M.B,
                                (0, n.Wq)(
                                  [],
                                  o.data[c.failedIndex || 0].message,
                                ),
                              );
                        },
                        (o) => {},
                      );
                  }
                }
              }
              updateResource(e, l, s, r) {
                let a,
                  i = [],
                  t = [];
                s && !r
                  ? ((t = structuredClone(this.widgetCardFieldsInCommon)),
                    (a = this.widgetDataPerCanvasKeyInCommon))
                  : !s &&
                    r &&
                    ((t = structuredClone(this.widgetCardFieldsInType)),
                    (a = this.widgetDataPerCanvasKeyInType));
                let d = {};
                void 0 !== a[e.canvasId] &&
                  a[e.canvasId].forEach((h) => {
                    h._id !== e.resourceId && i.push(h._id);
                  }),
                  (d._id = this.resourceId),
                  (d[e.canvasId] = i);
                const o = this.commonService.getUserCredentials(),
                  c = {
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
                    data: [d],
                    collection: this.collection,
                    viewMapId: l._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (c.typeId = this.viewMapType),
                  this.backendService.updateAPI(c).subscribe(
                    (h) => {
                      let f = (0, n.wI)(h.data);
                      f.success ||
                        this.snackBar.openFromComponent(
                          M.B,
                          (0, n.Wq)([], h.data[f.failedIndex || 0].message),
                        );
                    },
                    (h) => {},
                  );
              }
              checkIfFieldViewIsPresentInViewMap(e, l) {
                for (let s in e)
                  if (
                    e.hasOwnProperty(s) &&
                    (e[s].fieldviews_id === l ||
                      (e[s].childs &&
                        this.checkIfFieldViewIsPresentInViewMap(
                          e[s].childs,
                          l,
                        )))
                  )
                    return !0;
                return !1;
              }
              getTabData(e, l, s, r, i, t) {
                console.log(
                  "$getting generic view map",
                  i,
                  structuredClone(t),
                  r,
                );
                let a = (0, n.ZN)(l, "", [], e, "", "", "");
                const d = this.commonService.getUserCredentials(),
                  o = (0, n.p)(t?.readSource) ? 0 : t?.readSource;
                if (Object.keys(a).length > 1) {
                  const c = {
                    orgs_id: d.orgId,
                    users_id: d.userId,
                    roles_id: d.roleId,
                    fields: { ...a, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: s.filter((h) => null != h),
                    conditionSource: `getSource eq ${o}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(c).subscribe(
                    (h) => {
                      if (
                        (i
                          ? (this.genericFields.concat(h.result.fields),
                            this.genericFieldViews.concat(h.result.fieldView),
                            (this.genericdata = {
                              ...this.genericdata,
                              ...h.result.data,
                            }),
                            this.commonService.setViewInformation(
                              this.genericFields,
                              this.genericFieldViews,
                              this.genericdata,
                              !0,
                            ))
                          : (this.fields.concat(h.result.fields),
                            this.fieldViews.concat(h.result.fieldView),
                            (this.data = { ...this.data, ...h.result.data }),
                            this.commonService.setViewInformation(
                              this.fields,
                              this.fieldViews,
                              this.data,
                              !1,
                            )),
                        i)
                      ) {
                        (0, n.BD)(
                          this.genericGridsterPolicy.body[
                            r.tabContainerId
                          ][1240].childs[r.tabKey].childs,
                          h.result.fields,
                          h.result.fieldView,
                          this.genericdata,
                          0,
                          0,
                          0,
                          this.commonService,
                        );
                        const f = (0, n.qp)(
                            this.genericGridsterPolicy.body[
                              r.tabContainerId
                            ][1240].childs[r.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          u = this.commonService.getMagicMode();
                        f.forEach((g) => {
                          const p = (0, n.XK)(
                              g[1240].childs,
                              w.Fv,
                              "1240",
                              u,
                              this.commonService,
                            ),
                            b = Math.max(p.maxHeight[0], p.maxHeight[1]);
                          g[1240].layout.rows = Math.ceil(1.5 * b) + 5;
                        }),
                          (r.type = "policy"),
                          this.commonService.setTabPolicy(r),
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
                          this.gridsterPolicy.body[r.tabContainerId][1240]
                            .childs[r.tabKey].childs,
                          h.result.fields,
                          h.result.fieldView,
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
                        const f = (0, n.qp)(
                            this.gridsterPolicy.body[r.tabContainerId][1240]
                              .childs[r.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          u = this.commonService.getMagicMode();
                        f.forEach((g) => {
                          const p = (0, n.XK)(
                              g[1240].childs,
                              w.Fv,
                              "1240",
                              u,
                              this.commonService,
                            ),
                            b = Math.max(p.maxHeight[0], p.maxHeight[1]);
                          g[1240].layout.rows = Math.ceil(1.5 * b) + 5;
                        }),
                          (r.type = "policy"),
                          console.log("SETTING TAB POLICY", r),
                          this.commonService.setTabPolicy(r),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          this.commonService.setMagicModeLoaderListener(!1);
                      }
                      console.log("ADDINGAFECTE"),
                        (0, n.fV)(this.commonService);
                    },
                    (h) => {
                      console.log("!! error from read", h),
                        this.commonService.setMagicModeLoaderListener(!1),
                        (this.isLoading = !1);
                    },
                  );
                } else
                  (this.isLoading = !1),
                    i
                      ? ((this.genericGridsterPolicy.header = {}),
                        (this.genericGridsterPolicy.body = {}))
                      : ((this.gridsterPolicy.header = {}),
                        (this.gridsterPolicy.body = {}));
              }
              utcToEpoch(e) {
                const l = new Date(e);
                return Math.floor(l.getTime() / 1e3);
              }
              throwError(e) {
                this.snackBar.openFromComponent(M.B, (0, n.Wq)([], e));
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
                    (this.snackBar.openFromComponent(M.B, {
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
                }, w.Fb);
              }
              setBreadCrumb(e, l, s, r) {
                const i = { name: e.name, url: l, params: s };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  console.log(
                    "Main component.ts common setBreadCrumb ",
                    this.breadcrumb,
                    " crumb ",
                    i,
                  ),
                  (0, n.kT)(
                    this.route.url,
                    this.breadcrumb[this.breadcrumb.length - 2],
                  ))
                )
                  console.log("Detail component common if condition"),
                    (r =
                      JSON.parse(sessionStorage.getItem("poppedItem")) || []),
                    r?.push(this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.breadcrumb = this.breadcrumb.splice(
                      0,
                      this.breadcrumb.length - 1,
                    ));
                else {
                  const t = this.breadcrumb[this.breadcrumb.length - 1],
                    a = this.breadcrumb[this.breadcrumb.length - 2];
                  console.log("Detail component else common is here", t),
                    (!this.breadcrumb.length ||
                      (t &&
                        i &&
                        t.params.collectionId != i.params.collectionId) ||
                      t.params.tabId != i.params.tabId ||
                      (a && "graphical" == a.url && i.url == t.url) ||
                      (i.url != t.url &&
                        i.params.collectionId == t.params.collectionId)) &&
                      (console.log(
                        "Detail component.ts common else inside if stasified",
                      ),
                      ((a && "graphical" == a.url && i.url == t.url) ||
                        (t.params.collectionId != i.params.collectionId &&
                          t.params.tabId != i.params.tabId)) &&
                        this.breadcrumb.pop(),
                      console.log(
                        "Detail component.ts common breadcrumb ",
                        this.breadcrumb,
                      ),
                      this.breadcrumb.push(i));
                }
                this.commonService.setBreadcrumb(this.breadcrumb, r);
              }
              showReport(e) {
                if (this.reportHtml) {
                  const l = new Blob([this.reportHtml], { type: "text/html" }),
                    s = URL.createObjectURL(l);
                  window.open(s, "_blank");
                } else
                  this.snackBar.openFromComponent(M.B, {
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
              static #e = (this.ɵfac = function (l) {
                return new (l || C)(
                  m.Y36(R.v),
                  m.Y36(O.v),
                  m.Y36(E.F0),
                  m.Y36(E.gz),
                  m.Y36(H.ux),
                  m.Y36(B.uw),
                  m.Y36(j.$),
                );
              });
              static #i = (this.ɵcmp = m.Xpm({
                type: C,
                selectors: [["app-detail-view"]],
                viewQuery: function (l, s) {
                  if ((1 & l && m.Gf(J, 5), 2 & l)) {
                    let r;
                    m.iGM((r = m.CRH())) && (s.bodyContainer = r.first);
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
                template: function (l, s) {
                  1 & l &&
                    (m.TgZ(0, "div", 0, 1),
                    m.YNc(2, X, 1, 0, "app-breadcrumb", 2),
                    m.YNc(3, ee, 2, 1, "div", 3),
                    m.TgZ(4, "div", 4),
                    m.YNc(5, ie, 2, 1, "div", 5),
                    m.YNc(6, se, 1, 18, "app-ui-builder", 6),
                    m.YNc(7, oe, 1, 11, "app-ui-builder", 7),
                    m.qZA()(),
                    m.YNc(8, ae, 1, 0, "div", 8)),
                    2 & l &&
                      (m.xp6(2),
                      m.Q6J("ngIf", !s.isMagicModeEnabled),
                      m.xp6(1),
                      m.Q6J("ngIf", !s.isMagicModeEnabled),
                      m.xp6(2),
                      m.Q6J("ngIf", s.viewMapType && "widgets" == s.collection),
                      m.xp6(1),
                      m.Q6J(
                        "ngIf",
                        s.isPolicyPresent(s.genericGridsterPolicy.body),
                      ),
                      m.xp6(1),
                      m.Q6J("ngIf", !s.noViewMapFound && s.collectionType),
                      m.xp6(1),
                      m.Q6J("ngIf", s.isBodyLoading));
                },
                dependencies: [x.O5, x.PC, z.g, Y.q, Z.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:none}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:3}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.previewWindow[_ngcontent-%COMP%]{position:sticky;top:0;z-index:3;height:17rem;margin-bottom:1rem}',
                ],
              }));
            }
            return C;
          })(),
        },
      ];
      let ne = (() => {
        class C {
          static #e = (this.ɵfac = function (l) {
            return new (l || C)();
          });
          static #i = (this.ɵmod = m.oAB({ type: C }));
          static #t = (this.ɵinj = m.cJS({
            imports: [E.Bz.forChild(re), E.Bz],
          }));
        }
        return C;
      })();
      var le = I(7375),
        de = I(2604);
      let ce = (() => {
        class C {
          static #e = (this.ɵfac = function (l) {
            return new (l || C)();
          });
          static #i = (this.ɵmod = m.oAB({ type: C }));
          static #t = (this.ɵinj = m.cJS({
            imports: [x.ez, ne, de.h, le.MainModule],
          }));
        }
        return C;
      })();
    },
  },
]);
