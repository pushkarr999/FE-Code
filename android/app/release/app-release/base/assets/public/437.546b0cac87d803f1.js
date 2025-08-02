"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [437],
  {
    5437: (he, G, S) => {
      S.r(G), S.d(G, { DetailViewModule: () => ce });
      var P = S(1896),
        q = S(5861),
        _ = S(2181),
        O = S(8937),
        M = S(5500),
        k = S(6970),
        o = S(8612),
        g = S(5879),
        D = S(9347),
        $ = S(4658),
        A = S(7462),
        B = S(2939),
        H = S(617),
        R = S(9206),
        K = S(9336);
      let N = (() => {
        class F {
          constructor(e, l, r, i, t) {
            (this.dialogRef = e),
              (this.commonService = l),
              (this.backendService = r),
              (this.router = i),
              (this.snackBar = t),
              (this.forgotPassBtn = {
                edit: { isEditable: !0 },
                name: "Forgot Password",
                key: "forgotPassword",
                1240: {
                  isVisible: !0,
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
                  isVisible: !0,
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
                  isVisible: !0,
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
                help: "\u2022 Minimum 8 and Maximum 24 Characters\n             \u2022 Contains 1 uppercase and 1 lowercase letter\n             \u2022 Contains 1 number\n             \u2022 Contains 1 special character",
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
                  isVisible: !0,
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
                  (0, o.Wq)(
                    [],
                    "Please enter password that is not matching with the current password"
                  )
                );
              else if (l && "" != this.currentPasswordElement.fValue) {
                const r = this.commonService.getUserCredentials(),
                  i = {
                    orgs_id: r.orgId,
                    users_id: r.userId,
                    roles_id: r.roleId,
                    oldPass: this.currentPasswordElement.fValue,
                    newPass: this.newPasswordElement.fValue,
                  };
                console.log("api input", i),
                  this.backendService.changePassword(i).subscribe(
                    (t) => {
                      console.log("resultsuccess", t),
                        this.snackBar.openFromComponent(
                          M.B,
                          (0, o.Wq)(
                            t.data || [{ isSuccess: !0 }],
                            t.body.message,
                            "changePassword"
                          )
                        ),
                        this.dialogRef.close(),
                        localStorage.clear(),
                        sessionStorage.clear(),
                        this.router.navigate(["/login"]);
                    },
                    (t) => {
                      console.log("error", t),
                        this.snackBar.openFromComponent(
                          M.B,
                          (0, o.Wq)([], t.error.message, "changePassword")
                        );
                    }
                  );
              } else if ("" == this.currentPasswordElement.fValue)
                return void this.snackBar.openFromComponent(
                  M.B,
                  (0, o.Wq)([], "Current Password field is mandatory.")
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
              this.newPasswordElement.fValue
            );
          }
          forgotClicked() {
            const e = this.commonService.getUserCredentials();
            console.log("forgot Clicked", e.emailId);
            const l = { email: e.emailId, type: "forgot" };
            this.backendService.sendLink(l).subscribe(
              (r) => {
                this.commonService.setAuthDetail(l),
                  this.snackBar.openFromComponent(
                    M.B,
                    (0, o.Wq)(
                      r.data || [{ isSuccess: !0 }],
                      r.body.message,
                      "mail"
                    )
                  ),
                  this.dialogRef.close(),
                  this.router.navigateByUrl("/verifyMail");
              },
              (r) => {
                this.snackBar.openFromComponent(
                  M.B,
                  (0, o.Wq)([], r.error.message, "mail")
                );
              }
            );
          }
          close() {
            this.dialogRef.close();
          }
          static #e = (this.ɵfac = function (l) {
            return new (l || F)(
              g.Y36(D.so),
              g.Y36($.v),
              g.Y36(A.v),
              g.Y36(P.F0),
              g.Y36(B.ux)
            );
          });
          static #i = (this.ɵcmp = g.Xpm({
            type: F,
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
            template: function (l, r) {
              1 & l &&
                (g.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                g._uU(3, "Change Password "),
                g.qZA(),
                g.TgZ(4, "mat-icon", 3),
                g.NdJ("click", function () {
                  return r.close();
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
                  return r.forgotClicked();
                }),
                g.qZA(),
                g.TgZ(13, "app-button", 10),
                g.NdJ("click", function (t) {
                  return r.updateClicked(t);
                }),
                g.qZA()()()),
                2 & l &&
                  (g.xp6(8),
                  g.Q6J("element", r.currentPasswordElement)(
                    "isChangePassModal",
                    !0
                  ),
                  g.xp6(2),
                  g.Q6J("element", r.newPasswordElement)(
                    "isChangePassModal",
                    !0
                  ),
                  g.xp6(2),
                  g.Q6J("element", r.forgotPassBtn),
                  g.xp6(1),
                  g.Q6J("element", r.updateBtn));
            },
            dependencies: [H.Hw, R.r, K.X],
            styles: [
              ".changePasswordModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;position:absolute;top:0;right:0;left:0}.wholeModal[_ngcontent-%COMP%]{height:100%;width:100%;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529;font-size:var(--H3)}.changePassModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;padding:0 24px;bottom:0;position:absolute;right:0;left:0}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.changePasswordModalBody[_ngcontent-%COMP%]{min-height:58%;max-height:68%;display:flex;align-items:center;justify-content:center;position:absolute;inset:40px 0}.textboxContainerDiv[_ngcontent-%COMP%]{display:flex;height:70%;flex-direction:column;width:90%;justify-content:space-evenly}",
            ],
          }));
        }
        return F;
      })();
      var x = S(1960),
        L = S(2966),
        U = S(1310),
        T = S(6814),
        W = S(7767),
        j = S(796),
        z = S(5209),
        Z = S(5013);
      const Y = ["bodyContainer"],
        J = ["detailViewComponent"];
      function X(F, E) {
        1 & F && g._UZ(0, "app-breadcrumb");
      }
      function Q(F, E) {
        if ((1 & F && g._UZ(0, "app-ui-view", 11), 2 & F)) {
          const e = g.oxw(2);
          g.Q6J("gridsterPolicy", e.genericGridsterPolicy.header)(
            "gridTemplate",
            e.headerGrid
          )("viewType", 2);
        }
      }
      function ee(F, E) {
        if (
          (1 & F &&
            (g.TgZ(0, "div", 9), g.YNc(1, Q, 1, 3, "app-ui-view", 10), g.qZA()),
          2 & F)
        ) {
          const e = g.oxw();
          g.xp6(1), g.Q6J("ngIf", e.genericdata);
        }
      }
      function ie(F, E) {
        if (
          (1 & F &&
            (g.TgZ(0, "div", 12), g._UZ(1, "app-preview-window", 13), g.qZA()),
          2 & F)
        ) {
          const e = g.oxw();
          g.xp6(1), g.Q6J("widgetTypeId", e.viewMapType);
        }
      }
      const te = function (F, E, e, l) {
        return {
          height: F,
          display: "block",
          "box-shadow": E,
          position: e,
          "z-index": l,
        };
      };
      function oe(F, E) {
        if ((1 & F && g._UZ(0, "app-ui-builder", 14), 2 & F)) {
          const e = g.oxw();
          g.Q6J(
            "ngStyle",
            g.l5B(
              12,
              te,
              e.isMagicModeEnabled ? "auto" : e.genericContainerHeight + "px",
              !e.noViewMapFound && e.collectionType
                ? "rgba(0, 0, 0, 0.16) 0px 0px 4px 0px"
                : "",
              !e.noViewMapFound && e.collectionType ? "relative" : "",
              !e.noViewMapFound && e.collectionType ? 2 : ""
            )
          )("autoHeight", !0)("tabContainer", !0)(
            "gridsterPolicy",
            e.genericGridsterPolicy.body
          )("gridKey", "genericBody")("viewMap", e.genericViewMap)(
            "viewMapId",
            e.genericViewMapId + "genericHeader"
          )("totalColumns", 12)("gridstackOptions", e.gridstackOptions)(
            "sfgData",
            e.sfgData
          )("tableData", e.tableData)("typeId", e.viewMapType);
        }
      }
      function se(F, E) {
        if ((1 & F && g._UZ(0, "app-ui-builder", 15), 2 & F)) {
          const e = g.oxw();
          g.Q6J("bgColor", "var(--tabs-active-background-color)")(
            "gridsterPolicy",
            e.gridsterPolicy.body
          )("gridKey", "body")("viewMap", e.viewMap)("tabContainer", !0)(
            "viewMapType",
            e.viewMapType
          )("viewMapId", e.viewMapId + "header")("totalColumns", 12)(
            "gridstackOptions",
            e.gridstackBodyOptions
          )("autoHeight", !0)("isMagic", e.isMagicModeEnabled);
        }
      }
      function re(F, E) {
        1 & F && (g.TgZ(0, "div", 16), g._UZ(1, "div", 17), g.qZA());
      }
      const ae = [
        {
          path: "",
          component: (() => {
            class F {
              sendMsg() {
                this.socketService.sendMessage(
                  this.resourceId,
                  this.resourceId,
                  this.socketConnected
                );
              }
              ngAfterViewInit() {
                (this.isHorizontal = window.innerWidth > k.$j + 20),
                  console.log(
                    "detailViewComponentdetailViewComponent ",
                    window.innerWidth,
                    this.isHorizontal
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
                            this.viewMapTypes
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
                              "00000000" == this.typeId
                            ));
                      } else if (e.tabKey && e.viewMapId && e.tabContainerId) {
                        let l = {},
                          r = !1;
                        this.entireTypeViewMap &&
                        this.entireTypeViewMap._id == e.viewMapId
                          ? (l = structuredClone(this.entireTypeViewMap))
                          : this.entireCommonViewMap &&
                            this.entireCommonViewMap._id == e.viewMapId &&
                            ((l = structuredClone(this.entireCommonViewMap)),
                            (r = !0));
                        let i = l.view.body[e.tabContainerId].childs;
                        if (i) {
                          let t = i[e.tabKey]?.childs;
                          if (t) {
                            let s = {},
                              d = [];
                            (0, o.t0)(t, s, d, "", [], []),
                              this.getTabData("", s, d, e, r);
                          }
                        }
                      }
                    })),
                  (this.gridInitSubscription = this.commonService
                    .getGridInitialized()
                    .pipe((0, _.h)((e) => null != e && e.includes("container")))
                    .subscribe((e) => {
                      if (
                        (console.log(
                          "GRIDINIT ",
                          this.numberOfGridsForLoaderInit,
                          this.gridInits,
                          e
                        ),
                        "containerInit" == e)
                      )
                        this.numberOfGridsForLoaderInit += 1;
                      else if ("containerDestroy" == e)
                        this.numberOfGridsForLoaderInit -= 1;
                      else if (
                        "container" == e &&
                        ((this.gridInits += 1),
                        (this.isBodyLoading = !0),
                        this.bodyContainer &&
                          this.gridInits >= this.numberOfGridsForLoaderInit)
                      )
                        if (
                          (console.log(
                            "Stop the loader now",
                            this.timeOutId,
                            this.collectionType
                          ),
                          1 == this.collectionType)
                        ) {
                          let l = Object.keys(
                              this.entireCommonViewMap?.view?.body
                            ).length,
                            r = 0;
                          this.entireTypeViewMap &&
                            (r = Object.keys(
                              this.entireTypeViewMap?.view?.body
                            ).length),
                            l + r == this.numberOfGridsForLoaderInit &&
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
                            }, 5),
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
                      this.isMagicModeEnabled ||
                        ("load" == e.action ? setTimeout : (r) => r())(() => {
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
                              case "UT_PICT3655":
                                e.type = "pictorialWidget";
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
                                this.genericdata.noCond = e.value;
                                let i = "";
                                Object.keys(
                                  this.genericGridsterPolicy.body
                                ).forEach((u) => {
                                  15 ==
                                    this.genericGridsterPolicy.body[u][1240]
                                      .valRepresentation && (i = u);
                                });
                                const s =
                                    this.genericGridsterPolicy.body[i].childs,
                                  d = Object.keys(s),
                                  a =
                                    2 ==
                                    (0, o.ln)(
                                      this.genericGridsterPolicy.body,
                                      "rType"
                                    ).fValue
                                      ? e.value
                                      : 0;
                                d.forEach((u, n) => {
                                  (s[u][1240].isVisible = n <= a),
                                    console.log(
                                      "$tabchidls ",
                                      s[u][1240].isVisible,
                                      n,
                                      e.value
                                    );
                                }),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: "",
                                    childs:
                                      this.genericGridsterPolicy.body[i][1240]
                                        .childs,
                                    key: "kszxydqfeq",
                                  });
                              } else if ("actionsId" == e.changed) {
                                let i = "";
                                Object.keys(
                                  this.genericGridsterPolicy.body
                                ).forEach((m) => {
                                  15 ==
                                    this.genericGridsterPolicy.body[m][1240]
                                      .valRepresentation && (i = m);
                                });
                                const s = this.genericGridsterPolicy.body[i],
                                  d = (0, o.ln)(s, "createrecorddetails"),
                                  h = (0, o.ln)(s, "updaterecorddetails"),
                                  a = (0, o.ln)(s, "abnActionForm"),
                                  u = (0, o.ln)(s, "smstemplateForm"),
                                  n = (0, o.ln)(s, "whatsappTemplateForm"),
                                  p = (0, o.ln)(s, "runCodeForm");
                                setTimeout(() => {
                                  console.log("CONTSINER ", e.value),
                                    (0, o.EN)(a) &&
                                      (a[1240].isVisible =
                                        !!e?.value?.includes("00000001")),
                                    (0, o.EN)(u) &&
                                      (u[1240].isVisible =
                                        !!e?.value?.includes("00000002")),
                                    (0, o.EN)(h) &&
                                      (h[1240].isVisible =
                                        !!e?.value?.includes("00000003")),
                                    (0, o.EN)(d) &&
                                      (d[1240].isVisible =
                                        !!e?.value?.includes("00000004")),
                                    (0, o.EN)(p) &&
                                      (p[1240].isVisible =
                                        !!e?.value?.includes("00000005")),
                                    (0, o.EN)(n) &&
                                      (n[1240].isVisible =
                                        !!e?.value?.includes("00000006")),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: "",
                                      key: e.changed,
                                    });
                                }, 0);
                              } else if ("rType" == e.changed) {
                                let i = (0, o.ln)(
                                    this.genericGridsterPolicy.body,
                                    "noCond"
                                  ),
                                  t = (0, o.ln)(
                                    this.genericGridsterPolicy.body,
                                    "source"
                                  );
                                if (
                                  ((0, o.p)(e.value) &&
                                    (this.genericdata.source = null),
                                  "2" == e.value)
                                ) {
                                  (i.edit.isEditable = !0),
                                    (t.edit.isEditable = !0),
                                    console.log(
                                      "noOFCondsnoOFCondsnoOFCondsnoOFConds ",
                                      this.genericdata.noCond,
                                      this.genericdata
                                    );
                                  let d = "";
                                  Object.keys(
                                    this.genericGridsterPolicy.body
                                  ).forEach((n) => {
                                    15 ==
                                      this.genericGridsterPolicy.body[n][1240]
                                        .valRepresentation && (d = n);
                                  });
                                  const a =
                                    this.genericGridsterPolicy.body[d].childs;
                                  Object.keys(a).forEach((n, p) => {
                                    a[n][1240].isVisible = 0 == p;
                                  }),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: "",
                                      childs:
                                        this.genericGridsterPolicy.body[d][1240]
                                          .childs,
                                      key: "kszxydqfeq",
                                    });
                                } else {
                                  (i.fValue = null),
                                    (i[1240].fValue = null),
                                    (t.fValue = null),
                                    (t[1240].fValue = null);
                                  let s =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.commonForm1 || {};
                                  (s.noCond = null),
                                    (s.source = null),
                                    this.commonService.setGlobalFormNewValue(
                                      "commonForm1",
                                      s
                                    );
                                  const d =
                                    this.commonService.getGlobalFormValue()
                                      .oldValue.commonForm1;
                                  (0, o.p)(d) &&
                                    this.commonService.setGlobalFormOldValue(
                                      "commonForm1",
                                      { noCond: null, source: null }
                                    ),
                                    (this.genericdata.noCond = null),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: null,
                                      key: "noCond",
                                    }),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: null,
                                      key: "source",
                                    }),
                                    (i.edit.isEditable = !1),
                                    (t.edit.isEditable = !1);
                                  let h = "";
                                  Object.keys(
                                    this.genericGridsterPolicy.body
                                  ).forEach((p) => {
                                    15 ==
                                      this.genericGridsterPolicy.body[p][1240]
                                        .valRepresentation && (h = p);
                                  });
                                  const u =
                                    this.genericGridsterPolicy.body[h].childs;
                                  Object.keys(u).forEach((p, m) => {
                                    (u[p][1240].isVisible = 0 == m),
                                      console.log(
                                        "$tabchidls ",
                                        u[p][1240].isVisible,
                                        m
                                      );
                                  }),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: "",
                                      childs:
                                        this.genericGridsterPolicy.body[h][1240]
                                          .childs,
                                      key: "kszxydqfeq",
                                    });
                                }
                                setTimeout(() => {}, 10);
                              } else if ("source" == e.changed) {
                                const i = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "source"
                                );
                                (0, o.p)(i.fValue),
                                  "load" != e.action &&
                                    (this.genericdata.source = {
                                      _id: e.value,
                                    }),
                                  [
                                    "resExprOrId1",
                                    "resExprOrId2",
                                    "resExprOrId3",
                                    "resExprOrId4",
                                    "resExprOrId5",
                                    "resExprOrId6",
                                  ].forEach((c) => {
                                    (0, o.ln)(
                                      this.genericGridsterPolicy.body,
                                      c
                                    ).edit.isEditable = !(0, o.p)(i.fValue);
                                  });
                                const s = [
                                    "resType1",
                                    "resType2",
                                    "resType3",
                                    "resType4",
                                    "resType5",
                                    "resType6",
                                  ],
                                  d = {
                                    resType1: "conditionForm1",
                                    resType2: "conditionForm2",
                                    resType3: "conditionForm3",
                                    resType4: "conditionForm4",
                                    resType5: "conditionForm5",
                                    resType6: "conditionForm6",
                                  },
                                  a = this.commonService
                                    .getNavbarFieldsData()
                                    .find((c) => c._id == e.value);
                                s.forEach((c) => {
                                  let y = (0, o.ln)(
                                    this.genericGridsterPolicy.body,
                                    c
                                  );
                                  if (
                                    ((0, o.p)(i.fValue) &&
                                      (y.edit.isEditable = !1),
                                    (y.relation.source =
                                      a?.key?.slice(0, -1) + "types"),
                                    (y.edit.isEditable =
                                      a?.dbConfig?.collectionType),
                                    console.log("navbarModal ", a, e),
                                    "load" != e.action)
                                  ) {
                                    (y.fValue = null), (y[1240].fValue = null);
                                    let v =
                                      this.commonService.getGlobalFormValue()
                                        .newValue[d[c]] || {};
                                    (v[c] = null),
                                      this.commonService.setGlobalFormNewValue(
                                        d[c],
                                        v
                                      );
                                    const b =
                                      this.commonService.getGlobalFormValue()
                                        .oldValue[d[c]];
                                    console.log(
                                      "setGlobalFormOldValue ",
                                      b,
                                      d[c]
                                    ),
                                      (0, o.p)(b) &&
                                        this.commonService.setGlobalFormOldValue(
                                          d[c],
                                          { key: null }
                                        ),
                                      this.commonService.setHardCodeAffected({
                                        type: "valuechange",
                                        value: null,
                                        key: c,
                                      });
                                  }
                                });
                                let n = {
                                  resExpr1: "conditionForm1",
                                  resExpr2: "conditionForm2",
                                  resExpr3: "conditionForm3",
                                  resExpr4: "conditionForm4",
                                  resExpr5: "conditionForm5",
                                  resExpr6: "conditionForm6",
                                  condExpr1: "conditionForm1",
                                  condExpr2: "conditionForm2",
                                  condExpr3: "conditionForm3",
                                  condExpr4: "conditionForm4",
                                  condExpr5: "conditionForm5",
                                  condExpr6: "conditionForm6",
                                };
                                [
                                  "resExpr1",
                                  "resExpr2",
                                  "resExpr3",
                                  "resExpr4",
                                  "resExpr5",
                                  "resExpr6",
                                  "condExpr1",
                                  "condExpr2",
                                  "condExpr3",
                                  "condExpr4",
                                  "condExpr5",
                                  "condExpr6",
                                ].forEach((c) => {
                                  let y = (0, o.ln)(
                                    this.genericGridsterPolicy.body,
                                    c
                                  );
                                  if (
                                    ((y.edit.isEditable = !1),
                                    (y.relation.expr = `dbConfig.source eq '${a?.key}'`),
                                    c.includes("condExpr") &&
                                      ((y.edit.isEditable = (0, o.EN)(e.value)),
                                      "devices" == a?.key))
                                  ) {
                                    y.relation.expr = `(dbConfig.source eq '${a?.key}' or dbConfig.dbType eq 1)'`;
                                    const v = (0, o.ln)(
                                      this.genericGridsterPolicy.body,
                                      "resType" + c.slice(-1)
                                    );
                                    (0, o.EN)(v.fValue) &&
                                      v.fValue.length > 0 &&
                                      (y.relation.expr += ` and typeId in ['${e.value}','00000000']`),
                                      console.log(
                                        "NBARMODEL ",
                                        a,
                                        y.relation,
                                        y.key,
                                        v.fValue
                                      );
                                  }
                                  if ("load" != e.action) {
                                    (y.fValue = ""), (y[1240].fValue = "");
                                    let v =
                                      this.commonService.getGlobalFormValue()
                                        .newValue[n[c]] || {};
                                    (v[c] = ""),
                                      this.commonService.setGlobalFormNewValue(
                                        n[c],
                                        v
                                      );
                                    const b =
                                      this.commonService.getGlobalFormValue()
                                        .oldValue[n[c]];
                                    (0, o.p)(b) &&
                                      this.commonService.setGlobalFormOldValue(
                                        n[c],
                                        { key: null }
                                      ),
                                      this.commonService.setHardCodeAffected({
                                        type: "valuechange",
                                        value: "",
                                        key: c,
                                      });
                                  }
                                  console.log("resExprField ", y);
                                });
                                const m = {
                                  resId1: "conditionForm1",
                                  resId2: "conditionForm2",
                                  resId3: "conditionForm3",
                                  resId4: "conditionForm4",
                                  resId5: "conditionForm5",
                                  resId6: "conditionForm6",
                                };
                                [
                                  "resId1",
                                  "resId2",
                                  "resId3",
                                  "resId4",
                                  "resId5",
                                  "resId6",
                                ].forEach((c) => {
                                  let y = (0, o.ln)(
                                    this.genericGridsterPolicy.body,
                                    c
                                  );
                                  if (
                                    ((y.relation.source = a?.key),
                                    (y.relation.expr = null),
                                    (y.edit.isEditable = (0, o.EN)(e.value)),
                                    console.log("resExprField ", y),
                                    "load" != e.action)
                                  ) {
                                    (y.fValue = []), (y[1240].fValue = []);
                                    let v =
                                      this.commonService.getGlobalFormValue()
                                        .newValue[m[c]] || {};
                                    (v[c] = []),
                                      this.commonService.setGlobalFormNewValue(
                                        m[c],
                                        v
                                      );
                                    const b =
                                      this.commonService.getGlobalFormValue()
                                        .oldValue[m[c]];
                                    (0, o.p)(b) &&
                                      this.commonService.setGlobalFormOldValue(
                                        m[c],
                                        { key: null }
                                      ),
                                      this.commonService.setHardCodeAffected({
                                        type: "valuechange",
                                        value: [],
                                        key: c,
                                      });
                                  }
                                });
                              } else if (e.changed.includes("resExprOrId")) {
                                let i = parseInt(
                                    (e.changed.match(/\d+$/) || [])[0],
                                    10
                                  ),
                                  t = (0, o.ln)(
                                    this.genericGridsterPolicy.body,
                                    `resExpr${i}`
                                  ),
                                  s = (0, o.ln)(
                                    this.genericGridsterPolicy.body,
                                    `resId${i}`
                                  );
                                if (
                                  (1 ==
                                  (0, o.ln)(
                                    this.genericGridsterPolicy.body,
                                    `resExprOrId${i}`
                                  ).edit.isEditable
                                    ? ((t.edit.isEditable = e.value),
                                      (s.edit.isEditable = !e.value))
                                    : ((t.edit.isEditable = !1),
                                      (s.edit.isEditable = !1)),
                                  "load" != e.action)
                                ) {
                                  (s.fValue = []), (s[1240].fValue = []);
                                  let h =
                                    this.commonService.getGlobalFormValue()
                                      .newValue[`conditionForm${i}`] || {};
                                  (h[`resId${i}`] = []),
                                    this.commonService.setGlobalFormNewValue(
                                      `conditionForm${i}`,
                                      h
                                    );
                                  const a =
                                    this.commonService.getGlobalFormValue()
                                      .oldValue[`conditionForm${i}`];
                                  (0, o.p)(a) &&
                                    this.commonService.setGlobalFormOldValue(
                                      `conditionForm${i}`,
                                      { [`resId${i}`]: null }
                                    ),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: [],
                                      key: `resId${i}`,
                                    }),
                                    (t.fValue = ""),
                                    (t[1240].fValue = "");
                                  let u =
                                    this.commonService.getGlobalFormValue()
                                      .newValue[`conditionForm${i}`] || {};
                                  (h[`resExpr${i}`] = ""),
                                    this.commonService.setGlobalFormNewValue(
                                      `conditionForm${i}`,
                                      u
                                    );
                                  const n =
                                    this.commonService.getGlobalFormValue()
                                      .oldValue[`conditionForm${i}`];
                                  (0, o.p)(n) &&
                                    this.commonService.setGlobalFormOldValue(
                                      `conditionForm${i}`,
                                      { [`resExpr${i}`]: null }
                                    ),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: "",
                                      key: `resExpr${i}`,
                                    });
                                }
                              } else if (e.changed.includes("timeOrSmpl")) {
                                let i = parseInt(
                                    (e.changed.match(/\d+$/) || [])[0],
                                    10
                                  ),
                                  t = (0, o.ln)(
                                    this.genericGridsterPolicy.body,
                                    `minTime${i}`
                                  ),
                                  s = (0, o.ln)(
                                    this.genericGridsterPolicy.body,
                                    `minSmpl${i}`
                                  );
                                (t[1240].isVisible = e.value),
                                  (s[1240].isVisible = !e.value),
                                  (t[1240].layout.y = 9),
                                  (s[1240].layout.y = 9);
                              } else if ("uSrc" == e.changed) {
                                let i = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "uResId"
                                );
                                if ((0, o.EN)(e.value)) {
                                  const s = this.commonService
                                    .getNavbarFieldsData()
                                    .find((d) => d._id == e.value);
                                  (i.edit.isEditable = !0),
                                    (i.relation.source = s?.key);
                                } else i.edit.isEditable = !1;
                              } else if (e.changed.includes("resType")) {
                                let i = parseInt(
                                  (e.changed.match(/\d+$/) || [])[0],
                                  10
                                );
                                const s = this.commonService
                                  .getNavbarFieldsData()
                                  .find(
                                    (u) => u._id == this.genericdata.source?._id
                                  );
                                let d;
                                s &&
                                  (d = s?.dbConfig?.collectionType
                                    ? s?.key?.slice(0, -1) + "types_id"
                                    : ""),
                                  ["resExpr" + i, "condExpr" + i].forEach(
                                    (u) => {
                                      let n = (0, o.ln)(
                                        this.genericGridsterPolicy.body,
                                        u
                                      );
                                      if (
                                        ((0, o.EN)(e.value)
                                          ? ((n.relation.expr = `dbConfig.source eq '${s?.key}' and typeId in ['${e.value}','00000000']`),
                                            "devices" == s?.key &&
                                              u.includes("condExpr") &&
                                              (n.relation.expr = `(dbConfig.source eq '${s?.key}' or dbConfig.dbType eq 1) and typeId in ['${e.value}','00000000']`))
                                          : ((n.relation.expr = `dbConfig.source eq '${s?.key}'`),
                                            "devices" == s?.key &&
                                              u.includes("condExpr") &&
                                              (n.relation.expr = `(dbConfig.source eq '${s?.key}' or dbConfig.dbType eq 1)`)),
                                        console.log(
                                          "NBARMODEL ",
                                          s,
                                          n.relation,
                                          n.key,
                                          (0, o.EN)(e.value)
                                        ),
                                        "load" != e.action)
                                      ) {
                                        (n.fValue = ""), (n[1240].fValue = "");
                                        let p =
                                          this.commonService.getGlobalFormValue()
                                            .newValue["conditionForm" + i] ||
                                          {};
                                        (p[u] = ""),
                                          this.commonService.setGlobalFormNewValue(
                                            "conditionForm" + i,
                                            p
                                          );
                                        const m =
                                          this.commonService.getGlobalFormValue()
                                            .oldValue["conditionForm" + i];
                                        (0, o.p)(m) &&
                                          this.commonService.setGlobalFormOldValue(
                                            "conditionForm" + i,
                                            { key: null }
                                          ),
                                          this.commonService.setHardCodeAffected(
                                            {
                                              type: "valuechange",
                                              value: "",
                                              key: u,
                                            }
                                          );
                                      }
                                      console.log("resExprField ", n);
                                    }
                                  ),
                                  ["resId" + i].forEach((u) => {
                                    let n = (0, o.ln)(
                                      this.genericGridsterPolicy.body,
                                      u
                                    );
                                    if (
                                      ((n.relation.expr =
                                        (0, o.EN)(e.value) && d.length > 1
                                          ? ` ${d} eq '${e.value}'`
                                          : null),
                                      console.log("resExprField ", n),
                                      "load" != e.action)
                                    ) {
                                      (n.fValue = []), (n[1240].fValue = []);
                                      let p =
                                        this.commonService.getGlobalFormValue()
                                          .newValue["conditionForm" + i] || {};
                                      (p[u] = []),
                                        this.commonService.setGlobalFormNewValue(
                                          "conditionForm" + i,
                                          p
                                        );
                                      const m =
                                        this.commonService.getGlobalFormValue()
                                          .oldValue["conditionForm" + i];
                                      (0, o.p)(m) &&
                                        this.commonService.setGlobalFormOldValue(
                                          "conditionForm" + i,
                                          { key: null }
                                        ),
                                        this.commonService.setHardCodeAffected({
                                          type: "valuechange",
                                          value: [],
                                          key: u,
                                        });
                                    }
                                  });
                              } else
                                "status" == e.changed &&
                                  ((0, o.ln)(
                                    this.genericGridsterPolicy.body,
                                    "testnow"
                                  ).edit.isEditable = e.value);
                            if (
                              "reprtResSrc" == e.changed &&
                              "meterlog" == e.type
                            ) {
                              let i = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "isExpr1"
                                ),
                                t = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "dtType"
                                ),
                                s = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "filters"
                                ),
                                d = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "paramVal"
                                ),
                                h = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "fieldVal"
                                ),
                                a = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "datatype"
                                ),
                                u = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resExpr1"
                                ),
                                n = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resId1"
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
                                  (u[1240].fValue = ""),
                                  (u.fValue = []),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: "",
                                    key: "resExpr1",
                                  }),
                                  (this.data.resExpr1 = ""),
                                  (this.genericdata.resExpr1 = ""),
                                  (n[1240].fValue = []),
                                  (n.fValue = []),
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
                                  (h[1240].fValue = []),
                                  (h.fValue = []),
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
                                  this.commonService.getGlobalFormValue()
                                    .newValue.commonfilters || {};
                                (p.dtType = []),
                                  (p.resExpr1 = ""),
                                  (p.resId1 = []),
                                  (p.isExpr1 = !1),
                                  this.commonService.setGlobalFormNewValue(
                                    "commonfilters",
                                    p
                                  ),
                                  (p =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.reportfilters23 || {}),
                                  (p.filters = ""),
                                  this.commonService.setGlobalFormNewValue(
                                    "reportfilters23",
                                    p
                                  ),
                                  (p =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.column || {}),
                                  (p.paramVal = []),
                                  (p.fieldVal = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "column",
                                    p
                                  );
                              }
                              if (
                                (console.log(
                                  "THIS IS FIELD FILTERS",
                                  structuredClone(s)
                                ),
                                e.value)
                              ) {
                                (t.edit.isEditable = !0),
                                  (s.edit.isEditable = !0),
                                  (h.edit.isEditable = !0);
                                let p = this.commonService
                                  .getNavbarFieldsData()
                                  .find((m) => m._id == e.value);
                                if (p) {
                                  console.log(
                                    "$HARDCODE AFFECTED matching type12",
                                    p
                                  );
                                  let m = [],
                                    c = this.commonService.getGlobalFormValue(),
                                    y = c.newValue.commonfilters.dtType,
                                    v = c.oldValue.commonfilters.dtType;
                                  if (
                                    c.newValue.commonfilters?.hasOwnProperty(
                                      "dtType"
                                    )
                                  )
                                    (m = y), m.length > 0 && m.push("00000000");
                                  else if (v) {
                                    v.length > 0 && (m = ["00000000"]);
                                    for (let b of v)
                                      b._id
                                        ? m.push(b._id)
                                        : "object" != typeof b && m.push(b);
                                  }
                                  if (p.dbConfig?.collectionType) {
                                    (t.edit.isEditable = !0),
                                      (s.edit.isEditable = !0),
                                      (t.relation.source =
                                        p.key?.slice(0, -1) + "types");
                                    let b = [p.key];
                                    for (let w of m) b.push(w + "_pd");
                                    if (m.length > 0) {
                                      let w = p?.key?.slice(0, -1) + "types_id";
                                      (n.relation.source = `${p.key}`),
                                        p &&
                                          p.key &&
                                          null != w &&
                                          (n.relation.expr = `${w} in [${m.map(
                                            (f) => `'${f?._id || f?.key || f}'`
                                          )}]`),
                                        (u.relation.expr = `typeId in ['00000000'] and dbConfig.source in [${b
                                          .filter((f) => "" !== f)
                                          .map(
                                            (f) => `'${f}'`
                                          )}] and key nin ['check','name','_id','resId','rId'] and create.canStore eq true`),
                                        (s.relation.expr = `typeId in [${m.map(
                                          (f) => `'${f?._id || f?.key || f}'`
                                        )}] and dbConfig.source in [${b
                                          .filter((f) => "" !== f)
                                          .map(
                                            (f) => `'${f}'`
                                          )}] and key nin ['check','name','_id']`),
                                        (h.relation.expr = `typeId in [${m.map(
                                          (f) => `'${f?._id || f?.key || f}'`
                                        )}] and dbConfig.source eq '${
                                          p.key
                                        }' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                    } else
                                      p?.key?.slice(0, -1),
                                        (n.relation.source = `${p.key}`),
                                        (n.relation.expr = ""),
                                        (u.relation.expr = `dbConfig.source in [${b
                                          .filter((f) => "" !== f)
                                          .map(
                                            (f) => `'${f}'`
                                          )}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                        (s.relation.expr = `dbConfig.source in [${b
                                          .filter((f) => "" !== f)
                                          .map(
                                            (f) => `'${f}'`
                                          )}] and key nin ['check','name','_id']`),
                                        (h.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                    console.log(
                                      "$HARDCODE FIELDS FOUND MATCHING TYPE"
                                    );
                                  } else if (
                                    null != p.relation &&
                                    p.relation.source
                                  ) {
                                    let b = this.commonService
                                      .getNavbarFieldsData()
                                      .find(
                                        (w) => w.key == p?.relation?.source
                                      );
                                    if (
                                      (console.log(
                                        "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                        b
                                      ),
                                      b && b.dbConfig?.collectionType)
                                    ) {
                                      (t.edit.isEditable = !0),
                                        (s.edit.isEditable = !0),
                                        (t.relation.source =
                                          b.key?.slice(0, -1) + "types");
                                      let w = [p.key];
                                      for (let f of m) w.push(f + "_pd");
                                      if (m.length > 0) {
                                        let f =
                                          b?.key?.slice(0, -1) + "types_id";
                                        (n.relation.source = `${b.key}`),
                                          (n.relation.expr = `${f} in [${m.map(
                                            (I) => `'${I?._id || I?.key || I}'`
                                          )}]`),
                                          (u.relation.expr = `typeId in ['00000000'] and dbConfig.source in ['${b.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true`),
                                          (s.relation.expr = `typeId in [${m.map(
                                            (I) => `'${I?._id || I?.key || I}'`
                                          )}] and dbConfig.source in [${w
                                            .filter((I) => "" !== I)
                                            .map(
                                              (I) => `'${I}'`
                                            )}] and key nin ['check','name','_id']`),
                                          (h.relation.expr = `typeId in [${m.map(
                                            (I) => `'${I?._id || I?.key || I}'`
                                          )}] and dbConfig.source eq '${
                                            p.key
                                          }' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                      } else
                                        b?.key?.slice(0, -1),
                                          (n.relation.source = `${b.key}`),
                                          (n.relation.expr = ""),
                                          (u.relation.expr = `dbConfig.source in ['${b.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                          (s.relation.expr = `dbConfig.source in [${w
                                            .filter((I) => "" !== I)
                                            .map(
                                              (I) => `'${I}'`
                                            )}] and key nin ['check','name','_id']`),
                                          (h.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                    } else
                                      (t.edit.isEditable = !1),
                                        (t.relation.source = "fields"),
                                        (n.relation.source = "devices"),
                                        (n.relation.expr = ""),
                                        (u.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                        (s.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['check','name','_id']`),
                                        (h.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                  } else
                                    (t.edit.isEditable = !1),
                                      (t.relation.source = "fields"),
                                      (n.relation.source = "devices"),
                                      (n.relation.expr = ""),
                                      (u.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                      (s.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['check','name','_id']`);
                                  p && "devices" == p.key
                                    ? ((d.edit.isEditable = !0),
                                      (a.edit.isEditable = !0))
                                    : ((d.edit.isEditable = !1),
                                      (a.edit.isEditable = !1));
                                }
                              } else
                                (t.edit.isEditable = !1),
                                  (s.edit.isEditable = !1),
                                  (d.edit.isEditable = !1),
                                  (h.edit.isEditable = !1),
                                  (a.edit.isEditable = !1),
                                  (t.relation.source = "fields"),
                                  (n.relation.source = "devices"),
                                  (n.relation.expr = "");
                            }
                            if ("dtType" == e.changed && "meterlog" == e.type) {
                              let i = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "filters"
                                ),
                                t = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "fieldVal"
                                ),
                                s = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "paramVal"
                                ),
                                d = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resExpr1"
                                ),
                                h = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resId1"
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
                                  (h[1240].fValue = []),
                                  (h.fValue = []),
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
                                  console.log("reset fieldval", this.data, t),
                                  (s[1240].fValue = []),
                                  (s.fValue = []),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: [],
                                    key: "paramVal",
                                  }),
                                  (this.data.paramVal = []);
                                let y =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.reportfilters23 || {};
                                (y.filters = ""),
                                  this.commonService.setGlobalFormNewValue(
                                    "reportfilters23",
                                    y
                                  ),
                                  (y =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.column || {}),
                                  (y.fieldVal = []),
                                  (y.paramVal = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "column",
                                    y
                                  ),
                                  (y =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.commonfilters || {}),
                                  (y.resExpr1 = ""),
                                  (y.resId1 = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "commonfilters",
                                    y
                                  );
                              }
                              let a = "",
                                u = "",
                                n = this.commonService.getGlobalFormValue(),
                                p = n.newValue.commonfilters.reprtResSrc,
                                m = n.oldValue.commonfilters.reprtResSrc;
                              u = n.newValue.commonfilters?.hasOwnProperty(
                                "reprtResSrc"
                              )
                                ? p
                                : m;
                              let c = this.commonService
                                .getNavbarFieldsData()
                                .find((y) => y._id == u);
                              if (
                                (c && (a = c.key),
                                e.value && Array.isArray(e.value))
                              ) {
                                let y = structuredClone(e.value);
                                y.length > 0 && y.push("00000000");
                                let v = [a];
                                if ("devices" == a)
                                  for (let b of y)
                                    v.push(
                                      "object" == typeof b
                                        ? b._id + "_pd"
                                        : b + "_pd"
                                    );
                                if (y.length > 0) {
                                  let b = c?.key?.slice(0, -1) + "types_id",
                                    w = c?.key;
                                  if (c?.dbConfig?.collectionType)
                                    b = c?.key?.slice(0, -1) + "types_id";
                                  else {
                                    let f = c?.relation?.source;
                                    (w = f), (b = f?.slice(0, -1) + "types_id");
                                  }
                                  (h.relation.source = `${w}`),
                                    (h.relation.expr = `${b} in [${y.map(
                                      (f) => `'${f?._id || f?.key || f}'`
                                    )}]`),
                                    (d.relation.expr = c?.relation?.source
                                      ? `dbConfig.source in ['${c?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`
                                      : `dbConfig.source in [${v
                                          .filter((f) => "" !== f)
                                          .map(
                                            (f) => `'${f}'`
                                          )}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                    (i.relation.expr = `typeId in [${y.map(
                                      (f) => `'${f?._id || f?.key || f}'`
                                    )}] and dbConfig.source in [${v
                                      .filter((f) => "" !== f)
                                      .map(
                                        (f) => `'${f}'`
                                      )}] and key nin ['check','name','_id']`),
                                    (t.relation.expr = `typeId in [${y.map(
                                      (f) => `'${f?._id || f?.key || f}'`
                                    )}] and dbConfig.source eq '${a}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                                } else {
                                  let b = c?.key?.slice(0, -1) + "types_id",
                                    w = c?.key;
                                  if (c?.dbConfig?.collectionType)
                                    b = c?.key?.slice(0, -1) + "types_id";
                                  else {
                                    let f = c?.relation?.source;
                                    (w = f), (b = f?.slice(0, -1) + "types_id");
                                  }
                                  (h.relation.source = `${w}`),
                                    (h.relation.expr = ""),
                                    (d.relation.expr = c?.relation?.source
                                      ? `dbConfig.source in ['${c?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`
                                      : `dbConfig.source in [${v
                                          .filter((f) => "" !== f)
                                          .map(
                                            (f) => `'${f}'`
                                          )}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                    (i.relation.expr = `dbConfig.source in [${v
                                      .filter((f) => "" !== f)
                                      .map(
                                        (f) => `'${f}'`
                                      )}] and key nin ['check','name','_id']`),
                                    (t.relation.expr = `dbConfig.source eq '${a}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                                }
                              } else {
                                let y = c?.key?.slice(0, -1) + "types_id",
                                  v = c?.key;
                                if (c?.dbConfig?.collectionType)
                                  y = c?.key?.slice(0, -1) + "types_id";
                                else {
                                  let b = c?.relation?.source;
                                  (v = b), (y = b?.slice(0, -1) + "types_id");
                                }
                                (h.relation.source = `${v}`),
                                  (h.relation.expr = ""),
                                  (d.relation.expr = `dbConfig.source eq '${a}'and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                  (i.relation.expr = `dbConfig.source eq '${a}' and key nin ['check','name','_id']`),
                                  (t.relation.expr = `dbConfig.source eq '${a}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                              }
                            }
                            if (
                              "reprtResSrc" == e.changed &&
                              "matrix" == e.type
                            ) {
                              let i = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "isExpr1"
                                ),
                                t = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "dtType"
                                ),
                                s = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "filters"
                                ),
                                d = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "paramVal"
                                ),
                                h = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "fieldVal"
                                ),
                                a = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "rowValues"
                                ),
                                u = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "columnValues"
                                ),
                                n = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "operation"
                                ),
                                p = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resExpr1"
                                ),
                                m = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resId1"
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
                                  (m[1240].fValue = []),
                                  (m.fValue = []),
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
                                  (n[1240].fValue = ""),
                                  (n.fValue = ""),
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
                                  (h[1240].fValue = []),
                                  (h.fValue = []),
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
                                  (a[1240].fValue = []),
                                  (a.fValue = []),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: [],
                                    key: "rowValues",
                                  }),
                                  (this.data.rowValues = []),
                                  (u[1240].fValue = []),
                                  (u.fValue = []),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: [],
                                    key: "columnValues",
                                  }),
                                  (this.data.columnValues = []);
                                let c =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.commonfilters || {};
                                (c.dtType = []),
                                  (c.resExpr1 = ""),
                                  (c.resId1 = []),
                                  (c.isExpr1 = !1),
                                  this.commonService.setGlobalFormNewValue(
                                    "commonfilters",
                                    c
                                  ),
                                  (c =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.filtersform123 || {}),
                                  (c.filters = ""),
                                  (c.operation = ""),
                                  this.commonService.setGlobalFormNewValue(
                                    "filtersform123",
                                    c
                                  ),
                                  (c =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.columns123 || {}),
                                  (c.columnValues = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "columns123",
                                    c
                                  ),
                                  (c =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.rows123 || {}),
                                  (c.rowValues = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "rows123",
                                    c
                                  ),
                                  (c =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.values123 || {}),
                                  (c.paramVal = []),
                                  (c.fieldVal = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "values123",
                                    c
                                  );
                              }
                              if (e.value) {
                                t.edit.isEditable = !0;
                                let c = this.commonService
                                  .getNavbarFieldsData()
                                  .find((y) => y._id == e.value);
                                if (c) {
                                  console.log(
                                    "$HARDCODE AFFECTED matching type12",
                                    c
                                  );
                                  let y = [],
                                    v = this.commonService.getGlobalFormValue(),
                                    b = v.newValue.commonfilters.dtType,
                                    w = v.oldValue.commonfilters.dtType;
                                  if (
                                    v.newValue.commonfilters?.hasOwnProperty(
                                      "dtType"
                                    )
                                  )
                                    (y = b), y.length > 0 && y.push("00000000");
                                  else if (w) {
                                    w.length > 0 && (y = ["00000000"]);
                                    for (let f of w)
                                      f._id
                                        ? y.push(f._id)
                                        : "object" != typeof f && y.push(f);
                                  }
                                  if (c.dbConfig?.collectionType) {
                                    (t.edit.isEditable = !0),
                                      (t.relation.source =
                                        c.key?.slice(0, -1) + "types");
                                    let f = [c.key];
                                    for (let I of y) f.push(I + "_pd");
                                    if (y.length > 0) {
                                      let I = c?.key?.slice(0, -1) + "types_id";
                                      (m.relation.source = `${c.key}`),
                                        (m.relation.expr = `${I} in [${y.map(
                                          (V) => `'${V?._id || V?.key || V}'`
                                        )}]`),
                                        (p.relation.expr = `dbConfig.source in [${f
                                          .filter((V) => "" !== V)
                                          .map(
                                            (V) => `'${V}'`
                                          )}] and key nin ['check','name','_id','resId','rId'] and create.canStore eq true and typeId in ['00000000']`),
                                        (s.relation.expr = `typeId in [${y.map(
                                          (V) => `'${V?._id || V?.key || V}'`
                                        )}] and dbConfig.source in [${f
                                          .filter((V) => "" !== V)
                                          .map(
                                            (V) => `'${V}'`
                                          )}] and key nin ['check','name','_id']`),
                                        (h.relation.expr = `typeId in [${y.map(
                                          (V) => `'${V?._id || V?.key || V}'`
                                        )}] and dbConfig.source eq '${
                                          c.key
                                        }' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                    } else
                                      c?.key?.slice(0, -1),
                                        (m.relation.source = `${c.key}`),
                                        (m.relation.expr = ""),
                                        (p.relation.expr = `dbConfig.source in [${f
                                          .filter((V) => "" !== V)
                                          .map(
                                            (V) => `'${V}'`
                                          )}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                        (s.relation.expr = `dbConfig.source in [${f
                                          .filter((V) => "" !== V)
                                          .map(
                                            (V) => `'${V}'`
                                          )}] and key nin ['check','name','_id']`),
                                        (h.relation.expr = `dbConfig.source eq '${c.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                    console.log(
                                      "$HARDCODE FIELDS FOUND MATCHING TYPE"
                                    );
                                  } else if (
                                    null != c.relation &&
                                    c.relation.source
                                  ) {
                                    let f = this.commonService
                                      .getNavbarFieldsData()
                                      .find(
                                        (I) => I.key == c?.relation?.source
                                      );
                                    if (
                                      (console.log(
                                        "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                        f
                                      ),
                                      f && f.dbConfig?.collectionType)
                                    ) {
                                      (t.edit.isEditable = !0),
                                        (t.relation.source =
                                          f.key?.slice(0, -1) + "types");
                                      let I = [c.key];
                                      for (let V of y) I.push(V + "_pd");
                                      if (y.length > 0) {
                                        let V =
                                          f?.key?.slice(0, -1) + "types_id";
                                        (m.relation.source = `${f.key}`),
                                          (m.relation.expr = `${V} in [${y.map(
                                            (C) => `'${C?._id || C?.key || C}'`
                                          )}]`),
                                          (p.relation.expr = `dbConfig.source in ['${f.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                          (s.relation.expr = `typeId in [${y.map(
                                            (C) => `'${C?._id || C?.key || C}'`
                                          )}] and dbConfig.source in [${I.filter(
                                            (C) => "" !== C
                                          ).map(
                                            (C) => `'${C}'`
                                          )}] and key nin ['check','name','_id']`),
                                          (h.relation.expr = `typeId in [${y.map(
                                            (C) => `'${C?._id || C?.key || C}'`
                                          )}] and dbConfig.source eq '${
                                            c.key
                                          }' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                      } else
                                        f?.key?.slice(0, -1),
                                          (m.relation.source = `${f.key}`),
                                          (m.relation.expr = ""),
                                          (p.relation.expr = `dbConfig.source in ['${f.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                          (s.relation.expr = `dbConfig.source in [${I.filter(
                                            (C) => "" !== C
                                          ).map(
                                            (C) => `'${C}'`
                                          )}] and key nin ['check','name','_id']`),
                                          (h.relation.expr = `dbConfig.source eq '${c.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                    } else
                                      (t.edit.isEditable = !1),
                                        (t.relation.source = "fields"),
                                        (m.relation.source = "devices"),
                                        (m.relation.expr = ""),
                                        (p.relation.expr = `dbConfig.source eq '${c.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                        (s.relation.expr = `dbConfig.source eq '${c.key}' and key nin ['check','name','_id']`),
                                        (h.relation.expr = `dbConfig.source eq '${c.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                  } else
                                    (t.edit.isEditable = !1),
                                      (t.relation.source = "fields"),
                                      (m.relation.source = "devices"),
                                      (m.relation.expr = ""),
                                      (p.relation.expr = `dbConfig.source eq '${c.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                      (s.relation.expr = `dbConfig.source eq '${c.key}' and key nin ['check','name','_id']`);
                                  (d.edit.isEditable = !(
                                    !c ||
                                    ("devices" != c.key &&
                                      "consumptions" != c.key)
                                  )),
                                    (n.edit.isEditable = !(
                                      !c || "devices" != c.key
                                    )),
                                    c && "devices" == c.key
                                      ? y.length > 0
                                        ? ((a.relation.expr = `typeId in [${y.map(
                                            (f) => `'${f?._id || f?.key || f}'`
                                          )}] and key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true`),
                                          (u.relation.expr = `typeId in [${y.map(
                                            (f) => `'${f?._id || f?.key || f}'`
                                          )}] and key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true`))
                                        : ((a.relation.expr =
                                            "key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true"),
                                          (u.relation.expr =
                                            "key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true"))
                                      : ((u.relation.expr = `dbConfig.source eq '${c.key}' and create.canStore eq true`),
                                        (a.relation.expr = `dbConfig.source eq '${c.key}' and create.canStore eq true`));
                                }
                              } else
                                (t.edit.isEditable = !1),
                                  (d.edit.isEditable = !1),
                                  (t.relation.source = "fields"),
                                  (m.relation.source = "devices"),
                                  (m.relation.expr = "");
                            }
                            if ("dtType" == e.changed && "matrix" == e.type) {
                              let i = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "filters"
                                ),
                                t = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "fieldVal"
                                ),
                                s = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "paramVal"
                                ),
                                d = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resExpr1"
                                ),
                                h = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resId1"
                                ),
                                a = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "rowValues"
                                ),
                                u = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "columnValues"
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
                                  (h[1240].fValue = []),
                                  (h.fValue = []),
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
                                  this.commonService.getGlobalFormValue()
                                    .newValue.filtersform123 || {};
                                (b.filters = ""),
                                  this.commonService.setGlobalFormNewValue(
                                    "filtersform123",
                                    b
                                  ),
                                  (b =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.values123 || {}),
                                  (b.fieldVal = []),
                                  (b.paramVal = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "values123",
                                    b
                                  ),
                                  (b =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.commonfilters || {}),
                                  (b.resExpr1 = ""),
                                  (b.resId1 = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "commonfilters",
                                    b
                                  );
                              }
                              let n = "",
                                p = "",
                                m = this.commonService.getGlobalFormValue(),
                                c = m.newValue.commonfilters.reprtResSrc,
                                y = m.oldValue.commonfilters.reprtResSrc;
                              p = m.newValue.commonfilters?.hasOwnProperty(
                                "reprtResSrc"
                              )
                                ? c
                                : y;
                              let v = this.commonService
                                .getNavbarFieldsData()
                                .find((b) => b._id == p);
                              if (
                                (v && (n = v.key),
                                e.value && Array.isArray(e.value))
                              ) {
                                let b = structuredClone(e.value);
                                b.length > 0 && b.push("00000000");
                                let w = [n];
                                if ("devices" == n)
                                  for (let f of b)
                                    w.push(
                                      "object" == typeof f
                                        ? f._id + "_pd"
                                        : f + "_pd"
                                    );
                                if (b.length > 0) {
                                  let f = v?.key?.slice(0, -1) + "types_id",
                                    I = v?.key,
                                    V = !0;
                                  if (v?.dbConfig?.collectionType)
                                    f = v?.key?.slice(0, -1) + "types_id";
                                  else {
                                    let C = v?.relation?.source;
                                    (I = C),
                                      (f = C?.slice(0, -1) + "types_id"),
                                      (V = !1);
                                  }
                                  if (V && "change" == e.action) {
                                    (a[1240].fValue = []),
                                      (a.fValue = []),
                                      this.commonService.setHardCodeAffected({
                                        type: "valuechange",
                                        value: [],
                                        key: "rowValues",
                                      }),
                                      (this.data.rowValues = []),
                                      (u[1240].fValue = []),
                                      (u.fValue = []),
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
                                        C
                                      ),
                                      (C =
                                        this.commonService.getGlobalFormValue()
                                          .newValue.rows123 || {}),
                                      (C.rowValues = []),
                                      this.commonService.setGlobalFormNewValue(
                                        "rows123",
                                        C
                                      );
                                  }
                                  (h.relation.source = `${I}`),
                                    (h.relation.expr = `${f} in [${b.map(
                                      (C) => `'${C?._id || C?.key || C}'`
                                    )}]`),
                                    (d.relation.expr = v?.relation?.source
                                      ? `dbConfig.source in ['${v?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`
                                      : `dbConfig.source in [${w
                                          .filter((C) => "" !== C)
                                          .map(
                                            (C) => `'${C}'`
                                          )}] and key nin ['check','name','_id','rId','resId']  and create.canStore eq true and typeId in ['00000000']`),
                                    (i.relation.expr = `typeId in [${b.map(
                                      (C) => `'${C?._id || C?.key || C}'`
                                    )}] and dbConfig.source in [${w
                                      .filter((C) => "" !== C)
                                      .map(
                                        (C) => `'${C}'`
                                      )}] and key nin ['check','name','_id']`),
                                    (t.relation.expr = `typeId in [${b.map(
                                      (C) => `'${C?._id || C?.key || C}'`
                                    )}] and dbConfig.source eq '${n}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                                } else {
                                  let f = v?.key?.slice(0, -1) + "types_id",
                                    I = v?.key;
                                  if (v?.dbConfig?.collectionType)
                                    f = v?.key?.slice(0, -1) + "types_id";
                                  else {
                                    let V = v?.relation?.source;
                                    (I = V), (f = V?.slice(0, -1) + "types_id");
                                  }
                                  (h.relation.source = `${I}`),
                                    (h.relation.expr = ""),
                                    (d.relation.expr = v?.relation?.source
                                      ? `dbConfig.source in ['${v?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`
                                      : `dbConfig.source in [${w
                                          .filter((V) => "" !== V)
                                          .map(
                                            (V) => `'${V}'`
                                          )}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                    (i.relation.expr = `dbConfig.source in [${w
                                      .filter((V) => "" !== V)
                                      .map(
                                        (V) => `'${V}'`
                                      )}] and key nin ['check','name','_id']`),
                                    (t.relation.expr = `dbConfig.source eq '${n}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                                }
                                n && "devices" == n
                                  ? b.length > 0
                                    ? ((u.relation.expr = `typeId in [${b.map(
                                        (f) => `'${f?._id || f?.key || f}'`
                                      )}] and key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true`),
                                      (a.relation.expr = `typeId in [${b.map(
                                        (f) => `'${f?._id || f?.key || f}'`
                                      )}] and key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true`))
                                    : ((u.relation.expr =
                                        "key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true"),
                                      (a.relation.expr =
                                        "key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true"))
                                  : ((u.relation.expr = `dbConfig.source eq '${n}' and create.canStore eq true`),
                                    (a.relation.expr = `dbConfig.source eq '${n}' and create.canStore eq true`));
                              } else
                                (i.relation.expr = `dbConfig.source eq '${n}' and key nin ['check','name','_id']`),
                                  (t.relation.expr = `dbConfig.source eq '${n}' and key nin ['time','id'] and dbConfig.dbType eq 1`),
                                  n && "devices" == n
                                    ? ((a.relation.expr =
                                        "key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true"),
                                      (u.relation.expr =
                                        "key nin ['time','id','name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true"))
                                    : ((u.relation.expr = `dbConfig.source eq '${n}' and create.canStore eq true`),
                                      (a.relation.expr = `dbConfig.source eq '${n}' and create.canStore eq true`));
                            }
                            if (
                              "paramVal" == e.changed &&
                              ("matrix" == e.type || "meterlog" == e.type) &&
                              "change" == e.action
                            ) {
                              let i = (0, o.ln)(
                                this.gridsterPolicy.body,
                                "fieldVal"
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
                                      t
                                    );
                                } else if ("meterlog" == e.type) {
                                  let t =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.column || {};
                                  (t.fieldVal = []),
                                    this.commonService.setGlobalFormNewValue(
                                      "column",
                                      t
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
                                let i = (0, o.ln)(
                                    this.genericGridsterPolicy.body,
                                    "resExpr1"
                                  ),
                                  t = (0, o.ln)(
                                    this.genericGridsterPolicy.body,
                                    "resId1"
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
                              let i = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resExpr1"
                                ),
                                t = (0, o.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resId1"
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
                                  this.commonService.getGlobalFormValue()
                                    .newValue.commonfilters || {};
                                (s.resExpr1 = ""),
                                  this.commonService.setGlobalFormNewValue(
                                    "commonfilters",
                                    s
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
                                  this.commonService.getGlobalFormValue()
                                    .newValue.commonfilters || {};
                                (s.resId1 = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "commonfilters",
                                    s
                                  );
                              }
                              console.log("$toggle ResExpr1 ", i);
                            }
                            if (
                              "datatype" == e.changed &&
                              "meterlog" == e.type &&
                              "change" == e.action
                            ) {
                              let i = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "paramVal"
                                ),
                                t = (0, o.ln)(
                                  this.gridsterPolicy.body,
                                  "fieldVal"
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
                                      value: [],
                                      key: "paramVal",
                                    }),
                                  0 == e.value))
                              ) {
                                (i[1240].fValue = []),
                                  (i.fValue = []),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: [],
                                    key: "paramVal",
                                  }),
                                  (this.data.paramVal = []);
                                let s =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.reportfilters23 || {};
                                (s.paramVal = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "reportfilters23",
                                    s
                                  );
                              }
                              if (
                                t &&
                                (e.value ||
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: [],
                                    key: "fieldVal",
                                  }),
                                0 == e.value)
                              ) {
                                (t[1240].fValue = []),
                                  (t.fValue = []),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: [],
                                    key: "fieldVal",
                                  }),
                                  (this.data.fieldVal = []);
                                let s =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.reportfilters23 || {};
                                (s.fieldVal = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "reportfilters23",
                                    s
                                  );
                              }
                              console.log("$toggle paramVal ", i);
                            } else if (
                              "datatype" == e.changed &&
                              "meterlog" == e.type &&
                              "load" == e.action
                            ) {
                              let i = (0, o.ln)(
                                this.gridsterPolicy.body,
                                "paramVal"
                              );
                              (null == e.value || null == e.value) &&
                                (e.value = !1),
                                i &&
                                  ((i.edit.isEditable = e.value),
                                  (i[1240].edit.isEditable = e.value)),
                                console.log("$toggle paramVal ", i);
                            }
                            (0, o.yM)(
                              e,
                              this.gridsterPolicy,
                              this.commonService,
                              this.data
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
                          this.route.url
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
                            this.collection + "_" + this.resourceId,
                            this.socketConnected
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
                          t
                        ),
                          (this.socketConnected =
                            this.socketService.getSocket()),
                          t &&
                            Object.keys(t).length > 0 &&
                            t.realTimeUpdate &&
                            !this.isMagicModeEnabled &&
                            (this.socketService.joinRoom(
                              this.collection + "_" + this.resourceId,
                              this.socketConnected
                            ),
                            (this.socketConnected = this.socketService.connect(
                              this.commonService,
                              this.collection,
                              this.resourceId,
                              {},
                              {},
                              {},
                              t?.realTimeUpdate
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
                                  structuredClone(this.isMagicModeEnabled)
                                );
                            }, 100);
                        }
                      const r = this.commonService.getNavbarPolicy();
                      if (r && r.body) {
                        const i = r.body;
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
                        let l = [];
                        if (
                          (e.forEach((r) => {
                            l.push(r._id);
                          }),
                          JSON.stringify(l) !=
                            JSON.stringify(this.viewMapDataArray))
                        ) {
                          console.log("trigger getViewMap", e),
                            (this.viewMapDataArray = l);
                          let r = this.commonService.getDeveloperMode(),
                            i = this.commonService.getDeveloperAccess();
                          1 == r &&
                            0 == i &&
                            ((r = !1),
                            this.commonService.setDeveloperModeSubscription(r));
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
                        let l = !0;
                        const r = (0, o.xV)(e.data);
                        for (let i of this.genericFields)
                          if (i._id == e.data._id) {
                            l = !0;
                            let t = Object.keys(r);
                            for (let s of t)
                              if (
                                "object" != typeof r[s] ||
                                Array.isArray(r[s])
                              )
                                i[s] = r[s];
                              else
                                for (let d of Object.keys(r[s]))
                                  i[s][d] = r[s][d];
                          }
                        if (this.fields)
                          for (let i of this.fields)
                            if (i._id == e.data._id) {
                              l = !1;
                              let t = Object.keys(r);
                              for (let s of t)
                                if (
                                  "object" != typeof r[s] ||
                                  Array.isArray(r[s])
                                )
                                  i[s] = r[s];
                                else
                                  for (let d of Object.keys(r[s]))
                                    i[s][d] = r[s][d];
                            }
                        if (l) {
                          (0, o.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService
                          );
                          const i = (0, o.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              []
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((h) => {
                            const a = (0, o.XK)(
                                h[1240].childs,
                                k.Fv,
                                "1240",
                                t,
                                this.commonService,
                                this.isHorizontal
                              ),
                              u = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            (h[1240].layout.rows = Math.ceil(1.5 * u) + 3),
                              (this.genericContainerHeight = 1.5 * u * 16 + 48);
                          });
                          let s = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let h of s)
                            if (
                              104 == this.genericGridsterPolicy.body[h].fType
                            ) {
                              let a =
                                this.genericGridsterPolicy.body[h]?.[1240]
                                  ?.layout?.rows;
                              d += a;
                            }
                          for (let h of s)
                            101 == this.genericGridsterPolicy.body[h].fType &&
                              (this.genericGridsterPolicy.body[
                                h
                              ][1240].layout.y = d);
                        } else {
                          (0, o.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService
                          );
                          const i = (0, o.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              []
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((s) => {
                            const d = (0, o.XK)(
                                s[1240].childs,
                                k.Fv,
                                "1240",
                                t,
                                this.commonService,
                                this.isHorizontal
                              ),
                              h = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            s[1240].layout.rows = Math.ceil(1.5 * h) + 5;
                          });
                        }
                      }
                      if (
                        "fieldView" == e.type ||
                        "form_global_fieldviews" == e.type ||
                        "form_fieldviews" == e.type
                      ) {
                        let l = !0;
                        for (let r of this.genericFieldViews)
                          r._id == e.data._id &&
                            ((l = !0), r.view && (r.view = e.data.view));
                        if (this.fieldViews)
                          for (let r of this.fieldViews)
                            r._id == e.data._id &&
                              ((l = !1), r.view && (r.view = e.data.view));
                        if (l) {
                          (0, o.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService
                          );
                          const r = (0, o.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              []
                            ),
                            i = this.commonService.getMagicMode();
                          r.forEach((d) => {
                            const h = (0, o.XK)(
                                d[1240].childs,
                                k.Fv,
                                "1240",
                                i,
                                this.commonService,
                                this.isHorizontal
                              ),
                              a = Math.max(h.maxHeight[0], h.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * a) + 3),
                              (this.genericContainerHeight = 1.5 * a * 16 + 48);
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            s = 0;
                          for (let d of t)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let h =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              s += h;
                            }
                          for (let d of t)
                            101 == this.genericGridsterPolicy.body[d].fType &&
                              (this.genericGridsterPolicy.body[
                                d
                              ][1240].layout.y = s);
                        } else {
                          (0, o.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService
                          );
                          const r = (0, o.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              []
                            ),
                            i = this.commonService.getMagicMode();
                          r.forEach((t) => {
                            const s = (0, o.XK)(
                                t[1240].childs,
                                k.Fv,
                                "1240",
                                i,
                                this.commonService,
                                this.isHorizontal
                              ),
                              d = Math.max(s.maxHeight[0], s.maxHeight[1]);
                            t[1240].layout.rows = Math.ceil(1.5 * d) + 5;
                          });
                        }
                      }
                      if ("reorder" == e.type) {
                        let l;
                        for (let r of this.genericFieldViews)
                          for (let i of e.data.update)
                            r._id == i.data._id &&
                              ((l = !0), r.view && (r.view = i.data.view));
                        if (this.fieldViews)
                          for (let r of this.fieldViews)
                            for (let i of e.data.update)
                              r._id == i.data._id &&
                                ((l = !1), r.view && (r.view = i.data.view));
                        if (1 == l) {
                          (0, o.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService
                          );
                          const r = (0, o.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              []
                            ),
                            i = this.commonService.getMagicMode();
                          r.forEach((d) => {
                            const h = (0, o.XK)(
                                d[1240].childs,
                                k.Fv,
                                "1240",
                                i,
                                this.commonService,
                                this.isHorizontal
                              ),
                              a = Math.max(h.maxHeight[0], h.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * a) + 3),
                              (this.genericContainerHeight = 1.5 * a * 16 + 48);
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            s = 0;
                          for (let d of t)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let h =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              s += h;
                            }
                          for (let d of t)
                            101 == this.genericGridsterPolicy.body[d].fType &&
                              (this.genericGridsterPolicy.body[
                                d
                              ][1240].layout.y = s);
                        } else if (0 == l) {
                          (0, o.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService
                          );
                          const r = (0, o.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              []
                            ),
                            i = this.commonService.getMagicMode();
                          r.forEach((t) => {
                            const s = (0, o.XK)(
                                t[1240].childs,
                                k.Fv,
                                "1240",
                                i,
                                this.commonService,
                                this.isHorizontal
                              ),
                              d = Math.max(s.maxHeight[0], s.maxHeight[1]);
                            t[1240].layout.rows = Math.ceil(1.5 * d) + 5;
                          });
                        } else {
                          (0, o.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService
                          );
                          const r = this.commonService.getMagicMode();
                          (0, o.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            []
                          ).forEach((s) => {
                            const d = (0, o.XK)(
                                s[1240].childs,
                                k.Fv,
                                "1240",
                                r,
                                this.commonService,
                                this.isHorizontal
                              ),
                              h = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            (s[1240].layout.rows = Math.ceil(1.5 * h) + 3),
                              (this.genericContainerHeight = 1.5 * h * 16 + 48);
                          }),
                            (0, o.BD)(
                              this.gridsterPolicy.body,
                              this.fields,
                              this.fieldViews,
                              this.data,
                              0,
                              0,
                              0,
                              this.commonService
                            ),
                            (0, o.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              []
                            ).forEach((s) => {
                              const d = (0, o.XK)(
                                  s[1240].childs,
                                  k.Fv,
                                  "1240",
                                  r,
                                  this.commonService,
                                  this.isHorizontal
                                ),
                                h = Math.max(d.maxHeight[0], d.maxHeight[1]);
                              s[1240].layout.rows = Math.ceil(1.5 * h) + 5;
                            });
                        }
                      }
                      if ("create" == e.type) {
                        let r,
                          l = e.data.viewMap;
                        if (l._id == this.entireCommonViewMap._id) {
                          if (
                            ((this.genericGridsterPolicy.body = structuredClone(
                              l.view.body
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
                              l.view.body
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
                              ((r = !0), i.view && (i.view = t.data.view));
                        if (this.fieldViews)
                          for (let i of this.fieldViews)
                            for (let t of e.data.update)
                              i._id == t.data._id &&
                                ((r = !1), i.view && (i.view = t.data.view));
                        if ((console.log("found in generic", r), 1 == r)) {
                          (0, o.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService
                          );
                          const i = (0, o.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              []
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((h) => {
                            const a = (0, o.XK)(
                                h[1240].childs,
                                k.Fv,
                                "1240",
                                t,
                                this.commonService,
                                this.isHorizontal
                              ),
                              u = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            (h[1240].layout.rows = Math.ceil(1.5 * u) + 3),
                              (this.genericContainerHeight = 1.5 * u * 16 + 48);
                          });
                          let s = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let h of s)
                            if (
                              104 == this.genericGridsterPolicy.body[h].fType
                            ) {
                              let a =
                                this.genericGridsterPolicy.body[h]?.[1240]
                                  ?.layout?.rows;
                              d += a;
                            }
                          for (let h of s)
                            101 == this.genericGridsterPolicy.body[h].fType &&
                              (this.genericGridsterPolicy.body[
                                h
                              ][1240].layout.y = d);
                        } else if (0 == r) {
                          (0, o.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService
                          );
                          const i = (0, o.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              []
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((s) => {
                            const d = (0, o.XK)(
                                s[1240].childs,
                                k.Fv,
                                "1240",
                                t,
                                this.commonService,
                                this.isHorizontal
                              ),
                              h = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            s[1240].layout.rows = Math.ceil(1.5 * h) + 3;
                          });
                        } else {
                          (0, o.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService
                          );
                          const i = this.commonService.getMagicMode();
                          (0, o.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            []
                          ).forEach((a) => {
                            const u = (0, o.XK)(
                                a[1240].childs,
                                k.Fv,
                                "1240",
                                i,
                                this.commonService,
                                this.isHorizontal
                              ),
                              n = Math.max(u.maxHeight[0], u.maxHeight[1]);
                            (a[1240].layout.rows = Math.ceil(1.5 * n) + 3),
                              (this.genericContainerHeight = 1.5 * n * 16 + 48);
                          });
                          let s = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let a of s)
                            if (
                              104 == this.genericGridsterPolicy.body[a].fType
                            ) {
                              let u =
                                this.genericGridsterPolicy.body[a]?.[1240]
                                  ?.layout?.rows;
                              d += u;
                            }
                          for (let a of s)
                            101 == this.genericGridsterPolicy.body[a].fType &&
                              (this.genericGridsterPolicy.body[
                                a
                              ][1240].layout.y = d);
                          (0, o.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService
                          ),
                            (0, o.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              []
                            ).forEach((a) => {
                              const u = (0, o.XK)(
                                  a[1240].childs,
                                  k.Fv,
                                  "1240",
                                  i,
                                  this.commonService,
                                  this.isHorizontal
                                ),
                                n = Math.max(u.maxHeight[0], u.maxHeight[1]);
                              a[1240].layout.rows = Math.ceil(1.5 * n) + 5;
                            });
                        }
                      }
                      if ("delete" == e.type) {
                        let r,
                          l = e.data.viewMap;
                        l._id == this.entireCommonViewMap._id
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              l.view.body
                            ))
                          : (this.gridsterPolicy.body = structuredClone(
                              l.view.body
                            ));
                        for (let i of this.genericFieldViews)
                          for (let t of e.data.fieldViews)
                            i._id == t.data._id &&
                              ((r = !0), i.view && (i.view = t.data.view));
                        if (this.fieldViews)
                          for (let i of this.fieldViews)
                            for (let t of e.data.fieldViews)
                              i._id == t.data._id &&
                                ((r = !1), i.view && (i.view = t.data.view));
                        if ((console.log("found in generic", r), 1 == r)) {
                          (0, o.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService
                          );
                          const i = (0, o.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              []
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((h) => {
                            const a = (0, o.XK)(
                                h[1240].childs,
                                k.Fv,
                                "1240",
                                t,
                                this.commonService,
                                this.isHorizontal
                              ),
                              u = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            (h[1240].layout.rows = Math.ceil(1.5 * u) + 3),
                              (this.genericContainerHeight = 1.5 * u * 16 + 48);
                          });
                          let s = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let h of s)
                            if (
                              104 == this.genericGridsterPolicy.body[h].fType
                            ) {
                              let a =
                                this.genericGridsterPolicy.body[h]?.[1240]
                                  ?.layout?.rows;
                              d += a;
                            }
                          for (let h of s)
                            101 == this.genericGridsterPolicy.body[h].fType &&
                              (this.genericGridsterPolicy.body[
                                h
                              ][1240].layout.y = d);
                        } else if (0 == r) {
                          (0, o.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService
                          );
                          const i = (0, o.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              []
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((s) => {
                            const d = (0, o.XK)(
                                s[1240].childs,
                                k.Fv,
                                "1240",
                                t,
                                this.commonService,
                                this.isHorizontal
                              ),
                              h = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            s[1240].layout.rows = Math.ceil(1.5 * h) + 5;
                          });
                        } else {
                          (0, o.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService
                          );
                          const i = this.commonService.getMagicMode();
                          (0, o.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            []
                          ).forEach((a) => {
                            const u = (0, o.XK)(
                                a[1240].childs,
                                k.Fv,
                                "1240",
                                i,
                                this.commonService,
                                this.isHorizontal
                              ),
                              n = Math.max(u.maxHeight[0], u.maxHeight[1]);
                            (a[1240].layout.rows = Math.ceil(1.5 * n) + 3),
                              (this.genericContainerHeight = 1.5 * n * 16 + 48);
                          });
                          let s = Object.keys(this.genericGridsterPolicy.body),
                            d = 0;
                          for (let a of s)
                            if (
                              104 == this.genericGridsterPolicy.body[a].fType
                            ) {
                              let u =
                                this.genericGridsterPolicy.body[a]?.[1240]
                                  ?.layout?.rows;
                              d += u;
                            }
                          for (let a of s)
                            101 == this.genericGridsterPolicy.body[a].fType &&
                              (this.genericGridsterPolicy.body[
                                a
                              ][1240].layout.y = d);
                          (0, o.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService
                          ),
                            (0, o.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              []
                            ).forEach((a) => {
                              const u = (0, o.XK)(
                                  a[1240].childs,
                                  k.Fv,
                                  "1240",
                                  i,
                                  this.commonService,
                                  this.isHorizontal
                                ),
                                n = Math.max(u.maxHeight[0], u.maxHeight[1]);
                              a[1240].layout.rows = Math.ceil(1.5 * n) + 5;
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
                  this.commonService.setWidgetOptions({}, "readResource"),
                  this.commonService.setViewInformation([], [], {}, !1),
                  this.commonService.setViewInformation([], [], {}, !0);
                for (let l in this.widgetsViewMapPerCardInCommon)
                  this.widgetsViewMapPerCardInCommon[l] = void 0;
                console.log(
                  "this is the collection in detail view while destroying the component",
                  this.collection,
                  this.collectionId
                );
                const e = Object.values(
                  this.commonService.getNavbarFieldsData()
                ).find((l) => l._id === this.collectionId);
                this.socketConnected &&
                  e?.realTimeUpdate &&
                  this.socketService.leaveRoom(
                    this.collection + "_" + this.resourceId,
                    this.socketConnected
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
                  clearTimeout(this.timeOutId),
                  this.commonService.resetTabIndexes();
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
                      break;
                    case "nextRunAt":
                      this.testRule(e);
                  }
              }
              constructor(e, l, r, i, t, s, d) {
                var h = this;
                (this.backendService = e),
                  (this.commonService = l),
                  (this.route = r),
                  (this.activatedRoute = i),
                  (this.snackBar = t),
                  (this.dialog = s),
                  (this.socketService = d),
                  (this.headerGrid = "'name . . . . . fetch save'"),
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
                    acceptWidgets: function (a) {
                      let u = a.getAttribute("id") || "0",
                        n = a.querySelector(".grid-stack-content");
                      return "components" == u && "1" == (n ? n.id : "");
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
                    acceptWidgets: function (a) {
                      let u = a.getAttribute("id") || "0",
                        n = a.querySelector(".grid-stack-content");
                      return "components" == u && "1" == (n ? n.id : "");
                    },
                    draggable: { handle: ".drag", scroll: !0 },
                  }),
                  (this.isHorizontal = !0),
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
                    var a = (0, q.Z)(function* (u) {
                      let n;
                      const p = h.commonService.getGlobalFormValue(),
                        m = p.oldValue.commonForm1.name,
                        c = p.newValue.commonForm1.subtestnametwo
                          ? p.newValue.commonForm1.subtestnametwo
                          : p.oldValue.commonForm1.subtestnametwo;
                      console.log("runTest for:", m, c, p),
                        h.snackBar.openFromComponent(M.B, {
                          duration: 3e4,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Loading...",
                            message: `${m}: ${c}`,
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
                              testName: m,
                              subTestName: c,
                            }),
                          }
                        );
                        if (y.ok) {
                          const v = yield y.json();
                          (h.reportHtml = v.report),
                            (n = v.result),
                            console.log(
                              "Test started successfully",
                              y,
                              h.reportHtml
                            ),
                            h.snackBar.openFromComponent(M.B, {
                              duration: 5e3,
                              horizontalPosition: "start",
                              verticalPosition: "bottom",
                              data: {
                                isSuccess: n.includes("passed"),
                                isError: n.includes("failed"),
                                title: `${n}`,
                                message:
                                  c && c.length > 0 && "none" != c
                                    ? `${m}: ${c}`
                                    : `${m}`,
                              },
                            });
                        } else {
                          const v = yield y.json();
                          console.error("Error:", v),
                            alert("Test failed: " + v.details || 0);
                        }
                      } catch (y) {
                        console.error("Request failed:", y);
                      }
                    });
                    return function (u) {
                      return a.apply(this, arguments);
                    };
                  })()),
                  (this.applyAffecteeSubscription = this.commonService
                    .getApplyAffectee()
                    .subscribe((a) => {
                      a &&
                        a.field &&
                        !this.isMagicModeEnabled &&
                        (console.log(
                          "THIS IS THE DATA for getApplyAffectee",
                          a
                        ),
                        (0, o.E0)(
                          a,
                          this.genericGridsterPolicy,
                          this.commonService,
                          !0
                        ));
                    }));
              }
              sendCommand(e) {
                const l = { _id: this.resourceId };
                (l[e.key + ""] = 1),
                  e.fType == k.Pf.STRING && (l[e.key + ""] = "1");
                const r = this.commonService.getUserCredentials();
                this.backendService
                  .updateAPI({
                    orgs_id: r.orgId,
                    users_id: r.userId,
                    roles_id: r.roleId,
                    data: [l],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId, this.viewMapId],
                    action: 1,
                  })
                  .subscribe(
                    (t) => {
                      (0, o.wI)(t.data),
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
                    (t) => {
                      this.snackBar.openFromComponent(
                        M.B,
                        (0, o.Wq)([], t.error.message)
                      );
                    }
                  );
              }
              testRule(e) {
                const l = this.commonService.getUserCredentials();
                "addResource" != this.resourceId &&
                "addRecord" != this.resourceId
                  ? this.backendService
                      .updateAPI({
                        orgs_id: l.orgId,
                        users_id: l.userId,
                        roles_id: l.roleId,
                        collection: "rulejobs",
                        action: 1,
                        data: [{ nextRunAt: 1, _id: this.resourceId }],
                      })
                      .subscribe(
                        (i) => {
                          (0, o.wI)(i.data),
                            this.snackBar.openFromComponent(
                              M.B,
                              (0, o.Wq)(i.data, i.message)
                            );
                        },
                        (i) => {
                          this.snackBar.openFromComponent(
                            M.B,
                            (0, o.Wq)([], i.error.message)
                          );
                        }
                      )
                  : this.snackBar.openFromComponent(
                      M.B,
                      (0, o.Wq)([], "Cannot test a rule before creation")
                    );
              }
              accumulateProperties(e) {
                const l = {};
                for (const r of Object.values(e))
                  if (r && "object" == typeof r)
                    for (const [i, t] of Object.entries(r)) l[i] = t;
                return l;
              }
              exportData(e) {
                const l = this.commonService.getGlobalFormValue();
                console.log("Export has been called ", l),
                  this.commonService.getGlobalFormValue();
                let i = this.accumulateProperties(l.newValue);
                console.log("export new data", structuredClone(i));
                let t = i;
                (0, o.t1)(this.genericGridsterPolicy.body, t),
                  (0, o.t1)(this.gridsterPolicy.body, t);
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
                  (this.snackBarRef = this.snackBar.openFromComponent(M.B, {
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "Exporting Report..." },
                  })),
                  this.backendService.export(d).subscribe(
                    (h) => {
                      console.log("success", h);
                      const a = h.headers.get("Content-Disposition");
                      let u = "default_name.xlsx";
                      if (a) {
                        const m = a.match(/filename="?([^"]+)"?/);
                        console.log("$contentDisposition ", a, m),
                          m && m[1] && (u = m[1]);
                      }
                      this.snackBarRef && this.snackBarRef.dismiss();
                      const n = window.URL.createObjectURL(h.body),
                        p = document.createElement("a");
                      (p.href = n),
                        (p.download = u),
                        p.click(),
                        window.URL.revokeObjectURL(n),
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
                    (h) => {
                      console.log("error", h),
                        this.extractErrorMessage(h.error),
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
                          }
                        ));
                    }
                  );
              }
              extractErrorMessage(e) {
                const l = new FileReader();
                (l.onload = () => {
                  try {
                    const r = JSON.parse(l.result);
                    console.error("Error message:", r.message),
                      this.snackBar.openFromComponent(M.B, {
                        duration: 5e3,
                        horizontalPosition: "start",
                        verticalPosition: "bottom",
                        data: {
                          isError: !0,
                          title: "Something went wrong",
                          message: r.message || "Error",
                        },
                      });
                  } catch (r) {
                    console.error("Error parsing the error response:", r);
                  }
                }),
                  (l.onerror = () => {
                    console.error("Error reading the Blob error response");
                  }),
                  l.readAsText(e);
              }
              updateAsset(e) {
                const l = this.commonService.getGlobalFormValue(),
                  r = (0, o.zx)(l.oldValue, l.newValue),
                  h =
                    (Object.keys(r),
                    (0, o.cg)(l.oldValue, l.newValue),
                    this.commonService
                      .getNavbarFieldsData()
                      .find((u) => u.key == this.collection)
                      ?.name?.slice(0, -1));
                this.dialog
                  .open(x.v, {
                    height: "10rem",
                    width: "27rem",
                    data: {
                      header: "Update " + h,
                      bodyText: `Are you sure you want to update this ${h}? This action is irreversible.`,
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
                          valRepresentation: 69,
                        },
                      },
                    },
                  })
                  .afterClosed()
                  .subscribe((u) => {
                    if (!(0, o.p)(u)) {
                      const n = this.commonService.getUserCredentials();
                      let p = {
                        orgs_id: n.orgId,
                        users_id: n.userId,
                        roles_id: n.roleId,
                        source: this.collection,
                        resource_id: this.resourceId,
                      };
                      console.log("calling import Api"),
                        (this.isBodyLoading = !0),
                        (this.bodyContainer.nativeElement.style.display =
                          "none"),
                        this.backendService.importResourceType(p).subscribe(
                          (m) => {
                            console.log("$Asset successfully Updated ", m),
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
                              208 != m.status
                                ? (this.snackBar.openFromComponent(M.B, {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {
                                      isSuccess: !0,
                                      title: `${h} Updated Successfully`,
                                    },
                                  }),
                                  this.globalFetch({}))
                                : this.snackBar.openFromComponent(M.B, {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {
                                      isInfo: !0,
                                      title: `${h} is up to date`,
                                    },
                                  });
                          },
                          (m) => {
                            this.setBodyLoaderFalse(),
                              console.log("$Asset update error", m),
                              this.snackBar.openFromComponent(
                                M.B,
                                (0, o.Wq)(
                                  [],
                                  m.error?.message || "An Error occurred "
                                )
                              );
                          }
                        );
                    }
                  });
              }
              publishAsset(e) {
                const l = this.commonService.getGlobalFormValue();
                console.log(
                  "These are the old and new form values in detail view",
                  structuredClone(l)
                );
                const r = (0, o.zx)(l.oldValue, l.newValue),
                  i = Object.keys(r),
                  t = (0, o.cg)(l.oldValue, l.newValue);
                this.commonService
                  .getNavbarFieldsData()
                  .find((a) => a.key == this.collection)
                  ?.name?.slice(0, -1),
                  console.log("publishing asset ", r, t, l),
                  i.length > 0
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
                              valRepresentation: 69,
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
                                valRepresentation: 69,
                              },
                            },
                          },
                        })
                        .afterClosed()
                        .subscribe((u) => {
                          (0, o.p)(u) || this.callExportApi(t);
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
                              valRepresentation: 69,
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
                                valRepresentation: 69,
                              },
                            },
                          },
                        })
                        .afterClosed()
                        .subscribe((u) => {
                          (0, o.p)(u) || this.callExportApi(t);
                        });
              }
              callExportApi(e) {
                console.log("$CALLEXPORT API ", e);
                const l = this.commonService.getUserCredentials(),
                  t = this.commonService
                    .getNavbarFieldsData()
                    .find((d) => d.key == this.collection)
                    ?.name?.slice(0, -1);
                let s = {
                  orgs_id: l.orgId,
                  users_id: l.userId,
                  roles_id: l.roleId,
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
                        this.snackBar.openFromComponent(M.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: `${t} Published Successfully`,
                          },
                        });
                      const h = this.activatedRoute.snapshot.queryParams;
                      let a = this.commonService.getDeveloperMode();
                      this.route.navigate(["/list"], {
                        queryParams: {
                          collection: h.collection,
                          collectionId: h.collectionId,
                          tabId: h.tabId,
                          developer: a,
                        },
                      });
                    },
                    (d) => {
                      console.log("$Asset published error", d),
                        this.setBodyLoaderFalse(),
                        this.snackBar.openFromComponent(
                          M.B,
                          (0, o.Wq)(
                            [],
                            d.error?.message || "An Error occurred "
                          )
                        );
                    }
                  );
              }
              navigateToDeviceDetailPage(e) {
                let l = this.commonService.getDeveloperMode(),
                  r = this.commonService.getDeveloperAccess();
                1 == l &&
                  0 == r &&
                  ((l = !1),
                  this.commonService.setDeveloperModeSubscription(l));
                const t = this.commonService.getNavbarFields().devices;
                let s = `detail?collection=devices&magic=true&tabId=${t}&collectionId=${t}&developer=${l}&typeId=${this.resourceId}`;
                this.commonService.setDbConfig({ collectionType: !0 }),
                  this.commonService.setMagicModeToggle({ isMagicEnabled: !0 }),
                  this.route
                    .navigateByUrl("/loader", { skipLocationChange: !1 })
                    .then(() => {
                      this.route.navigateByUrl(s);
                    });
              }
              getViewMap(e, l, r, i) {
                const t = this.commonService.getUserCredentials();
                let s = {
                  orgs_id: t.orgId,
                  users_id: t.userId,
                  roles_id: t.roleId,
                  source: this.collectionId,
                  viewType: 2,
                };
                (null == r ||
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
                  0 != l &&
                    1 != r &&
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
                        this.processViewMapResponse(d, i, l),
                        (this.noViewMapFound = !1);
                    },
                    (d) => {
                      console.log("errorINDETAILVIEW", d),
                        (this.isLoading = !1),
                        this.setBodyLoaderFalse(),
                        (this.noViewMapFound = !0),
                        (0, o.Vz)(d, this.route, this.snackBar);
                    }
                  );
              }
              processViewMapResponse(e, l, r, i) {
                let t;
                (this.isLoading = !1),
                  null == this.viewMapTypes &&
                    (this.viewMapTypes.push([]), this.viewMapTypes.push([]));
                let s = 0,
                  d = {},
                  h = !1;
                if (
                  (e.result.viewmaps.forEach((a) => {
                    2 == a.viewType && (s += 1);
                  }),
                  (this.noViewMapFound =
                    !this.isMagicModeEnabled &&
                    "workflows" != this.collection &&
                    1 == s &&
                    null == l),
                  e.result.viewmaps.forEach((a) => {
                    "00000000" !== a.vType &&
                    2 == a.viewType &&
                    null == a.resourceId
                      ? ((t = a),
                        (this.viewMapId = a._id),
                        (this.viewMapType = a.vType),
                        (this.entireTypeViewMap = structuredClone(a)),
                        this.commonService.setResourceType(a.vType),
                        (this.typeReadSource = a.readSource),
                        (this.viewMapTypes[1] = { _id: a.vType }))
                      : "00000000" == a.vType &&
                        2 == a.viewType &&
                        (null == a.resourceId ||
                          (a.resourceId && "00000000" == a.resourceId))
                      ? ((this.viewMapTypes[0] = { _id: "00000000" }),
                        (d = a),
                        (h = !0),
                        (this.commonReadSource = a.readSource),
                        (this.entireCommonViewMap = structuredClone(a)))
                      : 4 == a.viewType
                      ? this.widgetViewMaps.push(structuredClone(a))
                      : 2 == a.viewType &&
                        a.resourceId &&
                        "00000000" != a.resourceId
                      ? ((t = a),
                        (this.viewMapId = a._id),
                        (this.entireTypeViewMap = structuredClone(a)),
                        (this.viewMapType = a.resourceId),
                        (this.viewMapTypes[1] = { _id: a.resourceId }),
                        this.commonService.setResourceType(a.vType))
                      : this.otherViewMaps.push(a);
                  }),
                  null != t)
                ) {
                  if (this.widgetViewMaps.length > 0) {
                    let w = [];
                    (0, o.aH)(this.widgetViewMaps, t.view.body, w),
                      (0, o.aH)(this.widgetViewMaps, t.view.header, w),
                      w.forEach((f) => {
                        let I = this.widgetViewMaps.find((V) => V._id == f);
                        this.widgetViewMapsInType.push(structuredClone(I));
                      }),
                      this.widgetViewMapsInType.forEach((f) => {
                        if (void 0 !== m) {
                          const [I, V, C, pe, fe] = (0, o.BT)(
                            f.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            []
                          );
                          b.push(...V);
                        }
                        (v = { ...v, ...a }), (this.canvasKeysInType = m);
                      });
                  }
                  this.commonService.setCompleteViewMap(t),
                    (this.viewMap = structuredClone(t.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId
                    );
                  const [a, u, n, p, m, c] = (0, o.BT)(
                    this.viewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                    {}
                  );
                  console.log("These are the tab Keys", c);
                  let y = "",
                    v = a,
                    b = u || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, o.YW)(
                      t.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId
                    )),
                    this.getViewData(y, v, b, r, i, c);
                }
                h && this.getGenericViewMap(d, i);
              }
              getGenericViewMap(e, l) {
                this.commonService.getUserCredentials();
                let t = e;
                if (null != t) {
                  if (this.widgetViewMaps.length > 0) {
                    let y = [];
                    (0, o.aH)(this.widgetViewMaps, t.view.body, y),
                      (0, o.aH)(this.widgetViewMaps, t.view.header, y),
                      y.forEach((v) => {
                        let b = this.widgetViewMaps.find((w) => w._id == v);
                        b &&
                          this.widgetViewMapsInCommon.push(structuredClone(b));
                      }),
                      this.widgetViewMapsInCommon.forEach((v) => {
                        if (((this.getFieldViewIds = []), void 0 !== u)) {
                          const [b, w, f, I, V] = (0, o.BT)(
                            v.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            []
                          );
                          c.push(...w);
                        }
                        (m = { ...m, ...s }), (this.canvasKeysInCommon = u);
                      });
                  }
                  (this.genericViewMapId = t._id),
                    this.commonService.setCompleteViewMap(t),
                    (this.genericViewMap = structuredClone(t.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId
                    );
                  const [s, d, h, a, u, n] = (0, o.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                    {}
                  );
                  let p = "",
                    m = s,
                    c = d || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, o.YW)(
                      t.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId
                    )),
                    this.getViewData(p, m, c, !0, l, n);
                }
              }
              getViewData(e, l, r, i, t, s) {
                let d = (0, o.ZN)(l, "", [], e, "", "", "");
                const h = this.commonService.getUserCredentials(),
                  a = (0, o.p)(t?.readSource) ? 0 : t?.readSource;
                if (Object.keys(d).length > 1) {
                  d = this.resourceId
                    ? { ...d, query: `_id eq '${this.resourceId}' ` }
                    : { ...d, query: "_id eq 'readResource' " };
                  const u = {
                    orgs_id: h.orgId,
                    users_id: h.userId,
                    roles_id: h.roleId,
                    fields: d,
                    fieldViews: r.filter((n) => null != n),
                    conditionSource: `getSource eq ${
                      i && null != this.commonReadSource
                        ? this.commonReadSource
                        : null != this.typeReadSource
                        ? this.typeReadSource
                        : a
                    }`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(u).subscribe(
                    (n) => {
                      if (
                        ((this.isLoading = !1),
                        console.log(
                          "This is the result of read api from detail",
                          n
                        ),
                        null != n.result.data?.inpr &&
                          this.commonService.setDbInprStatus(
                            n.result.data.inpr
                          ),
                        "addResource" === this.resourceId)
                      ) {
                        const p =
                          this.commonService.getselectElementForAddResource();
                        null != p &&
                          null ==
                            n.result.data[
                              `${this.collection.slice(0, -1)}types_id`
                            ] &&
                          (n.result.data[
                            `${this.collection.slice(0, -1)}types_id`
                          ] = p),
                          null != p &&
                            null == n.result.data.uniquecode &&
                            (n.result.data.uniquecode = p.uniquecode);
                      }
                      if (
                        (i
                          ? ((this.genericFields = n.result.fields),
                            (this.genericFieldViews = n.result.fieldView),
                            (this.genericdata = n.result.data || {}),
                            this.commonService.setViewInformation(
                              this.genericFields,
                              this.genericFieldViews,
                              this.genericdata,
                              !0
                            ))
                          : ((this.fields = n.result.fields),
                            (this.fieldViews = n.result.fieldView),
                            (this.data = n.result.data || {}),
                            this.commonService.setViewInformation(
                              this.fields,
                              this.fieldViews,
                              this.data,
                              !1
                            )),
                        i
                          ? (this.genericGridsterPolicy.header =
                              structuredClone(this.genericViewMap.header))
                          : (this.gridsterPolicy.header = structuredClone(
                              this.viewMap.header
                            )),
                        i
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              this.genericViewMap.body
                            ))
                          : (this.gridsterPolicy.body = structuredClone(
                              this.viewMap.body
                            )),
                        this.viewMap &&
                          (this.gridsterPolicy.footer = structuredClone(
                            this.viewMap.footer
                          )),
                        i)
                      ) {
                        if ("addRecord" == this.resourceId) {
                          const p = this.commonService.getNavbarPolicy().body;
                          (0, o.ln)(p, this.navigationKey);
                        }
                        this.makeGenericPolicy(),
                          this.commonService.emitGenericGridster(
                            this.genericGridsterPolicy
                          ),
                          this.viewMapType ||
                            (this.commonService.emitGridster(
                              this.genericGridsterPolicy
                            ),
                            this.commonService.setMagicModeLoaderListener(!1));
                      } else
                        null != this.data &&
                          "UT_LINE9007" == n.result?.data?.uniquecode &&
                          ((this.data.mOp1 = -1),
                          (this.data.mOp2 = -1),
                          (this.data.mOp3 = -1),
                          (this.data.mOp4 = -1),
                          (this.data.mOp5 = -1),
                          (this.data.mOp6 = -1)),
                          this.makePolicy(),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          this.commonService.setMagicModeLoaderListener(!1);
                      if (
                        (this.isMagicModeEnabled ||
                          (0, o.fV)(this.commonService),
                        i)
                      ) {
                        if (
                          ((this.widgetFieldsInCommon = n.result.fields.filter(
                            (c) => 109 == c.fType
                          )),
                          (this.widgetCardFieldsInCommon =
                            n.result.fields.filter((c) => 15 == c.fType)),
                          void 0 !== this.canvasKeysInCommon &&
                            this.canvasKeysInCommon.length > 0)
                        ) {
                          let c = this.getCanvasChilds(
                            this.genericGridsterPolicy.body,
                            this.canvasKeysInCommon[0]
                          );
                          this.canvasKeysInCommon.forEach((v) => {
                            (this.widgetDataPerCanvasKeyInCommon[v] = {}),
                              (this.widgetDataPerCanvasKeyInCommon[v] =
                                n.result.data[v]);
                          }),
                            Object.keys(c || {}).forEach((v) => {
                              Object.keys(this.widgetViewMapsInCommon).forEach(
                                (w) => {
                                  this.widgetViewMapsInCommon[w]._id ==
                                    c[v].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[v] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[w]
                                      ));
                                }
                              );
                            });
                        }
                        let p = Object.keys(this.widgetsViewMapPerCardInCommon),
                          m = [];
                        n.result.fields.forEach((c) => {
                          "widgets" == c.dbConfig.source && m.push(c);
                        }),
                          p.forEach((c, y) => {
                            let b = this.widgetCardFieldsInCommon.filter(
                                (I) => I._id == c
                              )[0].value,
                              w = this.widgetsViewMapPerCardInCommon[c],
                              f = n.result.data[
                                this.canvasKeysInCommon[0]
                              ].filter((I) => I._id == b)[0];
                            (this.widgetDataPerIdInCommon[c] = f),
                              (0, o.BD)(
                                w.view.header,
                                structuredClone(m),
                                n.result.fieldView,
                                structuredClone(f)
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInCommon
                          );
                      } else {
                        if (
                          ((this.widgetFieldsInType = n.result.fields.filter(
                            (c) => 109 == c.fType
                          )),
                          (this.widgetCardFieldsInType = n.result.fields.filter(
                            (c) => 15 == c.fType
                          )),
                          console.log(
                            "Canvas Keys in type ",
                            this.canvasKeysInType
                          ),
                          this.canvasKeysInType &&
                            this.canvasKeysInType.length > 0)
                        ) {
                          let c = {};
                          for (let v of this.canvasKeysInType) {
                            let b = this.getCanvasChilds(
                              this.gridsterPolicy.body,
                              v
                            );
                            c = { ...c, ...b };
                          }
                          Object.keys(c || {}).forEach((v) => {
                            Object.keys(this.widgetViewMapsInType).forEach(
                              (w) => {
                                this.widgetViewMapsInType[w]._id ==
                                  c[v].viewMapId &&
                                  (this.widgetsViewMapPerCardInType[v] =
                                    structuredClone(
                                      this.widgetViewMapsInType[w]
                                    ));
                              }
                            );
                          }),
                            this.canvasKeysInType.forEach((v) => {
                              (this.widgetDataPerCanvasKeyInType[v] = {}),
                                (this.widgetDataPerCanvasKeyInType[v] =
                                  n.result.data[v]);
                            });
                        }
                        let p = Object.keys(this.widgetsViewMapPerCardInType),
                          m = [];
                        n.result.fields.forEach((c) => {
                          "widgets" == c.dbConfig.source && m.push(c);
                        }),
                          p.forEach((c, y) => {
                            let b = this.widgetCardFieldsInType.filter(
                              (I) => I._id == c
                            )[0].value;
                            Array.isArray(b) && (b = b[0]);
                            let w = this.widgetsViewMapPerCardInType[c],
                              f = {};
                            this.canvasKeysInType.forEach((I) => {
                              n.result.data[I].forEach((C) => {
                                C._id == b && (f = structuredClone(C));
                              });
                            }),
                              (this.widgetDataPerIdInType[c] =
                                structuredClone(f)),
                              (0, o.BD)(
                                w.view.header,
                                structuredClone(m),
                                structuredClone(n.result.fieldView),
                                structuredClone(f)
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInType
                          ),
                          this.widgetReadInType(n.result.data);
                      }
                      i
                        ? this.restoreLayoutOfGenericPolicy()
                        : this.restoreLayoutOfTypePolicy(),
                        s &&
                          Object.keys(s).length > 0 &&
                          this.fetchTabData(s, n.result.fieldView),
                        this.genericGridsterPolicy &&
                          ((this.foundValueTypeField = (0, o.ln)(
                            this.genericGridsterPolicy.body,
                            "valueType"
                          )),
                          this.commonService.setLabelButtonValueType(
                            this.foundValueTypeField?.fValue
                          ),
                          console.log(
                            "foundValues",
                            this.genericGridsterPolicy.body,
                            this.foundValueTypeField
                          ));
                    },
                    (n) => {
                      console.log("!! error from read"),
                        this.commonService.setMagicModeLoaderListener(!1),
                        (this.isLoading = !1),
                        this.setBodyLoaderFalse();
                    }
                  );
                } else
                  (this.isLoading = !1),
                    i
                      ? ((this.genericGridsterPolicy.header = {}),
                        (this.genericGridsterPolicy.body = {}))
                      : ((this.gridsterPolicy.header = {}),
                        (this.gridsterPolicy.body = {}));
              }
              fetchTabData(e, l) {
                let r = Object.keys(e),
                  i = {};
                for (let t of l)
                  i[t._id] = {
                    x: t.view[1240]?.layout?.x,
                    field_id: t.fields_id,
                  };
                for (let t of r) {
                  let s = e[t],
                    d = "",
                    h = 1 / 0;
                  for (let u of s)
                    null != i[u] &&
                      i[u].x < h &&
                      ((d = i[u].field_id), (h = i[u].x));
                  let a = {
                    tabKey: d,
                    viewMapId: "00000058",
                    tabContainerId: t,
                  };
                  if (a.tabKey && a.viewMapId && a.tabContainerId) {
                    let u = {},
                      n = !1;
                    this.entireTypeViewMap &&
                    this.entireTypeViewMap._id == a.viewMapId
                      ? (u = structuredClone(this.entireTypeViewMap))
                      : this.entireCommonViewMap &&
                        this.entireCommonViewMap._id == a.viewMapId &&
                        ((n = !0),
                        (u = structuredClone(this.entireCommonViewMap)));
                    let p = u.view?.body[a.tabContainerId]?.childs;
                    if (p) {
                      let m = p[a.tabKey].childs;
                      if ((console.log("This is the viewMap", m), m)) {
                        let c = {},
                          y = [];
                        (0, o.t0)(m, c, y, "", [], []),
                          this.getTabData("", c, y, a, n),
                          console.log("These are the keys", c, y, m);
                      }
                    }
                  }
                }
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((l) => {
                  let r = this.widgetsViewMapPerCardInType[l._id];
                  const [i, t, s, d, h] = (0, o.BT)(r.view, {}, []);
                  let a = Object.keys(i);
                  this.widgetFieldsInType.forEach((u) => {
                    if (a.includes(u.key)) {
                      let n = l.value;
                      Array.isArray(n) && (n = n[0]);
                      let p = [];
                      this.canvasKeysInType.forEach((w) => {
                        e[w].forEach((I) => {
                          I._id == n && (p = I);
                        });
                      });
                      let m = p;
                      const c = this.commonService.getUserCredentials(),
                        y = {
                          orgs_id: c.orgId,
                          users_id: c.userId,
                          roles_id: c.roleId,
                          resourceId: m?._id,
                          fields: {},
                        };
                      y.fields[u.key] = 1;
                      let v = `[${m?.parameters
                          ?.map((w) => `'${w}'`)
                          .join(",")}]`,
                        b = `[${m?.resourceId.map((w) => `'${w}'`).join(",")}]`;
                      (y.fields.query = `parameters in ${v} and timeRange eq ${m?.timeRange} and resourceId in ${b} and source eq '${m?.source}' and mathOperation eq '${m?.mathOperation}'`),
                        this.backendService.readWidget(y).subscribe((w) => {
                          let f = m.options;
                          (f.series.data = w.body.result.data[u.key]),
                            (0, o.DG)(r.view.body, u.key, f),
                            this.commonService.setWidgetDataListener(l._id);
                        });
                    }
                  });
                });
              }
              widgetReadInCommon(e) {
                this.widgetCardFieldsInCommon.forEach((l) => {
                  let r = this.widgetsViewMapPerCardInCommon[l._id];
                  console.log("widgetCardViewMap ", r);
                  const [i, t, s, d, h] = (0, o.BT)(r?.view, {}, []);
                  let a = Object.keys(i);
                  this.widgetFieldsInCommon.forEach((u) => {
                    if (a.includes(u.key)) {
                      console.log("This is the viewMap");
                      let n = l.value,
                        p = [];
                      this.canvasKeysInCommon.forEach((w) => {
                        p = e[w].filter((f) => f._id == n);
                      });
                      let m = p[0];
                      const c = this.commonService.getUserCredentials(),
                        y = {
                          orgs_id: c.orgId,
                          users_id: c.userId,
                          roles_id: c.roleId,
                          resourceId: m?._id,
                          fields: {},
                        };
                      y.fields[u.key] = 1;
                      let v = `[${m?.parameters
                          ?.map((w) => `'${w}'`)
                          .join(",")}]`,
                        b = `[${m?.resourceId.map((w) => `'${w}'`).join(",")}]`;
                      (y.fields.query = `parameters in ${v} and timeRange eq ${m?.timeRange} and resourceId in ${b} and source eq '${m?.source}' and mathOperation eq '${m?.mathOperation}'`),
                        this.backendService.readWidget(y).subscribe((w) => {
                          let f = m.options;
                          (f.series.data = w.body.result.data[u.key]),
                            (0, o.DG)(r.view.body, u.key, f),
                            this.commonService.setWidgetDataListener(l._id);
                        });
                    }
                  });
                });
              }
              getCanvasChilds(e, l) {
                if (void 0 !== e)
                  for (let r in e) {
                    if (
                      e[r].key == l &&
                      !(0, o.p)(e[r].childs) &&
                      void 0 !== e[r].childs
                    )
                      return e[r].childs;
                    if (!(0, o.p)(e[r].childs) && void 0 !== e[r].childs) {
                      let i = this.getCanvasChilds(e[r].childs, l);
                      if (i) return i;
                    }
                  }
              }
              makePolicy() {
                (this.gridsterPolicy.header = structuredClone(
                  this.viewMap.header
                )),
                  (0, o.BD)(
                    this.gridsterPolicy.header,
                    this.fields,
                    this.fieldViews,
                    this.data,
                    0,
                    0,
                    0,
                    this.commonService
                  ),
                  (this.gridsterPolicy.body = structuredClone(
                    this.viewMap.body
                  )),
                  this.gridsterPolicy.body &&
                    (0, o.BD)(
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
                      "body"
                    );
              }
              returnChilds(e) {
                return Object.keys(e || {});
              }
              restoreLayoutOfGenericPolicy() {
                const e = (0, o.qp)(
                    this.genericGridsterPolicy.body,
                    "1240",
                    26,
                    []
                  ),
                  l = this.isMagicModeEnabled;
                e.forEach((r) => {
                  const i = (0, o.XK)(
                      r[1240].childs,
                      k.Fv,
                      "1240",
                      l,
                      this.commonService,
                      this.isHorizontal
                    ),
                    t = Math.max(i.maxHeight[0], i.maxHeight[1]);
                  (r[1240].layout.rows = Math.ceil(1.5 * t) + 3),
                    (this.genericContainerHeight = 1.5 * t * 16 + 48);
                });
              }
              restoreLayoutOfTypePolicy() {
                if (this.gridsterPolicy.body) {
                  const e = (0, o.qp)(this.gridsterPolicy.body, "1240", 26, []),
                    l = this.isMagicModeEnabled;
                  e.forEach((r) => {
                    const i = (0, o.XK)(
                        r[1240].childs,
                        k.Fv,
                        "1240",
                        l,
                        this.commonService,
                        this.isHorizontal
                      ),
                      t = Math.max(i.maxHeight[0], i.maxHeight[1]);
                    r[1240].layout.rows = Math.ceil(1.5 * t) + 5;
                  });
                }
              }
              makeGenericPolicy() {
                (this.genericGridsterPolicy.header = structuredClone(
                  this.genericViewMap.header
                )),
                  (0, o.pV)(
                    this.genericGridsterPolicy.header,
                    L.WJ,
                    this.genericdata,
                    0,
                    0,
                    0,
                    { name: this.collection, id: this.collectionId },
                    this.genericGridsterPolicy.body,
                    2,
                    this.commonService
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
                            (this.genericGridsterPolicy.header[
                              e
                            ].fValue = `Add ${l?.name}`),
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
                    }
                  ),
                  console.log(
                    "Detail component.ts nameField ",
                    this.nameField,
                    this.nameField?.fValue
                  ),
                  null != this.nameField &&
                    !this.isMagicModeEnabled &&
                    this.setBreadCrumb(
                      { name: this.nameField.fValue },
                      this.route.url.slice(
                        this.route.url.indexOf("/") + 1,
                        this.route.url.indexOf("?")
                      ),
                      this.activatedRoute.snapshot.queryParams
                    ),
                  console.log(
                    "makingPolicy",
                    this.genericGridsterPolicy,
                    structuredClone(this.genericdata),
                    this.genericFields
                  ),
                  (this.genericGridsterPolicy.body = structuredClone(
                    this.genericViewMap.body
                  )),
                  (0, o.BD)(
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
                    "genericBody"
                  );
              }
              addRecord(e) {
                if ("addRecord" == this.resourceId) {
                  let r = this.commonService.getGlobalFormValue();
                  console.log("ADD RECORD", structuredClone(r));
                  const i = (0, o.zx)(r.oldValue, r.newValue, !1);
                  let t = Object.keys(i),
                    s = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      t
                    );
                  t.length > 0 &&
                    (s = s.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, t)
                    ));
                  let d = k.an;
                  const h = Object.keys(i);
                  for (let a of h) {
                    const u = s.find((n) => n[a]);
                    if (
                      u &&
                      ((d = (0, o.dl)(u[a], i, a, this.snackBar)), d === k.an)
                    )
                      return;
                  }
                  if (d === k.MR) {
                    const a = this.commonService.getUserCredentials(),
                      u = {
                        orgs_id: a.orgId,
                        users_id: a.userId,
                        roles_id: a.roleId,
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
                      this.backendService.write(u).subscribe(
                        (n) => {
                          let p = (0, o.wI)(n.data);
                          if (p.success) {
                            let m = !1;
                            if (
                              (n.data.forEach((c) => {
                                k.UP.includes(c.status) ||
                                  ((m = !0),
                                  this.snackBar.openFromComponent(
                                    M.B,
                                    (0, o.Wq)([], c.message, "write")
                                  ));
                              }),
                              !m)
                            ) {
                              this.commonService.resetGlobalFormValue();
                              const c =
                                this.activatedRoute.snapshot.queryParams;
                              let y = this.commonService.getDeveloperMode(),
                                v = this.commonService.getDeveloperAccess();
                              1 == y &&
                                0 == v &&
                                ((y = !1),
                                this.commonService.setDeveloperModeSubscription(
                                  y
                                )),
                                this.snackBar.openFromComponent(
                                  M.B,
                                  (0, o.Wq)(n.data, n.message)
                                ),
                                this.route.navigate(["/list"], {
                                  queryParams: {
                                    collection: c.collection,
                                    collectionId: c.collectionId,
                                    tabId: c.tabId,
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
                                M.B,
                                (0, o.Wq)(
                                  [],
                                  n.data[p.failedIndex || 0].message,
                                  "write"
                                )
                              );
                        },
                        (n) => {
                          this.setBodyLoaderFalse(),
                            this.snackBar.openFromComponent(
                              M.B,
                              (0, o.Wq)([], n.error.message)
                            );
                        }
                      )),
                      console.log("Add Record has been called");
                  } else
                    this.snackBar.openFromComponent(
                      M.B,
                      (0, o.Wq)([], "No data to save", "write")
                    );
                } else this.globalSubmit(e);
              }
              addResource(e) {
                if (
                  (console.log(
                    "THESE ARE THE VALUES FROM FORM ",
                    e,
                    this.resourceId
                  ),
                  "addResource" == this.resourceId ||
                    "addRecord" == this.resourceId)
                ) {
                  let r = this.commonService.getGlobalFormValue();
                  const i = (0, o.zx)(r.oldValue, r.newValue, !1);
                  console.log(
                    "THESE ARE THE VALUES FROM FORM",
                    r.oldValue,
                    r.newValue,
                    i
                  ),
                    i?.uniquecode &&
                      "UT_PIE 2861" != i.uniquecode &&
                      (0, o.EN)(i.groupBy1) &&
                      delete i.groupBy1,
                    i.hasOwnProperty("ostatus") && (i.ostatus = 0),
                    ("reports" == this.collection ||
                      "widgets" == this.collection) &&
                      i.hasOwnProperty("uniquecode") &&
                      delete i.uniquecode;
                  let t = Object.keys(i),
                    s = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      t
                    );
                  t.length > 0 &&
                    (s = s.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, t)
                    ));
                  let d = k.an;
                  const h = Object.keys(i);
                  for (let a of h) {
                    const u = s.find((n) => n[a]);
                    if (
                      u &&
                      ((d = (0, o.dl)(u[a], i, a, this.snackBar)), d === k.an)
                    )
                      return;
                  }
                  if (d === k.MR) {
                    let a =
                      this.collection.substring(0, this.collection.length - 1) +
                      "types_id";
                    (i[a] = this.resourceType),
                      "widgets" == this.collection &&
                        Object.keys(i).forEach((c) => {
                          c.includes("groupBy") &&
                            "UT_PIE 2861" != this.data.uniquecode &&
                            delete i[c];
                        });
                    const u = this.commonService.getUserCredentials(),
                      n = {
                        orgs_id: u.orgId,
                        users_id: u.userId,
                        roles_id: u.roleId,
                        data: [i],
                        collection: this.collection,
                        viewMapId: [this.genericViewMapId],
                        action: 1,
                        typeId: this.resourceType,
                      };
                    this.viewMapId && n.viewMapId.push(this.viewMapId),
                      Object.keys(i).length > 0 &&
                        (console.log("updated data in global save", n),
                        (this.isBodyLoading = !0),
                        this.bodyContainer &&
                          ((this.gridInits = 0),
                          (this.bodyContainer.nativeElement.style.display =
                            "none")),
                        null == this.timeOutId &&
                          this.loaderFallBackCondition(),
                        this.backendService.write(n).subscribe(
                          (p) => {
                            let m = (0, o.wI)(p.data);
                            if (m.success) {
                              let c = !1,
                                y = this.commonService.getDeveloperMode(),
                                v = this.commonService.getDeveloperAccess();
                              if (
                                (1 == y &&
                                  0 == v &&
                                  ((y = !1),
                                  this.commonService.setDeveloperModeSubscription(
                                    y
                                  )),
                                p.data.forEach((b) => {
                                  k.UP.includes(b.status) ||
                                    ((c = !0),
                                    this.snackBar.openFromComponent(
                                      M.B,
                                      (0, o.Wq)([], b.message, "write")
                                    ));
                                }),
                                c)
                              )
                                this.snackBar.openFromComponent(
                                  M.B,
                                  (0, o.Wq)([], p.data[0].message, "write")
                                );
                              else {
                                this.snackBar.openFromComponent(
                                  M.B,
                                  (0, o.Wq)(p.data, p.message)
                                );
                                const b =
                                  this.activatedRoute.snapshot.queryParams;
                                if (
                                  (this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: b.collection,
                                      collectionId: b.collectionId,
                                      tabId: b.tabId,
                                      developer: y,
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
                                  M.B,
                                  (0, o.Wq)(
                                    [],
                                    p.data[m.failedIndex || 0].message,
                                    "write"
                                  )
                                );
                          },
                          (p) => {
                            console.log("!! error from updateAPI"),
                              this.setBodyLoaderFalse(),
                              this.snackBar.openFromComponent(
                                M.B,
                                (0, o.Wq)([], p.error.message)
                              );
                          }
                        ));
                  } else
                    this.snackBar.openFromComponent(
                      M.B,
                      (0, o.Wq)([], "No data to save", "write")
                    );
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let l,
                    r,
                    i = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let s = (0, o.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body
                    );
                    void 0 !== s && (l = s);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let s = (0, o.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== s && (r = s);
                  }
                  if (void 0 !== l && null == r) {
                    let s = [];
                    Object.keys(l.childs).forEach((h) => {
                      s.push(l.childs[h][1240].layout);
                    }),
                      (i = {
                        widgets: structuredClone(Object.values(l.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: l.key,
                          viewMapId: this.entireCommonViewMap._id,
                          viewMap: this.entireCommonViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: s,
                      });
                  } else if (null == l && void 0 !== r) {
                    let s = [];
                    Object.keys(r.childs).forEach((h) => {
                      s.push(r.childs[h][1240].layout);
                    }),
                      (i = {
                        widgets: structuredClone(Object.values(r.childs)),
                        dashboard: {
                          _id: this.resourceId,
                          canvasKey: r.key,
                          viewMapId: this.entireTypeViewMap._id,
                          viewMap: this.entireTypeViewMap,
                        },
                        collection: this.collection,
                        typeId: this.viewMapType,
                        existingWidgetDimension: s,
                      });
                  } else console.error("No Canvas Found");
                  this.dialog.open(O.I, {
                    height: "80vh",
                    width: "60vw",
                    data: i,
                  });
                }
              }
              changePassword(e) {
                console.log("change password called in detail view");
                const l = window.innerWidth <= k.$j;
                this.dialog.open(N, {
                  height: "29vh",
                  width: l ? "80vw" : "24vw",
                });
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
                  r = (0, o.zx)(l.oldValue, l.newValue);
                let i = Object.keys(r),
                  t = this.findMatchingFields(
                    this.genericGridsterPolicy.body,
                    i
                  );
                i.length > 0 &&
                  (t = t.concat(
                    this.findMatchingFields(this.gridsterPolicy.body, i)
                  ));
                let s = k.MR;
                if (!this.isMagicModeEnabled) {
                  const h = Object.keys(r);
                  for (let a of h) {
                    const u = t.find((n) => n[a]);
                    if (u) {
                      let n = u[a];
                      if (
                        (console.log(
                          "Global Submit has been called",
                          l,
                          structuredClone(n),
                          structuredClone(r)
                        ),
                        (s = (0, o.dl)(n, r, a, this.snackBar)),
                        console.log(
                          "Global Submit has been called",
                          l,
                          structuredClone(n),
                          structuredClone(r)
                        ),
                        s === k.an)
                      )
                        return;
                    }
                  }
                }
                if (0 == Object.keys(r).length)
                  return void this.snackBar.openFromComponent(M.B, {
                    duration: 2e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "No changes to save" },
                  });
                let d = {};
                if (
                  ((d =
                    (0, o.p)(e.partialEdit) || e.partialEdit
                      ? r
                      : (0, o.cg)(l.oldValue, l.newValue)),
                  console.log(
                    "This is the value while saving detail view ",
                    d,
                    l.oldValue
                  ),
                  l?.oldValue?.commonForm1?.uniquecode &&
                    "UT_PIE 2861" != l?.oldValue?.commonForm1?.uniquecode &&
                    (0, o.EN)(d?.groupBy1) &&
                    delete d.groupBy1,
                  s === k.MR)
                ) {
                  "widgets" == this.collection &&
                    Object.keys(d).forEach((p) => {
                      p.includes("groupBy") &&
                        "UT_PIE 2861" != this.genericdata.uniqueCode &&
                        delete d[p];
                    });
                  const h = this.commonService.getUserCredentials();
                  r._id = this.resourceId;
                  let a = {
                    orgs_id: h.orgId,
                    users_id: h.userId,
                    roles_id: h.roleId,
                    data: [d],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId],
                    action: 1,
                  };
                  this.viewMapId && a.viewMapId.push(this.viewMapId),
                    console.log(
                      "updated data in global save",
                      a,
                      this.genericdata,
                      this.data
                    ),
                    (this.isBodyLoading = !0),
                    this.bodyContainer &&
                      ((this.gridInits = 0),
                      (this.bodyContainer.nativeElement.style.display =
                        "none")),
                    null == this.timeOutId && this.loaderFallBackCondition(),
                    this.backendService.updateAPI(a).subscribe(
                      (u) => {
                        let n = (0, o.wI)(u.data);
                        if (n.success) {
                          const p = u.data[0].data;
                          console.log(
                            "UPDATE API RESULTS ",
                            u,
                            structuredClone(this.genericdata),
                            structuredClone(p)
                          ),
                            (this.data = { ...this.data, ...p }),
                            (this.genericdata = { ...this.genericdata, ...p }),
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
                              M.B,
                              (0, o.Wq)(u.data, u.message)
                            );
                        } else
                          this.snackBar.openFromComponent(
                            M.B,
                            (0, o.Wq)([], u.data[n.failedIndex || 0].message)
                          );
                      },
                      (u) => {
                        console.log("!! error from updateAPI"),
                          this.setBodyLoaderFalse(),
                          this.snackBar.openFromComponent(
                            M.B,
                            (0, o.Wq)([], "")
                          );
                      }
                    );
                }
              }
              findMatchingFields(e, l) {
                let r = [];
                for (const i in e) {
                  const t = e[i];
                  let s;
                  if (
                    (t.key &&
                      ((s = l.indexOf(t.key)),
                      -1 !== s && (r.push({ [t.key]: t }), l.splice(s, 1))),
                    t.childs)
                  ) {
                    const d = this.findMatchingFields(t.childs, l);
                    r = r.concat(d);
                  }
                  if (0 === l.length) break;
                }
                return r;
              }
              deleteWidgetField(e) {
                const l = this.commonService.getUserCredentials(),
                  r = {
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
                  this.backendService.delete(r).subscribe(
                    (i) => {
                      console.log("!! response from delete"),
                        this.deleteWidgetFieldView(e);
                    },
                    (i) => {
                      console.log("!! error from delete");
                    }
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
                    (i) => {
                      this.removeWidgetFromViewMap(e);
                    },
                    (i) => {}
                  );
              }
              removeWidgetFromViewMap(e) {
                let r,
                  l = !1;
                if (e.fieldviews_id) {
                  let i = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireCommonViewMap.view.body,
                      e.fieldviews_id
                    ),
                    t = this.checkIfFieldViewIsPresentInViewMap(
                      this.entireTypeViewMap.view.body,
                      e.fieldviews_id
                    );
                  if (
                    (i && !t
                      ? ((l = (0, o.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id
                        )),
                        (r = this.entireCommonViewMap))
                      : !i &&
                        t &&
                        ((l = (0, o.QM)(
                          this.entireTypeViewMap.view.body,
                          e.fieldviews_id
                        )),
                        (r = this.entireTypeViewMap)),
                    l)
                  ) {
                    const s = this.commonService.getUserCredentials();
                    this.backendService
                      .updateAPI({
                        orgs_id: s.orgId,
                        users_id: s.userId,
                        roles_id: s.roleId,
                        data: [{ _id: r._id, view: r.view }],
                        action: 1,
                        collection: "viewmaps",
                      })
                      .subscribe(
                        (a) => {
                          let u = (0, o.wI)(a.data);
                          u.success
                            ? this.updateResource(e, r, i, t)
                            : this.snackBar.openFromComponent(
                                M.B,
                                (0, o.Wq)(
                                  [],
                                  a.data[u.failedIndex || 0].message
                                )
                              );
                        },
                        (a) => {}
                      );
                  }
                }
              }
              updateResource(e, l, r, i) {
                let d,
                  t = [],
                  s = [];
                r && !i
                  ? ((s = structuredClone(this.widgetCardFieldsInCommon)),
                    (d = this.widgetDataPerCanvasKeyInCommon))
                  : !r &&
                    i &&
                    ((s = structuredClone(this.widgetCardFieldsInType)),
                    (d = this.widgetDataPerCanvasKeyInType));
                let h = {};
                void 0 !== d[e.canvasId] &&
                  d[e.canvasId].forEach((n) => {
                    n._id !== e.resourceId && t.push(n._id);
                  }),
                  (h._id = this.resourceId),
                  (h[e.canvasId] = t);
                const a = this.commonService.getUserCredentials(),
                  u = {
                    orgs_id: a.orgId,
                    users_id: a.userId,
                    roles_id: a.roleId,
                    data: [h],
                    collection: this.collection,
                    viewMapId: l._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (u.typeId = this.viewMapType),
                  this.backendService.updateAPI(u).subscribe(
                    (n) => {
                      let p = (0, o.wI)(n.data);
                      p.success ||
                        this.snackBar.openFromComponent(
                          M.B,
                          (0, o.Wq)([], n.data[p.failedIndex || 0].message)
                        );
                    },
                    (n) => {}
                  );
              }
              checkIfFieldViewIsPresentInViewMap(e, l) {
                for (let r in e)
                  if (
                    e.hasOwnProperty(r) &&
                    (e[r].fieldviews_id === l ||
                      (e[r].childs &&
                        this.checkIfFieldViewIsPresentInViewMap(
                          e[r].childs,
                          l
                        )))
                  )
                    return !0;
                return !1;
              }
              getTabData(e, l, r, i, t, s) {
                console.log(
                  "$getting generic view map",
                  t,
                  structuredClone(s),
                  i
                );
                let d = (0, o.ZN)(l, "", [], e, "", "", "");
                const h = this.commonService.getUserCredentials(),
                  a = (0, o.p)(s?.readSource) ? 0 : s?.readSource;
                if (Object.keys(d).length > 1) {
                  const u = {
                    orgs_id: h.orgId,
                    users_id: h.userId,
                    roles_id: h.roleId,
                    fields: { ...d, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: r.filter((n) => null != n),
                    conditionSource: `getSource eq ${a}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(u).subscribe(
                    (n) => {
                      if (
                        (t
                          ? (this.genericFields.concat(n.result.fields),
                            this.genericFieldViews.concat(n.result.fieldView),
                            (this.genericdata = {
                              ...this.genericdata,
                              ...n.result.data,
                            }),
                            this.commonService.setViewInformation(
                              this.genericFields,
                              this.genericFieldViews,
                              this.genericdata,
                              !0
                            ))
                          : (this.fields.concat(n.result.fields),
                            this.fieldViews.concat(n.result.fieldView),
                            (this.data = { ...this.data, ...n.result.data }),
                            this.commonService.setViewInformation(
                              this.fields,
                              this.fieldViews,
                              this.data,
                              !1
                            )),
                        t)
                      ) {
                        (0, o.BD)(
                          this.genericGridsterPolicy.body[
                            i.tabContainerId
                          ][1240].childs[i.tabKey].childs,
                          n.result.fields,
                          n.result.fieldView,
                          this.genericdata,
                          0,
                          0,
                          0,
                          this.commonService
                        );
                        const p = (0, o.qp)(
                            this.genericGridsterPolicy.body[
                              i.tabContainerId
                            ][1240].childs[i.tabKey].childs,
                            "1240",
                            26,
                            []
                          ),
                          m = this.commonService.getMagicMode();
                        p.forEach((c) => {
                          const y = (0, o.XK)(
                              c[1240].childs,
                              k.Fv,
                              "1240",
                              m,
                              this.commonService,
                              this.isHorizontal
                            ),
                            v = Math.max(y.maxHeight[0], y.maxHeight[1]);
                          c[1240].layout.rows = Math.ceil(1.5 * v) + 5;
                        }),
                          (i.type = "policy"),
                          this.commonService.setTabPolicy(i),
                          this.commonService.emitGenericGridster(
                            this.genericGridsterPolicy
                          ),
                          this.viewMapType ||
                            (this.commonService.emitGridster(
                              this.genericGridsterPolicy
                            ),
                            this.commonService.setMagicModeLoaderListener(!1));
                      } else {
                        (0, o.BD)(
                          this.gridsterPolicy.body[i.tabContainerId][1240]
                            .childs[i.tabKey].childs,
                          n.result.fields,
                          n.result.fieldView,
                          this.data,
                          0,
                          0,
                          0,
                          this.commonService,
                          null,
                          null,
                          null,
                          "body"
                        );
                        const p = (0, o.qp)(
                            this.gridsterPolicy.body[i.tabContainerId][1240]
                              .childs[i.tabKey].childs,
                            "1240",
                            26,
                            []
                          ),
                          m = this.commonService.getMagicMode();
                        p.forEach((c) => {
                          const y = (0, o.XK)(
                              c[1240].childs,
                              k.Fv,
                              "1240",
                              m,
                              this.commonService,
                              this.isHorizontal
                            ),
                            v = Math.max(y.maxHeight[0], y.maxHeight[1]);
                          c[1240].layout.rows = Math.ceil(1.5 * v) + 5;
                        }),
                          (i.type = "policy"),
                          console.log("SETTING TAB POLICY", i),
                          this.commonService.setTabPolicy(i),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          this.commonService.setMagicModeLoaderListener(!1);
                      }
                      console.log("ADDINGAFECTE"),
                        this.isMagicModeEnabled ||
                          (0, o.fV)(this.commonService);
                    },
                    (n) => {
                      console.log("!! error from read", n),
                        this.commonService.setMagicModeLoaderListener(!1),
                        (this.isLoading = !1);
                    }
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
                const l = new Date(e);
                return Math.floor(l.getTime() / 1e3);
              }
              throwError(e) {
                this.snackBar.openFromComponent(M.B, (0, o.Wq)([], e));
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
                    this.setBodyLoaderFalse());
                }, k.Fb);
              }
              setBodyLoaderFalse() {
                console.log("this.setBodyLoaderFalse();"),
                  (this.isBodyLoading = !1),
                  this.bodyContainer &&
                    ((this.bodyContainer.nativeElement.style.opacity = "0"),
                    (this.bodyContainer.nativeElement.style.display = "block"),
                    setTimeout(() => {
                      (this.bodyContainer.nativeElement.style.transition =
                        "opacity 0.3s ease-in-out"),
                        (this.bodyContainer.nativeElement.style.opacity = "1");
                    }, 10));
              }
              setBreadCrumb(e, l, r, i) {
                const t = { name: e.name, url: l, params: r };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  console.log(
                    "Main component.ts common setBreadCrumb ",
                    this.breadcrumb,
                    " crumb ",
                    t
                  ),
                  (0, o.kT)(
                    this.route.url,
                    this.breadcrumb[this.breadcrumb.length - 2]
                  ))
                )
                  console.log("Detail component common if condition"),
                    (i =
                      JSON.parse(sessionStorage.getItem("poppedItem")) || []),
                    i?.push(this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.breadcrumb = this.breadcrumb.splice(
                      0,
                      this.breadcrumb.length - 1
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
                        t.params.collectionId == s.params.collectionId) ||
                      (t.url == s.url &&
                        t.params.collectionId == s.params.collectionId &&
                        t.name != s.name)) &&
                      (console.log(
                        "Detail component.ts common else inside if stasified"
                      ),
                      ((d && "graphical" == d.url && t.url == s.url) ||
                        (s.params.collectionId != t.params.collectionId &&
                          s.params.tabId != t.params.tabId) ||
                        (t.url == s.url &&
                          t.params.collectionId == s.params.collectionId &&
                          t.name != s.name)) &&
                        this.breadcrumb.pop(),
                      console.log(
                        "Detail component.ts common breadcrumb ",
                        this.breadcrumb
                      ),
                      this.breadcrumb.push(t));
                }
                console.log("settingb"),
                  this.commonService.setBreadcrumb(this.breadcrumb, i);
              }
              showReport(e) {
                if (this.reportHtml) {
                  const l = new Blob([this.reportHtml], { type: "text/html" }),
                    r = URL.createObjectURL(l);
                  window.open(r, "_blank");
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
                return new (l || F)(
                  g.Y36(A.v),
                  g.Y36($.v),
                  g.Y36(P.F0),
                  g.Y36(P.gz),
                  g.Y36(B.ux),
                  g.Y36(D.uw),
                  g.Y36(U.$)
                );
              });
              static #i = (this.ɵcmp = g.Xpm({
                type: F,
                selectors: [["app-detail-view"]],
                viewQuery: function (l, r) {
                  if ((1 & l && (g.Gf(Y, 5), g.Gf(J, 5)), 2 & l)) {
                    let i;
                    g.iGM((i = g.CRH())) && (r.bodyContainer = i.first),
                      g.iGM((i = g.CRH())) && (r.detailViewComponent = i.first);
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
                  ["class", "loaderBackground", 4, "ngIf"],
                  [1, "headerdetailView"],
                  [3, "gridsterPolicy", "gridTemplate", "viewType", 4, "ngIf"],
                  [3, "gridsterPolicy", "gridTemplate", "viewType"],
                  [1, "previewWindow"],
                  [3, "widgetTypeId"],
                  [
                    1,
                    "unselectedOverlay",
                    3,
                    "ngStyle",
                    "autoHeight",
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
                  [1, "loaderBackground"],
                  [1, "overlayDetailLoader"],
                ],
                template: function (l, r) {
                  1 & l &&
                    (g.TgZ(0, "div", 0, 1),
                    g.YNc(2, X, 1, 0, "app-breadcrumb", 2),
                    g.YNc(3, ee, 2, 1, "div", 3),
                    g.TgZ(4, "div", 4),
                    g.YNc(5, ie, 2, 1, "div", 5),
                    g.YNc(6, oe, 1, 17, "app-ui-builder", 6),
                    g.YNc(7, se, 1, 11, "app-ui-builder", 7),
                    g.qZA()(),
                    g.YNc(8, re, 2, 0, "div", 8)),
                    2 & l &&
                      (g.xp6(2),
                      g.Q6J("ngIf", !r.isMagicModeEnabled),
                      g.xp6(1),
                      g.Q6J("ngIf", !r.isMagicModeEnabled),
                      g.xp6(2),
                      g.Q6J(
                        "ngIf",
                        r.viewMapType &&
                          "widgets" == r.collection &&
                          r.isapiLoaded &&
                          !r.isMagicModeEnabled
                      ),
                      g.xp6(1),
                      g.Q6J(
                        "ngIf",
                        r.isPolicyPresent(r.genericGridsterPolicy.body)
                      ),
                      g.xp6(1),
                      g.Q6J("ngIf", !r.noViewMapFound && r.collectionType),
                      g.xp6(1),
                      g.Q6J("ngIf", r.isBodyLoading));
                },
                dependencies: [T.O5, T.PC, W.g, j.q, z.K, Z.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:none}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:54px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:3;background-color:var(--global-header-background)}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:var(--detail-body-color)!important;height:calc(100% - 86px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:44%;left:40%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:var(--global-loader-spinner-color);position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.previewWindow[_ngcontent-%COMP%]{position:sticky;top:0;z-index:3;height:17rem;margin-bottom:1rem}.loaderBackground[_ngcontent-%COMP%]{width:100vw;height:100vh;background-color:var(--global-loader-background);z-index:9999}',
                ],
              }));
            }
            return F;
          })(),
        },
      ];
      let ne = (() => {
        class F {
          static #e = (this.ɵfac = function (l) {
            return new (l || F)();
          });
          static #i = (this.ɵmod = g.oAB({ type: F }));
          static #t = (this.ɵinj = g.cJS({
            imports: [P.Bz.forChild(ae), P.Bz],
          }));
        }
        return F;
      })();
      var le = S(8252),
        de = S(5533);
      let ce = (() => {
        class F {
          static #e = (this.ɵfac = function (l) {
            return new (l || F)();
          });
          static #i = (this.ɵmod = g.oAB({ type: F }));
          static #t = (this.ɵinj = g.cJS({
            imports: [T.ez, ne, de.h, le.MainModule],
          }));
        }
        return F;
      })();
    },
  },
]);
