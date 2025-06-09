"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [797],
  {
    5797: (he, G, E) => {
      E.r(G), E.d(G, { DetailViewModule: () => ce });
      var T = E(1896);
      function D(P, S, e, l, s, n, i) {
        try {
          var t = P[n](i),
            r = t.value;
        } catch (d) {
          return void e(d);
        }
        t.done ? S(r) : Promise.resolve(r).then(l, s);
      }
      var A = E(2181),
        q = E(8937),
        F = E(5500),
        M = E(6970),
        a = E(2426),
        v = E(5879),
        B = E(7700),
        H = E(4658),
        R = E(7462),
        O = E(2939),
        L = E(617),
        N = E(9206),
        U = E(9336);
      let W = (() => {
        class P {
          constructor(e, l, s, n, i) {
            (this.dialogRef = e),
              (this.commonService = l),
              (this.backendService = s),
              (this.router = n),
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
                  F.B,
                  (0, a.Wq)(
                    [],
                    "Please enter password that is not matching with the current password",
                  ),
                );
              else if (l && "" != this.currentPasswordElement.fValue) {
                const s = this.commonService.getUserCredentials(),
                  n = {
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                    oldPass: this.currentPasswordElement.fValue,
                    newPass: this.newPasswordElement.fValue,
                  };
                console.log("api input", n),
                  this.backendService.changePassword(n).subscribe(
                    (i) => {
                      console.log("resultsuccess", i),
                        this.snackBar.openFromComponent(
                          F.B,
                          (0, a.Wq)(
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
                          F.B,
                          (0, a.Wq)([], i.error.message, "changePassword"),
                        );
                    },
                  );
              } else if ("" == this.currentPasswordElement.fValue)
                return void this.snackBar.openFromComponent(
                  F.B,
                  (0, a.Wq)([], "Current Password field is mandatory."),
                );
            } else
              this.snackBar.openFromComponent(F.B, {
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
                    F.B,
                    (0, a.Wq)(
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
                  F.B,
                  (0, a.Wq)([], s.error.message, "mail"),
                );
              },
            );
          }
          close() {
            this.dialogRef.close();
          }
          static #e = (this.ɵfac = function (l) {
            return new (l || P)(
              v.Y36(B.so),
              v.Y36(H.v),
              v.Y36(R.v),
              v.Y36(T.F0),
              v.Y36(O.ux),
            );
          });
          static #i = (this.ɵcmp = v.Xpm({
            type: P,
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
                (v.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                v._uU(3, "Change Password "),
                v.qZA(),
                v.TgZ(4, "mat-icon", 3),
                v.NdJ("click", function () {
                  return s.close();
                }),
                v.qZA()(),
                v.TgZ(5, "div", 4)(6, "div", 5)(7, "div", 6),
                v._UZ(8, "app-textbox", 7),
                v.qZA(),
                v.TgZ(9, "div", 8),
                v._UZ(10, "app-textbox", 7),
                v.qZA()()(),
                v.TgZ(11, "div", 9)(12, "app-button", 10),
                v.NdJ("click", function () {
                  return s.forgotClicked();
                }),
                v.qZA(),
                v.TgZ(13, "app-button", 10),
                v.NdJ("click", function (i) {
                  return s.updateClicked(i);
                }),
                v.qZA()()()),
                2 & l &&
                  (v.xp6(8),
                  v.Q6J("element", s.currentPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  v.xp6(2),
                  v.Q6J("element", s.newPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  v.xp6(2),
                  v.Q6J("element", s.forgotPassBtn),
                  v.xp6(1),
                  v.Q6J("element", s.updateBtn));
            },
            dependencies: [L.Hw, N.r, U.X],
            styles: [
              ".changePasswordModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;position:absolute;top:0;right:0;left:0}.wholeModal[_ngcontent-%COMP%]{height:100%;width:100%;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529;font-size:12px}.changePassModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;padding:0 24px;bottom:0;position:absolute;right:0;left:0}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.changePasswordModalBody[_ngcontent-%COMP%]{min-height:58%;max-height:68%;display:flex;align-items:center;justify-content:center;position:absolute;inset:40px 0}.textboxContainerDiv[_ngcontent-%COMP%]{display:flex;height:70%;flex-direction:column;width:90%;justify-content:space-evenly}",
            ],
          }));
        }
        return P;
      })();
      var x = E(1960),
        j = E(1310),
        $ = E(6814),
        z = E(7767),
        Y = E(796),
        Z = E(5013);
      const J = ["bodyContainer"];
      function X(P, S) {
        1 & P && v._UZ(0, "app-breadcrumb");
      }
      function Q(P, S) {
        if ((1 & P && v._UZ(0, "app-ui-builder", 11), 2 & P)) {
          const e = v.oxw(2);
          v.Q6J("bgColor", "#fff")(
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
      function ee(P, S) {
        if (
          (1 & P &&
            (v.TgZ(0, "div", 9),
            v.YNc(1, Q, 1, 8, "app-ui-builder", 10),
            v.qZA()),
          2 & P)
        ) {
          const e = v.oxw();
          v.xp6(1), v.Q6J("ngIf", e.genericGridsterPolicy.header);
        }
      }
      function ie(P, S) {
        if (
          (1 & P &&
            (v.TgZ(0, "div", 12), v._UZ(1, "app-preview-window", 13), v.qZA()),
          2 & P)
        ) {
          const e = v.oxw();
          v.xp6(1), v.Q6J("widgetTypeId", e.viewMapType);
        }
      }
      const te = function (P, S, e, l) {
        return {
          height: P,
          display: "block",
          "box-shadow": S,
          position: e,
          "z-index": l,
        };
      };
      function se(P, S) {
        if ((1 & P && v._UZ(0, "app-ui-builder", 14), 2 & P)) {
          const e = v.oxw();
          v.Q6J(
            "ngStyle",
            v.l5B(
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
      function oe(P, S) {
        if ((1 & P && v._UZ(0, "app-ui-builder", 15), 2 & P)) {
          const e = v.oxw();
          v.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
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
      function re(P, S) {
        1 & P && v._UZ(0, "div", 16);
      }
      const ae = [
        {
          path: "",
          component: (() => {
            class P {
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
                        let n = l.view.body[e.tabContainerId].childs;
                        if (n) {
                          let i = n[e.tabKey]?.childs;
                          if (i) {
                            let t = {},
                              r = [];
                            (0, a.t0)(i, t, r, "", [], []),
                              this.getTabData("", t, r, e, s);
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
                      ("load" == e.action ? setTimeout : (s) => s())(() => {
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
                        if ("valuechange" != e.type) {
                          let s = function (i, t, r = 2) {
                            if (i.hasOwnProperty(t)) return [i[t], !0];
                            if (r > 0)
                              for (const d in i)
                                if ("object" == typeof i[d] && null !== i[d]) {
                                  const [o, h] = s(i[d], t, r - 1);
                                  if (h) return [o, !0];
                                }
                            return [void 0, !1];
                          };
                          if (
                            (console.log("HARDCODE AFFECTED TRIGGERED", e),
                            "rules" == this.collection)
                          )
                            if ("noCond" == e.changed) {
                              let i = "";
                              Object.keys(
                                this.genericGridsterPolicy.body,
                              ).forEach((o) => {
                                15 ==
                                  this.genericGridsterPolicy.body[o][1240]
                                    .valRepresentation && (i = o);
                              });
                              const r =
                                this.genericGridsterPolicy.body[i].childs;
                              Object.keys(r).forEach((o, h) => {
                                r[o][1240].isVisible = h <= e.value;
                              }),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  childs:
                                    this.genericGridsterPolicy.body[
                                      "00030683"
                                    ][1240].childs,
                                  key: "kszxydqfeq",
                                });
                            } else if ("actionsId" == e.changed) {
                              let i = "";
                              Object.keys(
                                this.genericGridsterPolicy.body,
                              ).forEach((m) => {
                                15 ==
                                  this.genericGridsterPolicy.body[m][1240]
                                    .valRepresentation && (i = m);
                              });
                              const r = this.genericGridsterPolicy.body[i],
                                d = (0, a.ln)(r, "createrecorddetails"),
                                o = (0, a.ln)(r, "updaterecorddetails"),
                                h = (0, a.ln)(r, "abnActionForm"),
                                c = (0, a.ln)(r, "smstemplateForm");
                              setTimeout(() => {
                                (h[1240].isVisible =
                                  !!e.value.includes("00000024")),
                                  (c[1240].isVisible =
                                    !!e.value.includes("00000025")),
                                  (d[1240].isVisible =
                                    !!e.value.includes("00000026")),
                                  (o[1240].isVisible =
                                    !!e.value.includes("00000027"));
                              }, 0);
                            } else if ("rType" == e.changed) {
                              (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "noCond",
                              ).edit.isEditable = "2" == e.value;
                            } else if ("source" == e.changed) {
                              const i = [
                                  "resType1",
                                  "resType2",
                                  "resType3",
                                  "resType4",
                                  "resType5",
                                  "resType6",
                                ],
                                r = this.commonService
                                  .getNavbarFieldsData()
                                  .find((o) => o._id == e.value);
                              i.forEach((o) => {
                                ((0, a.ln)(
                                  this.genericGridsterPolicy.body,
                                  o,
                                ).edit.isEditable =
                                  r?.dbConfig?.collectionType),
                                  "load" != e.action &&
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: "",
                                      key: o,
                                    });
                              }),
                                ["resExpr1"].forEach((o) => {
                                  let h = (0, a.ln)(
                                    this.genericGridsterPolicy.body,
                                    o,
                                  );
                                  (h.relation.expr = `dbConfig.source eq '${r?.key}'`),
                                    console.log("resExprField ", h);
                                });
                            } else if ("resExprOrId1" == e.changed) {
                              let i = (0, a.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resExpr1",
                                ),
                                t = (0, a.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resId1",
                                );
                              (i.edit.isEditable = !e.value),
                                (t.edit.isEditable = e.value);
                            } else if ("timeOrSmpl1" == e.changed) {
                              let i = (0, a.ln)(
                                  this.genericGridsterPolicy.body,
                                  "minTime1",
                                ),
                                t = (0, a.ln)(
                                  this.genericGridsterPolicy.body,
                                  "minSmpl1",
                                );
                              (i[1240].isVisible = e.value),
                                (t[1240].isVisible = !e.value);
                            }
                          if (
                            "reprtResSrc" == e.changed &&
                            "meterlog" == e.type
                          ) {
                            let i = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "isExpr1",
                              ),
                              t = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "dtType",
                              ),
                              r = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "filters",
                              ),
                              d = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "paramVal",
                              ),
                              o = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "fieldVal",
                              ),
                              h = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "datatype",
                              ),
                              c = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "resExpr1",
                              ),
                              m = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "resId1",
                              );
                            if ("change" == e.action) {
                              (t[1240].fValue = []),
                                (t.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "dtType",
                                }),
                                (this.data.dtType = []),
                                (this.genericdata.dtType = []),
                                (c[1240].fValue = ""),
                                (c.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  key: "resExpr1",
                                }),
                                (this.data.resExpr1 = ""),
                                (this.genericdata.resExpr1 = ""),
                                (m[1240].fValue = []),
                                (m.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "resId1",
                                }),
                                (this.data.resId1 = []),
                                (this.genericdata.resId1 = []),
                                (r[1240].fValue = ""),
                                (r.fValue = ""),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  key: "filters",
                                }),
                                (this.data.filters = ""),
                                (d[1240].fValue = []),
                                (d.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "paramVal",
                                }),
                                (this.data.paramVal = []),
                                (o[1240].fValue = []),
                                (o.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "fieldVal",
                                }),
                                (this.data.fieldVal = []),
                                (i[1240].fValue = !1),
                                (i.fValue = !1),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: !1,
                                  key: "isExpr1",
                                }),
                                (this.genericdata.isExpr1 = !1);
                              let p =
                                this.commonService.getGlobalFormValue().newValue
                                  .commonfilters || {};
                              (p.dtType = []),
                                (p.resExpr1 = ""),
                                (p.resId1 = []),
                                (p.isExpr1 = !1),
                                this.commonService.setGlobalFormNewValue(
                                  "commonfilters",
                                  p,
                                ),
                                (p =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.reportfilters23 || {}),
                                (p.filters = ""),
                                this.commonService.setGlobalFormNewValue(
                                  "reportfilters23",
                                  p,
                                ),
                                (p =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.column || {}),
                                (p.paramVal = []),
                                (p.fieldVal = []),
                                this.commonService.setGlobalFormNewValue(
                                  "column",
                                  p,
                                );
                            }
                            if (
                              (console.log(
                                "THIS IS FIELD FILTERS",
                                structuredClone(r),
                              ),
                              e.value)
                            ) {
                              (t.edit.isEditable = !0),
                                (r.edit.isEditable = !0),
                                (o.edit.isEditable = !0);
                              let p = this.commonService
                                .getNavbarFieldsData()
                                .find((f) => f._id == e.value);
                              if (p) {
                                console.log(
                                  "$HARDCODE AFFECTED matching type12",
                                  p,
                                );
                                let f = [],
                                  y = this.commonService.getGlobalFormValue(),
                                  b = y.newValue.commonfilters.dtType,
                                  w = y.oldValue.commonfilters.dtType;
                                if (
                                  y.newValue.commonfilters?.hasOwnProperty(
                                    "dtType",
                                  )
                                )
                                  (f = b), f.length > 0 && f.push("00000000");
                                else if (w) {
                                  w.length > 0 && (f = ["00000000"]);
                                  for (let g of w)
                                    g._id
                                      ? f.push(g._id)
                                      : "object" != typeof g && f.push(g);
                                }
                                if (p.dbConfig?.collectionType) {
                                  (t.edit.isEditable = !0),
                                    (r.edit.isEditable = !0),
                                    (t.relation.source =
                                      p.key?.slice(0, -1) + "types");
                                  let g = [p.key];
                                  for (let k of f) g.push(k + "_pd");
                                  if (f.length > 0) {
                                    let k = p?.key?.slice(0, -1) + "types_id";
                                    (m.relation.source = `${p.key}`),
                                      (m.relation.expr = `${k} in [${f.map((u) => `'${u?._id || u?.key || u}'`)}]`),
                                      (c.relation.expr = `typeId in [${f.map((u) => `'${u?._id || u?.key || u}'`)}] and dbConfig.source in [${g.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id','resId','rId']`),
                                      (r.relation.expr = `typeId in [${f.map((u) => `'${u?._id || u?.key || u}'`)}] and dbConfig.source in [${g.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id']`),
                                      (o.relation.expr = `typeId in [${f.map((u) => `'${u?._id || u?.key || u}'`)}] and dbConfig.source eq '${p.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                  } else
                                    p?.key?.slice(0, -1),
                                      (m.relation.source = `${p.key}`),
                                      (m.relation.expr = ""),
                                      (c.relation.expr = `dbConfig.source in [${g.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id','rId','resId']`),
                                      (r.relation.expr = `dbConfig.source in [${g.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id']`),
                                      (o.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                  console.log(
                                    "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                  );
                                } else if (
                                  null != p.relation &&
                                  p.relation.source
                                ) {
                                  let g = this.commonService
                                    .getNavbarFieldsData()
                                    .find((k) => k.key == p?.relation?.source);
                                  if (
                                    (console.log(
                                      "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                      g,
                                    ),
                                    g && g.dbConfig?.collectionType)
                                  ) {
                                    (t.edit.isEditable = !0),
                                      (r.edit.isEditable = !0),
                                      (t.relation.source =
                                        g.key?.slice(0, -1) + "types");
                                    let k = [p.key];
                                    for (let u of f) k.push(u + "_pd");
                                    if (f.length > 0) {
                                      let u = g?.key?.slice(0, -1) + "types_id";
                                      (m.relation.source = `${g.key}`),
                                        (m.relation.expr = `${u} in [${f.map((I) => `'${I?._id || I?.key || I}'`)}]`),
                                        (c.relation.expr = `typeId in [${f.map((I) => `'${I?._id || I?.key || I}'`)}] and dbConfig.source in ['${g.key}'] and key nin ['check','name','_id','rId','resId']`),
                                        (r.relation.expr = `typeId in [${f.map((I) => `'${I?._id || I?.key || I}'`)}] and dbConfig.source in [${k.filter((I) => "" !== I).map((I) => `'${I}'`)}] and key nin ['check','name','_id']`),
                                        (o.relation.expr = `typeId in [${f.map((I) => `'${I?._id || I?.key || I}'`)}] and dbConfig.source eq '${p.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                    } else
                                      g?.key?.slice(0, -1),
                                        (m.relation.source = `${g.key}`),
                                        (m.relation.expr = ""),
                                        (c.relation.expr = `dbConfig.source in ['${g.key}'] and key nin ['check','name','_id','rId','resId']`),
                                        (r.relation.expr = `dbConfig.source in [${k.filter((I) => "" !== I).map((I) => `'${I}'`)}] and key nin ['check','name','_id']`),
                                        (o.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                  } else
                                    (t.edit.isEditable = !1),
                                      (t.relation.source = "fields"),
                                      (m.relation.source = "devices"),
                                      (m.relation.expr = ""),
                                      (c.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['check','name','_id','rId','resId']`),
                                      (r.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['check','name','_id']`),
                                      (o.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                } else
                                  (t.edit.isEditable = !1),
                                    (t.relation.source = "fields"),
                                    (m.relation.source = "devices"),
                                    (m.relation.expr = ""),
                                    (c.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['check','name','_id','rId','resId']`),
                                    (r.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['check','name','_id']`);
                                p && "devices" == p.key
                                  ? ((d.edit.isEditable = !0),
                                    (h.edit.isEditable = !0))
                                  : ((d.edit.isEditable = !1),
                                    (h.edit.isEditable = !1));
                              }
                            } else
                              (t.edit.isEditable = !1),
                                (r.edit.isEditable = !1),
                                (d.edit.isEditable = !1),
                                (o.edit.isEditable = !1),
                                (h.edit.isEditable = !1),
                                (t.relation.source = "fields"),
                                (m.relation.source = "devices"),
                                (m.relation.expr = "");
                          }
                          if ("dtType" == e.changed && "meterlog" == e.type) {
                            let i = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "filters",
                              ),
                              t = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "fieldVal",
                              ),
                              r = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "paramVal",
                              ),
                              d = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "resExpr1",
                              ),
                              o = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "resId1",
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
                                (d[1240].fValue = ""),
                                (d.fValue = ""),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  key: "resExpr1",
                                }),
                                (this.data.resExpr1 = ""),
                                (this.genericdata.resExpr1 = ""),
                                (o[1240].fValue = []),
                                (o.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "resId1",
                                }),
                                (this.data.resId1 = []),
                                (this.genericdata.resId1 = []),
                                (t[1240].fValue = []),
                                (t.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "fieldVal",
                                }),
                                (this.data.fieldVal = []),
                                (r[1240].fValue = []),
                                (r.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "paramVal",
                                }),
                                (this.data.paramVal = []);
                              let b =
                                this.commonService.getGlobalFormValue().newValue
                                  .reportfilters23 || {};
                              (b.filters = ""),
                                this.commonService.setGlobalFormNewValue(
                                  "reportfilters23",
                                  b,
                                ),
                                (b =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.column || {}),
                                (b.fieldVal = []),
                                (b.paramVal = []),
                                this.commonService.setGlobalFormNewValue(
                                  "column",
                                  b,
                                ),
                                (b =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.commonfilters || {}),
                                (b.resExpr1 = ""),
                                (b.resId1 = []),
                                this.commonService.setGlobalFormNewValue(
                                  "commonfilters",
                                  b,
                                );
                            }
                            let h = "",
                              c = "",
                              m = this.commonService.getGlobalFormValue(),
                              p = m.newValue.commonfilters.reprtResSrc,
                              f = m.oldValue.commonfilters.reprtResSrc;
                            c = m.newValue.commonfilters?.hasOwnProperty(
                              "reprtResSrc",
                            )
                              ? p
                              : f;
                            let y = this.commonService
                              .getNavbarFieldsData()
                              .find((b) => b._id == c);
                            if (
                              (y && (h = y.key),
                              e.value && Array.isArray(e.value))
                            ) {
                              let b = structuredClone(e.value);
                              b.length > 0 && b.push("00000000");
                              let w = [h];
                              if ("devices" == h)
                                for (let g of b)
                                  w.push(
                                    "object" == typeof g
                                      ? g._id + "_pd"
                                      : g + "_pd",
                                  );
                              if (b.length > 0) {
                                let g = y?.key?.slice(0, -1) + "types_id",
                                  k = y?.key;
                                if (y?.dbConfig?.collectionType)
                                  g = y?.key?.slice(0, -1) + "types_id";
                                else {
                                  let u = y?.relation?.source;
                                  (k = u), (g = u?.slice(0, -1) + "types_id");
                                }
                                (o.relation.source = `${k}`),
                                  (o.relation.expr = `${g} in [${b.map((u) => `'${u?._id || u?.key || u}'`)}]`),
                                  (d.relation.expr = y?.relation?.source
                                    ? `typeId in [${b.map((u) => `'${u?._id || u?.key || u}'`)}] and dbConfig.source in ['${y?.relation?.source}'] and key nin ['check','name','_id','rId','resId']`
                                    : `typeId in [${b.map((u) => `'${u?._id || u?.key || u}'`)}] and dbConfig.source in [${w.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id','rId','resId']`),
                                  (i.relation.expr = `typeId in [${b.map((u) => `'${u?._id || u?.key || u}'`)}] and dbConfig.source in [${w.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id']`),
                                  (t.relation.expr = `typeId in [${b.map((u) => `'${u?._id || u?.key || u}'`)}] and dbConfig.source eq '${h}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                              } else {
                                let g = y?.key?.slice(0, -1) + "types_id",
                                  k = y?.key;
                                if (y?.dbConfig?.collectionType)
                                  g = y?.key?.slice(0, -1) + "types_id";
                                else {
                                  let u = y?.relation?.source;
                                  (k = u), (g = u?.slice(0, -1) + "types_id");
                                }
                                (o.relation.source = `${k}`),
                                  (o.relation.expr = ""),
                                  (d.relation.expr = y?.relation?.source
                                    ? `dbConfig.source in ['${y?.relation?.source}'] and key nin ['check','name','_id','rId','resId']`
                                    : `dbConfig.source in [${w.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id','rId','resId']`),
                                  (i.relation.expr = `dbConfig.source in [${w.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id']`),
                                  (t.relation.expr = `dbConfig.source eq '${h}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                              }
                            } else {
                              let b = y?.key?.slice(0, -1) + "types_id",
                                w = y?.key;
                              if (y?.dbConfig?.collectionType)
                                b = y?.key?.slice(0, -1) + "types_id";
                              else {
                                let g = y?.relation?.source;
                                (w = g), (b = g?.slice(0, -1) + "types_id");
                              }
                              (o.relation.source = `${w}`),
                                (o.relation.expr = ""),
                                (d.relation.expr = `dbConfig.source eq '${h}'and key nin ['check','name','_id','rId','resId']`),
                                (i.relation.expr = `dbConfig.source eq '${h}' and key nin ['check','name','_id']`),
                                (t.relation.expr = `dbConfig.source eq '${h}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                            }
                          }
                          if (
                            "reprtResSrc" == e.changed &&
                            "matrix" == e.type
                          ) {
                            let i = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "isExpr1",
                              ),
                              t = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "dtType",
                              ),
                              r = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "filters",
                              ),
                              d = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "paramVal",
                              ),
                              o = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "fieldVal",
                              ),
                              h = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "rowValues",
                              ),
                              c = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "columnValues",
                              ),
                              m = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "operation",
                              ),
                              p = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "resExpr1",
                              ),
                              f = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "resId1",
                              );
                            if ("change" == e.action) {
                              (t[1240].fValue = []),
                                (t.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "dtType",
                                }),
                                (this.data.dtType = []),
                                (this.genericdata.dtType = []),
                                (p[1240].fValue = ""),
                                (p.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  key: "resExpr1",
                                }),
                                (this.data.resExpr1 = ""),
                                (this.genericdata.resExpr1 = ""),
                                (f[1240].fValue = []),
                                (f.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "resId1",
                                }),
                                (this.data.resId1 = []),
                                (this.genericdata.resId1 = []),
                                (r[1240].fValue = ""),
                                (r.fValue = ""),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  key: "filters",
                                }),
                                (this.data.filters = ""),
                                (m[1240].fValue = ""),
                                (m.fValue = ""),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  key: "operation",
                                }),
                                (this.data.operation = ""),
                                (d[1240].fValue = []),
                                (d.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "paramVal",
                                }),
                                (this.data.paramVal = []),
                                (o[1240].fValue = []),
                                (o.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "fieldVal",
                                }),
                                (this.data.fieldVal = []),
                                (i[1240].fValue = !1),
                                (i.fValue = !1),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: !1,
                                  key: "isExpr1",
                                }),
                                (this.genericdata.isExpr1 = !1),
                                (h[1240].fValue = []),
                                (h.fValue = []),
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
                              let y =
                                this.commonService.getGlobalFormValue().newValue
                                  .commonfilters || {};
                              (y.dtType = []),
                                (y.resExpr1 = ""),
                                (y.resId1 = []),
                                (y.isExpr1 = !1),
                                this.commonService.setGlobalFormNewValue(
                                  "commonfilters",
                                  y,
                                ),
                                (y =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.filtersform123 || {}),
                                (y.filters = ""),
                                (y.operation = ""),
                                this.commonService.setGlobalFormNewValue(
                                  "filtersform123",
                                  y,
                                ),
                                (y =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.columns123 || {}),
                                (y.columnValues = []),
                                this.commonService.setGlobalFormNewValue(
                                  "columns123",
                                  y,
                                ),
                                (y =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.rows123 || {}),
                                (y.rowValues = []),
                                this.commonService.setGlobalFormNewValue(
                                  "rows123",
                                  y,
                                ),
                                (y =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.values123 || {}),
                                (y.paramVal = []),
                                (y.fieldVal = []),
                                this.commonService.setGlobalFormNewValue(
                                  "values123",
                                  y,
                                );
                            }
                            if (e.value) {
                              t.edit.isEditable = !0;
                              let y = this.commonService
                                .getNavbarFieldsData()
                                .find((b) => b._id == e.value);
                              if (y) {
                                console.log(
                                  "$HARDCODE AFFECTED matching type12",
                                  y,
                                );
                                let b = [],
                                  w = this.commonService.getGlobalFormValue(),
                                  g = w.newValue.commonfilters.dtType,
                                  k = w.oldValue.commonfilters.dtType;
                                if (
                                  w.newValue.commonfilters?.hasOwnProperty(
                                    "dtType",
                                  )
                                )
                                  (b = g), b.length > 0 && b.push("00000000");
                                else if (k) {
                                  k.length > 0 && (b = ["00000000"]);
                                  for (let u of k)
                                    u._id
                                      ? b.push(u._id)
                                      : "object" != typeof u && b.push(u);
                                }
                                if (y.dbConfig?.collectionType) {
                                  (t.edit.isEditable = !0),
                                    (t.relation.source =
                                      y.key?.slice(0, -1) + "types");
                                  let u = [y.key];
                                  for (let I of b) u.push(I + "_pd");
                                  if (b.length > 0) {
                                    let I = y?.key?.slice(0, -1) + "types_id";
                                    (f.relation.source = `${y.key}`),
                                      (f.relation.expr = `${I} in [${b.map((V) => `'${V?._id || V?.key || V}'`)}]`),
                                      (p.relation.expr = `typeId in [${b.map((V) => `'${V?._id || V?.key || V}'`)}] and dbConfig.source in [${u.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id','resId','rId']`),
                                      (r.relation.expr = `typeId in [${b.map((V) => `'${V?._id || V?.key || V}'`)}] and dbConfig.source in [${u.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id']`),
                                      (o.relation.expr = `typeId in [${b.map((V) => `'${V?._id || V?.key || V}'`)}] and dbConfig.source eq '${y.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                  } else
                                    y?.key?.slice(0, -1),
                                      (f.relation.source = `${y.key}`),
                                      (f.relation.expr = ""),
                                      (p.relation.expr = `dbConfig.source in [${u.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id','rId','resId']`),
                                      (r.relation.expr = `dbConfig.source in [${u.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id']`),
                                      (o.relation.expr = `dbConfig.source eq '${y.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                  console.log(
                                    "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                  );
                                } else if (
                                  null != y.relation &&
                                  y.relation.source
                                ) {
                                  let u = this.commonService
                                    .getNavbarFieldsData()
                                    .find((I) => I.key == y?.relation?.source);
                                  if (
                                    (console.log(
                                      "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                      u,
                                    ),
                                    u && u.dbConfig?.collectionType)
                                  ) {
                                    (t.edit.isEditable = !0),
                                      (t.relation.source =
                                        u.key?.slice(0, -1) + "types");
                                    let I = [y.key];
                                    for (let V of b) I.push(V + "_pd");
                                    if (b.length > 0) {
                                      let V = u?.key?.slice(0, -1) + "types_id";
                                      (f.relation.source = `${u.key}`),
                                        (f.relation.expr = `${V} in [${b.map((C) => `'${C?._id || C?.key || C}'`)}]`),
                                        (p.relation.expr = `typeId in [${b.map((C) => `'${C?._id || C?.key || C}'`)}] and dbConfig.source in ['${u.key}'] and key nin ['check','name','_id','rId','resId']`),
                                        (r.relation.expr = `typeId in [${b.map((C) => `'${C?._id || C?.key || C}'`)}] and dbConfig.source in [${I.filter((C) => "" !== C).map((C) => `'${C}'`)}] and key nin ['check','name','_id']`),
                                        (o.relation.expr = `typeId in [${b.map((C) => `'${C?._id || C?.key || C}'`)}] and dbConfig.source eq '${y.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                    } else
                                      u?.key?.slice(0, -1),
                                        (f.relation.source = `${u.key}`),
                                        (f.relation.expr = ""),
                                        (p.relation.expr = `dbConfig.source in ['${u.key}'] and key nin ['check','name','_id','rId','resId']`),
                                        (r.relation.expr = `dbConfig.source in [${I.filter((C) => "" !== C).map((C) => `'${C}'`)}] and key nin ['check','name','_id']`),
                                        (o.relation.expr = `dbConfig.source eq '${y.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                  } else
                                    (t.edit.isEditable = !1),
                                      (t.relation.source = "fields"),
                                      (f.relation.source = "devices"),
                                      (f.relation.expr = ""),
                                      (p.relation.expr = `dbConfig.source eq '${y.key}' and key nin ['check','name','_id','rId','resId']`),
                                      (r.relation.expr = `dbConfig.source eq '${y.key}' and key nin ['check','name','_id']`),
                                      (o.relation.expr = `dbConfig.source eq '${y.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                } else
                                  (t.edit.isEditable = !1),
                                    (t.relation.source = "fields"),
                                    (f.relation.source = "devices"),
                                    (f.relation.expr = ""),
                                    (p.relation.expr = `dbConfig.source eq '${y.key}' and key nin ['check','name','_id','rId','resId']`),
                                    (r.relation.expr = `dbConfig.source eq '${y.key}' and key nin ['check','name','_id']`);
                                (d.edit.isEditable = !(
                                  !y ||
                                  ("devices" != y.key &&
                                    "consumptions" != y.key)
                                )),
                                  (m.edit.isEditable = !(
                                    !y || "devices" != y.key
                                  )),
                                  y && "devices" == y.key
                                    ? b.length > 0
                                      ? ((h.relation.expr = `typeId in [${b.map((u) => `'${u?._id || u?.key || u}'`)}] and key nin ['name','time','id'] and dbConfig.dbType eq 1`),
                                        (c.relation.expr = `typeId in [${b.map((u) => `'${u?._id || u?.key || u}'`)}] and key nin ['name','time','id'] and dbConfig.dbType eq 1`))
                                      : ((h.relation.expr =
                                          "key nin ['name','time','id'] and dbConfig.dbType eq 1"),
                                        (c.relation.expr =
                                          "key nin ['name','time','id'] and dbConfig.dbType eq 1"))
                                    : ((c.relation.expr = `dbConfig.source eq '${y.key}'`),
                                      (h.relation.expr = `dbConfig.source eq '${y.key}'`));
                              }
                            } else
                              (t.edit.isEditable = !1),
                                (d.edit.isEditable = !1),
                                (t.relation.source = "fields"),
                                (f.relation.source = "devices"),
                                (f.relation.expr = "");
                          }
                          if ("dtType" == e.changed && "matrix" == e.type) {
                            let i = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "filters",
                              ),
                              t = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "fieldVal",
                              ),
                              r = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "paramVal",
                              ),
                              d = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "resExpr1",
                              ),
                              o = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "resId1",
                              ),
                              h = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "rowValues",
                              ),
                              c = (0, a.ln)(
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
                                (d[1240].fValue = ""),
                                (d.fValue = ""),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  key: "resExpr1",
                                }),
                                (this.data.resExpr1 = ""),
                                (this.genericdata.resExpr1 = ""),
                                (o[1240].fValue = []),
                                (o.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "resId1",
                                }),
                                (this.data.resId1 = []),
                                (this.genericdata.resId1 = []),
                                (t[1240].fValue = []),
                                (t.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "fieldVal",
                                }),
                                (this.data.fieldVal = []),
                                (r[1240].fValue = []),
                                (r.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "paramVal",
                                }),
                                (this.data.paramVal = []);
                              let g =
                                this.commonService.getGlobalFormValue().newValue
                                  .filtersform123 || {};
                              (g.filters = ""),
                                this.commonService.setGlobalFormNewValue(
                                  "filtersform123",
                                  g,
                                ),
                                (g =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.values123 || {}),
                                (g.fieldVal = []),
                                (g.paramVal = []),
                                this.commonService.setGlobalFormNewValue(
                                  "values123",
                                  g,
                                ),
                                (g =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.commonfilters || {}),
                                (g.resExpr1 = ""),
                                (g.resId1 = []),
                                this.commonService.setGlobalFormNewValue(
                                  "commonfilters",
                                  g,
                                );
                            }
                            let m = "",
                              p = "",
                              f = this.commonService.getGlobalFormValue(),
                              y = f.newValue.commonfilters.reprtResSrc,
                              b = f.oldValue.commonfilters.reprtResSrc;
                            p = f.newValue.commonfilters?.hasOwnProperty(
                              "reprtResSrc",
                            )
                              ? y
                              : b;
                            let w = this.commonService
                              .getNavbarFieldsData()
                              .find((g) => g._id == p);
                            if (
                              (w && (m = w.key),
                              e.value && Array.isArray(e.value))
                            ) {
                              let g = structuredClone(e.value);
                              g.length > 0 && g.push("00000000");
                              let k = [m];
                              if ("devices" == m)
                                for (let u of g)
                                  k.push(
                                    "object" == typeof u
                                      ? u._id + "_pd"
                                      : u + "_pd",
                                  );
                              if (g.length > 0) {
                                let u = w?.key?.slice(0, -1) + "types_id",
                                  I = w?.key,
                                  V = !0;
                                if (w?.dbConfig?.collectionType)
                                  u = w?.key?.slice(0, -1) + "types_id";
                                else {
                                  let C = w?.relation?.source;
                                  (I = C),
                                    (u = C?.slice(0, -1) + "types_id"),
                                    (V = !1);
                                }
                                if (V) {
                                  (h[1240].fValue = []),
                                    (h.fValue = []),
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
                                  let C =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.columns123 || {};
                                  (C.columnValues = []),
                                    this.commonService.setGlobalFormNewValue(
                                      "columns123",
                                      C,
                                    ),
                                    (C =
                                      this.commonService.getGlobalFormValue()
                                        .newValue.rows123 || {}),
                                    (C.rowValues = []),
                                    this.commonService.setGlobalFormNewValue(
                                      "rows123",
                                      C,
                                    );
                                }
                                (o.relation.source = `${I}`),
                                  (o.relation.expr = `${u} in [${g.map((C) => `'${C?._id || C?.key || C}'`)}]`),
                                  (d.relation.expr = w?.relation?.source
                                    ? `typeId in [${g.map((C) => `'${C?._id || C?.key || C}'`)}] and dbConfig.source in ['${w?.relation?.source}'] and key nin ['check','name','_id','rId','resId']`
                                    : `typeId in [${g.map((C) => `'${C?._id || C?.key || C}'`)}] and dbConfig.source in [${k.filter((C) => "" !== C).map((C) => `'${C}'`)}] and key nin ['check','name','_id','rId','resId']`),
                                  (i.relation.expr = `typeId in [${g.map((C) => `'${C?._id || C?.key || C}'`)}] and dbConfig.source in [${k.filter((C) => "" !== C).map((C) => `'${C}'`)}] and key nin ['check','name','_id']`),
                                  (t.relation.expr = `typeId in [${g.map((C) => `'${C?._id || C?.key || C}'`)}] and dbConfig.source eq '${m}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                              } else {
                                let u = w?.key?.slice(0, -1) + "types_id",
                                  I = w?.key;
                                if (w?.dbConfig?.collectionType)
                                  u = w?.key?.slice(0, -1) + "types_id";
                                else {
                                  let V = w?.relation?.source;
                                  (I = V), (u = V?.slice(0, -1) + "types_id");
                                }
                                (o.relation.source = `${I}`),
                                  (o.relation.expr = ""),
                                  (d.relation.expr = w?.relation?.source
                                    ? `dbConfig.source in ['${w?.relation?.source}'] and key nin ['check','name','_id','rId','resId']`
                                    : `dbConfig.source in [${k.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id','rId','resId']`),
                                  (i.relation.expr = `dbConfig.source in [${k.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id']`),
                                  (t.relation.expr = `dbConfig.source eq '${m}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                              }
                              m && "devices" == m
                                ? g.length > 0
                                  ? ((c.relation.expr = `typeId in [${g.map((u) => `'${u?._id || u?.key || u}'`)}] and key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12]`),
                                    (h.relation.expr = `typeId in [${g.map((u) => `'${u?._id || u?.key || u}'`)}] and key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12]`))
                                  : ((c.relation.expr =
                                      "key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12]"),
                                    (h.relation.expr =
                                      "key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12]"))
                                : ((c.relation.expr = `dbConfig.source eq '${m}'`),
                                  (h.relation.expr = `dbConfig.source eq '${m}'`));
                            } else
                              (i.relation.expr = `dbConfig.source eq '${m}' and key nin ['check','name','_id']`),
                                (t.relation.expr = `dbConfig.source eq '${m}' and key nin ['time','id'] and dbConfig.dbType eq 1`),
                                m && "devices" == m
                                  ? ((h.relation.expr =
                                      "key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12]"),
                                    (c.relation.expr =
                                      "key nin ['time','id','name'] and dbConfig.dbType eq 1 and fType nin [12]"))
                                  : ((c.relation.expr = `dbConfig.source eq '${m}'`),
                                    (h.relation.expr = `dbConfig.source eq '${m}'`));
                          }
                          if (
                            "paramVal" == e.changed &&
                            ("matrix" == e.type || "meterlog" == e.type) &&
                            "change" == e.action
                          ) {
                            let i = (0, a.ln)(
                              this.gridsterPolicy.body,
                              "fieldVal",
                            );
                            if (i)
                              if (
                                ((i[1240].fValue = []),
                                (i.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "fieldVal",
                                }),
                                (this.data.fieldVal = []),
                                "matrix" == e.type)
                              ) {
                                let t =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.values123 || {};
                                (t.fieldVal = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "values123",
                                    t,
                                  );
                              } else if ("meterlog" == e.type) {
                                let t =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.column || {};
                                (t.fieldVal = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "column",
                                    t,
                                  );
                              }
                          }
                          if (
                            "isExpr1" != e.changed ||
                            ("matrix" != e.type && "meterlog" != e.type) ||
                            "change" != e.action
                          ) {
                            if (
                              "isExpr1" == e.changed &&
                              ("matrix" == e.type || "meterlog" == e.type) &&
                              "load" == e.action
                            ) {
                              let i = (0, a.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resExpr1",
                                ),
                                t = (0, a.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resId1",
                                );
                              (null == e.value || null == e.value) &&
                                (e.value = !1),
                                i &&
                                  ((i.edit.isEditable = e.value),
                                  (i[1240].edit.isEditable = e.value)),
                                t &&
                                  ((t.edit.isEditable = !e.value),
                                  (t[1240].edit.isEditable = !e.value)),
                                console.log("$toggle ResExpr1 ", i);
                            }
                          } else {
                            let i = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "resExpr1",
                              ),
                              t = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "resId1",
                              );
                            if (
                              ((null == e.value || null == e.value) &&
                                (e.value = !1),
                              i &&
                                ((i.edit.isEditable = e.value),
                                (i[1240].edit.isEditable = e.value),
                                e.value ||
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: "",
                                    key: "resExpr1",
                                  }),
                                0 == e.value))
                            ) {
                              (i[1240].fValue = ""),
                                (i.fValue = ""),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  key: "resExpr1",
                                }),
                                (this.data.resExpr1 = ""),
                                (this.genericdata.resExpr1 = "");
                              let r =
                                this.commonService.getGlobalFormValue().newValue
                                  .commonfilters || {};
                              (r.resExpr1 = ""),
                                this.commonService.setGlobalFormNewValue(
                                  "commonfilters",
                                  r,
                                );
                            }
                            if (
                              t &&
                              ((t.edit.isEditable = !e.value),
                              (t[1240].edit.isEditable = !e.value),
                              e.value &&
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "resId1",
                                }),
                              e.value)
                            ) {
                              (t[1240].fValue = []),
                                (t.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "resId1",
                                }),
                                (this.data.resId1 = []),
                                (this.genericdata.resId1 = []);
                              let r =
                                this.commonService.getGlobalFormValue().newValue
                                  .commonfilters || {};
                              (r.resId1 = []),
                                this.commonService.setGlobalFormNewValue(
                                  "commonfilters",
                                  r,
                                );
                            }
                            console.log("$toggle ResExpr1 ", i);
                          }
                          let n = M.sI[e.type];
                          if (
                            /^src\d+$/.test(e.changed) &&
                            M.H4.includes(e.type)
                          ) {
                            let i = parseInt(
                                (e.changed.match(/\d+$/) || [])[0],
                                10,
                              ),
                              t = [],
                              r = this.commonService.getGlobalFormValue(),
                              [d, o] = s(r.newValue, `srcTyp${i}`),
                              [h, c] = s(r.oldValue, `srcTyp${i}`);
                            if (o) t = d;
                            else if (h)
                              for (let p of h)
                                p._id
                                  ? t.push(p._id)
                                  : "object" != typeof p && t.push(p);
                            let m = M.sI[e.type];
                            if ("change" == e.action) {
                              const p = {
                                [`srcTyp${i}`]: { value: [] },
                                [`resExpr${i}`]: { value: "" },
                                [`resId${i}`]: { value: [] },
                                [`params${i}`]: { value: "" },
                                [`groupBy${i}`]: { value: "" },
                                [`flds${i}`]: { value: "" },
                                [`isExpr${i}`]: { value: !1 },
                              };
                              Object.keys(p).forEach((V) => {
                                let C = (0, a.ln)(this.gridsterPolicy.body, V);
                                console.log(
                                  "This is the resid field",
                                  structuredClone(C),
                                  V,
                                ),
                                  C &&
                                    ((C[1240].fValue = p[V].value),
                                    (C.fValue = p[V].value)),
                                  (this.data[V] = p[V].value);
                                let _ =
                                  this.commonService.getGlobalFormValue()
                                    .newValue[`${m[i]}`] || {};
                                (_[V] = p[V].value),
                                  this.commonService.setGlobalFormNewValue(
                                    `${m[i]}`,
                                    _,
                                  ),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: p[V].value,
                                    key: V,
                                  });
                              });
                              let y = `resId${i}`,
                                w = (0, a.ln)(this.gridsterPolicy.body, y),
                                g = this.commonService
                                  .getNavbarFieldsData()
                                  .find((V) => V._id == e.value);
                              (w.relation.source = g?.key), (y = `srcTyp${i}`);
                              let k = (0, a.ln)(this.gridsterPolicy.body, y);
                              console.log("Src change detected", k, g),
                                k &&
                                  g &&
                                  (k.edit.isEditable =
                                    g.dbConfig?.collectionType);
                              let u =
                                this.commonService.getGlobalFormValue()
                                  .newValue[`${m[i]}`] || {};
                              (u[`srcTyp${i}`] = []),
                                this.commonService.setGlobalFormNewValue(
                                  `${m[i]}`,
                                  u,
                                ),
                                (y = `resExpr${i}`),
                                ((0, a.ln)(
                                  this.gridsterPolicy.body,
                                  y,
                                ).relation.expr =
                                  t && Array.isArray(t) && t.length > 0
                                    ? `typeId in [${t?.map((V) => `'${V?._id || V?.key || V}'`)}] and dbConfig.source in ['${g?.key}'] and key nin ['check','name','_id']`
                                    : `dbConfig.source in ['${g?.key}'] and key nin ['check','name','_id']`);
                            } else if ("load" == e.action) {
                              Object.keys({
                                [`srcTyp${i}`]: { value: [] },
                                [`resExpr${i}`]: { value: "" },
                                [`resId${i}`]: { value: [] },
                                [`params${i}`]: { value: "" },
                                [`groupBy${i}`]: { value: "" },
                                [`flds${i}`]: { value: "" },
                                [`isExpr${i}`]: { value: !1 },
                              }).forEach((I) => {
                                (0, a.ln)(this.gridsterPolicy.body, I);
                              });
                              let w,
                                y = `srcTyp${i}`,
                                b = (0, a.ln)(this.gridsterPolicy.body, y);
                              (w = this.commonService
                                .getNavbarFieldsData()
                                .find((I) => I._id == e.value)),
                                b && w && null != e.value
                                  ? ((b.edit.isEditable =
                                      w.dbConfig?.collectionType),
                                    (b[1240].edit.isEditable =
                                      w.dbConfig?.collectionType))
                                  : null == e.value &&
                                    ((b.edit.isEditable = !1),
                                    (b[1240].edit.isEditable = !1)),
                                (y = `resExpr${i}`);
                              let g = (0, a.ln)(this.gridsterPolicy.body, y);
                              (y = `resId${i}`),
                                ((0, a.ln)(
                                  this.gridsterPolicy.body,
                                  y,
                                ).relation.source = w?.key),
                                (g.relation.expr =
                                  t && Array.isArray(t) && t.length > 0
                                    ? `typeId in [${t?.map((I) => `'${I?._id || I?.key || I}'`)}] and dbConfig.source in ['${w?.key}'] and key nin ['check','name','_id']`
                                    : `dbConfig.source in ['${w?.key}'] and key nin ['check','name','_id']`);
                            }
                          } else if (
                            /^srcTyp\d+$/.test(e.changed) &&
                            M.H4.includes(e.type) &&
                            "change" == e.action
                          ) {
                            let i = "",
                              t = parseInt(
                                (e.changed.match(/\d+$/) || [])[0],
                                10,
                              ),
                              r = this.commonService.getGlobalFormValue(),
                              [d, o] = s(r.newValue, `src${t}`),
                              [h, c] = s(r.oldValue, `src${t}`);
                            o ? (i = d) : h && (i = h);
                            let m = this.commonService
                                .getNavbarFieldsData()
                                .find((g) => g._id == i),
                              p = `resId${t}`,
                              y = (0, a.ln)(this.gridsterPolicy.body, p);
                            this.commonService.setHardCodeAffected({
                              type: "valuechange",
                              value: [],
                              key: p,
                            });
                            let b = m?.key?.slice(0, -1) + "types_id";
                            (y.relation.expr = `${b} in [${e.value.map((g) => `'${g?._id || g?.key || g}'`)}]`),
                              (p = `resExpr${t}`);
                            let w = (0, a.ln)(this.gridsterPolicy.body, p);
                            w &&
                              (w.relation.expr = `typeId in ['00000000', ${e.value.map((g) => `'${g?._id || g?.key || g}'`)}]`),
                              console.log("resId1 ", y);
                          } else if (
                            /^srcTyp\d+$/.test(e.changed) &&
                            M.H4.includes(e.type) &&
                            "load" == e.action
                          ) {
                            let i = parseInt(
                                (e.changed.match(/\d+$/) || [])[0],
                                10,
                              ),
                              t = "",
                              r = this.commonService.getGlobalFormValue(),
                              [d, o] = s(r.newValue, `src${i}`),
                              [h, c] = s(r.oldValue, `src${i}`);
                            o ? (t = d) : h && (t = h);
                            let m = this.commonService
                                .getNavbarFieldsData()
                                .find((w) => w._id == t),
                              p = `resExpr${i}`,
                              f = (0, a.ln)(this.gridsterPolicy.body, p);
                            f &&
                              (f.relation.expr = `typeId in ['00000000', ${e?.value?.map((w) => `'${w?._id || w?.key || w}'`)}] and dbConfig.source in ['${m?.key}'] and key nin ['check','name','_id']`),
                              (p = `resId${i}`),
                              ((0, a.ln)(
                                this.gridsterPolicy.body,
                                p,
                              ).relation.expr =
                                `typeId in [${e?.value?.map((w) => `'${w?._id || w?.key || w}'`)}]`);
                          } else if (
                            /^isExpr\d+$/.test(e.changed) &&
                            M.H4.includes(e.type) &&
                            "change" == e.action
                          ) {
                            let i = parseInt(
                                (e.changed.match(/\d+$/) || [])[0],
                                10,
                              ),
                              t = (0, a.ln)(
                                this.gridsterPolicy.body,
                                `resExpr${i}`,
                              ),
                              r = (0, a.ln)(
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
                              r &&
                                ((r.edit.isEditable = !e.value),
                                (r[1240].edit.isEditable = !e.value)),
                              console.log("$toggle ResExpr1 ", t);
                          } else if (
                            /^isExpr\d+$/.test(e.changed) &&
                            M.H4.includes(e.type) &&
                            "load" == e.action
                          ) {
                            let i = parseInt(
                                (e.changed.match(/\d+$/) || [])[0],
                                10,
                              ),
                              t = (0, a.ln)(
                                this.gridsterPolicy.body,
                                `resExpr${i}`,
                              ),
                              r = (0, a.ln)(
                                this.gridsterPolicy.body,
                                `resId${i}`,
                              );
                            t &&
                              ((t.edit.isEditable = e.value),
                              (t[1240].edit.isEditable = e.value)),
                              r &&
                                ((r.edit.isEditable = !e.value),
                                (r[1240].edit.isEditable = !e.value)),
                              console.log("$toggle ResExpr1 ", t);
                          } else if (
                            /^params\d+$/.test(e.changed) &&
                            M.H4.includes(e.type) &&
                            "change" == e.action
                          ) {
                            let i = parseInt(
                                (e.changed.match(/\d+$/) || [])[0],
                                10,
                              ),
                              t = `flds${i}`,
                              r = "",
                              d = (0, a.ln)(this.gridsterPolicy.body, t);
                            (d[1240].fValue = r),
                              (d.fValue = r),
                              (this.data[t] = r);
                            let o =
                              this.commonService.getGlobalFormValue().newValue[
                                `${n[i]}`
                              ] || {};
                            (o[t] = r),
                              this.commonService.setGlobalFormNewValue(
                                `${n[i]}`,
                                o,
                              ),
                              this.commonService.setHardCodeAffected({
                                type: "valuechange",
                                value: r,
                                key: t,
                              });
                          } else if (
                            "timeRange" == e.changed &&
                            M.H4.includes(e.type) &&
                            "change" == e.action
                          ) {
                            const i = (0, a.WJ)(e.value, 0);
                            console.log("$hardcoe timerange value ", e, i);
                            let t = "interval1",
                              r = "",
                              d = (0, a.ln)(this.gridsterPolicy.body, t);
                            const o = structuredClone(
                              (0, a.Xz)(i.start, i.stop, d.valueOptions),
                            );
                            console.log("hardcoded time ", o, d),
                              this.commonService.setHardCodeAffected({
                                type: "valuechange",
                                value: r,
                                key: t,
                              });
                          } else if (
                            /^showBaseline\d+$/.test(e.changed) &&
                            M.H4.includes(e.type)
                          ) {
                            if ("load" == e.action) {
                              let i = parseInt(
                                  (e.changed.match(/\d+$/) || [])[0],
                                  10,
                                ),
                                r = (0, a.ln)(
                                  this.gridsterPolicy.body,
                                  `baselineType${i}`,
                                ),
                                d = (0, a.ln)(
                                  this.gridsterPolicy.body,
                                  `baselineValue${i}`,
                                ),
                                o = (0, a.ln)(
                                  this.gridsterPolicy.body,
                                  `baselineType${i}`,
                                ).fValue;
                              0 == e.value || null == e.value
                                ? ((r.edit.isEditable = !1),
                                  (r[1240].edit.isEditable = !1),
                                  "fixedvalue" == o
                                    ? (console.log(
                                        "This is the value of baseline type ",
                                        o,
                                      ),
                                      (d.edit.isEditable = !0),
                                      (d[1240].edit.isEditable = !0))
                                    : ((d.edit.isEditable = !1),
                                      (d[1240].edit.isEditable = !1)))
                                : ((r.edit.isEditable = !0),
                                  (r[1240].edit.isEditable = !0),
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
                                r = (0, a.ln)(
                                  this.gridsterPolicy.body,
                                  `baselineType${i}`,
                                ),
                                d = (0, a.ln)(
                                  this.gridsterPolicy.body,
                                  `baselineValue${i}`,
                                );
                              (0, a.ln)(
                                this.gridsterPolicy.body,
                                `baselineType${i}`,
                              ),
                                0 == e.value
                                  ? ((r.edit.isEditable = !1),
                                    (r[1240].edit.isEditable = !1),
                                    (d.edit.isEditable = !1),
                                    (d[1240].edit.isEditable = !1),
                                    (d.fValue = ""),
                                    (d[1240].fValue = ""),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: null,
                                      key: `baselineType${i}`,
                                    }),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: "",
                                      key: `baselineValue${i}`,
                                    }))
                                  : ((r.edit.isEditable = !0),
                                    (r[1240].edit.isEditable = !0),
                                    (d.edit.isEditable = !1),
                                    (d[1240].edit.isEditable = !1)),
                                (r = structuredClone(r));
                            }
                          } else if (
                            /^baselineType\d+$/.test(e.changed) &&
                            M.H4.includes(e.type)
                          ) {
                            let i = parseInt(
                              (e.changed.match(/\d+$/) || [])[0],
                              10,
                            );
                            if ("load" == e.action) {
                              let t = (0, a.ln)(
                                this.gridsterPolicy.body,
                                `baselineValue${i}`,
                              );
                              "fixedvalue" == e.value
                                ? ((t.edit.isEditable = !0),
                                  (t[1240].edit.isEditable = !0))
                                : ((t.edit.isEditable = !1),
                                  (t[1240].edit.isEditable = !1));
                            } else if ("change" == e.action) {
                              let t = (0, a.ln)(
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
                            M.H4.includes(e.type)
                          ) {
                            if ("load" == e.action) {
                              let i = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "mOpApp1",
                              );
                              e.value && null != e.value
                                ? ((i.edit.isEditable = !0),
                                  (i[1240].edit.isEditable = !0))
                                : ((i.edit.isEditable = !1),
                                  (i[1240].edit.isEditable = !1));
                            } else if ("change" == e.action) {
                              let i = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "mOpApp1",
                              );
                              e.value && null != e.value
                                ? ((i.edit.isEditable = !0),
                                  (i[1240].edit.isEditable = !0))
                                : ((i.edit.isEditable = !1),
                                  (i[1240].edit.isEditable = !1));
                            }
                          } else if (
                            /^flds\d+$/.test(e.changed) &&
                            M.H4.includes(e.type)
                          ) {
                            let i = parseInt(
                              (e.changed.match(/\d+$/) || [])[0],
                              10,
                            );
                            if ("change" == e.action) {
                              let t = `groupBy${i}`,
                                d = (0, a.ln)(this.gridsterPolicy.body, t);
                              console.log(
                                "Groupby fields and changedKey",
                                `listTable groupBy '${e.changedKey}'`,
                                d,
                                e,
                                d && null != e?.changedKey,
                                null == e.value,
                              ),
                                d &&
                                  null != e?.changedKey &&
                                  ((d.fValue = `listTable groupBy '${e.changedKey}'`),
                                  (d[1240].fValue = `listTable groupBy '${e.changedKey}'`),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: `listTable groupBy '${e.changedKey}'`,
                                    key: t,
                                  })),
                                null == e.value &&
                                  ((d.fValue = ""),
                                  (d[1240].fValue = ""),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: "",
                                    key: t,
                                  }));
                            }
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
                        const n = this.route.url.replace("detail", "list");
                        console.log("Reeplacing url here!!!!", n),
                          this.route.navigateByUrl(n);
                      }
                      if (
                        (null != e.collection &&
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
                        !this.isMagicModeEnabled)
                      ) {
                        let n = this.commonService.getNavbarFieldsData();
                        const i = n.find((t) => t._id === this.collectionId);
                        console.log(
                          "collectionField data",
                          n,
                          this.collectionId,
                          i,
                        ),
                          (this.socketConnected =
                            this.socketService.getSocket()),
                          i &&
                            Object.keys(i).length > 0 &&
                            i.realTimeUpdate &&
                            !this.isMagicModeEnabled &&
                            (this.socketService.joinRoom(
                              this.collection + "_" + this.resourceId,
                              this.socketConnected,
                            ),
                            (this.socketConnected = this.socketService.connect(
                              this.commonService,
                              this.collection,
                              this.resourceId,
                              {},
                              {},
                              {},
                              i?.realTimeUpdate,
                            )));
                      }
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
                            r = this.commonService.getDeveloperAccess();
                          1 == t &&
                            0 == r &&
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
                        const n = s.body;
                        Object.keys(n).forEach((i) => {
                          n[i].key == this.navigationKey &&
                            ((this.collectionType =
                              n[i].dbConfig?.collectionType),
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
                            n = this.commonService.getDeveloperAccess();
                          1 == s &&
                            0 == n &&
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
                        const s = (0, a.xV)(e.data);
                        for (let n of this.genericFields)
                          if (n._id == e.data._id) {
                            l = !0;
                            let i = Object.keys(s);
                            for (let t of i)
                              if (
                                "object" != typeof s[t] ||
                                Array.isArray(s[t])
                              )
                                n[t] = s[t];
                              else
                                for (let r of Object.keys(s[t]))
                                  n[t][r] = s[t][r];
                          }
                        if (this.fields)
                          for (let n of this.fields)
                            if (n._id == e.data._id) {
                              l = !1;
                              let i = Object.keys(s);
                              for (let t of i)
                                if (
                                  "object" != typeof s[t] ||
                                  Array.isArray(s[t])
                                )
                                  n[t] = s[t];
                                else
                                  for (let r of Object.keys(s[t]))
                                    n[t][r] = s[t][r];
                            }
                        if (l) {
                          (0, a.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const n = (0, a.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          n.forEach((d) => {
                            const o = (0, a.XK)(
                                d[1240].childs,
                                M.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              h = Math.max(o.maxHeight[0], o.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * h) + 3),
                              (this.genericContainerHeight = 1.5 * h * 16 + 48);
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            r = 0;
                          for (let d of t)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let o =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              r += o;
                            }
                          for (let d of t)
                            101 == this.genericGridsterPolicy.body[d].fType &&
                              (this.genericGridsterPolicy.body[
                                d
                              ][1240].layout.y = r);
                        } else {
                          (0, a.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const n = (0, a.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          n.forEach((t) => {
                            const r = (0, a.XK)(
                                t[1240].childs,
                                M.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              d = Math.max(r.maxHeight[0], r.maxHeight[1]);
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
                          (0, a.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const s = (0, a.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            n = this.commonService.getMagicMode();
                          s.forEach((r) => {
                            const d = (0, a.XK)(
                                r[1240].childs,
                                M.Fv,
                                "1240",
                                n,
                                this.commonService,
                              ),
                              o = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            (r[1240].layout.rows = Math.ceil(1.5 * o) + 3),
                              (this.genericContainerHeight = 1.5 * o * 16 + 48);
                          });
                          let i = Object.keys(this.genericGridsterPolicy.body),
                            t = 0;
                          for (let r of i)
                            if (
                              104 == this.genericGridsterPolicy.body[r].fType
                            ) {
                              let d =
                                this.genericGridsterPolicy.body[r]?.[1240]
                                  ?.layout?.rows;
                              t += d;
                            }
                          for (let r of i)
                            101 == this.genericGridsterPolicy.body[r].fType &&
                              (this.genericGridsterPolicy.body[
                                r
                              ][1240].layout.y = t);
                        } else {
                          (0, a.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const s = (0, a.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            n = this.commonService.getMagicMode();
                          s.forEach((i) => {
                            const t = (0, a.XK)(
                                i[1240].childs,
                                M.Fv,
                                "1240",
                                n,
                                this.commonService,
                              ),
                              r = Math.max(t.maxHeight[0], t.maxHeight[1]);
                            i[1240].layout.rows = Math.ceil(1.5 * r) + 5;
                          });
                        }
                      }
                      if ("reorder" == e.type) {
                        let l;
                        for (let s of this.genericFieldViews)
                          for (let n of e.data.update)
                            s._id == n.data._id &&
                              ((l = !0), s.view && (s.view = n.data.view));
                        if (this.fieldViews)
                          for (let s of this.fieldViews)
                            for (let n of e.data.update)
                              s._id == n.data._id &&
                                ((l = !1), s.view && (s.view = n.data.view));
                        if (1 == l) {
                          (0, a.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const s = (0, a.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            n = this.commonService.getMagicMode();
                          s.forEach((r) => {
                            const d = (0, a.XK)(
                                r[1240].childs,
                                M.Fv,
                                "1240",
                                n,
                                this.commonService,
                              ),
                              o = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            (r[1240].layout.rows = Math.ceil(1.5 * o) + 3),
                              (this.genericContainerHeight = 1.5 * o * 16 + 48);
                          });
                          let i = Object.keys(this.genericGridsterPolicy.body),
                            t = 0;
                          for (let r of i)
                            if (
                              104 == this.genericGridsterPolicy.body[r].fType
                            ) {
                              let d =
                                this.genericGridsterPolicy.body[r]?.[1240]
                                  ?.layout?.rows;
                              t += d;
                            }
                          for (let r of i)
                            101 == this.genericGridsterPolicy.body[r].fType &&
                              (this.genericGridsterPolicy.body[
                                r
                              ][1240].layout.y = t);
                        } else if (0 == l) {
                          (0, a.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const s = (0, a.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            n = this.commonService.getMagicMode();
                          s.forEach((i) => {
                            const t = (0, a.XK)(
                                i[1240].childs,
                                M.Fv,
                                "1240",
                                n,
                                this.commonService,
                              ),
                              r = Math.max(t.maxHeight[0], t.maxHeight[1]);
                            i[1240].layout.rows = Math.ceil(1.5 * r) + 5;
                          });
                        } else {
                          (0, a.BD)(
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
                          (0, a.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((t) => {
                            const r = (0, a.XK)(
                                t[1240].childs,
                                M.Fv,
                                "1240",
                                s,
                                this.commonService,
                              ),
                              d = Math.max(r.maxHeight[0], r.maxHeight[1]);
                            (t[1240].layout.rows = Math.ceil(1.5 * d) + 3),
                              (this.genericContainerHeight = 1.5 * d * 16 + 48);
                          }),
                            (0, a.BD)(
                              this.gridsterPolicy.body,
                              this.fields,
                              this.fieldViews,
                              this.data,
                              0,
                              0,
                              0,
                              this.commonService,
                            ),
                            (0, a.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ).forEach((t) => {
                              const r = (0, a.XK)(
                                  t[1240].childs,
                                  M.Fv,
                                  "1240",
                                  s,
                                  this.commonService,
                                ),
                                d = Math.max(r.maxHeight[0], r.maxHeight[1]);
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
                            let n = e.data.field;
                            for (let i of n) this.genericFields.push(i.data);
                          }
                          if (this.genericFieldViews) {
                            let n = e.data.fieldViews;
                            for (let i of n)
                              this.genericFieldViews.push(i.data);
                          }
                        } else {
                          if (
                            ((this.gridsterPolicy.body = structuredClone(
                              l.view.body,
                            )),
                            this.fields)
                          ) {
                            let n = e.data.field;
                            for (let i of n) this.fields.push(i.data);
                          }
                          if (this.fieldViews) {
                            let n = e.data.fieldViews;
                            for (let i of n) this.fieldViews.push(i.data);
                          }
                        }
                        for (let n of this.genericFieldViews)
                          for (let i of e.data.update)
                            n._id == i.data._id &&
                              ((s = !0), n.view && (n.view = i.data.view));
                        if (this.fieldViews)
                          for (let n of this.fieldViews)
                            for (let i of e.data.update)
                              n._id == i.data._id &&
                                ((s = !1), n.view && (n.view = i.data.view));
                        if ((console.log("found in generic", s), 1 == s)) {
                          (0, a.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const n = (0, a.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          n.forEach((d) => {
                            const o = (0, a.XK)(
                                d[1240].childs,
                                M.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              h = Math.max(o.maxHeight[0], o.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * h) + 3),
                              (this.genericContainerHeight = 1.5 * h * 16 + 48);
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            r = 0;
                          for (let d of t)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let o =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              r += o;
                            }
                          for (let d of t)
                            101 == this.genericGridsterPolicy.body[d].fType &&
                              (this.genericGridsterPolicy.body[
                                d
                              ][1240].layout.y = r);
                        } else if (0 == s) {
                          (0, a.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const n = (0, a.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          n.forEach((t) => {
                            const r = (0, a.XK)(
                                t[1240].childs,
                                M.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              d = Math.max(r.maxHeight[0], r.maxHeight[1]);
                            t[1240].layout.rows = Math.ceil(1.5 * d) + 3;
                          });
                        } else {
                          (0, a.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const n = this.commonService.getMagicMode();
                          (0, a.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((o) => {
                            const h = (0, a.XK)(
                                o[1240].childs,
                                M.Fv,
                                "1240",
                                n,
                                this.commonService,
                              ),
                              c = Math.max(h.maxHeight[0], h.maxHeight[1]);
                            (o[1240].layout.rows = Math.ceil(1.5 * c) + 3),
                              (this.genericContainerHeight = 1.5 * c * 16 + 48);
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            r = 0;
                          for (let o of t)
                            if (
                              104 == this.genericGridsterPolicy.body[o].fType
                            ) {
                              let h =
                                this.genericGridsterPolicy.body[o]?.[1240]
                                  ?.layout?.rows;
                              r += h;
                            }
                          for (let o of t)
                            101 == this.genericGridsterPolicy.body[o].fType &&
                              (this.genericGridsterPolicy.body[
                                o
                              ][1240].layout.y = r);
                          (0, a.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          ),
                            (0, a.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ).forEach((o) => {
                              const h = (0, a.XK)(
                                  o[1240].childs,
                                  M.Fv,
                                  "1240",
                                  n,
                                  this.commonService,
                                ),
                                c = Math.max(h.maxHeight[0], h.maxHeight[1]);
                              o[1240].layout.rows = Math.ceil(1.5 * c) + 5;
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
                        for (let n of this.genericFieldViews)
                          for (let i of e.data.fieldViews)
                            n._id == i.data._id &&
                              ((s = !0), n.view && (n.view = i.data.view));
                        if (this.fieldViews)
                          for (let n of this.fieldViews)
                            for (let i of e.data.fieldViews)
                              n._id == i.data._id &&
                                ((s = !1), n.view && (n.view = i.data.view));
                        if ((console.log("found in generic", s), 1 == s)) {
                          (0, a.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const n = (0, a.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          n.forEach((d) => {
                            const o = (0, a.XK)(
                                d[1240].childs,
                                M.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              h = Math.max(o.maxHeight[0], o.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * h) + 3),
                              (this.genericContainerHeight = 1.5 * h * 16 + 48);
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            r = 0;
                          for (let d of t)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let o =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              r += o;
                            }
                          for (let d of t)
                            101 == this.genericGridsterPolicy.body[d].fType &&
                              (this.genericGridsterPolicy.body[
                                d
                              ][1240].layout.y = r);
                        } else if (0 == s) {
                          (0, a.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const n = (0, a.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          n.forEach((t) => {
                            const r = (0, a.XK)(
                                t[1240].childs,
                                M.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              d = Math.max(r.maxHeight[0], r.maxHeight[1]);
                            t[1240].layout.rows = Math.ceil(1.5 * d) + 5;
                          });
                        } else {
                          (0, a.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const n = this.commonService.getMagicMode();
                          (0, a.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((o) => {
                            const h = (0, a.XK)(
                                o[1240].childs,
                                M.Fv,
                                "1240",
                                n,
                                this.commonService,
                              ),
                              c = Math.max(h.maxHeight[0], h.maxHeight[1]);
                            (o[1240].layout.rows = Math.ceil(1.5 * c) + 3),
                              (this.genericContainerHeight = 1.5 * c * 16 + 48);
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            r = 0;
                          for (let o of t)
                            if (
                              104 == this.genericGridsterPolicy.body[o].fType
                            ) {
                              let h =
                                this.genericGridsterPolicy.body[o]?.[1240]
                                  ?.layout?.rows;
                              r += h;
                            }
                          for (let o of t)
                            101 == this.genericGridsterPolicy.body[o].fType &&
                              (this.genericGridsterPolicy.body[
                                o
                              ][1240].layout.y = r);
                          (0, a.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          ),
                            (0, a.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ).forEach((o) => {
                              const h = (0, a.XK)(
                                  o[1240].childs,
                                  M.Fv,
                                  "1240",
                                  n,
                                  this.commonService,
                                ),
                                c = Math.max(h.maxHeight[0], h.maxHeight[1]);
                              o[1240].layout.rows = Math.ceil(1.5 * c) + 5;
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
                  this.commonService.setOtherViewMaps({}),
                  this.commonService.setWidgetOptions({}, "readResource");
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
              constructor(e, l, s, n, i, t, r) {
                var d = this;
                (this.backendService = e),
                  (this.commonService = l),
                  (this.route = s),
                  (this.activatedRoute = n),
                  (this.snackBar = i),
                  (this.dialog = t),
                  (this.socketService = r),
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
                      let h = o.getAttribute("id") || "0",
                        c = o.querySelector(".grid-stack-content");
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
                    acceptWidgets: function (o) {
                      let h = o.getAttribute("id") || "0",
                        c = o.querySelector(".grid-stack-content");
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
                    var o = (function K(P) {
                      return function () {
                        var S = this,
                          e = arguments;
                        return new Promise(function (l, s) {
                          var n = P.apply(S, e);
                          function i(r) {
                            D(n, l, s, i, t, "next", r);
                          }
                          function t(r) {
                            D(n, l, s, i, t, "throw", r);
                          }
                          i(void 0);
                        });
                      };
                    })(function* (h) {
                      let c;
                      const m = d.commonService.getGlobalFormValue(),
                        p = m.oldValue.commonForm1.name,
                        f = m.newValue.commonForm1.subtestnametwo
                          ? m.newValue.commonForm1.subtestnametwo
                          : m.oldValue.commonForm1.subtestnametwo;
                      console.log("runTest for:", p, f, m),
                        d.snackBar.openFromComponent(F.B, {
                          duration: 3e4,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Loading...",
                            message: `${p}: ${f}`,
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
                              testName: p,
                              subTestName: f,
                            }),
                          },
                        );
                        if (y.ok) {
                          const b = yield y.json();
                          (d.reportHtml = b.report),
                            (c = b.result),
                            console.log(
                              "Test started successfully",
                              y,
                              d.reportHtml,
                            ),
                            d.snackBar.openFromComponent(F.B, {
                              duration: 5e3,
                              horizontalPosition: "start",
                              verticalPosition: "bottom",
                              data: {
                                isSuccess: c.includes("passed"),
                                isError: c.includes("failed"),
                                title: `${c}`,
                                message:
                                  f && f.length > 0 && "none" != f
                                    ? `${p}: ${f}`
                                    : `${p}`,
                              },
                            });
                        } else {
                          const b = yield y.json();
                          console.error("Error:", b),
                            alert("Test failed: " + b.details || 0);
                        }
                      } catch (y) {
                        console.error("Request failed:", y);
                      }
                    });
                    return function (h) {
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
                        (0, a.E0)(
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
                  e.fType == M.Pf.STRING && (l[e.key + ""] = "1");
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
                      (0, a.wI)(i.data),
                        this.snackBar.openFromComponent(F.B, {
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
                        F.B,
                        (0, a.Wq)([], i.error.message),
                      );
                    },
                  );
              }
              accumulateProperties(e) {
                const l = {};
                for (const s of Object.values(e))
                  if (s && "object" == typeof s)
                    for (const [n, i] of Object.entries(s)) l[n] = i;
                return l;
              }
              exportData(e) {
                const l = this.commonService.getGlobalFormValue();
                console.log("Export has been called ", l),
                  this.commonService.getGlobalFormValue();
                let n = this.accumulateProperties(l.newValue);
                console.log("export new data", structuredClone(n));
                let i = n;
                (0, a.t1)(this.genericGridsterPolicy.body, i),
                  (0, a.t1)(this.gridsterPolicy.body, i);
                const t = this.commonService.getUserCredentials();
                (i._id = this.resourceId),
                  console.log("Export has been called ", i);
                let r = {
                  orgs_id: t.orgId,
                  users_id: t.userId,
                  roles_id: t.roleId,
                  reporttypes_id: this.viewMapType,
                  data: i,
                  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                };
                console.log("$reportData ", r, i, this.genericGridsterPolicy),
                  (this.snackBarRef = this.snackBar.openFromComponent(F.B, {
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "Exporting Report..." },
                  })),
                  this.backendService.export(r).subscribe(
                    (d) => {
                      console.log("success", d);
                      const o = d.headers.get("Content-Disposition");
                      let h = "default_name.xlsx";
                      if (o) {
                        const p = o.match(/filename="?([^"]+)"?/);
                        console.log("$contentDisposition ", o, p),
                          p && p[1] && (h = p[1]);
                      }
                      this.snackBarRef && this.snackBarRef.dismiss();
                      const c = window.URL.createObjectURL(d.body),
                        m = document.createElement("a");
                      (m.href = c),
                        (m.download = h),
                        m.click(),
                        window.URL.revokeObjectURL(c),
                        this.snackBar.openFromComponent(F.B, {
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
                          F.B,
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
                      this.snackBar.openFromComponent(F.B, {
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
                  s = (0, a.zx)(l.oldValue, l.newValue),
                  d =
                    (Object.keys(s),
                    (0, a.cg)(l.oldValue, l.newValue),
                    this.commonService
                      .getNavbarFieldsData()
                      .find((h) => h.key == this.collection)
                      ?.name?.slice(0, -1));
                this.dialog
                  .open(x.v, {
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
                  .subscribe((h) => {
                    if (!(0, a.p)(h)) {
                      const c = this.commonService.getUserCredentials();
                      let m = {
                        orgs_id: c.orgId,
                        users_id: c.userId,
                        roles_id: c.roleId,
                        source: this.collection,
                        resource_id: this.resourceId,
                      };
                      console.log("calling import Api"),
                        (this.isBodyLoading = !0),
                        (this.bodyContainer.nativeElement.style.display =
                          "none"),
                        this.backendService.importResourceType(m).subscribe(
                          (p) => {
                            console.log("$Asset successfully Updated ", p),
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
                              208 != p.status
                                ? (this.snackBar.openFromComponent(F.B, {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {
                                      isSuccess: !0,
                                      title: `${d} Updated Successfully`,
                                    },
                                  }),
                                  this.globalFetch({}))
                                : this.snackBar.openFromComponent(F.B, {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {
                                      isInfo: !0,
                                      title: `${d} is up to date`,
                                    },
                                  });
                          },
                          (p) => {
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
                              console.log("$Asset update error", p),
                              this.snackBar.openFromComponent(
                                F.B,
                                (0, a.Wq)(
                                  [],
                                  p.error?.message || "An Error occurred ",
                                ),
                              );
                          },
                        );
                    }
                  });
              }
              publishAsset(e) {
                const l = this.commonService.getGlobalFormValue(),
                  s = (0, a.zx)(l.oldValue, l.newValue),
                  n = Object.keys(s),
                  i = (0, a.cg)(l.oldValue, l.newValue);
                this.commonService
                  .getNavbarFieldsData()
                  .find((o) => o.key == this.collection)
                  ?.name?.slice(0, -1),
                  console.log("publishing asset ", s, i, l),
                  n.length > 0
                    ? this.dialog
                        .open(x.v, {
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
                        .subscribe((h) => {
                          (0, a.p)(h) || this.callExportApi(i);
                        })
                    : this.dialog
                        .open(x.v, {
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
                        .subscribe((h) => {
                          (0, a.p)(h) || this.callExportApi(i);
                        });
              }
              callExportApi(e) {
                console.log("$CALLEXPORT API ", e);
                const l = this.commonService.getUserCredentials(),
                  i = this.commonService
                    .getNavbarFieldsData()
                    .find((r) => r.key == this.collection)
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
                    (r) => {
                      console.log("$Asset successfully published ", r),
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
                        this.snackBar.openFromComponent(F.B, {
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
                    (r) => {
                      console.log("$Asset published error", r),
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
                          F.B,
                          (0, a.Wq)(
                            [],
                            r.error?.message || "An Error occurred ",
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
              getViewMap(e, l, s, n) {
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
                    (r) => {
                      (this.getViewMapResult = r),
                        this.processViewMapResponse(r, n, l),
                        (this.noViewMapFound = !1);
                    },
                    (r) => {
                      (this.isLoading = !1), (this.noViewMapFound = !0);
                    },
                  );
              }
              processViewMapResponse(e, l, s, n) {
                let i;
                (this.isLoading = !1),
                  null == this.viewMapTypes &&
                    (this.viewMapTypes.push([]), this.viewMapTypes.push([]));
                let t = 0,
                  r = {},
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
                          (r = o),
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
                    let g = [];
                    (0, a.aH)(this.widgetViewMaps, i.view.body, g),
                      (0, a.aH)(this.widgetViewMaps, i.view.header, g),
                      g.forEach((k) => {
                        let u = this.widgetViewMaps.find((I) => I._id == k);
                        this.widgetViewMapsInType.push(structuredClone(u));
                      }),
                      this.widgetViewMapsInType.forEach((k) => {
                        if (void 0 !== p) {
                          const [u, I, V, C, _] = (0, a.BT)(
                            k.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          w.push(...I);
                        }
                        (b = { ...b, ...o }), (this.canvasKeysInType = p);
                      });
                  }
                  this.commonService.setCompleteViewMap(i),
                    (this.viewMap = structuredClone(i.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    );
                  const [o, h, c, m, p, f] = (0, a.BT)(
                    this.viewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                    {},
                  );
                  console.log("These are the tab Keys", f);
                  let y = "",
                    b = o,
                    w = h || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, a.YW)(
                      i.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(y, b, w, s, n, f);
                }
                d && this.getGenericViewMap(r, n);
              }
              getGenericViewMap(e, l) {
                this.commonService.getUserCredentials();
                let i = e;
                if (null != i) {
                  if (this.widgetViewMaps.length > 0) {
                    let y = [];
                    (0, a.aH)(this.widgetViewMaps, i.view.body, y),
                      (0, a.aH)(this.widgetViewMaps, i.view.header, y),
                      y.forEach((b) => {
                        let w = this.widgetViewMaps.find((g) => g._id == b);
                        w &&
                          this.widgetViewMapsInCommon.push(structuredClone(w));
                      }),
                      this.widgetViewMapsInCommon.forEach((b) => {
                        if (((this.getFieldViewIds = []), void 0 !== h)) {
                          const [w, g, k, u, I] = (0, a.BT)(
                            b.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          f.push(...g);
                        }
                        (p = { ...p, ...t }), (this.canvasKeysInCommon = h);
                      });
                  }
                  (this.genericViewMapId = i._id),
                    this.commonService.setCompleteViewMap(i),
                    (this.genericViewMap = structuredClone(i.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [t, r, d, o, h, c] = (0, a.BT)(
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
                    p = t,
                    f = r || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, a.YW)(
                      i.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(m, p, f, !0, l, c);
                }
              }
              getViewData(e, l, s, n, i, t) {
                let r = (0, a.ZN)(l, "", [], e, "", "", "");
                const d = this.commonService.getUserCredentials(),
                  o = (0, a.p)(i?.readSource) ? 0 : i?.readSource;
                if (Object.keys(r).length > 1) {
                  r = this.resourceId
                    ? { ...r, query: `_id eq '${this.resourceId}' ` }
                    : { ...r, query: "_id eq 'readResource' " };
                  const h = {
                    orgs_id: d.orgId,
                    users_id: d.userId,
                    roles_id: d.roleId,
                    fields: r,
                    fieldViews: s.filter((c) => null != c),
                    conditionSource: `getSource eq ${n && null != this.commonReadSource ? this.commonReadSource : null != this.typeReadSource ? this.typeReadSource : o}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(h).subscribe(
                    (c) => {
                      if (
                        ((this.isLoading = !1),
                        console.log(
                          "This is the result of read api from detail",
                          c,
                        ),
                        null != c.result.data.inpr &&
                          this.commonService.setDbInprStatus(
                            c.result.data.inpr,
                          ),
                        "addResource" === this.resourceId)
                      ) {
                        const m =
                          this.commonService.getselectElementForAddResource();
                        null != m &&
                          null ==
                            c.result.data[
                              `${this.collection.slice(0, -1)}types_id`
                            ] &&
                          (c.result.data[
                            `${this.collection.slice(0, -1)}types_id`
                          ] = m),
                          null != m &&
                            null == c.result.data.uniquecode &&
                            (c.result.data.uniquecode = m.uniquecode);
                      }
                      if (
                        (n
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
                        n
                          ? (this.genericGridsterPolicy.header =
                              structuredClone(this.genericViewMap.header))
                          : (this.gridsterPolicy.header = structuredClone(
                              this.viewMap.header,
                            )),
                        n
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
                        n)
                      ) {
                        if ("addRecord" == this.resourceId) {
                          const m = this.commonService.getNavbarPolicy().body;
                          (0, a.ln)(m, this.navigationKey);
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
                      if (((0, a.fV)(this.commonService), n)) {
                        if (
                          ((this.widgetFieldsInCommon = c.result.fields.filter(
                            (f) => 109 == f.fType,
                          )),
                          (this.widgetCardFieldsInCommon =
                            c.result.fields.filter((f) => 15 == f.fType)),
                          void 0 !== this.canvasKeysInCommon &&
                            this.canvasKeysInCommon.length > 0)
                        ) {
                          let f = this.getCanvasChilds(
                            this.genericGridsterPolicy.body,
                            this.canvasKeysInCommon[0],
                          );
                          this.canvasKeysInCommon.forEach((b) => {
                            (this.widgetDataPerCanvasKeyInCommon[b] = {}),
                              (this.widgetDataPerCanvasKeyInCommon[b] =
                                c.result.data[b]);
                          }),
                            Object.keys(f || {}).forEach((b) => {
                              Object.keys(this.widgetViewMapsInCommon).forEach(
                                (g) => {
                                  this.widgetViewMapsInCommon[g]._id ==
                                    f[b].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[b] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[g],
                                      ));
                                },
                              );
                            });
                        }
                        let m = Object.keys(this.widgetsViewMapPerCardInCommon),
                          p = [];
                        c.result.fields.forEach((f) => {
                          "widgets" == f.dbConfig.source && p.push(f);
                        }),
                          m.forEach((f, y) => {
                            let w = this.widgetCardFieldsInCommon.filter(
                                (u) => u._id == f,
                              )[0].value,
                              g = this.widgetsViewMapPerCardInCommon[f],
                              k = c.result.data[
                                this.canvasKeysInCommon[0]
                              ].filter((u) => u._id == w)[0];
                            (this.widgetDataPerIdInCommon[f] = k),
                              (0, a.BD)(
                                g.view.header,
                                structuredClone(p),
                                c.result.fieldView,
                                structuredClone(k),
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInCommon,
                          );
                      } else {
                        if (
                          ((this.widgetFieldsInType = c.result.fields.filter(
                            (f) => 109 == f.fType,
                          )),
                          (this.widgetCardFieldsInType = c.result.fields.filter(
                            (f) => 15 == f.fType,
                          )),
                          console.log(
                            "Canvas Keys in type ",
                            this.canvasKeysInType,
                          ),
                          this.canvasKeysInType &&
                            this.canvasKeysInType.length > 0)
                        ) {
                          let f = {};
                          for (let b of this.canvasKeysInType) {
                            let w = this.getCanvasChilds(
                              this.gridsterPolicy.body,
                              b,
                            );
                            f = { ...f, ...w };
                          }
                          Object.keys(f || {}).forEach((b) => {
                            Object.keys(this.widgetViewMapsInType).forEach(
                              (g) => {
                                this.widgetViewMapsInType[g]._id ==
                                  f[b].viewMapId &&
                                  (this.widgetsViewMapPerCardInType[b] =
                                    structuredClone(
                                      this.widgetViewMapsInType[g],
                                    ));
                              },
                            );
                          }),
                            this.canvasKeysInType.forEach((b) => {
                              (this.widgetDataPerCanvasKeyInType[b] = {}),
                                (this.widgetDataPerCanvasKeyInType[b] =
                                  c.result.data[b]);
                            });
                        }
                        let m = Object.keys(this.widgetsViewMapPerCardInType),
                          p = [];
                        c.result.fields.forEach((f) => {
                          "widgets" == f.dbConfig.source && p.push(f);
                        }),
                          m.forEach((f, y) => {
                            let w = this.widgetCardFieldsInType.filter(
                              (u) => u._id == f,
                            )[0].value;
                            Array.isArray(w) && (w = w[0]);
                            let g = this.widgetsViewMapPerCardInType[f],
                              k = {};
                            this.canvasKeysInType.forEach((u) => {
                              c.result.data[u].forEach((V) => {
                                V._id == w && (k = structuredClone(V));
                              });
                            }),
                              (this.widgetDataPerIdInType[f] =
                                structuredClone(k)),
                              (0, a.BD)(
                                g.view.header,
                                structuredClone(p),
                                structuredClone(c.result.fieldView),
                                structuredClone(k),
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInType,
                          ),
                          this.widgetReadInType(c.result.data);
                      }
                      n
                        ? this.restoreLayoutOfGenericPolicy()
                        : this.restoreLayoutOfTypePolicy(),
                        t &&
                          Object.keys(t).length > 0 &&
                          this.fetchTabData(t, c.result.fieldView),
                        this.genericGridsterPolicy &&
                          ((this.foundValueTypeField = (0, a.ln)(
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
                    n
                      ? ((this.genericGridsterPolicy.header = {}),
                        (this.genericGridsterPolicy.body = {}))
                      : ((this.gridsterPolicy.header = {}),
                        (this.gridsterPolicy.body = {}));
              }
              fetchTabData(e, l) {
                let s = Object.keys(e),
                  n = {};
                for (let i of l)
                  n[i._id] = {
                    x: i.view[1240]?.layout?.x,
                    field_id: i.fields_id,
                  };
                for (let i of s) {
                  let t = e[i],
                    r = "",
                    d = 1 / 0;
                  for (let h of t)
                    null != n[h] &&
                      n[h].x < d &&
                      ((r = n[h].field_id), (d = n[h].x));
                  let o = {
                    tabKey: r,
                    viewMapId: "00000058",
                    tabContainerId: i,
                  };
                  if (o.tabKey && o.viewMapId && o.tabContainerId) {
                    let h = {},
                      c = !1;
                    this.entireTypeViewMap &&
                    this.entireTypeViewMap._id == o.viewMapId
                      ? (h = structuredClone(this.entireTypeViewMap))
                      : this.entireCommonViewMap &&
                        this.entireCommonViewMap._id == o.viewMapId &&
                        ((c = !0),
                        (h = structuredClone(this.entireCommonViewMap)));
                    let m = h.view?.body[o.tabContainerId]?.childs;
                    if (m) {
                      let p = m[o.tabKey].childs;
                      if ((console.log("This is the viewMap", p), p)) {
                        let f = {},
                          y = [];
                        (0, a.t0)(p, f, y, "", [], []),
                          this.getTabData("", f, y, o, c),
                          console.log("These are the keys", f, y, p);
                      }
                    }
                  }
                }
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((l) => {
                  let s = this.widgetsViewMapPerCardInType[l._id];
                  const [n, i, t, r, d] = (0, a.BT)(s.view, {}, []);
                  let o = Object.keys(n);
                  this.widgetFieldsInType.forEach((h) => {
                    if (o.includes(h.key)) {
                      let c = l.value;
                      Array.isArray(c) && (c = c[0]);
                      let m = [];
                      this.canvasKeysInType.forEach((g) => {
                        e[g].forEach((u) => {
                          u._id == c && (m = u);
                        });
                      });
                      let p = m;
                      const f = this.commonService.getUserCredentials(),
                        y = {
                          orgs_id: f.orgId,
                          users_id: f.userId,
                          roles_id: f.roleId,
                          resourceId: p?._id,
                          fields: {},
                        };
                      y.fields[h.key] = 1;
                      let b = `[${p?.parameters?.map((g) => `'${g}'`).join(",")}]`,
                        w = `[${p?.resourceId.map((g) => `'${g}'`).join(",")}]`;
                      (y.fields.query = `parameters in ${b} and timeRange eq ${p?.timeRange} and resourceId in ${w} and source eq '${p?.source}' and mathOperation eq '${p?.mathOperation}'`),
                        this.backendService.readWidget(y).subscribe((g) => {
                          let k = p.options;
                          (k.series.data = g.body.result.data[h.key]),
                            (0, a.DG)(s.view.body, h.key, k),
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
                  const [n, i, t, r, d] = (0, a.BT)(s?.view, {}, []);
                  let o = Object.keys(n);
                  this.widgetFieldsInCommon.forEach((h) => {
                    if (o.includes(h.key)) {
                      console.log("This is the viewMap");
                      let c = l.value,
                        m = [];
                      this.canvasKeysInCommon.forEach((g) => {
                        m = e[g].filter((k) => k._id == c);
                      });
                      let p = m[0];
                      const f = this.commonService.getUserCredentials(),
                        y = {
                          orgs_id: f.orgId,
                          users_id: f.userId,
                          roles_id: f.roleId,
                          resourceId: p?._id,
                          fields: {},
                        };
                      y.fields[h.key] = 1;
                      let b = `[${p?.parameters?.map((g) => `'${g}'`).join(",")}]`,
                        w = `[${p?.resourceId.map((g) => `'${g}'`).join(",")}]`;
                      (y.fields.query = `parameters in ${b} and timeRange eq ${p?.timeRange} and resourceId in ${w} and source eq '${p?.source}' and mathOperation eq '${p?.mathOperation}'`),
                        this.backendService.readWidget(y).subscribe((g) => {
                          let k = p.options;
                          (k.series.data = g.body.result.data[h.key]),
                            (0, a.DG)(s.view.body, h.key, k),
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
                      !(0, a.p)(e[s].childs) &&
                      void 0 !== e[s].childs
                    )
                      return e[s].childs;
                    if (!(0, a.p)(e[s].childs) && void 0 !== e[s].childs) {
                      let n = this.getCanvasChilds(e[s].childs, l);
                      if (n) return n;
                    }
                  }
              }
              makePolicy() {
                (this.gridsterPolicy.header = structuredClone(
                  this.viewMap.header,
                )),
                  (0, a.BD)(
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
                    (0, a.BD)(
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
                const e = (0, a.qp)(
                    this.genericGridsterPolicy.body,
                    "1240",
                    26,
                    [],
                  ),
                  l = this.isMagicModeEnabled;
                e.forEach((s) => {
                  const n = (0, a.XK)(
                      s[1240].childs,
                      M.Fv,
                      "1240",
                      l,
                      this.commonService,
                    ),
                    i = Math.max(n.maxHeight[0], n.maxHeight[1]);
                  (s[1240].layout.rows = Math.ceil(1.5 * i) + 3),
                    (this.genericContainerHeight = 1.5 * i * 16 + 48);
                });
              }
              restoreLayoutOfTypePolicy() {
                if (this.gridsterPolicy.body) {
                  const e = (0, a.qp)(this.gridsterPolicy.body, "1240", 26, []),
                    l = this.isMagicModeEnabled;
                  e.forEach((s) => {
                    const n = (0, a.XK)(
                        s[1240].childs,
                        M.Fv,
                        "1240",
                        l,
                        this.commonService,
                      ),
                      i = Math.max(n.maxHeight[0], n.maxHeight[1]);
                    s[1240].layout.rows = Math.ceil(1.5 * i) + 5;
                  });
                }
              }
              makeGenericPolicy() {
                (this.genericGridsterPolicy.header = structuredClone(
                  this.genericViewMap.header,
                )),
                  (0, a.BD)(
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
                        !this.genericGridsterPolicy.header[e] ||
                        "fetch" !== this.genericGridsterPolicy.header[e].key ||
                        ("addRecord" !== this.resourceId &&
                          "addResource" !== this.resourceId)
                          ? this.genericGridsterPolicy.header[e] &&
                            "export" ===
                              this.genericGridsterPolicy.header[e].key &&
                            ("addRecord" === this.resourceId ||
                              "addResource" === this.resourceId) &&
                            this.genericGridsterPolicy.header[e][1240] &&
                            (this.genericGridsterPolicy.header[
                              e
                            ][1240].isVisible = !1)
                          : this.genericGridsterPolicy.header[e][1240] &&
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
                  (0, a.BD)(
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
                  const n = (0, a.zx)(s.oldValue, s.newValue, !1);
                  let i = Object.keys(n),
                    t = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      i,
                    );
                  i.length > 0 &&
                    (t = t.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, i),
                    ));
                  let r = M.an;
                  const d = Object.keys(n);
                  for (let o of d) {
                    const h = t.find((c) => c[o]);
                    if (
                      h &&
                      ((r = (0, a.dl)(h[o], n, o, this.snackBar)), r === M.an)
                    )
                      return;
                  }
                  if (r === M.MR) {
                    const o = this.commonService.getUserCredentials(),
                      h = {
                        orgs_id: o.orgId,
                        users_id: o.userId,
                        roles_id: o.roleId,
                        data: [n],
                        collection: this.collection,
                        viewMapId: this.genericViewMapId,
                        action: 1,
                      };
                    Object.keys(n).length > 0 &&
                      ((this.isBodyLoading = !0),
                      this.bodyContainer &&
                        ((this.gridInits = 0),
                        (this.bodyContainer.nativeElement.style.display =
                          "none")),
                      null == this.timeOutId && this.loaderFallBackCondition(),
                      this.backendService.write(h).subscribe(
                        (c) => {
                          let m = (0, a.wI)(c.data);
                          if (m.success) {
                            let p = !1;
                            if (
                              (c.data.forEach((f) => {
                                M.UP.includes(f.status) ||
                                  ((p = !0),
                                  this.snackBar.openFromComponent(
                                    F.B,
                                    (0, a.Wq)([], f.message, "write"),
                                  ));
                              }),
                              !p)
                            ) {
                              this.commonService.resetGlobalFormValue();
                              const f =
                                this.activatedRoute.snapshot.queryParams;
                              let y = this.commonService.getDeveloperMode(),
                                b = this.commonService.getDeveloperAccess();
                              1 == y &&
                                0 == b &&
                                ((y = !1),
                                this.commonService.setDeveloperModeSubscription(
                                  y,
                                )),
                                this.snackBar.openFromComponent(
                                  F.B,
                                  (0, a.Wq)(c.data, c.message),
                                ),
                                this.route.navigate(["/list"], {
                                  queryParams: {
                                    collection: f.collection,
                                    collectionId: f.collectionId,
                                    tabId: f.tabId,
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
                                F.B,
                                (0, a.Wq)(
                                  [],
                                  c.data[m.failedIndex || 0].message,
                                  "write",
                                ),
                              );
                        },
                        (c) => {
                          this.snackBar.openFromComponent(
                            F.B,
                            (0, a.Wq)([], c.error.message),
                          );
                        },
                      )),
                      console.log("Add Record has been called");
                  } else
                    this.snackBar.openFromComponent(
                      F.B,
                      (0, a.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addResource(e) {
                if (
                  (console.log(
                    "THESE ARE THE VALUES FROM FORM ",
                    e,
                    this.resourceId,
                  ),
                  "addResource" == this.resourceId ||
                    "addRecord" == this.resourceId)
                ) {
                  let s = this.commonService.getGlobalFormValue();
                  const n = (0, a.zx)(s.oldValue, s.newValue, !1);
                  console.log(
                    "THESE ARE THE VALUES FROM FORM",
                    s.oldValue,
                    s.newValue,
                    n,
                  ),
                    n.hasOwnProperty("ostatus") && (n.ostatus = 0),
                    ("reports" == this.collection ||
                      "widgets" == this.collection) &&
                      n.hasOwnProperty("uniquecode") &&
                      delete n.uniquecode;
                  let i = Object.keys(n),
                    t = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      i,
                    );
                  i.length > 0 &&
                    (t = t.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, i),
                    ));
                  let r = M.an;
                  const d = Object.keys(n);
                  for (let o of d) {
                    const h = t.find((c) => c[o]);
                    if (
                      h &&
                      ((r = (0, a.dl)(h[o], n, o, this.snackBar)), r === M.an)
                    )
                      return;
                  }
                  if (r === M.MR) {
                    n[
                      this.collection.substring(0, this.collection.length - 1) +
                        "types_id"
                    ] = this.resourceType;
                    const h = this.commonService.getUserCredentials(),
                      c = {
                        orgs_id: h.orgId,
                        users_id: h.userId,
                        roles_id: h.roleId,
                        data: [n],
                        collection: this.collection,
                        viewMapId: [this.genericViewMapId],
                        action: 1,
                        typeId: this.resourceType,
                      };
                    this.viewMapId && c.viewMapId.push(this.viewMapId),
                      Object.keys(n).length > 0 &&
                        (console.log("updated data in global save", c),
                        (this.isBodyLoading = !0),
                        this.bodyContainer &&
                          ((this.gridInits = 0),
                          (this.bodyContainer.nativeElement.style.display =
                            "none")),
                        null == this.timeOutId &&
                          this.loaderFallBackCondition(),
                        this.backendService.write(c).subscribe(
                          (m) => {
                            let p = (0, a.wI)(m.data);
                            if (p.success) {
                              let f = !1,
                                y = this.commonService.getDeveloperMode(),
                                b = this.commonService.getDeveloperAccess();
                              if (
                                (1 == y &&
                                  0 == b &&
                                  ((y = !1),
                                  this.commonService.setDeveloperModeSubscription(
                                    y,
                                  )),
                                m.data.forEach((w) => {
                                  M.UP.includes(w.status) ||
                                    ((f = !0),
                                    this.snackBar.openFromComponent(
                                      F.B,
                                      (0, a.Wq)([], w.message, "write"),
                                    ));
                                }),
                                f)
                              )
                                this.snackBar.openFromComponent(
                                  F.B,
                                  (0, a.Wq)([], m.data[0].message, "write"),
                                );
                              else {
                                this.snackBar.openFromComponent(
                                  F.B,
                                  (0, a.Wq)(m.data, m.message),
                                );
                                const w =
                                  this.activatedRoute.snapshot.queryParams;
                                if (
                                  (this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: w.collection,
                                      collectionId: w.collectionId,
                                      tabId: w.tabId,
                                      developer: y,
                                    },
                                  }),
                                  !f)
                                ) {
                                  const g =
                                    this.activatedRoute.snapshot.queryParams;
                                  this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: g.collection,
                                      collectionId: g.collectionId,
                                      tabId: g.tabId,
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
                                  F.B,
                                  (0, a.Wq)(
                                    [],
                                    m.data[p.failedIndex || 0].message,
                                    "write",
                                  ),
                                );
                          },
                          (m) => {
                            console.log("!! error from updateAPI"),
                              this.snackBar.openFromComponent(
                                F.B,
                                (0, a.Wq)([], m.error.message),
                              );
                          },
                        ));
                  } else
                    this.snackBar.openFromComponent(
                      F.B,
                      (0, a.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let l,
                    s,
                    n = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let t = (0, a.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== t && (l = t);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let t = (0, a.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== t && (s = t);
                  }
                  if (void 0 !== l && null == s) {
                    let t = [];
                    Object.keys(l.childs).forEach((d) => {
                      t.push(l.childs[d][1240].layout);
                    }),
                      (n = {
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
                      (n = {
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
                  this.dialog.open(q.I, {
                    height: "75vh",
                    width: "60vw",
                    data: n,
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
                  s = (0, a.zx)(l.oldValue, l.newValue);
                let n = Object.keys(s),
                  i = this.findMatchingFields(
                    this.genericGridsterPolicy.body,
                    n,
                  );
                n.length > 0 &&
                  (i = i.concat(
                    this.findMatchingFields(this.gridsterPolicy.body, n),
                  ));
                let t = M.MR;
                if (!this.isMagicModeEnabled) {
                  const d = Object.keys(s);
                  for (let o of d) {
                    const h = i.find((c) => c[o]);
                    if (h) {
                      let c = h[o];
                      if (
                        (console.log(
                          "Global Submit has been called",
                          l,
                          structuredClone(c),
                          structuredClone(s),
                        ),
                        (t = (0, a.dl)(c, s, o, this.snackBar)),
                        console.log(
                          "Global Submit has been called",
                          l,
                          structuredClone(c),
                          structuredClone(s),
                        ),
                        t === M.an)
                      )
                        return;
                    }
                  }
                }
                if (0 == Object.keys(s).length)
                  return void this.snackBar.openFromComponent(F.B, {
                    duration: 2e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "No changes to save" },
                  });
                let r = {};
                if (
                  ((r =
                    (0, a.p)(e.partialEdit) || e.partialEdit
                      ? s
                      : (0, a.cg)(l.oldValue, l.newValue)),
                  t === M.MR)
                ) {
                  const d = this.commonService.getUserCredentials();
                  s._id = this.resourceId;
                  let o = {
                    orgs_id: d.orgId,
                    users_id: d.userId,
                    roles_id: d.roleId,
                    data: [r],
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
                      (h) => {
                        let c = (0, a.wI)(h.data);
                        if (c.success) {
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
                              F.B,
                              (0, a.Wq)(h.data, h.message),
                            );
                        } else
                          this.snackBar.openFromComponent(
                            F.B,
                            (0, a.Wq)([], h.data[c.failedIndex || 0].message),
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
                            F.B,
                            (0, a.Wq)([], ""),
                          );
                      },
                    );
                }
              }
              findMatchingFields(e, l) {
                let s = [];
                for (const n in e) {
                  const i = e[n];
                  let t;
                  if (
                    (i.key &&
                      ((t = l.indexOf(i.key)),
                      -1 !== t && (s.push({ [i.key]: i }), l.splice(t, 1))),
                    i.childs)
                  ) {
                    const r = this.findMatchingFields(i.childs, l);
                    s = s.concat(r);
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
                    (n) => {
                      console.log("!! response from delete"),
                        this.deleteWidgetFieldView(e);
                    },
                    (n) => {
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
                    (n) => {
                      this.removeWidgetFromViewMap(e);
                    },
                    (n) => {},
                  );
              }
              removeWidgetFromViewMap(e) {
                let s,
                  l = !1;
                if (e.fieldviews_id) {
                  let n = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireCommonViewMap.view.body,
                      e.fieldviews_id,
                    ),
                    i = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireTypeViewMap.view.body,
                      e.fieldviews_id,
                    );
                  if (
                    (n && !i
                      ? ((l = (0, a.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (s = this.entireCommonViewMap))
                      : !n &&
                        i &&
                        ((l = (0, a.QM)(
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
                          let h = (0, a.wI)(o.data);
                          h.success
                            ? this.updateResource(e, s, n, i)
                            : this.snackBar.openFromComponent(
                                F.B,
                                (0, a.Wq)(
                                  [],
                                  o.data[h.failedIndex || 0].message,
                                ),
                              );
                        },
                        (o) => {},
                      );
                  }
                }
              }
              updateResource(e, l, s, n) {
                let r,
                  i = [],
                  t = [];
                s && !n
                  ? ((t = structuredClone(this.widgetCardFieldsInCommon)),
                    (r = this.widgetDataPerCanvasKeyInCommon))
                  : !s &&
                    n &&
                    ((t = structuredClone(this.widgetCardFieldsInType)),
                    (r = this.widgetDataPerCanvasKeyInType));
                let d = {};
                void 0 !== r[e.canvasId] &&
                  r[e.canvasId].forEach((c) => {
                    c._id !== e.resourceId && i.push(c._id);
                  }),
                  (d._id = this.resourceId),
                  (d[e.canvasId] = i);
                const o = this.commonService.getUserCredentials(),
                  h = {
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
                    data: [d],
                    collection: this.collection,
                    viewMapId: l._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (h.typeId = this.viewMapType),
                  this.backendService.updateAPI(h).subscribe(
                    (c) => {
                      let m = (0, a.wI)(c.data);
                      m.success ||
                        this.snackBar.openFromComponent(
                          F.B,
                          (0, a.Wq)([], c.data[m.failedIndex || 0].message),
                        );
                    },
                    (c) => {},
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
              getTabData(e, l, s, n, i, t) {
                console.log(
                  "$getting generic view map",
                  i,
                  structuredClone(t),
                  n,
                );
                let r = (0, a.ZN)(l, "", [], e, "", "", "");
                const d = this.commonService.getUserCredentials(),
                  o = (0, a.p)(t?.readSource) ? 0 : t?.readSource;
                if (Object.keys(r).length > 1) {
                  const h = {
                    orgs_id: d.orgId,
                    users_id: d.userId,
                    roles_id: d.roleId,
                    fields: { ...r, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: s.filter((c) => null != c),
                    conditionSource: `getSource eq ${o}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(h).subscribe(
                    (c) => {
                      if (
                        (i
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
                        i)
                      ) {
                        (0, a.BD)(
                          this.genericGridsterPolicy.body[
                            n.tabContainerId
                          ][1240].childs[n.tabKey].childs,
                          c.result.fields,
                          c.result.fieldView,
                          this.genericdata,
                          0,
                          0,
                          0,
                          this.commonService,
                        );
                        const m = (0, a.qp)(
                            this.genericGridsterPolicy.body[
                              n.tabContainerId
                            ][1240].childs[n.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          p = this.commonService.getMagicMode();
                        m.forEach((f) => {
                          const y = (0, a.XK)(
                              f[1240].childs,
                              M.Fv,
                              "1240",
                              p,
                              this.commonService,
                            ),
                            b = Math.max(y.maxHeight[0], y.maxHeight[1]);
                          f[1240].layout.rows = Math.ceil(1.5 * b) + 5;
                        }),
                          (n.type = "policy"),
                          this.commonService.setTabPolicy(n),
                          this.commonService.emitGenericGridster(
                            this.genericGridsterPolicy,
                          ),
                          this.viewMapType ||
                            (this.commonService.emitGridster(
                              this.genericGridsterPolicy,
                            ),
                            this.commonService.setMagicModeLoaderListener(!1));
                      } else {
                        (0, a.BD)(
                          this.gridsterPolicy.body[n.tabContainerId][1240]
                            .childs[n.tabKey].childs,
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
                        const m = (0, a.qp)(
                            this.gridsterPolicy.body[n.tabContainerId][1240]
                              .childs[n.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          p = this.commonService.getMagicMode();
                        m.forEach((f) => {
                          const y = (0, a.XK)(
                              f[1240].childs,
                              M.Fv,
                              "1240",
                              p,
                              this.commonService,
                            ),
                            b = Math.max(y.maxHeight[0], y.maxHeight[1]);
                          f[1240].layout.rows = Math.ceil(1.5 * b) + 5;
                        }),
                          (n.type = "policy"),
                          console.log("SETTING TAB POLICY", n),
                          this.commonService.setTabPolicy(n),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          this.commonService.setMagicModeLoaderListener(!1);
                      }
                      console.log("ADDINGAFECTE"),
                        (0, a.fV)(this.commonService);
                    },
                    (c) => {
                      console.log("!! error from read", c),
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
                this.snackBar.openFromComponent(F.B, (0, a.Wq)([], e));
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
                    (this.snackBar.openFromComponent(F.B, {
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
              setBreadCrumb(e, l, s, n) {
                const i = { name: e.name, url: l, params: s };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  console.log(
                    "Main component.ts common setBreadCrumb ",
                    this.breadcrumb,
                    " crumb ",
                    i,
                  ),
                  (0, a.kT)(
                    this.route.url,
                    this.breadcrumb[this.breadcrumb.length - 2],
                  ))
                )
                  console.log("Detail component common if condition"),
                    (n =
                      JSON.parse(sessionStorage.getItem("poppedItem")) || []),
                    n?.push(this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.breadcrumb = this.breadcrumb.splice(
                      0,
                      this.breadcrumb.length - 1,
                    ));
                else {
                  const t = this.breadcrumb[this.breadcrumb.length - 1],
                    r = this.breadcrumb[this.breadcrumb.length - 2];
                  console.log("Detail component else common is here", t),
                    (!this.breadcrumb.length ||
                      (t &&
                        i &&
                        t.params.collectionId != i.params.collectionId) ||
                      t.params.tabId != i.params.tabId ||
                      (r && "graphical" == r.url && i.url == t.url) ||
                      (i.url != t.url &&
                        i.params.collectionId == t.params.collectionId)) &&
                      (console.log(
                        "Detail component.ts common else inside if stasified",
                      ),
                      ((r && "graphical" == r.url && i.url == t.url) ||
                        (t.params.collectionId != i.params.collectionId &&
                          t.params.tabId != i.params.tabId)) &&
                        this.breadcrumb.pop(),
                      console.log(
                        "Detail component.ts common breadcrumb ",
                        this.breadcrumb,
                      ),
                      this.breadcrumb.push(i));
                }
                this.commonService.setBreadcrumb(this.breadcrumb, n);
              }
              showReport(e) {
                if (this.reportHtml) {
                  const l = new Blob([this.reportHtml], { type: "text/html" }),
                    s = URL.createObjectURL(l);
                  window.open(s, "_blank");
                } else
                  this.snackBar.openFromComponent(F.B, {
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
                return new (l || P)(
                  v.Y36(R.v),
                  v.Y36(H.v),
                  v.Y36(T.F0),
                  v.Y36(T.gz),
                  v.Y36(O.ux),
                  v.Y36(B.uw),
                  v.Y36(j.$),
                );
              });
              static #i = (this.ɵcmp = v.Xpm({
                type: P,
                selectors: [["app-detail-view"]],
                viewQuery: function (l, s) {
                  if ((1 & l && v.Gf(J, 5), 2 & l)) {
                    let n;
                    v.iGM((n = v.CRH())) && (s.bodyContainer = n.first);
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
                    (v.TgZ(0, "div", 0, 1),
                    v.YNc(2, X, 1, 0, "app-breadcrumb", 2),
                    v.YNc(3, ee, 2, 1, "div", 3),
                    v.TgZ(4, "div", 4),
                    v.YNc(5, ie, 2, 1, "div", 5),
                    v.YNc(6, se, 1, 18, "app-ui-builder", 6),
                    v.YNc(7, oe, 1, 11, "app-ui-builder", 7),
                    v.qZA()(),
                    v.YNc(8, re, 1, 0, "div", 8)),
                    2 & l &&
                      (v.xp6(2),
                      v.Q6J("ngIf", !s.isMagicModeEnabled),
                      v.xp6(1),
                      v.Q6J("ngIf", !s.isMagicModeEnabled),
                      v.xp6(2),
                      v.Q6J("ngIf", s.viewMapType && "widgets" == s.collection),
                      v.xp6(1),
                      v.Q6J(
                        "ngIf",
                        s.isPolicyPresent(s.genericGridsterPolicy.body),
                      ),
                      v.xp6(1),
                      v.Q6J("ngIf", !s.noViewMapFound && s.collectionType),
                      v.xp6(1),
                      v.Q6J("ngIf", s.isBodyLoading));
                },
                dependencies: [$.O5, $.PC, z.g, Y.q, Z.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:none}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:3}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.previewWindow[_ngcontent-%COMP%]{position:sticky;top:0;z-index:3;height:17rem;margin-bottom:1rem}',
                ],
              }));
            }
            return P;
          })(),
        },
      ];
      let ne = (() => {
        class P {
          static #e = (this.ɵfac = function (l) {
            return new (l || P)();
          });
          static #i = (this.ɵmod = v.oAB({ type: P }));
          static #t = (this.ɵinj = v.cJS({
            imports: [T.Bz.forChild(ae), T.Bz],
          }));
        }
        return P;
      })();
      var le = E(2170),
        de = E(2604);
      let ce = (() => {
        class P {
          static #e = (this.ɵfac = function (l) {
            return new (l || P)();
          });
          static #i = (this.ɵmod = v.oAB({ type: P }));
          static #t = (this.ɵinj = v.cJS({
            imports: [$.ez, ne, de.h, le.MainModule],
          }));
        }
        return P;
      })();
    },
  },
]);
