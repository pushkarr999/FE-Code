"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [797],
  {
    5797: (le, _, P) => {
      P.r(_), P.d(_, { DetailViewModule: () => de });
      var E = P(1896);
      function D(M, F, e, n, o, i, t) {
        try {
          var s = M[i](t),
            d = s.value;
        } catch (c) {
          return void e(c);
        }
        s.done ? F(d) : Promise.resolve(d).then(n, o);
      }
      var G = P(2181),
        O = P(8937),
        k = P(5500),
        S = P(6970),
        a = P(2426),
        g = P(5879),
        $ = P(7700),
        A = P(4658),
        B = P(7462),
        q = P(2939),
        H = P(617),
        K = P(9206),
        L = P(9336);
      let N = (() => {
        class M {
          constructor(e, n, o, i, t) {
            (this.dialogRef = e),
              (this.commonService = n),
              (this.backendService = o),
              (this.router = i),
              (this.snackBar = t),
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
            let n = this.checkPasswordRegex();
            if (
              (console.log("Update clicked", this.newPasswordElement.fValue, n),
              n)
            ) {
              if (
                n &&
                this.currentPasswordElement.fValue ==
                  this.newPasswordElement.fValue
              )
                this.snackBar.openFromComponent(
                  k.B,
                  (0, a.Wq)(
                    [],
                    "Please enter password that is not matching with the current password",
                  ),
                );
              else if (n && "" != this.currentPasswordElement.fValue) {
                const o = this.commonService.getUserCredentials(),
                  i = {
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
                    oldPass: this.currentPasswordElement.fValue,
                    newPass: this.newPasswordElement.fValue,
                  };
                console.log("api input", i),
                  this.backendService.changePassword(i).subscribe(
                    (t) => {
                      console.log("resultsuccess", t),
                        this.snackBar.openFromComponent(
                          k.B,
                          (0, a.Wq)(
                            t.data || [{ isSuccess: !0 }],
                            t.body.message,
                            "changePassword",
                          ),
                        ),
                        this.dialogRef.close(),
                        localStorage.clear(),
                        sessionStorage.clear(),
                        this.router.navigate(["/login"]);
                    },
                    (t) => {
                      console.log("error", t),
                        this.snackBar.openFromComponent(
                          k.B,
                          (0, a.Wq)([], t.error.message, "changePassword"),
                        );
                    },
                  );
              } else if ("" == this.currentPasswordElement.fValue)
                return void this.snackBar.openFromComponent(
                  k.B,
                  (0, a.Wq)([], "Current Password field is mandatory."),
                );
            } else
              this.snackBar.openFromComponent(k.B, {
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
            const n = { email: e.emailId, type: "forgot" };
            this.backendService.sendLink(n).subscribe(
              (o) => {
                this.commonService.setAuthDetail(n),
                  this.snackBar.openFromComponent(
                    k.B,
                    (0, a.Wq)(
                      o.data || [{ isSuccess: !0 }],
                      o.body.message,
                      "mail",
                    ),
                  ),
                  this.dialogRef.close(),
                  this.router.navigateByUrl("/verifyMail");
              },
              (o) => {
                this.snackBar.openFromComponent(
                  k.B,
                  (0, a.Wq)([], o.error.message, "mail"),
                );
              },
            );
          }
          close() {
            this.dialogRef.close();
          }
          static #e = (this.ɵfac = function (n) {
            return new (n || M)(
              g.Y36($.so),
              g.Y36(A.v),
              g.Y36(B.v),
              g.Y36(E.F0),
              g.Y36(q.ux),
            );
          });
          static #i = (this.ɵcmp = g.Xpm({
            type: M,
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
            template: function (n, o) {
              1 & n &&
                (g.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                g._uU(3, "Change Password "),
                g.qZA(),
                g.TgZ(4, "mat-icon", 3),
                g.NdJ("click", function () {
                  return o.close();
                }),
                g.qZA()(),
                g.TgZ(5, "div", 4)(6, "div", 5)(7, "div", 6),
                g._UZ(8, "app-textbox", 7),
                g.qZA(),
                g.TgZ(9, "div", 8),
                g._UZ(10, "app-textbox", 7),
                g.qZA()()(),
                g.TgZ(11, "div", 9)(12, "app-button", 10),
                g.NdJ("click", function () {
                  return o.forgotClicked();
                }),
                g.qZA(),
                g.TgZ(13, "app-button", 10),
                g.NdJ("click", function (t) {
                  return o.updateClicked(t);
                }),
                g.qZA()()()),
                2 & n &&
                  (g.xp6(8),
                  g.Q6J("element", o.currentPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  g.xp6(2),
                  g.Q6J("element", o.newPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  g.xp6(2),
                  g.Q6J("element", o.forgotPassBtn),
                  g.xp6(1),
                  g.Q6J("element", o.updateBtn));
            },
            dependencies: [H.Hw, K.r, L.X],
            styles: [
              ".changePasswordModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;position:absolute;top:0;right:0;left:0}.wholeModal[_ngcontent-%COMP%]{height:100%;width:100%;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529;font-size:12px}.changePassModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;padding:0 24px;bottom:0;position:absolute;right:0;left:0}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.changePasswordModalBody[_ngcontent-%COMP%]{min-height:58%;max-height:68%;display:flex;align-items:center;justify-content:center;position:absolute;inset:40px 0}.textboxContainerDiv[_ngcontent-%COMP%]{display:flex;height:70%;flex-direction:column;width:90%;justify-content:space-evenly}",
            ],
          }));
        }
        return M;
      })();
      var T = P(1960),
        U = P(1310),
        x = P(6814),
        W = P(7767),
        j = P(796),
        z = P(5013);
      const Y = ["bodyContainer"];
      function Z(M, F) {
        1 & M && g._UZ(0, "app-breadcrumb");
      }
      function J(M, F) {
        if ((1 & M && g._UZ(0, "app-ui-builder", 11), 2 & M)) {
          const e = g.oxw(2);
          g.Q6J("bgColor", "#fff")(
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
      function X(M, F) {
        if (
          (1 & M &&
            (g.TgZ(0, "div", 9),
            g.YNc(1, J, 1, 8, "app-ui-builder", 10),
            g.qZA()),
          2 & M)
        ) {
          const e = g.oxw();
          g.xp6(1), g.Q6J("ngIf", e.genericGridsterPolicy.header);
        }
      }
      function Q(M, F) {
        if (
          (1 & M &&
            (g.TgZ(0, "div", 12), g._UZ(1, "app-preview-window", 13), g.qZA()),
          2 & M)
        ) {
          const e = g.oxw();
          g.xp6(1), g.Q6J("widgetTypeId", e.viewMapType);
        }
      }
      const ee = function (M, F, e, n) {
        return {
          height: M,
          display: "block",
          "box-shadow": F,
          position: e,
          "z-index": n,
        };
      };
      function ie(M, F) {
        if ((1 & M && g._UZ(0, "app-ui-builder", 14), 2 & M)) {
          const e = g.oxw();
          g.Q6J(
            "ngStyle",
            g.l5B(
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
      function te(M, F) {
        if ((1 & M && g._UZ(0, "app-ui-builder", 15), 2 & M)) {
          const e = g.oxw();
          g.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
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
      function oe(M, F) {
        1 & M && g._UZ(0, "div", 16);
      }
      const se = [
        {
          path: "",
          component: (() => {
            class M {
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
                    .pipe((0, G.h)((e) => 0 == e || "object" == typeof e))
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
                        const n = this.commonService.getViewMapMode();
                        this.viewMapTypes.length > 0 && !n
                          ? (this.getViewMap(this.viewMapTypes[0]._id, !0, !1),
                            void 0 !== this.viewMapTypes[1] &&
                              this.getViewMap(this.viewMapTypes[1]._id, !1, !1))
                          : n &&
                            (console.log("$viewMapModeEnabled"),
                            this.getViewMap(
                              this.typeId,
                              "00000000" == this.typeId,
                            ));
                      } else if (e.tabKey && e.viewMapId && e.tabContainerId) {
                        let n = {},
                          o = !1;
                        this.entireTypeViewMap &&
                        this.entireTypeViewMap._id == e.viewMapId
                          ? (n = structuredClone(this.entireTypeViewMap))
                          : this.entireCommonViewMap &&
                            this.entireCommonViewMap._id == e.viewMapId &&
                            ((n = structuredClone(this.entireCommonViewMap)),
                            (o = !0));
                        let i = n.view.body[e.tabContainerId].childs;
                        if (i) {
                          let t = i[e.tabKey]?.childs;
                          if (t) {
                            let s = {},
                              d = [];
                            (0, a.t0)(t, s, d, "", [], []),
                              this.getTabData("", s, d, e, o);
                          }
                        }
                      }
                    })),
                  (this.gridInitSubscription = this.commonService
                    .getGridInitialized()
                    .pipe((0, G.h)((e) => null != e && e.includes("container")))
                    .subscribe((e) => {
                      if ("containerInit" == e)
                        this.numberOfGridsForLoaderInit += 1;
                      else if ("containerDestroy" == e)
                        this.numberOfGridsForLoaderInit -= 1;
                      else if (
                        "container" == e &&
                        ((this.gridInits += 1),
                        (this.isBodyLoading = !0),
                        console.log(
                          "ISASABODY ",
                          this.isBodyLoading,
                          this.bodyContainer,
                          this.gridInits,
                          this.numberOfGridsForLoaderInit,
                        ),
                        this.bodyContainer &&
                          this.gridInits == this.numberOfGridsForLoaderInit)
                      )
                        if (
                          (console.log("Stop the loader now", this.timeOutId),
                          1 == this.collectionType)
                        ) {
                          let n = Object.keys(
                              this.entireCommonViewMap?.view?.body,
                            ).length,
                            o = 0;
                          this.entireTypeViewMap &&
                            (o = Object.keys(
                              this.entireTypeViewMap?.view?.body,
                            ).length),
                            n + o == this.numberOfGridsForLoaderInit &&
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
                      ("load" == e.action ? setTimeout : (o) => o())(() => {
                        if (null == e?.type)
                          switch (this.genericdata?.uniquecode) {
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
                          if (
                            (console.log("HARDCODE AFFECTED TRIGGERED", e),
                            "rules" == this.collection)
                          )
                            if ("noCond" == e.changed) {
                              let i = "";
                              Object.keys(
                                this.genericGridsterPolicy.body,
                              ).forEach((c) => {
                                15 ==
                                  this.genericGridsterPolicy.body[c][1240]
                                    .valRepresentation && (i = c);
                              });
                              const s =
                                this.genericGridsterPolicy.body[i].childs;
                              Object.keys(s).forEach((c, r) => {
                                s[c][1240].isVisible = r <= e.value;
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
                              ).forEach((l) => {
                                15 ==
                                  this.genericGridsterPolicy.body[l][1240]
                                    .valRepresentation && (i = l);
                              });
                              const s = this.genericGridsterPolicy.body[i],
                                d = (0, a.ln)(s, "createrecorddetails"),
                                c = (0, a.ln)(s, "updaterecorddetails"),
                                r = (0, a.ln)(s, "abnActionForm"),
                                p = (0, a.ln)(s, "smstemplateForm");
                              setTimeout(() => {
                                (r[1240].isVisible =
                                  !!e.value.includes("00000024")),
                                  (p[1240].isVisible =
                                    !!e.value.includes("00000025")),
                                  (d[1240].isVisible =
                                    !!e.value.includes("00000026")),
                                  (c[1240].isVisible =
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
                                s = this.commonService
                                  .getNavbarFieldsData()
                                  .find((c) => c._id == e.value);
                              i.forEach((c) => {
                                ((0, a.ln)(
                                  this.genericGridsterPolicy.body,
                                  c,
                                ).edit.isEditable =
                                  s?.dbConfig?.collectionType),
                                  "load" != e.action &&
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: "",
                                      key: c,
                                    });
                              }),
                                ["resExpr1"].forEach((c) => {
                                  let r = (0, a.ln)(
                                    this.genericGridsterPolicy.body,
                                    c,
                                  );
                                  (r.relation.expr = `dbConfig.source eq '${s?.key}'`),
                                    console.log("resExprField ", r);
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
                              s = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "filters",
                              ),
                              d = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "paramVal",
                              ),
                              c = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "fieldVal",
                              ),
                              r = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "datatype",
                              ),
                              p = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "resExpr1",
                              ),
                              l = (0, a.ln)(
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
                                (l[1240].fValue = []),
                                (l.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "resId1",
                                }),
                                (this.data.resId1 = []),
                                (this.genericdata.resId1 = []),
                                (s[1240].fValue = ""),
                                (s.fValue = ""),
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
                                (c[1240].fValue = []),
                                (c.fValue = []),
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
                                    .newValue.reportfilters23 || {}),
                                (y.filters = ""),
                                this.commonService.setGlobalFormNewValue(
                                  "reportfilters23",
                                  y,
                                ),
                                (y =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.column || {}),
                                (y.paramVal = []),
                                (y.fieldVal = []),
                                this.commonService.setGlobalFormNewValue(
                                  "column",
                                  y,
                                );
                            }
                            if (
                              (console.log(
                                "THIS IS FIELD FILTERS",
                                structuredClone(s),
                              ),
                              e.value)
                            ) {
                              (t.edit.isEditable = !0),
                                (s.edit.isEditable = !0),
                                (c.edit.isEditable = !0);
                              let y = this.commonService
                                .getNavbarFieldsData()
                                .find((f) => f._id == e.value);
                              if (y) {
                                console.log(
                                  "$HARDCODE AFFECTED matching type12",
                                  y,
                                );
                                let f = [],
                                  h = this.commonService.getGlobalFormValue(),
                                  m = h.newValue.commonfilters.dtType,
                                  v = h.oldValue.commonfilters.dtType;
                                if (
                                  h.newValue.commonfilters?.hasOwnProperty(
                                    "dtType",
                                  )
                                )
                                  (f = m), f.length > 0 && f.push("00000000");
                                else if (v) {
                                  v.length > 0 && (f = ["00000000"]);
                                  for (let b of v)
                                    b._id
                                      ? f.push(b._id)
                                      : "object" != typeof b && f.push(b);
                                }
                                if (y.dbConfig?.collectionType) {
                                  (t.edit.isEditable = !0),
                                    (s.edit.isEditable = !0),
                                    (t.relation.source =
                                      y.key?.slice(0, -1) + "types");
                                  let b = [y.key];
                                  for (let w of f) b.push(w + "_pd");
                                  if (f.length > 0) {
                                    let w = y?.key?.slice(0, -1) + "types_id";
                                    (l.relation.source = `${y.key}`),
                                      y &&
                                        y.key &&
                                        null != w &&
                                        (l.relation.expr = `${w} in [${f.map((u) => `'${u?._id || u?.key || u}'`)}]`),
                                      (p.relation.expr = `typeId in ['00000000'] and dbConfig.source in [${b.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id','resId','rId'] and create.canStore eq true`),
                                      (s.relation.expr = `typeId in [${f.map((u) => `'${u?._id || u?.key || u}'`)}] and dbConfig.source in [${b.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id']`),
                                      (c.relation.expr = `typeId in [${f.map((u) => `'${u?._id || u?.key || u}'`)}] and dbConfig.source eq '${y.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                  } else
                                    y?.key?.slice(0, -1),
                                      (l.relation.source = `${y.key}`),
                                      (l.relation.expr = ""),
                                      (p.relation.expr = `dbConfig.source in [${b.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                      (s.relation.expr = `dbConfig.source in [${b.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id']`),
                                      (c.relation.expr = `dbConfig.source eq '${y.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                  console.log(
                                    "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                  );
                                } else if (
                                  null != y.relation &&
                                  y.relation.source
                                ) {
                                  let b = this.commonService
                                    .getNavbarFieldsData()
                                    .find((w) => w.key == y?.relation?.source);
                                  if (
                                    (console.log(
                                      "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                      b,
                                    ),
                                    b && b.dbConfig?.collectionType)
                                  ) {
                                    (t.edit.isEditable = !0),
                                      (s.edit.isEditable = !0),
                                      (t.relation.source =
                                        b.key?.slice(0, -1) + "types");
                                    let w = [y.key];
                                    for (let u of f) w.push(u + "_pd");
                                    if (f.length > 0) {
                                      let u = b?.key?.slice(0, -1) + "types_id";
                                      (l.relation.source = `${b.key}`),
                                        (l.relation.expr = `${u} in [${f.map((I) => `'${I?._id || I?.key || I}'`)}]`),
                                        (p.relation.expr = `typeId in ['00000000'] and dbConfig.source in ['${b.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true`),
                                        (s.relation.expr = `typeId in [${f.map((I) => `'${I?._id || I?.key || I}'`)}] and dbConfig.source in [${w.filter((I) => "" !== I).map((I) => `'${I}'`)}] and key nin ['check','name','_id']`),
                                        (c.relation.expr = `typeId in [${f.map((I) => `'${I?._id || I?.key || I}'`)}] and dbConfig.source eq '${y.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                    } else
                                      b?.key?.slice(0, -1),
                                        (l.relation.source = `${b.key}`),
                                        (l.relation.expr = ""),
                                        (p.relation.expr = `dbConfig.source in ['${b.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                        (s.relation.expr = `dbConfig.source in [${w.filter((I) => "" !== I).map((I) => `'${I}'`)}] and key nin ['check','name','_id']`),
                                        (c.relation.expr = `dbConfig.source eq '${y.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                  } else
                                    (t.edit.isEditable = !1),
                                      (t.relation.source = "fields"),
                                      (l.relation.source = "devices"),
                                      (l.relation.expr = ""),
                                      (p.relation.expr = `dbConfig.source eq '${y.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                      (s.relation.expr = `dbConfig.source eq '${y.key}' and key nin ['check','name','_id']`),
                                      (c.relation.expr = `dbConfig.source eq '${y.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                } else
                                  (t.edit.isEditable = !1),
                                    (t.relation.source = "fields"),
                                    (l.relation.source = "devices"),
                                    (l.relation.expr = ""),
                                    (p.relation.expr = `dbConfig.source eq '${y.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                    (s.relation.expr = `dbConfig.source eq '${y.key}' and key nin ['check','name','_id']`);
                                y && "devices" == y.key
                                  ? ((d.edit.isEditable = !0),
                                    (r.edit.isEditable = !0))
                                  : ((d.edit.isEditable = !1),
                                    (r.edit.isEditable = !1));
                              }
                            } else
                              (t.edit.isEditable = !1),
                                (s.edit.isEditable = !1),
                                (d.edit.isEditable = !1),
                                (c.edit.isEditable = !1),
                                (r.edit.isEditable = !1),
                                (t.relation.source = "fields"),
                                (l.relation.source = "devices"),
                                (l.relation.expr = "");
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
                              s = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "paramVal",
                              ),
                              d = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "resExpr1",
                              ),
                              c = (0, a.ln)(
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
                                (c[1240].fValue = []),
                                (c.fValue = []),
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
                                (s[1240].fValue = []),
                                (s.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "paramVal",
                                }),
                                (this.data.paramVal = []);
                              let m =
                                this.commonService.getGlobalFormValue().newValue
                                  .reportfilters23 || {};
                              (m.filters = ""),
                                this.commonService.setGlobalFormNewValue(
                                  "reportfilters23",
                                  m,
                                ),
                                (m =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.column || {}),
                                (m.fieldVal = []),
                                (m.paramVal = []),
                                this.commonService.setGlobalFormNewValue(
                                  "column",
                                  m,
                                ),
                                (m =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.commonfilters || {}),
                                (m.resExpr1 = ""),
                                (m.resId1 = []),
                                this.commonService.setGlobalFormNewValue(
                                  "commonfilters",
                                  m,
                                );
                            }
                            let r = "",
                              p = "",
                              l = this.commonService.getGlobalFormValue(),
                              y = l.newValue.commonfilters.reprtResSrc,
                              f = l.oldValue.commonfilters.reprtResSrc;
                            p = l.newValue.commonfilters?.hasOwnProperty(
                              "reprtResSrc",
                            )
                              ? y
                              : f;
                            let h = this.commonService
                              .getNavbarFieldsData()
                              .find((m) => m._id == p);
                            if (
                              (h && (r = h.key),
                              e.value && Array.isArray(e.value))
                            ) {
                              let m = structuredClone(e.value);
                              m.length > 0 && m.push("00000000");
                              let v = [r];
                              if ("devices" == r)
                                for (let b of m)
                                  v.push(
                                    "object" == typeof b
                                      ? b._id + "_pd"
                                      : b + "_pd",
                                  );
                              if (m.length > 0) {
                                let b = h?.key?.slice(0, -1) + "types_id",
                                  w = h?.key;
                                if (h?.dbConfig?.collectionType)
                                  b = h?.key?.slice(0, -1) + "types_id";
                                else {
                                  let u = h?.relation?.source;
                                  (w = u), (b = u?.slice(0, -1) + "types_id");
                                }
                                (c.relation.source = `${w}`),
                                  (c.relation.expr = `${b} in [${m.map((u) => `'${u?._id || u?.key || u}'`)}]`),
                                  (d.relation.expr = h?.relation?.source
                                    ? `dbConfig.source in ['${h?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`
                                    : `dbConfig.source in [${v.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                  (i.relation.expr = `typeId in [${m.map((u) => `'${u?._id || u?.key || u}'`)}] and dbConfig.source in [${v.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id']`),
                                  (t.relation.expr = `typeId in [${m.map((u) => `'${u?._id || u?.key || u}'`)}] and dbConfig.source eq '${r}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                              } else {
                                let b = h?.key?.slice(0, -1) + "types_id",
                                  w = h?.key;
                                if (h?.dbConfig?.collectionType)
                                  b = h?.key?.slice(0, -1) + "types_id";
                                else {
                                  let u = h?.relation?.source;
                                  (w = u), (b = u?.slice(0, -1) + "types_id");
                                }
                                (c.relation.source = `${w}`),
                                  (c.relation.expr = ""),
                                  (d.relation.expr = h?.relation?.source
                                    ? `dbConfig.source in ['${h?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`
                                    : `dbConfig.source in [${v.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                  (i.relation.expr = `dbConfig.source in [${v.filter((u) => "" !== u).map((u) => `'${u}'`)}] and key nin ['check','name','_id']`),
                                  (t.relation.expr = `dbConfig.source eq '${r}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                              }
                            } else {
                              let m = h?.key?.slice(0, -1) + "types_id",
                                v = h?.key;
                              if (h?.dbConfig?.collectionType)
                                m = h?.key?.slice(0, -1) + "types_id";
                              else {
                                let b = h?.relation?.source;
                                (v = b), (m = b?.slice(0, -1) + "types_id");
                              }
                              (c.relation.source = `${v}`),
                                (c.relation.expr = ""),
                                (d.relation.expr = `dbConfig.source eq '${r}'and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                (i.relation.expr = `dbConfig.source eq '${r}' and key nin ['check','name','_id']`),
                                (t.relation.expr = `dbConfig.source eq '${r}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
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
                              s = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "filters",
                              ),
                              d = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "paramVal",
                              ),
                              c = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "fieldVal",
                              ),
                              r = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "rowValues",
                              ),
                              p = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "columnValues",
                              ),
                              l = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "operation",
                              ),
                              y = (0, a.ln)(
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
                                (y[1240].fValue = ""),
                                (y.fValue = []),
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
                                (s[1240].fValue = ""),
                                (s.fValue = ""),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: "",
                                  key: "filters",
                                }),
                                (this.data.filters = ""),
                                (l[1240].fValue = ""),
                                (l.fValue = ""),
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
                                (c[1240].fValue = []),
                                (c.fValue = []),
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
                                (r[1240].fValue = []),
                                (r.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "rowValues",
                                }),
                                (this.data.rowValues = []),
                                (p[1240].fValue = []),
                                (p.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "columnValues",
                                }),
                                (this.data.columnValues = []);
                              let h =
                                this.commonService.getGlobalFormValue().newValue
                                  .commonfilters || {};
                              (h.dtType = []),
                                (h.resExpr1 = ""),
                                (h.resId1 = []),
                                (h.isExpr1 = !1),
                                this.commonService.setGlobalFormNewValue(
                                  "commonfilters",
                                  h,
                                ),
                                (h =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.filtersform123 || {}),
                                (h.filters = ""),
                                (h.operation = ""),
                                this.commonService.setGlobalFormNewValue(
                                  "filtersform123",
                                  h,
                                ),
                                (h =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.columns123 || {}),
                                (h.columnValues = []),
                                this.commonService.setGlobalFormNewValue(
                                  "columns123",
                                  h,
                                ),
                                (h =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.rows123 || {}),
                                (h.rowValues = []),
                                this.commonService.setGlobalFormNewValue(
                                  "rows123",
                                  h,
                                ),
                                (h =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.values123 || {}),
                                (h.paramVal = []),
                                (h.fieldVal = []),
                                this.commonService.setGlobalFormNewValue(
                                  "values123",
                                  h,
                                );
                            }
                            if (e.value) {
                              t.edit.isEditable = !0;
                              let h = this.commonService
                                .getNavbarFieldsData()
                                .find((m) => m._id == e.value);
                              if (h) {
                                console.log(
                                  "$HARDCODE AFFECTED matching type12",
                                  h,
                                );
                                let m = [],
                                  v = this.commonService.getGlobalFormValue(),
                                  b = v.newValue.commonfilters.dtType,
                                  w = v.oldValue.commonfilters.dtType;
                                if (
                                  v.newValue.commonfilters?.hasOwnProperty(
                                    "dtType",
                                  )
                                )
                                  (m = b), m.length > 0 && m.push("00000000");
                                else if (w) {
                                  w.length > 0 && (m = ["00000000"]);
                                  for (let u of w)
                                    u._id
                                      ? m.push(u._id)
                                      : "object" != typeof u && m.push(u);
                                }
                                if (h.dbConfig?.collectionType) {
                                  (t.edit.isEditable = !0),
                                    (t.relation.source =
                                      h.key?.slice(0, -1) + "types");
                                  let u = [h.key];
                                  for (let I of m) u.push(I + "_pd");
                                  if (m.length > 0) {
                                    let I = h?.key?.slice(0, -1) + "types_id";
                                    (f.relation.source = `${h.key}`),
                                      (f.relation.expr = `${I} in [${m.map((C) => `'${C?._id || C?.key || C}'`)}]`),
                                      (y.relation.expr = `dbConfig.source in [${u.filter((C) => "" !== C).map((C) => `'${C}'`)}] and key nin ['check','name','_id','resId','rId'] and create.canStore eq true and typeId in ['00000000']`),
                                      (s.relation.expr = `typeId in [${m.map((C) => `'${C?._id || C?.key || C}'`)}] and dbConfig.source in [${u.filter((C) => "" !== C).map((C) => `'${C}'`)}] and key nin ['check','name','_id']`),
                                      (c.relation.expr = `typeId in [${m.map((C) => `'${C?._id || C?.key || C}'`)}] and dbConfig.source eq '${h.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                  } else
                                    h?.key?.slice(0, -1),
                                      (f.relation.source = `${h.key}`),
                                      (f.relation.expr = ""),
                                      (y.relation.expr = `dbConfig.source in [${u.filter((C) => "" !== C).map((C) => `'${C}'`)}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                      (s.relation.expr = `dbConfig.source in [${u.filter((C) => "" !== C).map((C) => `'${C}'`)}] and key nin ['check','name','_id']`),
                                      (c.relation.expr = `dbConfig.source eq '${h.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                  console.log(
                                    "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                  );
                                } else if (
                                  null != h.relation &&
                                  h.relation.source
                                ) {
                                  let u = this.commonService
                                    .getNavbarFieldsData()
                                    .find((I) => I.key == h?.relation?.source);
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
                                    let I = [h.key];
                                    for (let C of m) I.push(C + "_pd");
                                    if (m.length > 0) {
                                      let C = u?.key?.slice(0, -1) + "types_id";
                                      (f.relation.source = `${u.key}`),
                                        (f.relation.expr = `${C} in [${m.map((V) => `'${V?._id || V?.key || V}'`)}]`),
                                        (y.relation.expr = `dbConfig.source in ['${u.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                        (s.relation.expr = `typeId in [${m.map((V) => `'${V?._id || V?.key || V}'`)}] and dbConfig.source in [${I.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id']`),
                                        (c.relation.expr = `typeId in [${m.map((V) => `'${V?._id || V?.key || V}'`)}] and dbConfig.source eq '${h.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                    } else
                                      u?.key?.slice(0, -1),
                                        (f.relation.source = `${u.key}`),
                                        (f.relation.expr = ""),
                                        (y.relation.expr = `dbConfig.source in ['${u.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                        (s.relation.expr = `dbConfig.source in [${I.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id']`),
                                        (c.relation.expr = `dbConfig.source eq '${h.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                  } else
                                    (t.edit.isEditable = !1),
                                      (t.relation.source = "fields"),
                                      (f.relation.source = "devices"),
                                      (f.relation.expr = ""),
                                      (y.relation.expr = `dbConfig.source eq '${h.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                      (s.relation.expr = `dbConfig.source eq '${h.key}' and key nin ['check','name','_id']`),
                                      (c.relation.expr = `dbConfig.source eq '${h.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                } else
                                  (t.edit.isEditable = !1),
                                    (t.relation.source = "fields"),
                                    (f.relation.source = "devices"),
                                    (f.relation.expr = ""),
                                    (y.relation.expr = `dbConfig.source eq '${h.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                    (s.relation.expr = `dbConfig.source eq '${h.key}' and key nin ['check','name','_id']`);
                                (d.edit.isEditable = !(
                                  !h ||
                                  ("devices" != h.key &&
                                    "consumptions" != h.key)
                                )),
                                  (l.edit.isEditable = !(
                                    !h || "devices" != h.key
                                  )),
                                  h && "devices" == h.key
                                    ? m.length > 0
                                      ? ((r.relation.expr = `typeId in [${m.map((u) => `'${u?._id || u?.key || u}'`)}] and key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true`),
                                        (p.relation.expr = `typeId in [${m.map((u) => `'${u?._id || u?.key || u}'`)}] and key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true`))
                                      : ((r.relation.expr =
                                          "key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true"),
                                        (p.relation.expr =
                                          "key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true"))
                                    : ((p.relation.expr = `dbConfig.source eq '${h.key}' and create.canStore eq true`),
                                      (r.relation.expr = `dbConfig.source eq '${h.key}' and create.canStore eq true`));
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
                              s = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "paramVal",
                              ),
                              d = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "resExpr1",
                              ),
                              c = (0, a.ln)(
                                this.genericGridsterPolicy.body,
                                "resId1",
                              ),
                              r = (0, a.ln)(
                                this.gridsterPolicy.body,
                                "rowValues",
                              ),
                              p = (0, a.ln)(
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
                                (c[1240].fValue = []),
                                (c.fValue = []),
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
                                (s[1240].fValue = []),
                                (s.fValue = []),
                                this.commonService.setHardCodeAffected({
                                  type: "valuechange",
                                  value: [],
                                  key: "paramVal",
                                }),
                                (this.data.paramVal = []);
                              let b =
                                this.commonService.getGlobalFormValue().newValue
                                  .filtersform123 || {};
                              (b.filters = ""),
                                this.commonService.setGlobalFormNewValue(
                                  "filtersform123",
                                  b,
                                ),
                                (b =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.values123 || {}),
                                (b.fieldVal = []),
                                (b.paramVal = []),
                                this.commonService.setGlobalFormNewValue(
                                  "values123",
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
                            let l = "",
                              y = "",
                              f = this.commonService.getGlobalFormValue(),
                              h = f.newValue.commonfilters.reprtResSrc,
                              m = f.oldValue.commonfilters.reprtResSrc;
                            y = f.newValue.commonfilters?.hasOwnProperty(
                              "reprtResSrc",
                            )
                              ? h
                              : m;
                            let v = this.commonService
                              .getNavbarFieldsData()
                              .find((b) => b._id == y);
                            if (
                              (v && (l = v.key),
                              e.value && Array.isArray(e.value))
                            ) {
                              let b = structuredClone(e.value);
                              b.length > 0 && b.push("00000000");
                              let w = [l];
                              if ("devices" == l)
                                for (let u of b)
                                  w.push(
                                    "object" == typeof u
                                      ? u._id + "_pd"
                                      : u + "_pd",
                                  );
                              if (b.length > 0) {
                                let u = v?.key?.slice(0, -1) + "types_id",
                                  I = v?.key,
                                  C = !0;
                                if (v?.dbConfig?.collectionType)
                                  u = v?.key?.slice(0, -1) + "types_id";
                                else {
                                  let V = v?.relation?.source;
                                  (I = V),
                                    (u = V?.slice(0, -1) + "types_id"),
                                    (C = !1);
                                }
                                if (C && "change" == e.action) {
                                  (r[1240].fValue = []),
                                    (r.fValue = []),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: [],
                                      key: "rowValues",
                                    }),
                                    (this.data.rowValues = []),
                                    (p[1240].fValue = []),
                                    (p.fValue = []),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: [],
                                      key: "columnValues",
                                    }),
                                    (this.data.columnValues = []);
                                  let V =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.columns123 || {};
                                  (V.columnValues = []),
                                    this.commonService.setGlobalFormNewValue(
                                      "columns123",
                                      V,
                                    ),
                                    (V =
                                      this.commonService.getGlobalFormValue()
                                        .newValue.rows123 || {}),
                                    (V.rowValues = []),
                                    this.commonService.setGlobalFormNewValue(
                                      "rows123",
                                      V,
                                    );
                                }
                                (c.relation.source = `${I}`),
                                  (c.relation.expr = `${u} in [${b.map((V) => `'${V?._id || V?.key || V}'`)}]`),
                                  (d.relation.expr = v?.relation?.source
                                    ? `dbConfig.source in ['${v?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`
                                    : `dbConfig.source in [${w.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id','rId','resId']  and create.canStore eq true and typeId in ['00000000']`),
                                  (i.relation.expr = `typeId in [${b.map((V) => `'${V?._id || V?.key || V}'`)}] and dbConfig.source in [${w.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id']`),
                                  (t.relation.expr = `typeId in [${b.map((V) => `'${V?._id || V?.key || V}'`)}] and dbConfig.source eq '${l}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                              } else {
                                let u = v?.key?.slice(0, -1) + "types_id",
                                  I = v?.key;
                                if (v?.dbConfig?.collectionType)
                                  u = v?.key?.slice(0, -1) + "types_id";
                                else {
                                  let C = v?.relation?.source;
                                  (I = C), (u = C?.slice(0, -1) + "types_id");
                                }
                                (c.relation.source = `${I}`),
                                  (c.relation.expr = ""),
                                  (d.relation.expr = v?.relation?.source
                                    ? `dbConfig.source in ['${v?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`
                                    : `dbConfig.source in [${w.filter((C) => "" !== C).map((C) => `'${C}'`)}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                  (i.relation.expr = `dbConfig.source in [${w.filter((C) => "" !== C).map((C) => `'${C}'`)}] and key nin ['check','name','_id']`),
                                  (t.relation.expr = `dbConfig.source eq '${l}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                              }
                              l && "devices" == l
                                ? b.length > 0
                                  ? ((p.relation.expr = `typeId in [${b.map((u) => `'${u?._id || u?.key || u}'`)}] and key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true`),
                                    (r.relation.expr = `typeId in [${b.map((u) => `'${u?._id || u?.key || u}'`)}] and key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true`))
                                  : ((p.relation.expr =
                                      "key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true"),
                                    (r.relation.expr =
                                      "key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true"))
                                : ((p.relation.expr = `dbConfig.source eq '${l}' and create.canStore eq true`),
                                  (r.relation.expr = `dbConfig.source eq '${l}' and create.canStore eq true`));
                            } else
                              (i.relation.expr = `dbConfig.source eq '${l}' and key nin ['check','name','_id']`),
                                (t.relation.expr = `dbConfig.source eq '${l}' and key nin ['time','id'] and dbConfig.dbType eq 1`),
                                l && "devices" == l
                                  ? ((r.relation.expr =
                                      "key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true"),
                                    (p.relation.expr =
                                      "key nin ['time','id','name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true"))
                                  : ((p.relation.expr = `dbConfig.source eq '${l}' and create.canStore eq true`),
                                    (r.relation.expr = `dbConfig.source eq '${l}' and create.canStore eq true`));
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
                              let s =
                                this.commonService.getGlobalFormValue().newValue
                                  .commonfilters || {};
                              (s.resExpr1 = ""),
                                this.commonService.setGlobalFormNewValue(
                                  "commonfilters",
                                  s,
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
                              let s =
                                this.commonService.getGlobalFormValue().newValue
                                  .commonfilters || {};
                              (s.resId1 = []),
                                this.commonService.setGlobalFormNewValue(
                                  "commonfilters",
                                  s,
                                );
                            }
                            console.log("$toggle ResExpr1 ", i);
                          }
                          (0, a.yM)(
                            e,
                            this.gridsterPolicy,
                            this.commonService,
                            this.data,
                          );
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
                        let n = this.route.url;
                        (n = n.replace("detail", "list")),
                          this.route.navigateByUrl(n);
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
                        const i = this.route.url.replace("detail", "list");
                        console.log("Reeplacing url here!!!!", i),
                          this.route.navigateByUrl(i);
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
                        let i = this.commonService.getNavbarFieldsData();
                        const t = i.find((s) => s._id === this.collectionId);
                        console.log(
                          "collectionField data",
                          i,
                          this.collectionId,
                          t,
                        ),
                          (this.socketConnected =
                            this.socketService.getSocket()),
                          t &&
                            Object.keys(t).length > 0 &&
                            t.realTimeUpdate &&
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
                              t?.realTimeUpdate,
                            )));
                      }
                      void 0 !== e.key &&
                        ((this.navigationKey = e.key),
                        this.commonService.setNavigationKey(e.key)),
                        null != this.resourceId &&
                          "addResource" != this.resourceId &&
                          "addRecord" != this.resourceId &&
                          this.getViewMap();
                      const n = this.commonService.getViewMapMode();
                      if (this.isMagicModeEnabled && null == this.resourceId)
                        n &&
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
                          const t = this.activatedRoute.snapshot.queryParams;
                          let s = this.commonService.getDeveloperMode(),
                            d = this.commonService.getDeveloperAccess();
                          1 == s &&
                            0 == d &&
                            ((s = !1),
                            this.commonService.setDeveloperModeSubscription(s)),
                            setTimeout(() => {
                              this.route.navigate(["list"], {
                                queryParams: {
                                  key: this.navigationKey,
                                  collection: t.collection,
                                  developer: s,
                                  collectionId: t.collectionId,
                                  tabId: t.tabId,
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
                      const o = this.commonService.getNavbarPolicy();
                      if (o && o.body) {
                        const i = o.body;
                        Object.keys(i).forEach((t) => {
                          i[t].key == this.navigationKey &&
                            ((this.collectionType =
                              i[t].dbConfig?.collectionType),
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
                        let n = [];
                        if (
                          (e.forEach((o) => {
                            n.push(o._id);
                          }),
                          JSON.stringify(n) !=
                            JSON.stringify(this.viewMapDataArray))
                        ) {
                          console.log("trigger getViewMap", e),
                            (this.viewMapDataArray = n);
                          let o = this.commonService.getDeveloperMode(),
                            i = this.commonService.getDeveloperAccess();
                          1 == o &&
                            0 == i &&
                            ((o = !1),
                            this.commonService.setDeveloperModeSubscription(o));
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
                        let n = !0;
                        const o = (0, a.xV)(e.data);
                        for (let i of this.genericFields)
                          if (i._id == e.data._id) {
                            n = !0;
                            let t = Object.keys(o);
                            for (let s of t)
                              if (
                                "object" != typeof o[s] ||
                                Array.isArray(o[s])
                              )
                                i[s] = o[s];
                              else
                                for (let d of Object.keys(o[s]))
                                  i[s][d] = o[s][d];
                          }
                        if (this.fields)
                          for (let i of this.fields)
                            if (i._id == e.data._id) {
                              n = !1;
                              let t = Object.keys(o);
                              for (let s of t)
                                if (
                                  "object" != typeof o[s] ||
                                  Array.isArray(o[s])
                                )
                                  i[s] = o[s];
                                else
                                  for (let d of Object.keys(o[s]))
                                    i[s][d] = o[s][d];
                            }
                        if (n) {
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
                          const i = (0, a.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((c) => {
                            const r = (0, a.XK)(
                                c[1240].childs,
                                S.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              p = Math.max(r.maxHeight[0], r.maxHeight[1]);
                            (c[1240].layout.rows = Math.ceil(1.5 * p) + 3),
                              (this.genericContainerHeight = 1.5 * p * 16 + 48);
                          });
                          let s = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let c of s)
                            if (
                              104 == this.genericGridsterPolicy.body[c].fType
                            ) {
                              let r =
                                this.genericGridsterPolicy.body[c]?.[1240]
                                  ?.layout?.rows;
                              d += r;
                            }
                          for (let c of s)
                            101 == this.genericGridsterPolicy.body[c].fType &&
                              (this.genericGridsterPolicy.body[
                                c
                              ][1240].layout.y = d);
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
                          const i = (0, a.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((s) => {
                            const d = (0, a.XK)(
                                s[1240].childs,
                                S.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              c = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            s[1240].layout.rows = Math.ceil(1.5 * c) + 5;
                          });
                        }
                      }
                      if (
                        "fieldView" == e.type ||
                        "form_global_fieldviews" == e.type ||
                        "form_fieldviews" == e.type
                      ) {
                        let n = !0;
                        for (let o of this.genericFieldViews)
                          o._id == e.data._id &&
                            ((n = !0), o.view && (o.view = e.data.view));
                        if (this.fieldViews)
                          for (let o of this.fieldViews)
                            o._id == e.data._id &&
                              ((n = !1), o.view && (o.view = e.data.view));
                        if (n) {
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
                          const o = (0, a.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          o.forEach((d) => {
                            const c = (0, a.XK)(
                                d[1240].childs,
                                S.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              r = Math.max(c.maxHeight[0], c.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * r) + 3),
                              (this.genericContainerHeight = 1.5 * r * 16 + 48);
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            s = 0;
                          for (let d of t)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let c =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              s += c;
                            }
                          for (let d of t)
                            101 == this.genericGridsterPolicy.body[d].fType &&
                              (this.genericGridsterPolicy.body[
                                d
                              ][1240].layout.y = s);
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
                          const o = (0, a.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          o.forEach((t) => {
                            const s = (0, a.XK)(
                                t[1240].childs,
                                S.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              d = Math.max(s.maxHeight[0], s.maxHeight[1]);
                            t[1240].layout.rows = Math.ceil(1.5 * d) + 5;
                          });
                        }
                      }
                      if ("reorder" == e.type) {
                        let n;
                        for (let o of this.genericFieldViews)
                          for (let i of e.data.update)
                            o._id == i.data._id &&
                              ((n = !0), o.view && (o.view = i.data.view));
                        if (this.fieldViews)
                          for (let o of this.fieldViews)
                            for (let i of e.data.update)
                              o._id == i.data._id &&
                                ((n = !1), o.view && (o.view = i.data.view));
                        if (1 == n) {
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
                          const o = (0, a.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          o.forEach((d) => {
                            const c = (0, a.XK)(
                                d[1240].childs,
                                S.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              r = Math.max(c.maxHeight[0], c.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * r) + 3),
                              (this.genericContainerHeight = 1.5 * r * 16 + 48);
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            s = 0;
                          for (let d of t)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let c =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              s += c;
                            }
                          for (let d of t)
                            101 == this.genericGridsterPolicy.body[d].fType &&
                              (this.genericGridsterPolicy.body[
                                d
                              ][1240].layout.y = s);
                        } else if (0 == n) {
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
                          const o = (0, a.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          o.forEach((t) => {
                            const s = (0, a.XK)(
                                t[1240].childs,
                                S.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              d = Math.max(s.maxHeight[0], s.maxHeight[1]);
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
                          const o = this.commonService.getMagicMode();
                          (0, a.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((s) => {
                            const d = (0, a.XK)(
                                s[1240].childs,
                                S.Fv,
                                "1240",
                                o,
                                this.commonService,
                              ),
                              c = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            (s[1240].layout.rows = Math.ceil(1.5 * c) + 3),
                              (this.genericContainerHeight = 1.5 * c * 16 + 48);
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
                            ).forEach((s) => {
                              const d = (0, a.XK)(
                                  s[1240].childs,
                                  S.Fv,
                                  "1240",
                                  o,
                                  this.commonService,
                                ),
                                c = Math.max(d.maxHeight[0], d.maxHeight[1]);
                              s[1240].layout.rows = Math.ceil(1.5 * c) + 5;
                            });
                        }
                      }
                      if ("create" == e.type) {
                        let o,
                          n = e.data.viewMap;
                        if (n._id == this.entireCommonViewMap._id) {
                          if (
                            ((this.genericGridsterPolicy.body = structuredClone(
                              n.view.body,
                            )),
                            this.genericFields)
                          ) {
                            let i = e.data.field;
                            for (let t of i) this.genericFields.push(t.data);
                          }
                          if (this.genericFieldViews) {
                            let i = e.data.fieldViews;
                            for (let t of i)
                              this.genericFieldViews.push(t.data);
                          }
                        } else {
                          if (
                            ((this.gridsterPolicy.body = structuredClone(
                              n.view.body,
                            )),
                            this.fields)
                          ) {
                            let i = e.data.field;
                            for (let t of i) this.fields.push(t.data);
                          }
                          if (this.fieldViews) {
                            let i = e.data.fieldViews;
                            for (let t of i) this.fieldViews.push(t.data);
                          }
                        }
                        for (let i of this.genericFieldViews)
                          for (let t of e.data.update)
                            i._id == t.data._id &&
                              ((o = !0), i.view && (i.view = t.data.view));
                        if (this.fieldViews)
                          for (let i of this.fieldViews)
                            for (let t of e.data.update)
                              i._id == t.data._id &&
                                ((o = !1), i.view && (i.view = t.data.view));
                        if ((console.log("found in generic", o), 1 == o)) {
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
                          const i = (0, a.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((c) => {
                            const r = (0, a.XK)(
                                c[1240].childs,
                                S.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              p = Math.max(r.maxHeight[0], r.maxHeight[1]);
                            (c[1240].layout.rows = Math.ceil(1.5 * p) + 3),
                              (this.genericContainerHeight = 1.5 * p * 16 + 48);
                          });
                          let s = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let c of s)
                            if (
                              104 == this.genericGridsterPolicy.body[c].fType
                            ) {
                              let r =
                                this.genericGridsterPolicy.body[c]?.[1240]
                                  ?.layout?.rows;
                              d += r;
                            }
                          for (let c of s)
                            101 == this.genericGridsterPolicy.body[c].fType &&
                              (this.genericGridsterPolicy.body[
                                c
                              ][1240].layout.y = d);
                        } else if (0 == o) {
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
                          const i = (0, a.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((s) => {
                            const d = (0, a.XK)(
                                s[1240].childs,
                                S.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              c = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            s[1240].layout.rows = Math.ceil(1.5 * c) + 3;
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
                          const i = this.commonService.getMagicMode();
                          (0, a.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((r) => {
                            const p = (0, a.XK)(
                                r[1240].childs,
                                S.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              l = Math.max(p.maxHeight[0], p.maxHeight[1]);
                            (r[1240].layout.rows = Math.ceil(1.5 * l) + 3),
                              (this.genericContainerHeight = 1.5 * l * 16 + 48);
                          });
                          let s = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let r of s)
                            if (
                              104 == this.genericGridsterPolicy.body[r].fType
                            ) {
                              let p =
                                this.genericGridsterPolicy.body[r]?.[1240]
                                  ?.layout?.rows;
                              d += p;
                            }
                          for (let r of s)
                            101 == this.genericGridsterPolicy.body[r].fType &&
                              (this.genericGridsterPolicy.body[
                                r
                              ][1240].layout.y = d);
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
                            ).forEach((r) => {
                              const p = (0, a.XK)(
                                  r[1240].childs,
                                  S.Fv,
                                  "1240",
                                  i,
                                  this.commonService,
                                ),
                                l = Math.max(p.maxHeight[0], p.maxHeight[1]);
                              r[1240].layout.rows = Math.ceil(1.5 * l) + 5;
                            });
                        }
                      }
                      if ("delete" == e.type) {
                        let o,
                          n = e.data.viewMap;
                        n._id == this.entireCommonViewMap._id
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              n.view.body,
                            ))
                          : (this.gridsterPolicy.body = structuredClone(
                              n.view.body,
                            ));
                        for (let i of this.genericFieldViews)
                          for (let t of e.data.fieldViews)
                            i._id == t.data._id &&
                              ((o = !0), i.view && (i.view = t.data.view));
                        if (this.fieldViews)
                          for (let i of this.fieldViews)
                            for (let t of e.data.fieldViews)
                              i._id == t.data._id &&
                                ((o = !1), i.view && (i.view = t.data.view));
                        if ((console.log("found in generic", o), 1 == o)) {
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
                          const i = (0, a.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((c) => {
                            const r = (0, a.XK)(
                                c[1240].childs,
                                S.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              p = Math.max(r.maxHeight[0], r.maxHeight[1]);
                            (c[1240].layout.rows = Math.ceil(1.5 * p) + 3),
                              (this.genericContainerHeight = 1.5 * p * 16 + 48);
                          });
                          let s = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let c of s)
                            if (
                              104 == this.genericGridsterPolicy.body[c].fType
                            ) {
                              let r =
                                this.genericGridsterPolicy.body[c]?.[1240]
                                  ?.layout?.rows;
                              d += r;
                            }
                          for (let c of s)
                            101 == this.genericGridsterPolicy.body[c].fType &&
                              (this.genericGridsterPolicy.body[
                                c
                              ][1240].layout.y = d);
                        } else if (0 == o) {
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
                          const i = (0, a.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((s) => {
                            const d = (0, a.XK)(
                                s[1240].childs,
                                S.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              c = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            s[1240].layout.rows = Math.ceil(1.5 * c) + 5;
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
                          const i = this.commonService.getMagicMode();
                          (0, a.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((r) => {
                            const p = (0, a.XK)(
                                r[1240].childs,
                                S.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              l = Math.max(p.maxHeight[0], p.maxHeight[1]);
                            (r[1240].layout.rows = Math.ceil(1.5 * l) + 3),
                              (this.genericContainerHeight = 1.5 * l * 16 + 48);
                          });
                          let s = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let r of s)
                            if (
                              104 == this.genericGridsterPolicy.body[r].fType
                            ) {
                              let p =
                                this.genericGridsterPolicy.body[r]?.[1240]
                                  ?.layout?.rows;
                              d += p;
                            }
                          for (let r of s)
                            101 == this.genericGridsterPolicy.body[r].fType &&
                              (this.genericGridsterPolicy.body[
                                r
                              ][1240].layout.y = d);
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
                            ).forEach((r) => {
                              const p = (0, a.XK)(
                                  r[1240].childs,
                                  S.Fv,
                                  "1240",
                                  i,
                                  this.commonService,
                                ),
                                l = Math.max(p.maxHeight[0], p.maxHeight[1]);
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
              constructor(e, n, o, i, t, s, d) {
                var c = this;
                (this.backendService = e),
                  (this.commonService = n),
                  (this.route = o),
                  (this.activatedRoute = i),
                  (this.snackBar = t),
                  (this.dialog = s),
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
                  (this.isapiLoaded = !1),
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
                      let p = r.getAttribute("id") || "0",
                        l = r.querySelector(".grid-stack-content");
                      return "components" == p && "1" == (l ? l.id : "");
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
                      let p = r.getAttribute("id") || "0",
                        l = r.querySelector(".grid-stack-content");
                      return "components" == p && "1" == (l ? l.id : "");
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
                    var r = (function R(M) {
                      return function () {
                        var F = this,
                          e = arguments;
                        return new Promise(function (n, o) {
                          var i = M.apply(F, e);
                          function t(d) {
                            D(i, n, o, t, s, "next", d);
                          }
                          function s(d) {
                            D(i, n, o, t, s, "throw", d);
                          }
                          t(void 0);
                        });
                      };
                    })(function* (p) {
                      let l;
                      const y = c.commonService.getGlobalFormValue(),
                        f = y.oldValue.commonForm1.name,
                        h = y.newValue.commonForm1.subtestnametwo
                          ? y.newValue.commonForm1.subtestnametwo
                          : y.oldValue.commonForm1.subtestnametwo;
                      console.log("runTest for:", f, h, y),
                        c.snackBar.openFromComponent(k.B, {
                          duration: 3e4,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Loading...",
                            message: `${f}: ${h}`,
                          },
                        });
                      try {
                        const m = yield fetch(
                          window.location.protocol +
                            "//" +
                            window.location.hostname +
                            "/api/runPlaywrightTests",
                          {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              testName: f,
                              subTestName: h,
                            }),
                          },
                        );
                        if (m.ok) {
                          const v = yield m.json();
                          (c.reportHtml = v.report),
                            (l = v.result),
                            console.log(
                              "Test started successfully",
                              m,
                              c.reportHtml,
                            ),
                            c.snackBar.openFromComponent(k.B, {
                              duration: 5e3,
                              horizontalPosition: "start",
                              verticalPosition: "bottom",
                              data: {
                                isSuccess: l.includes("passed"),
                                isError: l.includes("failed"),
                                title: `${l}`,
                                message:
                                  h && h.length > 0 && "none" != h
                                    ? `${f}: ${h}`
                                    : `${f}`,
                              },
                            });
                        } else {
                          const v = yield m.json();
                          console.error("Error:", v),
                            alert("Test failed: " + v.details || 0);
                        }
                      } catch (m) {
                        console.error("Request failed:", m);
                      }
                    });
                    return function (p) {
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
                        (0, a.E0)(
                          r,
                          this.genericGridsterPolicy,
                          this.commonService,
                          !0,
                        ));
                    }));
              }
              sendCommand(e) {
                const n = { _id: this.resourceId };
                (n[e.key + ""] = 1),
                  e.fType == S.Pf.STRING && (n[e.key + ""] = "1");
                const o = this.commonService.getUserCredentials();
                this.backendService
                  .updateAPI({
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
                    data: [n],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId, this.viewMapId],
                    action: 1,
                  })
                  .subscribe(
                    (t) => {
                      (0, a.wI)(t.data),
                        this.snackBar.openFromComponent(k.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Command Sent Successfully",
                          },
                        });
                    },
                    (t) => {
                      this.snackBar.openFromComponent(
                        k.B,
                        (0, a.Wq)([], t.error.message),
                      );
                    },
                  );
              }
              accumulateProperties(e) {
                const n = {};
                for (const o of Object.values(e))
                  if (o && "object" == typeof o)
                    for (const [i, t] of Object.entries(o)) n[i] = t;
                return n;
              }
              exportData(e) {
                const n = this.commonService.getGlobalFormValue();
                console.log("Export has been called ", n),
                  this.commonService.getGlobalFormValue();
                let i = this.accumulateProperties(n.newValue);
                console.log("export new data", structuredClone(i));
                let t = i;
                (0, a.t1)(this.genericGridsterPolicy.body, t),
                  (0, a.t1)(this.gridsterPolicy.body, t);
                const s = this.commonService.getUserCredentials();
                (t._id = this.resourceId),
                  console.log("Export has been called ", t);
                let d = {
                  orgs_id: s.orgId,
                  users_id: s.userId,
                  roles_id: s.roleId,
                  reporttypes_id: this.viewMapType,
                  data: t,
                  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                };
                console.log("$reportData ", d, t, this.genericGridsterPolicy),
                  (this.snackBarRef = this.snackBar.openFromComponent(k.B, {
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "Exporting Report..." },
                  })),
                  this.backendService.export(d).subscribe(
                    (c) => {
                      console.log("success", c);
                      const r = c.headers.get("Content-Disposition");
                      let p = "default_name.xlsx";
                      if (r) {
                        const f = r.match(/filename="?([^"]+)"?/);
                        console.log("$contentDisposition ", r, f),
                          f && f[1] && (p = f[1]);
                      }
                      this.snackBarRef && this.snackBarRef.dismiss();
                      const l = window.URL.createObjectURL(c.body),
                        y = document.createElement("a");
                      (y.href = l),
                        (y.download = p),
                        y.click(),
                        window.URL.revokeObjectURL(l),
                        this.snackBar.openFromComponent(k.B, {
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
                          k.B,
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
                const n = new FileReader();
                (n.onload = () => {
                  try {
                    const o = JSON.parse(n.result);
                    console.error("Error message:", o.message),
                      this.snackBar.openFromComponent(k.B, {
                        duration: 5e3,
                        horizontalPosition: "start",
                        verticalPosition: "bottom",
                        data: {
                          isError: !0,
                          title: "Something went wrong",
                          message: o.message || "Error",
                        },
                      });
                  } catch (o) {
                    console.error("Error parsing the error response:", o);
                  }
                }),
                  (n.onerror = () => {
                    console.error("Error reading the Blob error response");
                  }),
                  n.readAsText(e);
              }
              updateAsset(e) {
                const n = this.commonService.getGlobalFormValue(),
                  o = (0, a.zx)(n.oldValue, n.newValue),
                  c =
                    (Object.keys(o),
                    (0, a.cg)(n.oldValue, n.newValue),
                    this.commonService
                      .getNavbarFieldsData()
                      .find((p) => p.key == this.collection)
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
                          isVisible: !0,
                          valRepresentation: 2,
                        },
                      },
                    },
                  })
                  .afterClosed()
                  .subscribe((p) => {
                    if (!(0, a.p)(p)) {
                      const l = this.commonService.getUserCredentials();
                      let y = {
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
                        this.backendService.importResourceType(y).subscribe(
                          (f) => {
                            console.log("$Asset successfully Updated ", f),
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
                              208 != f.status
                                ? (this.snackBar.openFromComponent(k.B, {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {
                                      isSuccess: !0,
                                      title: `${c} Updated Successfully`,
                                    },
                                  }),
                                  this.globalFetch({}))
                                : this.snackBar.openFromComponent(k.B, {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {
                                      isInfo: !0,
                                      title: `${c} is up to date`,
                                    },
                                  });
                          },
                          (f) => {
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
                              console.log("$Asset update error", f),
                              this.snackBar.openFromComponent(
                                k.B,
                                (0, a.Wq)(
                                  [],
                                  f.error?.message || "An Error occurred ",
                                ),
                              );
                          },
                        );
                    }
                  });
              }
              publishAsset(e) {
                const n = this.commonService.getGlobalFormValue(),
                  o = (0, a.zx)(n.oldValue, n.newValue),
                  i = Object.keys(o),
                  t = (0, a.cg)(n.oldValue, n.newValue);
                this.commonService
                  .getNavbarFieldsData()
                  .find((r) => r.key == this.collection)
                  ?.name?.slice(0, -1),
                  console.log("publishing asset ", o, t, n),
                  i.length > 0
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
                        .subscribe((p) => {
                          (0, a.p)(p) || this.callExportApi(t);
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
                        .subscribe((p) => {
                          (0, a.p)(p) || this.callExportApi(t);
                        });
              }
              callExportApi(e) {
                console.log("$CALLEXPORT API ", e);
                const n = this.commonService.getUserCredentials(),
                  t = this.commonService
                    .getNavbarFieldsData()
                    .find((d) => d.key == this.collection)
                    ?.name?.slice(0, -1);
                let s = {
                  orgs_id: n.orgId,
                  users_id: n.userId,
                  roles_id: n.roleId,
                  source: this.collection,
                  resource_id: this.resourceId,
                };
                (this.bodyContainer.nativeElement.style.display = "none"),
                  (this.isBodyLoading = !0),
                  this.backendService.publishAsset(s).subscribe(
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
                        this.snackBar.openFromComponent(k.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: `${t} Published Successfully`,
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
                          k.B,
                          (0, a.Wq)(
                            [],
                            d.error?.message || "An Error occurred ",
                          ),
                        );
                    },
                  );
              }
              navigateToDeviceDetailPage(e) {
                let n = this.commonService.getDeveloperMode(),
                  o = this.commonService.getDeveloperAccess();
                1 == n &&
                  0 == o &&
                  ((n = !1),
                  this.commonService.setDeveloperModeSubscription(n));
                const t = this.commonService.getNavbarFields().devices;
                let s = `detail?collection=devices&magic=true&tabId=${t}&collectionId=${t}&developer=${n}&typeId=${this.resourceId}`;
                this.commonService.setDbConfig({ collectionType: !0 }),
                  this.commonService.setMagicModeToggle({ isMagicEnabled: !0 }),
                  this.route
                    .navigateByUrl("/loader", { skipLocationChange: !1 })
                    .then(() => {
                      this.route.navigateByUrl(s);
                    });
              }
              getViewMap(e, n, o, i) {
                const t = this.commonService.getUserCredentials();
                let s = {
                  orgs_id: t.orgId,
                  users_id: t.userId,
                  roles_id: t.roleId,
                  source: this.collectionId,
                  viewType: 2,
                };
                (null == o ||
                  ("workflows" == this.collection &&
                    "addRecord" != this.resourceId)) &&
                  (s.resourceId =
                    "workflows" == this.collection &&
                    "addRecord" != this.resourceId
                      ? null != this.resourceId
                        ? this.resourceId
                        : e
                      : this.resourceId),
                  null != e &&
                    e.length > 0 &&
                    "workflows" != this.collection &&
                    (s.type = e),
                  0 != n &&
                    1 != o &&
                    ((this.isLoading = !0),
                    (this.isBodyLoading = !0),
                    (this.gridInits = 0),
                    this.bodyContainer &&
                      (this.bodyContainer.nativeElement.style.display =
                        "none")),
                  null == this.timeOutId && this.loaderFallBackCondition(),
                  (this.noViewMapFound = !1),
                  (this.isapiLoaded = !1),
                  this.backendService.getViewMap(s).subscribe(
                    (d) => {
                      (this.getViewMapResult = d),
                        (this.isapiLoaded = !0),
                        this.processViewMapResponse(d, i, n),
                        (this.noViewMapFound = !1);
                    },
                    (d) => {
                      (this.isLoading = !1), (this.noViewMapFound = !0);
                    },
                  );
              }
              processViewMapResponse(e, n, o, i) {
                let t;
                (this.isLoading = !1),
                  null == this.viewMapTypes &&
                    (this.viewMapTypes.push([]), this.viewMapTypes.push([]));
                let s = 0,
                  d = {},
                  c = !1;
                if (
                  (e.result.viewmaps.forEach((r) => {
                    2 == r.viewType && (s += 1);
                  }),
                  (this.noViewMapFound =
                    !this.isMagicModeEnabled &&
                    "workflows" != this.collection &&
                    1 == s &&
                    null == n),
                  e.result.viewmaps.forEach((r) => {
                    "00000000" !== r.vType &&
                    2 == r.viewType &&
                    null == r.resourceId
                      ? ((t = r),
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
                            ? ((t = r),
                              (this.viewMapId = r._id),
                              (this.entireTypeViewMap = structuredClone(r)),
                              (this.viewMapType = r.resourceId),
                              (this.viewMapTypes[1] = { _id: r.resourceId }),
                              this.commonService.setResourceType(r.vType))
                            : this.otherViewMaps.push(r);
                  }),
                  null != t)
                ) {
                  if (this.widgetViewMaps.length > 0) {
                    let w = [];
                    (0, a.aH)(this.widgetViewMaps, t.view.body, w),
                      (0, a.aH)(this.widgetViewMaps, t.view.header, w),
                      w.forEach((u) => {
                        let I = this.widgetViewMaps.find((C) => C._id == u);
                        this.widgetViewMapsInType.push(structuredClone(I));
                      }),
                      this.widgetViewMapsInType.forEach((u) => {
                        if (void 0 !== f) {
                          const [I, C, V, he, ue] = (0, a.BT)(
                            u.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          b.push(...C);
                        }
                        (v = { ...v, ...r }), (this.canvasKeysInType = f);
                      });
                  }
                  this.commonService.setCompleteViewMap(t),
                    (this.viewMap = structuredClone(t.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    );
                  const [r, p, l, y, f, h] = (0, a.BT)(
                    this.viewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                    {},
                  );
                  console.log("These are the tab Keys", h);
                  let m = "",
                    v = r,
                    b = p || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, a.YW)(
                      t.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(m, v, b, o, i, h);
                }
                c && this.getGenericViewMap(d, i);
              }
              getGenericViewMap(e, n) {
                this.commonService.getUserCredentials();
                let t = e;
                if (null != t) {
                  if (this.widgetViewMaps.length > 0) {
                    let m = [];
                    (0, a.aH)(this.widgetViewMaps, t.view.body, m),
                      (0, a.aH)(this.widgetViewMaps, t.view.header, m),
                      m.forEach((v) => {
                        let b = this.widgetViewMaps.find((w) => w._id == v);
                        b &&
                          this.widgetViewMapsInCommon.push(structuredClone(b));
                      }),
                      this.widgetViewMapsInCommon.forEach((v) => {
                        if (((this.getFieldViewIds = []), void 0 !== p)) {
                          const [b, w, u, I, C] = (0, a.BT)(
                            v.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          h.push(...w);
                        }
                        (f = { ...f, ...s }), (this.canvasKeysInCommon = p);
                      });
                  }
                  (this.genericViewMapId = t._id),
                    this.commonService.setCompleteViewMap(t),
                    (this.genericViewMap = structuredClone(t.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [s, d, c, r, p, l] = (0, a.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                    {},
                  );
                  let y = "",
                    f = s,
                    h = d || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, a.YW)(
                      t.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(y, f, h, !0, n, l);
                }
              }
              getViewData(e, n, o, i, t, s) {
                let d = (0, a.ZN)(n, "", [], e, "", "", "");
                const c = this.commonService.getUserCredentials(),
                  r = (0, a.p)(t?.readSource) ? 0 : t?.readSource;
                if (Object.keys(d).length > 1) {
                  d = this.resourceId
                    ? { ...d, query: `_id eq '${this.resourceId}' ` }
                    : { ...d, query: "_id eq 'readResource' " };
                  const p = {
                    orgs_id: c.orgId,
                    users_id: c.userId,
                    roles_id: c.roleId,
                    fields: d,
                    fieldViews: o.filter((l) => null != l),
                    conditionSource: `getSource eq ${i && null != this.commonReadSource ? this.commonReadSource : null != this.typeReadSource ? this.typeReadSource : r}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(p).subscribe(
                    (l) => {
                      if (
                        ((this.isLoading = !1),
                        console.log(
                          "This is the result of read api from detail",
                          l,
                        ),
                        null != l.result.data.inpr &&
                          this.commonService.setDbInprStatus(
                            l.result.data.inpr,
                          ),
                        "addResource" === this.resourceId)
                      ) {
                        const y =
                          this.commonService.getselectElementForAddResource();
                        null != y &&
                          null ==
                            l.result.data[
                              `${this.collection.slice(0, -1)}types_id`
                            ] &&
                          (l.result.data[
                            `${this.collection.slice(0, -1)}types_id`
                          ] = y),
                          null != y &&
                            null == l.result.data.uniquecode &&
                            (l.result.data.uniquecode = y.uniquecode);
                      }
                      if (
                        (i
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
                        i
                          ? (this.genericGridsterPolicy.header =
                              structuredClone(this.genericViewMap.header))
                          : (this.gridsterPolicy.header = structuredClone(
                              this.viewMap.header,
                            )),
                        i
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
                        i)
                      ) {
                        if ("addRecord" == this.resourceId) {
                          const y = this.commonService.getNavbarPolicy().body;
                          (0, a.ln)(y, this.navigationKey);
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
                      if (((0, a.fV)(this.commonService), i)) {
                        if (
                          ((this.widgetFieldsInCommon = l.result.fields.filter(
                            (h) => 109 == h.fType,
                          )),
                          (this.widgetCardFieldsInCommon =
                            l.result.fields.filter((h) => 15 == h.fType)),
                          void 0 !== this.canvasKeysInCommon &&
                            this.canvasKeysInCommon.length > 0)
                        ) {
                          let h = this.getCanvasChilds(
                            this.genericGridsterPolicy.body,
                            this.canvasKeysInCommon[0],
                          );
                          this.canvasKeysInCommon.forEach((v) => {
                            (this.widgetDataPerCanvasKeyInCommon[v] = {}),
                              (this.widgetDataPerCanvasKeyInCommon[v] =
                                l.result.data[v]);
                          }),
                            Object.keys(h || {}).forEach((v) => {
                              Object.keys(this.widgetViewMapsInCommon).forEach(
                                (w) => {
                                  this.widgetViewMapsInCommon[w]._id ==
                                    h[v].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[v] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[w],
                                      ));
                                },
                              );
                            });
                        }
                        let y = Object.keys(this.widgetsViewMapPerCardInCommon),
                          f = [];
                        l.result.fields.forEach((h) => {
                          "widgets" == h.dbConfig.source && f.push(h);
                        }),
                          y.forEach((h, m) => {
                            let b = this.widgetCardFieldsInCommon.filter(
                                (I) => I._id == h,
                              )[0].value,
                              w = this.widgetsViewMapPerCardInCommon[h],
                              u = l.result.data[
                                this.canvasKeysInCommon[0]
                              ].filter((I) => I._id == b)[0];
                            (this.widgetDataPerIdInCommon[h] = u),
                              (0, a.BD)(
                                w.view.header,
                                structuredClone(f),
                                l.result.fieldView,
                                structuredClone(u),
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInCommon,
                          );
                      } else {
                        if (
                          ((this.widgetFieldsInType = l.result.fields.filter(
                            (h) => 109 == h.fType,
                          )),
                          (this.widgetCardFieldsInType = l.result.fields.filter(
                            (h) => 15 == h.fType,
                          )),
                          console.log(
                            "Canvas Keys in type ",
                            this.canvasKeysInType,
                          ),
                          this.canvasKeysInType &&
                            this.canvasKeysInType.length > 0)
                        ) {
                          let h = {};
                          for (let v of this.canvasKeysInType) {
                            let b = this.getCanvasChilds(
                              this.gridsterPolicy.body,
                              v,
                            );
                            h = { ...h, ...b };
                          }
                          Object.keys(h || {}).forEach((v) => {
                            Object.keys(this.widgetViewMapsInType).forEach(
                              (w) => {
                                this.widgetViewMapsInType[w]._id ==
                                  h[v].viewMapId &&
                                  (this.widgetsViewMapPerCardInType[v] =
                                    structuredClone(
                                      this.widgetViewMapsInType[w],
                                    ));
                              },
                            );
                          }),
                            this.canvasKeysInType.forEach((v) => {
                              (this.widgetDataPerCanvasKeyInType[v] = {}),
                                (this.widgetDataPerCanvasKeyInType[v] =
                                  l.result.data[v]);
                            });
                        }
                        let y = Object.keys(this.widgetsViewMapPerCardInType),
                          f = [];
                        l.result.fields.forEach((h) => {
                          "widgets" == h.dbConfig.source && f.push(h);
                        }),
                          y.forEach((h, m) => {
                            let b = this.widgetCardFieldsInType.filter(
                              (I) => I._id == h,
                            )[0].value;
                            Array.isArray(b) && (b = b[0]);
                            let w = this.widgetsViewMapPerCardInType[h],
                              u = {};
                            this.canvasKeysInType.forEach((I) => {
                              l.result.data[I].forEach((V) => {
                                V._id == b && (u = structuredClone(V));
                              });
                            }),
                              (this.widgetDataPerIdInType[h] =
                                structuredClone(u)),
                              (0, a.BD)(
                                w.view.header,
                                structuredClone(f),
                                structuredClone(l.result.fieldView),
                                structuredClone(u),
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInType,
                          ),
                          this.widgetReadInType(l.result.data);
                      }
                      i
                        ? this.restoreLayoutOfGenericPolicy()
                        : this.restoreLayoutOfTypePolicy(),
                        s &&
                          Object.keys(s).length > 0 &&
                          this.fetchTabData(s, l.result.fieldView),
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
                    (l) => {
                      console.log("!! error from read"),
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
              fetchTabData(e, n) {
                let o = Object.keys(e),
                  i = {};
                for (let t of n)
                  i[t._id] = {
                    x: t.view[1240]?.layout?.x,
                    field_id: t.fields_id,
                  };
                for (let t of o) {
                  let s = e[t],
                    d = "",
                    c = 1 / 0;
                  for (let p of s)
                    null != i[p] &&
                      i[p].x < c &&
                      ((d = i[p].field_id), (c = i[p].x));
                  let r = {
                    tabKey: d,
                    viewMapId: "00000058",
                    tabContainerId: t,
                  };
                  if (r.tabKey && r.viewMapId && r.tabContainerId) {
                    let p = {},
                      l = !1;
                    this.entireTypeViewMap &&
                    this.entireTypeViewMap._id == r.viewMapId
                      ? (p = structuredClone(this.entireTypeViewMap))
                      : this.entireCommonViewMap &&
                        this.entireCommonViewMap._id == r.viewMapId &&
                        ((l = !0),
                        (p = structuredClone(this.entireCommonViewMap)));
                    let y = p.view?.body[r.tabContainerId]?.childs;
                    if (y) {
                      let f = y[r.tabKey].childs;
                      if ((console.log("This is the viewMap", f), f)) {
                        let h = {},
                          m = [];
                        (0, a.t0)(f, h, m, "", [], []),
                          this.getTabData("", h, m, r, l),
                          console.log("These are the keys", h, m, f);
                      }
                    }
                  }
                }
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((n) => {
                  let o = this.widgetsViewMapPerCardInType[n._id];
                  const [i, t, s, d, c] = (0, a.BT)(o.view, {}, []);
                  let r = Object.keys(i);
                  this.widgetFieldsInType.forEach((p) => {
                    if (r.includes(p.key)) {
                      let l = n.value;
                      Array.isArray(l) && (l = l[0]);
                      let y = [];
                      this.canvasKeysInType.forEach((w) => {
                        e[w].forEach((I) => {
                          I._id == l && (y = I);
                        });
                      });
                      let f = y;
                      const h = this.commonService.getUserCredentials(),
                        m = {
                          orgs_id: h.orgId,
                          users_id: h.userId,
                          roles_id: h.roleId,
                          resourceId: f?._id,
                          fields: {},
                        };
                      m.fields[p.key] = 1;
                      let v = `[${f?.parameters?.map((w) => `'${w}'`).join(",")}]`,
                        b = `[${f?.resourceId.map((w) => `'${w}'`).join(",")}]`;
                      (m.fields.query = `parameters in ${v} and timeRange eq ${f?.timeRange} and resourceId in ${b} and source eq '${f?.source}' and mathOperation eq '${f?.mathOperation}'`),
                        this.backendService.readWidget(m).subscribe((w) => {
                          let u = f.options;
                          (u.series.data = w.body.result.data[p.key]),
                            (0, a.DG)(o.view.body, p.key, u),
                            this.commonService.setWidgetDataListener(n._id);
                        });
                    }
                  });
                });
              }
              widgetReadInCommon(e) {
                this.widgetCardFieldsInCommon.forEach((n) => {
                  let o = this.widgetsViewMapPerCardInCommon[n._id];
                  console.log("widgetCardViewMap ", o);
                  const [i, t, s, d, c] = (0, a.BT)(o?.view, {}, []);
                  let r = Object.keys(i);
                  this.widgetFieldsInCommon.forEach((p) => {
                    if (r.includes(p.key)) {
                      console.log("This is the viewMap");
                      let l = n.value,
                        y = [];
                      this.canvasKeysInCommon.forEach((w) => {
                        y = e[w].filter((u) => u._id == l);
                      });
                      let f = y[0];
                      const h = this.commonService.getUserCredentials(),
                        m = {
                          orgs_id: h.orgId,
                          users_id: h.userId,
                          roles_id: h.roleId,
                          resourceId: f?._id,
                          fields: {},
                        };
                      m.fields[p.key] = 1;
                      let v = `[${f?.parameters?.map((w) => `'${w}'`).join(",")}]`,
                        b = `[${f?.resourceId.map((w) => `'${w}'`).join(",")}]`;
                      (m.fields.query = `parameters in ${v} and timeRange eq ${f?.timeRange} and resourceId in ${b} and source eq '${f?.source}' and mathOperation eq '${f?.mathOperation}'`),
                        this.backendService.readWidget(m).subscribe((w) => {
                          let u = f.options;
                          (u.series.data = w.body.result.data[p.key]),
                            (0, a.DG)(o.view.body, p.key, u),
                            this.commonService.setWidgetDataListener(n._id);
                        });
                    }
                  });
                });
              }
              getCanvasChilds(e, n) {
                if (void 0 !== e)
                  for (let o in e) {
                    if (
                      e[o].key == n &&
                      !(0, a.p)(e[o].childs) &&
                      void 0 !== e[o].childs
                    )
                      return e[o].childs;
                    if (!(0, a.p)(e[o].childs) && void 0 !== e[o].childs) {
                      let i = this.getCanvasChilds(e[o].childs, n);
                      if (i) return i;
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
                  n = this.isMagicModeEnabled;
                e.forEach((o) => {
                  const i = (0, a.XK)(
                      o[1240].childs,
                      S.Fv,
                      "1240",
                      n,
                      this.commonService,
                    ),
                    t = Math.max(i.maxHeight[0], i.maxHeight[1]);
                  (o[1240].layout.rows = Math.ceil(1.5 * t) + 3),
                    (this.genericContainerHeight = 1.5 * t * 16 + 48);
                });
              }
              restoreLayoutOfTypePolicy() {
                if (this.gridsterPolicy.body) {
                  const e = (0, a.qp)(this.gridsterPolicy.body, "1240", 26, []),
                    n = this.isMagicModeEnabled;
                  e.forEach((o) => {
                    const i = (0, a.XK)(
                        o[1240].childs,
                        S.Fv,
                        "1240",
                        n,
                        this.commonService,
                      ),
                      t = Math.max(i.maxHeight[0], i.maxHeight[1]);
                    o[1240].layout.rows = Math.ceil(1.5 * t) + 5;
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
                          const n =
                            this.commonService.getselectElementForAddResource();
                          this.genericGridsterPolicy.header[e] &&
                            (this.genericGridsterPolicy.header[e].fValue =
                              `Add ${n?.name}`),
                            this.genericGridsterPolicy.header[e][1240] &&
                              (this.genericGridsterPolicy.header[
                                e
                              ][1240].fValue = `Add ${n?.name}`);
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
                  let o = this.commonService.getGlobalFormValue();
                  const i = (0, a.zx)(o.oldValue, o.newValue, !1);
                  let t = Object.keys(i),
                    s = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      t,
                    );
                  t.length > 0 &&
                    (s = s.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, t),
                    ));
                  let d = S.an;
                  const c = Object.keys(i);
                  for (let r of c) {
                    const p = s.find((l) => l[r]);
                    if (
                      p &&
                      ((d = (0, a.dl)(p[r], i, r, this.snackBar)), d === S.an)
                    )
                      return;
                  }
                  if (d === S.MR) {
                    const r = this.commonService.getUserCredentials(),
                      p = {
                        orgs_id: r.orgId,
                        users_id: r.userId,
                        roles_id: r.roleId,
                        data: [i],
                        collection: this.collection,
                        viewMapId: this.genericViewMapId,
                        action: 1,
                      };
                    Object.keys(i).length > 0 &&
                      ((this.isBodyLoading = !0),
                      this.bodyContainer &&
                        ((this.gridInits = 0),
                        (this.bodyContainer.nativeElement.style.display =
                          "none")),
                      null == this.timeOutId && this.loaderFallBackCondition(),
                      this.backendService.write(p).subscribe(
                        (l) => {
                          let y = (0, a.wI)(l.data);
                          if (y.success) {
                            let f = !1;
                            if (
                              (l.data.forEach((h) => {
                                S.UP.includes(h.status) ||
                                  ((f = !0),
                                  this.snackBar.openFromComponent(
                                    k.B,
                                    (0, a.Wq)([], h.message, "write"),
                                  ));
                              }),
                              !f)
                            ) {
                              this.commonService.resetGlobalFormValue();
                              const h =
                                this.activatedRoute.snapshot.queryParams;
                              let m = this.commonService.getDeveloperMode(),
                                v = this.commonService.getDeveloperAccess();
                              1 == m &&
                                0 == v &&
                                ((m = !1),
                                this.commonService.setDeveloperModeSubscription(
                                  m,
                                )),
                                this.snackBar.openFromComponent(
                                  k.B,
                                  (0, a.Wq)(l.data, l.message),
                                ),
                                this.route.navigate(["/list"], {
                                  queryParams: {
                                    collection: h.collection,
                                    collectionId: h.collectionId,
                                    tabId: h.tabId,
                                    developer: m,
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
                                k.B,
                                (0, a.Wq)(
                                  [],
                                  l.data[y.failedIndex || 0].message,
                                  "write",
                                ),
                              );
                        },
                        (l) => {
                          this.snackBar.openFromComponent(
                            k.B,
                            (0, a.Wq)([], l.error.message),
                          );
                        },
                      )),
                      console.log("Add Record has been called");
                  } else
                    this.snackBar.openFromComponent(
                      k.B,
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
                  let o = this.commonService.getGlobalFormValue();
                  const i = (0, a.zx)(o.oldValue, o.newValue, !1);
                  console.log(
                    "THESE ARE THE VALUES FROM FORM",
                    o.oldValue,
                    o.newValue,
                    i,
                  ),
                    i?.uniquecode &&
                      "UT_PIE 2861" != i.uniquecode &&
                      (0, a.EN)(i.groupBy1) &&
                      delete i.groupBy1,
                    i.hasOwnProperty("ostatus") && (i.ostatus = 0),
                    ("reports" == this.collection ||
                      "widgets" == this.collection) &&
                      i.hasOwnProperty("uniquecode") &&
                      delete i.uniquecode;
                  let t = Object.keys(i),
                    s = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      t,
                    );
                  t.length > 0 &&
                    (s = s.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, t),
                    ));
                  let d = S.an;
                  const c = Object.keys(i);
                  for (let r of c) {
                    const p = s.find((l) => l[r]);
                    if (
                      p &&
                      ((d = (0, a.dl)(p[r], i, r, this.snackBar)), d === S.an)
                    )
                      return;
                  }
                  if (d === S.MR) {
                    let r =
                      this.collection.substring(0, this.collection.length - 1) +
                      "types_id";
                    (i[r] = this.resourceType),
                      "widgets" == this.collection &&
                        Object.keys(i).forEach((h) => {
                          h.includes("groupBy") &&
                            "UT_PIE 2861" != this.data.uniquecode &&
                            delete i[h];
                        });
                    const p = this.commonService.getUserCredentials(),
                      l = {
                        orgs_id: p.orgId,
                        users_id: p.userId,
                        roles_id: p.roleId,
                        data: [i],
                        collection: this.collection,
                        viewMapId: [this.genericViewMapId],
                        action: 1,
                        typeId: this.resourceType,
                      };
                    this.viewMapId && l.viewMapId.push(this.viewMapId),
                      Object.keys(i).length > 0 &&
                        (console.log("updated data in global save", l),
                        (this.isBodyLoading = !0),
                        this.bodyContainer &&
                          ((this.gridInits = 0),
                          (this.bodyContainer.nativeElement.style.display =
                            "none")),
                        null == this.timeOutId &&
                          this.loaderFallBackCondition(),
                        this.backendService.write(l).subscribe(
                          (y) => {
                            let f = (0, a.wI)(y.data);
                            if (f.success) {
                              let h = !1,
                                m = this.commonService.getDeveloperMode(),
                                v = this.commonService.getDeveloperAccess();
                              if (
                                (1 == m &&
                                  0 == v &&
                                  ((m = !1),
                                  this.commonService.setDeveloperModeSubscription(
                                    m,
                                  )),
                                y.data.forEach((b) => {
                                  S.UP.includes(b.status) ||
                                    ((h = !0),
                                    this.snackBar.openFromComponent(
                                      k.B,
                                      (0, a.Wq)([], b.message, "write"),
                                    ));
                                }),
                                h)
                              )
                                this.snackBar.openFromComponent(
                                  k.B,
                                  (0, a.Wq)([], y.data[0].message, "write"),
                                );
                              else {
                                this.snackBar.openFromComponent(
                                  k.B,
                                  (0, a.Wq)(y.data, y.message),
                                );
                                const b =
                                  this.activatedRoute.snapshot.queryParams;
                                if (
                                  (this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: b.collection,
                                      collectionId: b.collectionId,
                                      tabId: b.tabId,
                                      developer: m,
                                    },
                                  }),
                                  !h)
                                ) {
                                  const w =
                                    this.activatedRoute.snapshot.queryParams;
                                  this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: w.collection,
                                      collectionId: w.collectionId,
                                      tabId: w.tabId,
                                      developer: m,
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
                                  k.B,
                                  (0, a.Wq)(
                                    [],
                                    y.data[f.failedIndex || 0].message,
                                    "write",
                                  ),
                                );
                          },
                          (y) => {
                            console.log("!! error from updateAPI"),
                              this.snackBar.openFromComponent(
                                k.B,
                                (0, a.Wq)([], y.error.message),
                              );
                          },
                        ));
                  } else
                    this.snackBar.openFromComponent(
                      k.B,
                      (0, a.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let n,
                    o,
                    i = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let s = (0, a.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== s && (n = s);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let s = (0, a.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== s && (o = s);
                  }
                  if (void 0 !== n && null == o) {
                    let s = [];
                    Object.keys(n.childs).forEach((c) => {
                      s.push(n.childs[c][1240].layout);
                    }),
                      (i = {
                        widgets: structuredClone(Object.values(n.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: n.key,
                          viewMapId: this.entireCommonViewMap._id,
                          viewMap: this.entireCommonViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: s,
                      });
                  } else if (null == n && void 0 !== o) {
                    let s = [];
                    Object.keys(o.childs).forEach((c) => {
                      s.push(o.childs[c][1240].layout);
                    }),
                      (i = {
                        widgets: structuredClone(Object.values(o.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: o.key,
                          viewMapId: this.entireTypeViewMap._id,
                          viewMap: this.entireTypeViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: s,
                      });
                  } else console.error("No Canvas Found");
                  this.dialog.open(O.I, {
                    height: "75vh",
                    width: "60vw",
                    data: i,
                  });
                }
              }
              changePassword(e) {
                console.log("change password called in detail view"),
                  this.dialog.open(N, { height: "29vh", width: "24vw" });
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
                const n = this.commonService.getGlobalFormValue(),
                  o = (0, a.zx)(n.oldValue, n.newValue);
                let i = Object.keys(o),
                  t = this.findMatchingFields(
                    this.genericGridsterPolicy.body,
                    i,
                  );
                i.length > 0 &&
                  (t = t.concat(
                    this.findMatchingFields(this.gridsterPolicy.body, i),
                  ));
                let s = S.MR;
                if (!this.isMagicModeEnabled) {
                  const c = Object.keys(o);
                  for (let r of c) {
                    const p = t.find((l) => l[r]);
                    if (p) {
                      let l = p[r];
                      if (
                        (console.log(
                          "Global Submit has been called",
                          n,
                          structuredClone(l),
                          structuredClone(o),
                        ),
                        (s = (0, a.dl)(l, o, r, this.snackBar)),
                        console.log(
                          "Global Submit has been called",
                          n,
                          structuredClone(l),
                          structuredClone(o),
                        ),
                        s === S.an)
                      )
                        return;
                    }
                  }
                }
                if (0 == Object.keys(o).length)
                  return void this.snackBar.openFromComponent(k.B, {
                    duration: 2e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "No changes to save" },
                  });
                let d = {};
                if (
                  ((d =
                    (0, a.p)(e.partialEdit) || e.partialEdit
                      ? o
                      : (0, a.cg)(n.oldValue, n.newValue)),
                  console.log(
                    "This is the value while saving detail view ",
                    d,
                    n.oldValue,
                  ),
                  n?.oldValue?.commonForm1?.uniquecode &&
                    "UT_PIE 2861" != n?.oldValue?.commonForm1?.uniquecode &&
                    (0, a.EN)(d?.groupBy1) &&
                    delete d.groupBy1,
                  s === S.MR)
                ) {
                  "widgets" == this.collection &&
                    Object.keys(d).forEach((y) => {
                      y.includes("groupBy") &&
                        "UT_PIE 2861" != this.genericdata.uniqueCode &&
                        delete d[y];
                    });
                  const c = this.commonService.getUserCredentials();
                  o._id = this.resourceId;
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
                    console.log(
                      "updated data in global save",
                      r,
                      this.genericdata,
                      this.data,
                    ),
                    (this.isBodyLoading = !0),
                    this.bodyContainer &&
                      ((this.gridInits = 0),
                      (this.bodyContainer.nativeElement.style.display =
                        "none")),
                    null == this.timeOutId && this.loaderFallBackCondition(),
                    this.backendService.updateAPI(r).subscribe(
                      (p) => {
                        let l = (0, a.wI)(p.data);
                        if (l.success) {
                          const y = p.data[0].data;
                          (this.data = { ...this.data, ...y }),
                            (this.genericdata = { ...this.genericdata, ...y }),
                            this.viewMap &&
                              (this.makePolicy(),
                              this.restoreLayoutOfTypePolicy()),
                            this.makeGenericPolicy(),
                            this.restoreLayoutOfGenericPolicy(),
                            this.commonService.resetGlobalFormValue(),
                            "widgets" == this.collection &&
                              (console.log("trying to fix widgets", d),
                              this.commonService.triggerPreviewWidget(d)),
                            this.snackBar.openFromComponent(
                              k.B,
                              (0, a.Wq)(p.data, p.message),
                            );
                        } else
                          this.snackBar.openFromComponent(
                            k.B,
                            (0, a.Wq)([], p.data[l.failedIndex || 0].message),
                          );
                      },
                      (p) => {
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
                            k.B,
                            (0, a.Wq)([], ""),
                          );
                      },
                    );
                }
              }
              findMatchingFields(e, n) {
                let o = [];
                for (const i in e) {
                  const t = e[i];
                  let s;
                  if (
                    (t.key &&
                      ((s = n.indexOf(t.key)),
                      -1 !== s && (o.push({ [t.key]: t }), n.splice(s, 1))),
                    t.childs)
                  ) {
                    const d = this.findMatchingFields(t.childs, n);
                    o = o.concat(d);
                  }
                  if (0 === n.length) break;
                }
                return o;
              }
              deleteWidgetField(e) {
                const n = this.commonService.getUserCredentials(),
                  o = {
                    orgs_id: n.orgId,
                    users_id: n.userId,
                    roles_id: n.roleId,
                    collection: "fields",
                    resourceIds: [e._id],
                  };
                (this.isBodyLoading = !0),
                  this.bodyContainer &&
                    ((this.gridInits = 0),
                    (this.bodyContainer.nativeElement.style.display = "none")),
                  null == this.timeOutId && this.loaderFallBackCondition(),
                  this.backendService.delete(o).subscribe(
                    (i) => {
                      console.log("!! response from delete"),
                        this.deleteWidgetFieldView(e);
                    },
                    (i) => {
                      console.log("!! error from delete");
                    },
                  );
              }
              deleteWidgetFieldView(e) {
                const n = this.commonService.getUserCredentials();
                this.backendService
                  .delete({
                    orgs_id: n.orgId,
                    users_id: n.userId,
                    roles_id: n.roleId,
                    collection: "fieldviews",
                    resourceIds: [e.fieldviews_id],
                  })
                  .subscribe(
                    (i) => {
                      this.removeWidgetFromViewMap(e);
                    },
                    (i) => {},
                  );
              }
              removeWidgetFromViewMap(e) {
                let o,
                  n = !1;
                if (e.fieldviews_id) {
                  let i = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireCommonViewMap.view.body,
                      e.fieldviews_id,
                    ),
                    t = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireTypeViewMap.view.body,
                      e.fieldviews_id,
                    );
                  if (
                    (i && !t
                      ? ((n = (0, a.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (o = this.entireCommonViewMap))
                      : !i &&
                        t &&
                        ((n = (0, a.QM)(
                          this.entireTypeViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (o = this.entireTypeViewMap)),
                    n)
                  ) {
                    const s = this.commonService.getUserCredentials();
                    this.backendService
                      .updateAPI({
                        orgs_id: s.orgId,
                        users_id: s.userId,
                        roles_id: s.roleId,
                        data: [{ _id: o._id, view: o.view }],
                        action: 1,
                        collection: "viewmaps",
                      })
                      .subscribe(
                        (r) => {
                          let p = (0, a.wI)(r.data);
                          p.success
                            ? this.updateResource(e, o, i, t)
                            : this.snackBar.openFromComponent(
                                k.B,
                                (0, a.Wq)(
                                  [],
                                  r.data[p.failedIndex || 0].message,
                                ),
                              );
                        },
                        (r) => {},
                      );
                  }
                }
              }
              updateResource(e, n, o, i) {
                let d,
                  t = [],
                  s = [];
                o && !i
                  ? ((s = structuredClone(this.widgetCardFieldsInCommon)),
                    (d = this.widgetDataPerCanvasKeyInCommon))
                  : !o &&
                    i &&
                    ((s = structuredClone(this.widgetCardFieldsInType)),
                    (d = this.widgetDataPerCanvasKeyInType));
                let c = {};
                void 0 !== d[e.canvasId] &&
                  d[e.canvasId].forEach((l) => {
                    l._id !== e.resourceId && t.push(l._id);
                  }),
                  (c._id = this.resourceId),
                  (c[e.canvasId] = t);
                const r = this.commonService.getUserCredentials(),
                  p = {
                    orgs_id: r.orgId,
                    users_id: r.userId,
                    roles_id: r.roleId,
                    data: [c],
                    collection: this.collection,
                    viewMapId: n._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (p.typeId = this.viewMapType),
                  this.backendService.updateAPI(p).subscribe(
                    (l) => {
                      let y = (0, a.wI)(l.data);
                      y.success ||
                        this.snackBar.openFromComponent(
                          k.B,
                          (0, a.Wq)([], l.data[y.failedIndex || 0].message),
                        );
                    },
                    (l) => {},
                  );
              }
              checkIfFieldViewIsPresentInViewMap(e, n) {
                for (let o in e)
                  if (
                    e.hasOwnProperty(o) &&
                    (e[o].fieldviews_id === n ||
                      (e[o].childs &&
                        this.checkIfFieldViewIsPresentInViewMap(
                          e[o].childs,
                          n,
                        )))
                  )
                    return !0;
                return !1;
              }
              getTabData(e, n, o, i, t, s) {
                console.log(
                  "$getting generic view map",
                  t,
                  structuredClone(s),
                  i,
                );
                let d = (0, a.ZN)(n, "", [], e, "", "", "");
                const c = this.commonService.getUserCredentials(),
                  r = (0, a.p)(s?.readSource) ? 0 : s?.readSource;
                if (Object.keys(d).length > 1) {
                  const p = {
                    orgs_id: c.orgId,
                    users_id: c.userId,
                    roles_id: c.roleId,
                    fields: { ...d, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: o.filter((l) => null != l),
                    conditionSource: `getSource eq ${r}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(p).subscribe(
                    (l) => {
                      if (
                        (t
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
                        t)
                      ) {
                        (0, a.BD)(
                          this.genericGridsterPolicy.body[
                            i.tabContainerId
                          ][1240].childs[i.tabKey].childs,
                          l.result.fields,
                          l.result.fieldView,
                          this.genericdata,
                          0,
                          0,
                          0,
                          this.commonService,
                        );
                        const y = (0, a.qp)(
                            this.genericGridsterPolicy.body[
                              i.tabContainerId
                            ][1240].childs[i.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          f = this.commonService.getMagicMode();
                        y.forEach((h) => {
                          const m = (0, a.XK)(
                              h[1240].childs,
                              S.Fv,
                              "1240",
                              f,
                              this.commonService,
                            ),
                            v = Math.max(m.maxHeight[0], m.maxHeight[1]);
                          h[1240].layout.rows = Math.ceil(1.5 * v) + 5;
                        }),
                          (i.type = "policy"),
                          this.commonService.setTabPolicy(i),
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
                          this.gridsterPolicy.body[i.tabContainerId][1240]
                            .childs[i.tabKey].childs,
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
                        const y = (0, a.qp)(
                            this.gridsterPolicy.body[i.tabContainerId][1240]
                              .childs[i.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          f = this.commonService.getMagicMode();
                        y.forEach((h) => {
                          const m = (0, a.XK)(
                              h[1240].childs,
                              S.Fv,
                              "1240",
                              f,
                              this.commonService,
                            ),
                            v = Math.max(m.maxHeight[0], m.maxHeight[1]);
                          h[1240].layout.rows = Math.ceil(1.5 * v) + 5;
                        }),
                          (i.type = "policy"),
                          console.log("SETTING TAB POLICY", i),
                          this.commonService.setTabPolicy(i),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          this.commonService.setMagicModeLoaderListener(!1);
                      }
                      console.log("ADDINGAFECTE"),
                        (0, a.fV)(this.commonService);
                    },
                    (l) => {
                      console.log("!! error from read", l),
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
              utcToEpoch(e) {
                const n = new Date(e);
                return Math.floor(n.getTime() / 1e3);
              }
              throwError(e) {
                this.snackBar.openFromComponent(k.B, (0, a.Wq)([], e));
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
                    (this.snackBar.openFromComponent(k.B, {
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
                }, S.Fb);
              }
              setBreadCrumb(e, n, o, i) {
                const t = { name: e.name, url: n, params: o };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  console.log(
                    "Main component.ts common setBreadCrumb ",
                    this.breadcrumb,
                    " crumb ",
                    t,
                  ),
                  (0, a.kT)(
                    this.route.url,
                    this.breadcrumb[this.breadcrumb.length - 2],
                  ))
                )
                  console.log("Detail component common if condition"),
                    (i =
                      JSON.parse(sessionStorage.getItem("poppedItem")) || []),
                    i?.push(this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.breadcrumb = this.breadcrumb.splice(
                      0,
                      this.breadcrumb.length - 1,
                    ));
                else {
                  const s = this.breadcrumb[this.breadcrumb.length - 1],
                    d = this.breadcrumb[this.breadcrumb.length - 2];
                  console.log("Detail component else common is here", s),
                    (!this.breadcrumb.length ||
                      (s &&
                        t &&
                        s.params.collectionId != t.params.collectionId) ||
                      s.params.tabId != t.params.tabId ||
                      (d && "graphical" == d.url && t.url == s.url) ||
                      (t.url != s.url &&
                        t.params.collectionId == s.params.collectionId)) &&
                      (console.log(
                        "Detail component.ts common else inside if stasified",
                      ),
                      ((d && "graphical" == d.url && t.url == s.url) ||
                        (s.params.collectionId != t.params.collectionId &&
                          s.params.tabId != t.params.tabId)) &&
                        this.breadcrumb.pop(),
                      console.log(
                        "Detail component.ts common breadcrumb ",
                        this.breadcrumb,
                      ),
                      this.breadcrumb.push(t));
                }
                this.commonService.setBreadcrumb(this.breadcrumb, i);
              }
              showReport(e) {
                if (this.reportHtml) {
                  const n = new Blob([this.reportHtml], { type: "text/html" }),
                    o = URL.createObjectURL(n);
                  window.open(o, "_blank");
                } else
                  this.snackBar.openFromComponent(k.B, {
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
              static #e = (this.ɵfac = function (n) {
                return new (n || M)(
                  g.Y36(B.v),
                  g.Y36(A.v),
                  g.Y36(E.F0),
                  g.Y36(E.gz),
                  g.Y36(q.ux),
                  g.Y36($.uw),
                  g.Y36(U.$),
                );
              });
              static #i = (this.ɵcmp = g.Xpm({
                type: M,
                selectors: [["app-detail-view"]],
                viewQuery: function (n, o) {
                  if ((1 & n && g.Gf(Y, 5), 2 & n)) {
                    let i;
                    g.iGM((i = g.CRH())) && (o.bodyContainer = i.first);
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
                template: function (n, o) {
                  1 & n &&
                    (g.TgZ(0, "div", 0, 1),
                    g.YNc(2, Z, 1, 0, "app-breadcrumb", 2),
                    g.YNc(3, X, 2, 1, "div", 3),
                    g.TgZ(4, "div", 4),
                    g.YNc(5, Q, 2, 1, "div", 5),
                    g.YNc(6, ie, 1, 18, "app-ui-builder", 6),
                    g.YNc(7, te, 1, 11, "app-ui-builder", 7),
                    g.qZA()(),
                    g.YNc(8, oe, 1, 0, "div", 8)),
                    2 & n &&
                      (g.xp6(2),
                      g.Q6J("ngIf", !o.isMagicModeEnabled),
                      g.xp6(1),
                      g.Q6J("ngIf", !o.isMagicModeEnabled),
                      g.xp6(2),
                      g.Q6J(
                        "ngIf",
                        o.viewMapType &&
                          "widgets" == o.collection &&
                          o.isapiLoaded,
                      ),
                      g.xp6(1),
                      g.Q6J(
                        "ngIf",
                        o.isPolicyPresent(o.genericGridsterPolicy.body),
                      ),
                      g.xp6(1),
                      g.Q6J("ngIf", !o.noViewMapFound && o.collectionType),
                      g.xp6(1),
                      g.Q6J("ngIf", o.isBodyLoading));
                },
                dependencies: [x.O5, x.PC, W.g, j.q, z.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:none}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:3}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.previewWindow[_ngcontent-%COMP%]{position:sticky;top:0;z-index:3;height:17rem;margin-bottom:1rem}',
                ],
              }));
            }
            return M;
          })(),
        },
      ];
      let re = (() => {
        class M {
          static #e = (this.ɵfac = function (n) {
            return new (n || M)();
          });
          static #i = (this.ɵmod = g.oAB({ type: M }));
          static #t = (this.ɵinj = g.cJS({
            imports: [E.Bz.forChild(se), E.Bz],
          }));
        }
        return M;
      })();
      var ae = P(2170),
        ne = P(2604);
      let de = (() => {
        class M {
          static #e = (this.ɵfac = function (n) {
            return new (n || M)();
          });
          static #i = (this.ɵmod = g.oAB({ type: M }));
          static #t = (this.ɵinj = g.cJS({
            imports: [x.ez, re, ne.h, ae.MainModule],
          }));
        }
        return M;
      })();
    },
  },
]);
