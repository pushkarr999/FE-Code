"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [797],
  {
    5797: (ue, _, S) => {
      (S.r(_), S.d(_, { DetailViewModule: () => he }));
      var P = S(1896);
      function D(M, E, e, l, r, i, t) {
        try {
          var o = M[i](t),
            n = o.value;
        } catch (c) {
          return void e(c);
        }
        o.done ? E(n) : Promise.resolve(n).then(l, r);
      }
      var $ = S(2181),
        H = S(8937),
        k = S(5500),
        F = S(6970),
        s = S(8612),
        b = S(5879),
        A = S(7700),
        B = S(4658),
        q = S(7462),
        O = S(2939),
        K = S(617),
        N = S(9206),
        L = S(9336);
      let U = (() => {
        class M {
          constructor(e, l, r, i, t) {
            ((this.dialogRef = e),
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
              }));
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
                  k.B,
                  (0, s.Wq)(
                    [],
                    "Please enter password that is not matching with the current password",
                  ),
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
                (console.log("api input", i),
                  this.backendService.changePassword(i).subscribe(
                    (t) => {
                      (console.log("resultsuccess", t),
                        this.snackBar.openFromComponent(
                          k.B,
                          (0, s.Wq)(
                            t.data || [{ isSuccess: !0 }],
                            t.body.message,
                            "changePassword",
                          ),
                        ),
                        this.dialogRef.close(),
                        localStorage.clear(),
                        sessionStorage.clear(),
                        this.router.navigate(["/login"]));
                    },
                    (t) => {
                      (console.log("error", t),
                        this.snackBar.openFromComponent(
                          k.B,
                          (0, s.Wq)([], t.error.message, "changePassword"),
                        ));
                    },
                  ));
              } else if ("" == this.currentPasswordElement.fValue)
                return void this.snackBar.openFromComponent(
                  k.B,
                  (0, s.Wq)([], "Current Password field is mandatory."),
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
            const l = { email: e.emailId, type: "forgot" };
            this.backendService.sendLink(l).subscribe(
              (r) => {
                (this.commonService.setAuthDetail(l),
                  this.snackBar.openFromComponent(
                    k.B,
                    (0, s.Wq)(
                      r.data || [{ isSuccess: !0 }],
                      r.body.message,
                      "mail",
                    ),
                  ),
                  this.dialogRef.close(),
                  this.router.navigateByUrl("/verifyMail"));
              },
              (r) => {
                this.snackBar.openFromComponent(
                  k.B,
                  (0, s.Wq)([], r.error.message, "mail"),
                );
              },
            );
          }
          close() {
            this.dialogRef.close();
          }
          static #e = (this.ɵfac = function (l) {
            return new (l || M)(
              b.Y36(A.so),
              b.Y36(B.v),
              b.Y36(q.v),
              b.Y36(P.F0),
              b.Y36(O.ux),
            );
          });
          static #i = (this.ɵcmp = b.Xpm({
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
            template: function (l, r) {
              (1 & l &&
                (b.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                b._uU(3, "Change Password "),
                b.qZA(),
                b.TgZ(4, "mat-icon", 3),
                b.NdJ("click", function () {
                  return r.close();
                }),
                b.qZA()(),
                b.TgZ(5, "div", 4)(6, "div", 5)(7, "div", 6),
                b._UZ(8, "app-textbox", 7),
                b.qZA(),
                b.TgZ(9, "div", 8),
                b._UZ(10, "app-textbox", 7),
                b.qZA()()(),
                b.TgZ(11, "div", 9)(12, "app-button", 10),
                b.NdJ("click", function () {
                  return r.forgotClicked();
                }),
                b.qZA(),
                b.TgZ(13, "app-button", 10),
                b.NdJ("click", function (t) {
                  return r.updateClicked(t);
                }),
                b.qZA()()()),
                2 & l &&
                  (b.xp6(8),
                  b.Q6J("element", r.currentPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  b.xp6(2),
                  b.Q6J("element", r.newPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  b.xp6(2),
                  b.Q6J("element", r.forgotPassBtn),
                  b.xp6(1),
                  b.Q6J("element", r.updateBtn)));
            },
            dependencies: [K.Hw, N.r, L.X],
            styles: [
              ".changePasswordModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;position:absolute;top:0;right:0;left:0}.wholeModal[_ngcontent-%COMP%]{height:100%;width:100%;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529;font-size:var(--H3)}.changePassModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;padding:0 24px;bottom:0;position:absolute;right:0;left:0}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.changePasswordModalBody[_ngcontent-%COMP%]{min-height:58%;max-height:68%;display:flex;align-items:center;justify-content:center;position:absolute;inset:40px 0}.textboxContainerDiv[_ngcontent-%COMP%]{display:flex;height:70%;flex-direction:column;width:90%;justify-content:space-evenly}",
            ],
          }));
        }
        return M;
      })();
      var x = S(1960),
        W = S(2966),
        j = S(1310),
        T = S(6814),
        z = S(7767),
        Z = S(796),
        Y = S(5209),
        J = S(5013);
      const X = ["bodyContainer"];
      function Q(M, E) {
        1 & M && b._UZ(0, "app-breadcrumb");
      }
      function ee(M, E) {
        if ((1 & M && b._UZ(0, "app-ui-view", 11), 2 & M)) {
          const e = b.oxw(2);
          b.Q6J("gridsterPolicy", e.genericGridsterPolicy.header)(
            "gridTemplate",
            e.headerGrid,
          )("viewType", 2);
        }
      }
      function ie(M, E) {
        if (
          (1 & M &&
            (b.TgZ(0, "div", 9),
            b.YNc(1, ee, 1, 3, "app-ui-view", 10),
            b.qZA()),
          2 & M)
        ) {
          const e = b.oxw();
          (b.xp6(1), b.Q6J("ngIf", e.genericdata));
        }
      }
      function te(M, E) {
        if (
          (1 & M &&
            (b.TgZ(0, "div", 12), b._UZ(1, "app-preview-window", 13), b.qZA()),
          2 & M)
        ) {
          const e = b.oxw();
          (b.xp6(1), b.Q6J("widgetTypeId", e.viewMapType));
        }
      }
      const oe = function (M, E, e, l) {
        return {
          height: M,
          display: "block",
          "box-shadow": E,
          position: e,
          "z-index": l,
        };
      };
      function se(M, E) {
        if ((1 & M && b._UZ(0, "app-ui-builder", 14), 2 & M)) {
          const e = b.oxw();
          b.Q6J(
            "ngStyle",
            b.l5B(
              12,
              oe,
              e.isMagicModeEnabled ? "auto" : e.genericContainerHeight + "px",
              !e.noViewMapFound && e.collectionType
                ? "rgba(0, 0, 0, 0.16) 0px 0px 4px 0px"
                : "",
              !e.noViewMapFound && e.collectionType ? "relative" : "",
              !e.noViewMapFound && e.collectionType ? 2 : "",
            ),
          )("autoHeight", !0)("tabContainer", !0)(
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
      function re(M, E) {
        if ((1 & M && b._UZ(0, "app-ui-builder", 15), 2 & M)) {
          const e = b.oxw();
          b.Q6J("bgColor", "var(--tabs-active-background-color)")(
            "gridsterPolicy",
            e.gridsterPolicy.body,
          )("gridKey", "body")("viewMap", e.viewMap)("tabContainer", !0)(
            "viewMapType",
            e.viewMapType,
          )("viewMapId", e.viewMapId + "header")("totalColumns", 12)(
            "gridstackOptions",
            e.gridstackBodyOptions,
          )("autoHeight", !0)("isMagic", e.isMagicModeEnabled);
        }
      }
      function ae(M, E) {
        1 & M && (b.TgZ(0, "div", 16), b._UZ(1, "div", 17), b.qZA());
      }
      const ne = [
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
                ((this.otherViewMapsMappedAgainstFieldId = {}),
                  setTimeout(() => {
                    (this.commonService.getDbConfig() &&
                      (this.collectionType =
                        this.commonService.getDbConfig().collectionType),
                      "workflows" == this.collection &&
                        "addRecord" != this.resourceId &&
                        (this.collectionType = !0));
                  }, 500),
                  this.route.url.includes("magic=true") &&
                    1 == this.commonService.getMagicModeAccess() &&
                    (this.isMagicModeEnabled = !0),
                  (this.pageListener = this.commonService
                    .getPageListener()
                    .pipe((0, $.h)((e) => 0 == e || "object" == typeof e))
                    .subscribe((e) => {
                      if (0 == e) {
                        ((this.viewMap =
                          this.commonService.getViewDetails().viewMap),
                          (this.viewMapId =
                            this.commonService.getViewDetails().viewMapId),
                          console.log(
                            "get page listener ",
                            e,
                            this.viewMapTypes,
                          ));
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
                            let o = {},
                              n = [];
                            ((0, s.t0)(t, o, n, "", [], []),
                              this.getTabData("", o, n, e, r));
                          }
                        }
                      }
                    })),
                  (this.gridInitSubscription = this.commonService
                    .getGridInitialized()
                    .pipe((0, $.h)((e) => null != e && e.includes("container")))
                    .subscribe((e) => {
                      if ((console.log("GRIDINIT"), "containerInit" == e))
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
                          (console.log(
                            "Stop the loader now",
                            this.timeOutId,
                            this.collectionType,
                          ),
                          1 == this.collectionType)
                        ) {
                          let l = Object.keys(
                              this.entireCommonViewMap?.view?.body,
                            ).length,
                            r = 0;
                          (this.entireTypeViewMap &&
                            (r = Object.keys(
                              this.entireTypeViewMap?.view?.body,
                            ).length),
                            l + r == this.numberOfGridsForLoaderInit &&
                              ((this.bodyContainer.nativeElement.style.opacity =
                                "0"),
                              (this.bodyContainer.nativeElement.style.display =
                                "block"),
                              setTimeout(() => {
                                ((this.bodyContainer.nativeElement.style.transition =
                                  "opacity 0.3s ease-in-out"),
                                  (this.bodyContainer.nativeElement.style.opacity =
                                    "1"));
                              }, 10),
                              (this.isBodyLoading = !1),
                              clearTimeout(this.timeOutId)));
                        } else
                          ((this.bodyContainer.nativeElement.style.opacity =
                            "0"),
                            (this.bodyContainer.nativeElement.style.display =
                              "block"),
                            setTimeout(() => {
                              ((this.bodyContainer.nativeElement.style.transition =
                                "opacity 0.3s ease-in-out"),
                                (this.bodyContainer.nativeElement.style.opacity =
                                  "1"));
                            }, 5),
                            (this.isBodyLoading = !1),
                            clearTimeout(this.timeOutId));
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
                                  this.genericGridsterPolicy.body,
                                ).forEach((u) => {
                                  15 ==
                                    this.genericGridsterPolicy.body[u][1240]
                                      .valRepresentation && (i = u);
                                });
                                const o =
                                    this.genericGridsterPolicy.body[i].childs,
                                  n = Object.keys(o),
                                  a =
                                    2 ==
                                    (0, s.ln)(
                                      this.genericGridsterPolicy.body,
                                      "rType",
                                    ).fValue
                                      ? e.value
                                      : 0;
                                (n.forEach((u, d) => {
                                  ((o[u][1240].isVisible = d <= a),
                                    console.log(
                                      "$tabchidls ",
                                      o[u][1240].isVisible,
                                      d,
                                      e.value,
                                    ));
                                }),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: "",
                                    childs:
                                      this.genericGridsterPolicy.body[i][1240]
                                        .childs,
                                    key: "kszxydqfeq",
                                  }));
                              } else if ("actionsId" == e.changed) {
                                let i = "";
                                Object.keys(
                                  this.genericGridsterPolicy.body,
                                ).forEach((m) => {
                                  15 ==
                                    this.genericGridsterPolicy.body[m][1240]
                                      .valRepresentation && (i = m);
                                });
                                const o = this.genericGridsterPolicy.body[i],
                                  n = (0, s.ln)(o, "createrecorddetails"),
                                  c = (0, s.ln)(o, "updaterecorddetails"),
                                  a = (0, s.ln)(o, "abnActionForm"),
                                  u = (0, s.ln)(o, "smstemplateForm"),
                                  d = (0, s.ln)(o, "whatsappTemplateForm"),
                                  h = (0, s.ln)(o, "runCodeForm");
                                setTimeout(() => {
                                  (console.log("CONTSINER ", e.value),
                                    e?.value?.includes("00000001") && a
                                      ? (a[1240].isVisible = !0)
                                      : a && (a[1240].isVisible = !1),
                                    e?.value?.includes("00000002") && u
                                      ? (u[1240].isVisible = !0)
                                      : u && (u[1240].isVisible = !1),
                                    e?.value?.includes("00000003") && c
                                      ? (c[1240].isVisible = !0)
                                      : c && (c[1240].isVisible = !1),
                                    e?.value?.includes("00000004") && n
                                      ? (n[1240].isVisible = !0)
                                      : n && (n[1240].isVisible = !1),
                                    e?.value?.includes("00000005") && h
                                      ? (h[1240].isVisible = !0)
                                      : h && (h[1240].isVisible = !1),
                                    e?.value?.includes("00000006") && d
                                      ? (d[1240].isVisible = !0)
                                      : d && (d[1240].isVisible = !1),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: "",
                                      key: e.changed,
                                    }));
                                }, 0);
                              } else if ("rType" == e.changed) {
                                let i = (0, s.ln)(
                                    this.genericGridsterPolicy.body,
                                    "noCond",
                                  ),
                                  t = (0, s.ln)(
                                    this.genericGridsterPolicy.body,
                                    "source",
                                  );
                                if (
                                  ((0, s.p)(e.value) &&
                                    (this.genericdata.source = null),
                                  "2" == e.value)
                                ) {
                                  ((i.edit.isEditable = !0),
                                    (t.edit.isEditable = !0),
                                    console.log(
                                      "noOFCondsnoOFCondsnoOFCondsnoOFConds ",
                                      this.genericdata.noCond,
                                      this.genericdata,
                                    ));
                                  let n = "";
                                  Object.keys(
                                    this.genericGridsterPolicy.body,
                                  ).forEach((d) => {
                                    15 ==
                                      this.genericGridsterPolicy.body[d][1240]
                                        .valRepresentation && (n = d);
                                  });
                                  const a =
                                    this.genericGridsterPolicy.body[n].childs;
                                  (Object.keys(a).forEach((d, h) => {
                                    a[d][1240].isVisible = 0 == h;
                                  }),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: "",
                                      childs:
                                        this.genericGridsterPolicy.body[n][1240]
                                          .childs,
                                      key: "kszxydqfeq",
                                    }));
                                } else {
                                  ((i.fValue = null),
                                    (i[1240].fValue = null),
                                    (t.fValue = null),
                                    (t[1240].fValue = null));
                                  let o =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.commonForm1 || {};
                                  ((o.noCond = null),
                                    (o.source = null),
                                    this.commonService.setGlobalFormNewValue(
                                      "commonForm1",
                                      o,
                                    ));
                                  const n =
                                    this.commonService.getGlobalFormValue()
                                      .oldValue.commonForm1;
                                  ((0, s.p)(n) &&
                                    this.commonService.setGlobalFormOldValue(
                                      "commonForm1",
                                      { noCond: null, source: null },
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
                                    (t.edit.isEditable = !1));
                                  let c = "";
                                  Object.keys(
                                    this.genericGridsterPolicy.body,
                                  ).forEach((h) => {
                                    15 ==
                                      this.genericGridsterPolicy.body[h][1240]
                                        .valRepresentation && (c = h);
                                  });
                                  const u =
                                    this.genericGridsterPolicy.body[c].childs;
                                  (Object.keys(u).forEach((h, m) => {
                                    ((u[h][1240].isVisible = 0 == m),
                                      console.log(
                                        "$tabchidls ",
                                        u[h][1240].isVisible,
                                        m,
                                      ));
                                  }),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: "",
                                      childs:
                                        this.genericGridsterPolicy.body[c][1240]
                                          .childs,
                                      key: "kszxydqfeq",
                                    }));
                                }
                                setTimeout(() => {}, 10);
                              } else if ("source" == e.changed) {
                                const i = (0, s.ln)(
                                  this.genericGridsterPolicy.body,
                                  "source",
                                );
                                ((0, s.p)(i.fValue),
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
                                  ].forEach((p) => {
                                    (0, s.ln)(
                                      this.genericGridsterPolicy.body,
                                      p,
                                    ).edit.isEditable = !(0, s.p)(i.fValue);
                                  }));
                                const o = [
                                    "resType1",
                                    "resType2",
                                    "resType3",
                                    "resType4",
                                    "resType5",
                                    "resType6",
                                  ],
                                  n = {
                                    resType1: "conditionForm1",
                                    resType2: "conditionForm2",
                                    resType3: "conditionForm3",
                                    resType4: "conditionForm4",
                                    resType5: "conditionForm5",
                                    resType6: "conditionForm6",
                                  },
                                  a = this.commonService
                                    .getNavbarFieldsData()
                                    .find((p) => p._id == e.value);
                                o.forEach((p) => {
                                  let f = (0, s.ln)(
                                    this.genericGridsterPolicy.body,
                                    p,
                                  );
                                  if (
                                    ((0, s.p)(i.fValue) &&
                                      (f.edit.isEditable = !1),
                                    (f.relation.source =
                                      a?.key?.slice(0, -1) + "types"),
                                    (f.edit.isEditable =
                                      a?.dbConfig?.collectionType),
                                    console.log("navbarModal ", a, e),
                                    "load" != e.action)
                                  ) {
                                    ((f.fValue = null),
                                      (f[1240].fValue = null));
                                    let v =
                                      this.commonService.getGlobalFormValue()
                                        .newValue[n[p]] || {};
                                    ((v[p] = null),
                                      this.commonService.setGlobalFormNewValue(
                                        n[p],
                                        v,
                                      ));
                                    const g =
                                      this.commonService.getGlobalFormValue()
                                        .oldValue[n[p]];
                                    (console.log(
                                      "setGlobalFormOldValue ",
                                      g,
                                      n[p],
                                    ),
                                      (0, s.p)(g) &&
                                        this.commonService.setGlobalFormOldValue(
                                          n[p],
                                          { key: null },
                                        ),
                                      this.commonService.setHardCodeAffected({
                                        type: "valuechange",
                                        value: null,
                                        key: p,
                                      }));
                                  }
                                });
                                let d = {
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
                                ].forEach((p) => {
                                  let f = (0, s.ln)(
                                    this.genericGridsterPolicy.body,
                                    p,
                                  );
                                  if (
                                    ((f.edit.isEditable = !1),
                                    (f.relation.expr = `dbConfig.source eq '${a?.key}'`),
                                    p.includes("condExpr") &&
                                      ((f.edit.isEditable = (0, s.EN)(e.value)),
                                      "devices" == a?.key))
                                  ) {
                                    f.relation.expr = `(dbConfig.source eq '${a?.key}' or dbConfig.dbType eq 1)'`;
                                    const v = (0, s.ln)(
                                      this.genericGridsterPolicy.body,
                                      "resType" + p.slice(-1),
                                    );
                                    ((0, s.EN)(v.fValue) &&
                                      v.fValue.length > 0 &&
                                      (f.relation.expr += ` and typeId in ['${e.value}','00000000']`),
                                      console.log(
                                        "NBARMODEL ",
                                        a,
                                        f.relation,
                                        f.key,
                                        v.fValue,
                                      ));
                                  }
                                  if ("load" != e.action) {
                                    ((f.fValue = ""), (f[1240].fValue = ""));
                                    let v =
                                      this.commonService.getGlobalFormValue()
                                        .newValue[d[p]] || {};
                                    ((v[p] = ""),
                                      this.commonService.setGlobalFormNewValue(
                                        d[p],
                                        v,
                                      ));
                                    const g =
                                      this.commonService.getGlobalFormValue()
                                        .oldValue[d[p]];
                                    ((0, s.p)(g) &&
                                      this.commonService.setGlobalFormOldValue(
                                        d[p],
                                        { key: null },
                                      ),
                                      this.commonService.setHardCodeAffected({
                                        type: "valuechange",
                                        value: "",
                                        key: p,
                                      }));
                                  }
                                  console.log("resExprField ", f);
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
                                ].forEach((p) => {
                                  let f = (0, s.ln)(
                                    this.genericGridsterPolicy.body,
                                    p,
                                  );
                                  if (
                                    ((f.relation.source = a?.key),
                                    (f.relation.expr = null),
                                    (f.edit.isEditable = (0, s.EN)(e.value)),
                                    console.log("resExprField ", f),
                                    "load" != e.action)
                                  ) {
                                    ((f.fValue = []), (f[1240].fValue = []));
                                    let v =
                                      this.commonService.getGlobalFormValue()
                                        .newValue[m[p]] || {};
                                    ((v[p] = []),
                                      this.commonService.setGlobalFormNewValue(
                                        m[p],
                                        v,
                                      ));
                                    const g =
                                      this.commonService.getGlobalFormValue()
                                        .oldValue[m[p]];
                                    ((0, s.p)(g) &&
                                      this.commonService.setGlobalFormOldValue(
                                        m[p],
                                        { key: null },
                                      ),
                                      this.commonService.setHardCodeAffected({
                                        type: "valuechange",
                                        value: [],
                                        key: p,
                                      }));
                                  }
                                });
                              } else if (e.changed.includes("resExprOrId")) {
                                let i = parseInt(
                                    (e.changed.match(/\d+$/) || [])[0],
                                    10,
                                  ),
                                  t = (0, s.ln)(
                                    this.genericGridsterPolicy.body,
                                    `resExpr${i}`,
                                  ),
                                  o = (0, s.ln)(
                                    this.genericGridsterPolicy.body,
                                    `resId${i}`,
                                  );
                                if (
                                  (1 ==
                                  (0, s.ln)(
                                    this.genericGridsterPolicy.body,
                                    `resExprOrId${i}`,
                                  ).edit.isEditable
                                    ? ((t.edit.isEditable = e.value),
                                      (o.edit.isEditable = !e.value))
                                    : ((t.edit.isEditable = !1),
                                      (o.edit.isEditable = !1)),
                                  "load" != e.action)
                                ) {
                                  ((o.fValue = []), (o[1240].fValue = []));
                                  let c =
                                    this.commonService.getGlobalFormValue()
                                      .newValue[`conditionForm${i}`] || {};
                                  ((c[`resId${i}`] = []),
                                    this.commonService.setGlobalFormNewValue(
                                      `conditionForm${i}`,
                                      c,
                                    ));
                                  const a =
                                    this.commonService.getGlobalFormValue()
                                      .oldValue[`conditionForm${i}`];
                                  ((0, s.p)(a) &&
                                    this.commonService.setGlobalFormOldValue(
                                      `conditionForm${i}`,
                                      { [`resId${i}`]: null },
                                    ),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: [],
                                      key: `resId${i}`,
                                    }),
                                    (t.fValue = ""),
                                    (t[1240].fValue = ""));
                                  let u =
                                    this.commonService.getGlobalFormValue()
                                      .newValue[`conditionForm${i}`] || {};
                                  ((c[`resExpr${i}`] = ""),
                                    this.commonService.setGlobalFormNewValue(
                                      `conditionForm${i}`,
                                      u,
                                    ));
                                  const d =
                                    this.commonService.getGlobalFormValue()
                                      .oldValue[`conditionForm${i}`];
                                  ((0, s.p)(d) &&
                                    this.commonService.setGlobalFormOldValue(
                                      `conditionForm${i}`,
                                      { [`resExpr${i}`]: null },
                                    ),
                                    this.commonService.setHardCodeAffected({
                                      type: "valuechange",
                                      value: "",
                                      key: `resExpr${i}`,
                                    }));
                                }
                              } else if (e.changed.includes("timeOrSmpl")) {
                                let i = parseInt(
                                    (e.changed.match(/\d+$/) || [])[0],
                                    10,
                                  ),
                                  t = (0, s.ln)(
                                    this.genericGridsterPolicy.body,
                                    `minTime${i}`,
                                  ),
                                  o = (0, s.ln)(
                                    this.genericGridsterPolicy.body,
                                    `minSmpl${i}`,
                                  );
                                ((t[1240].isVisible = e.value),
                                  (o[1240].isVisible = !e.value),
                                  (t[1240].layout.y = 9),
                                  (o[1240].layout.y = 9));
                              } else if ("uSrc" == e.changed) {
                                let i = (0, s.ln)(
                                  this.genericGridsterPolicy.body,
                                  "uResId",
                                );
                                if ((0, s.EN)(e.value)) {
                                  const o = this.commonService
                                    .getNavbarFieldsData()
                                    .find((n) => n._id == e.value);
                                  ((i.edit.isEditable = !0),
                                    (i.relation.source = o?.key));
                                } else i.edit.isEditable = !1;
                              } else if (e.changed.includes("resType")) {
                                let i = parseInt(
                                  (e.changed.match(/\d+$/) || [])[0],
                                  10,
                                );
                                const o = this.commonService
                                  .getNavbarFieldsData()
                                  .find(
                                    (u) =>
                                      u._id == this.genericdata.source?._id,
                                  );
                                let n;
                                (o &&
                                  (n = o?.dbConfig?.collectionType
                                    ? o?.key?.slice(0, -1) + "types_id"
                                    : ""),
                                  ["resExpr" + i, "condExpr" + i].forEach(
                                    (u) => {
                                      let d = (0, s.ln)(
                                        this.genericGridsterPolicy.body,
                                        u,
                                      );
                                      if (
                                        ((0, s.EN)(e.value)
                                          ? ((d.relation.expr = `dbConfig.source eq '${o?.key}' and typeId in ['${e.value}','00000000']`),
                                            "devices" == o?.key &&
                                              u.includes("condExpr") &&
                                              (d.relation.expr = `(dbConfig.source eq '${o?.key}' or dbConfig.dbType eq 1) and typeId in ['${e.value}','00000000']`))
                                          : ((d.relation.expr = `dbConfig.source eq '${o?.key}'`),
                                            "devices" == o?.key &&
                                              u.includes("condExpr") &&
                                              (d.relation.expr = `(dbConfig.source eq '${o?.key}' or dbConfig.dbType eq 1)`)),
                                        console.log(
                                          "NBARMODEL ",
                                          o,
                                          d.relation,
                                          d.key,
                                          (0, s.EN)(e.value),
                                        ),
                                        "load" != e.action)
                                      ) {
                                        ((d.fValue = ""),
                                          (d[1240].fValue = ""));
                                        let h =
                                          this.commonService.getGlobalFormValue()
                                            .newValue["conditionForm" + i] ||
                                          {};
                                        ((h[u] = ""),
                                          this.commonService.setGlobalFormNewValue(
                                            "conditionForm" + i,
                                            h,
                                          ));
                                        const m =
                                          this.commonService.getGlobalFormValue()
                                            .oldValue["conditionForm" + i];
                                        ((0, s.p)(m) &&
                                          this.commonService.setGlobalFormOldValue(
                                            "conditionForm" + i,
                                            { key: null },
                                          ),
                                          this.commonService.setHardCodeAffected(
                                            {
                                              type: "valuechange",
                                              value: "",
                                              key: u,
                                            },
                                          ));
                                      }
                                      console.log("resExprField ", d);
                                    },
                                  ),
                                  ["resId" + i].forEach((u) => {
                                    let d = (0, s.ln)(
                                      this.genericGridsterPolicy.body,
                                      u,
                                    );
                                    if (
                                      ((d.relation.expr =
                                        (0, s.EN)(e.value) && n.length > 1
                                          ? ` ${n} eq '${e.value}'`
                                          : null),
                                      console.log("resExprField ", d),
                                      "load" != e.action)
                                    ) {
                                      ((d.fValue = []), (d[1240].fValue = []));
                                      let h =
                                        this.commonService.getGlobalFormValue()
                                          .newValue["conditionForm" + i] || {};
                                      ((h[u] = []),
                                        this.commonService.setGlobalFormNewValue(
                                          "conditionForm" + i,
                                          h,
                                        ));
                                      const m =
                                        this.commonService.getGlobalFormValue()
                                          .oldValue["conditionForm" + i];
                                      ((0, s.p)(m) &&
                                        this.commonService.setGlobalFormOldValue(
                                          "conditionForm" + i,
                                          { key: null },
                                        ),
                                        this.commonService.setHardCodeAffected({
                                          type: "valuechange",
                                          value: [],
                                          key: u,
                                        }));
                                    }
                                  }));
                              } else
                                "status" == e.changed &&
                                  ((0, s.ln)(
                                    this.genericGridsterPolicy.body,
                                    "testnow",
                                  ).edit.isEditable = e.value);
                            if (
                              "reprtResSrc" == e.changed &&
                              "meterlog" == e.type
                            ) {
                              let i = (0, s.ln)(
                                  this.genericGridsterPolicy.body,
                                  "isExpr1",
                                ),
                                t = (0, s.ln)(
                                  this.genericGridsterPolicy.body,
                                  "dtType",
                                ),
                                o = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "filters",
                                ),
                                n = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "paramVal",
                                ),
                                c = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "fieldVal",
                                ),
                                a = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "datatype",
                                ),
                                u = (0, s.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resExpr1",
                                ),
                                d = (0, s.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resId1",
                                );
                              if ("change" == e.action) {
                                ((t[1240].fValue = []),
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
                                  (d[1240].fValue = []),
                                  (d.fValue = []),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: [],
                                    key: "resId1",
                                  }),
                                  (this.data.resId1 = []),
                                  (this.genericdata.resId1 = []),
                                  (o[1240].fValue = ""),
                                  (o.fValue = ""),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: "",
                                    key: "filters",
                                  }),
                                  (this.data.filters = ""),
                                  (n[1240].fValue = []),
                                  (n.fValue = []),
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
                                  null == e.value
                                    ? ((i.edit.isEditable = !1),
                                      (i[1240].edit.isEditable = !1))
                                    : ((i.edit.isEditable = !0),
                                      (d.edit.isEditable = !0)),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: !1,
                                    key: "isExpr1",
                                  }),
                                  (this.genericdata.isExpr1 = !1));
                                let h =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.commonfilters || {};
                                ((h.dtType = []),
                                  (h.resExpr1 = ""),
                                  (h.resId1 = []),
                                  (h.isExpr1 = !1),
                                  this.commonService.setGlobalFormNewValue(
                                    "commonfilters",
                                    h,
                                  ),
                                  (h =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.reportfilters23 || {}),
                                  (h.filters = ""),
                                  this.commonService.setGlobalFormNewValue(
                                    "reportfilters23",
                                    h,
                                  ),
                                  (h =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.column || {}),
                                  (h.paramVal = []),
                                  (h.fieldVal = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "column",
                                    h,
                                  ));
                              }
                              if (
                                (console.log(
                                  "THIS IS FIELD FILTERS",
                                  structuredClone(o),
                                ),
                                e.value)
                              ) {
                                ((t.edit.isEditable = !0),
                                  (o.edit.isEditable = !0),
                                  (c.edit.isEditable = !0));
                                let h = this.commonService
                                  .getNavbarFieldsData()
                                  .find((m) => m._id == e.value);
                                if (h) {
                                  console.log(
                                    "$HARDCODE AFFECTED matching type12",
                                    h,
                                  );
                                  let m = [],
                                    p = this.commonService.getGlobalFormValue(),
                                    f = p.newValue.commonfilters.dtType,
                                    v = p.oldValue.commonfilters.dtType;
                                  if (
                                    p.newValue.commonfilters?.hasOwnProperty(
                                      "dtType",
                                    )
                                  )
                                    ((m = f),
                                      m.length > 0 && m.push("00000000"));
                                  else if (v) {
                                    v.length > 0 && (m = ["00000000"]);
                                    for (let g of v)
                                      g._id
                                        ? m.push(g._id)
                                        : "object" != typeof g && m.push(g);
                                  }
                                  if (h.dbConfig?.collectionType) {
                                    ((t.edit.isEditable = !0),
                                      (o.edit.isEditable = !0),
                                      (t.relation.source =
                                        h.key?.slice(0, -1) + "types"));
                                    let g = [h.key];
                                    for (let w of m) g.push(w + "_pd");
                                    if (m.length > 0) {
                                      let w = h?.key?.slice(0, -1) + "types_id";
                                      ((d.relation.source = `${h.key}`),
                                        h &&
                                          h.key &&
                                          null != w &&
                                          (d.relation.expr = `${w} in [${m.map((y) => `'${y?._id || y?.key || y}'`)}]`),
                                        (u.relation.expr = `typeId in ['00000000'] and dbConfig.source in [${g.filter((y) => "" !== y).map((y) => `'${y}'`)}] and key nin ['check','name','_id','resId','rId'] and create.canStore eq true`),
                                        (o.relation.expr = `typeId in [${m.map((y) => `'${y?._id || y?.key || y}'`)}] and dbConfig.source in [${g.filter((y) => "" !== y).map((y) => `'${y}'`)}] and key nin ['check','name','_id']`),
                                        (c.relation.expr = `typeId in [${m.map((y) => `'${y?._id || y?.key || y}'`)}] and dbConfig.source eq '${h.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`));
                                    } else
                                      (h?.key?.slice(0, -1),
                                        (d.relation.source = `${h.key}`),
                                        (d.relation.expr = ""),
                                        (u.relation.expr = `dbConfig.source in [${g.filter((y) => "" !== y).map((y) => `'${y}'`)}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                        (o.relation.expr = `dbConfig.source in [${g.filter((y) => "" !== y).map((y) => `'${y}'`)}] and key nin ['check','name','_id']`),
                                        (c.relation.expr = `dbConfig.source eq '${h.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`));
                                    console.log(
                                      "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                    );
                                  } else if (
                                    null != h.relation &&
                                    h.relation.source
                                  ) {
                                    let g = this.commonService
                                      .getNavbarFieldsData()
                                      .find(
                                        (w) => w.key == h?.relation?.source,
                                      );
                                    if (
                                      (console.log(
                                        "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                        g,
                                      ),
                                      g && g.dbConfig?.collectionType)
                                    ) {
                                      ((t.edit.isEditable = !0),
                                        (o.edit.isEditable = !0),
                                        (t.relation.source =
                                          g.key?.slice(0, -1) + "types"));
                                      let w = [h.key];
                                      for (let y of m) w.push(y + "_pd");
                                      if (m.length > 0) {
                                        let y =
                                          g?.key?.slice(0, -1) + "types_id";
                                        ((d.relation.source = `${g.key}`),
                                          (d.relation.expr = `${y} in [${m.map((I) => `'${I?._id || I?.key || I}'`)}]`),
                                          (u.relation.expr = `typeId in ['00000000'] and dbConfig.source in ['${g.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true`),
                                          (o.relation.expr = `typeId in [${m.map((I) => `'${I?._id || I?.key || I}'`)}] and dbConfig.source in [${w.filter((I) => "" !== I).map((I) => `'${I}'`)}] and key nin ['check','name','_id']`),
                                          (c.relation.expr = `typeId in [${m.map((I) => `'${I?._id || I?.key || I}'`)}] and dbConfig.source eq '${h.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`));
                                      } else
                                        (g?.key?.slice(0, -1),
                                          (d.relation.source = `${g.key}`),
                                          (d.relation.expr = ""),
                                          (u.relation.expr = `dbConfig.source in ['${g.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                          (o.relation.expr = `dbConfig.source in [${w.filter((I) => "" !== I).map((I) => `'${I}'`)}] and key nin ['check','name','_id']`),
                                          (c.relation.expr = `dbConfig.source eq '${h.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`));
                                    } else
                                      ((t.edit.isEditable = !1),
                                        (t.relation.source = "fields"),
                                        (d.relation.source = "devices"),
                                        (d.relation.expr = ""),
                                        (u.relation.expr = `dbConfig.source eq '${h.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                        (o.relation.expr = `dbConfig.source eq '${h.key}' and key nin ['check','name','_id']`),
                                        (c.relation.expr = `dbConfig.source eq '${h.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`));
                                  } else
                                    ((t.edit.isEditable = !1),
                                      (t.relation.source = "fields"),
                                      (d.relation.source = "devices"),
                                      (d.relation.expr = ""),
                                      (u.relation.expr = `dbConfig.source eq '${h.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                      (o.relation.expr = `dbConfig.source eq '${h.key}' and key nin ['check','name','_id']`));
                                  (h && "devices" == h.key
                                    ? ((n.edit.isEditable = !0),
                                      (a.edit.isEditable = !0))
                                    : ((n.edit.isEditable = !1),
                                      (a.edit.isEditable = !1)),
                                    h &&
                                      "consumptions" == h.key &&
                                      (n.edit.isEditable = !0));
                                }
                              } else
                                ((t.edit.isEditable = !1),
                                  (o.edit.isEditable = !1),
                                  (i.edit.isEditable = !1),
                                  (n.edit.isEditable = !1),
                                  (c.edit.isEditable = !1),
                                  (a.edit.isEditable = !1),
                                  (t.relation.source = "fields"),
                                  (d.relation.source = "devices"),
                                  (d.relation.expr = ""));
                            }
                            if ("dtType" == e.changed && "meterlog" == e.type) {
                              let i = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "filters",
                                ),
                                t = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "fieldVal",
                                ),
                                o = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "paramVal",
                                ),
                                n = (0, s.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resExpr1",
                                ),
                                c = (0, s.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resId1",
                                );
                              if ("change" == e.action) {
                                ((i[1240].fValue = ""),
                                  (i.fValue = ""),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: "",
                                    key: "filters",
                                  }),
                                  (this.data.filters = []),
                                  (n[1240].fValue = ""),
                                  (n.fValue = ""),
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
                                  console.log("reset fieldval", this.data, t),
                                  (o[1240].fValue = []),
                                  (o.fValue = []),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: [],
                                    key: "paramVal",
                                  }),
                                  (this.data.paramVal = []));
                                let f =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.reportfilters23 || {};
                                ((f.filters = ""),
                                  this.commonService.setGlobalFormNewValue(
                                    "reportfilters23",
                                    f,
                                  ),
                                  (f =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.column || {}),
                                  (f.fieldVal = []),
                                  (f.paramVal = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "column",
                                    f,
                                  ),
                                  (f =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.commonfilters || {}),
                                  (f.resExpr1 = ""),
                                  (f.resId1 = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "commonfilters",
                                    f,
                                  ));
                              }
                              let a = "",
                                u = "",
                                d = this.commonService.getGlobalFormValue(),
                                h = d.newValue.commonfilters.reprtResSrc,
                                m = d.oldValue.commonfilters.reprtResSrc;
                              u = d.newValue.commonfilters?.hasOwnProperty(
                                "reprtResSrc",
                              )
                                ? h
                                : m;
                              let p = this.commonService
                                .getNavbarFieldsData()
                                .find((f) => f._id == u);
                              if (
                                (p && (a = p.key),
                                e.value && Array.isArray(e.value))
                              ) {
                                let f = structuredClone(e.value);
                                f.length > 0 && f.push("00000000");
                                let v = [a];
                                if ("devices" == a)
                                  for (let g of f)
                                    v.push(
                                      "object" == typeof g
                                        ? g._id + "_pd"
                                        : g + "_pd",
                                    );
                                if (f.length > 0) {
                                  let g = p?.key?.slice(0, -1) + "types_id",
                                    w = p?.key;
                                  if (p?.dbConfig?.collectionType)
                                    g = p?.key?.slice(0, -1) + "types_id";
                                  else {
                                    let y = p?.relation?.source;
                                    ((w = y),
                                      (g = y?.slice(0, -1) + "types_id"));
                                  }
                                  ((c.relation.source = `${w}`),
                                    (c.relation.expr = `${g} in [${f.map((y) => `'${y?._id || y?.key || y}'`)}]`),
                                    (n.relation.expr = p?.relation?.source
                                      ? `dbConfig.source in ['${p?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`
                                      : `dbConfig.source in [${v.filter((y) => "" !== y).map((y) => `'${y}'`)}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                    (i.relation.expr = `typeId in [${f.map((y) => `'${y?._id || y?.key || y}'`)}] and dbConfig.source in [${v.filter((y) => "" !== y).map((y) => `'${y}'`)}] and key nin ['check','name','_id']`),
                                    (t.relation.expr = `typeId in [${f.map((y) => `'${y?._id || y?.key || y}'`)}] and dbConfig.source eq '${a}' and key nin ['time','id'] and dbConfig.dbType eq 1`));
                                } else {
                                  let g = p?.key?.slice(0, -1) + "types_id",
                                    w = p?.key;
                                  if (p?.dbConfig?.collectionType)
                                    g = p?.key?.slice(0, -1) + "types_id";
                                  else {
                                    let y = p?.relation?.source;
                                    ((w = y),
                                      (g = y?.slice(0, -1) + "types_id"));
                                  }
                                  ((c.relation.source = `${w}`),
                                    (c.relation.expr = ""),
                                    (n.relation.expr = p?.relation?.source
                                      ? `dbConfig.source in ['${p?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`
                                      : `dbConfig.source in [${v.filter((y) => "" !== y).map((y) => `'${y}'`)}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                    (i.relation.expr = `dbConfig.source in [${v.filter((y) => "" !== y).map((y) => `'${y}'`)}] and key nin ['check','name','_id']`),
                                    (t.relation.expr = `dbConfig.source eq '${a}' and key nin ['time','id'] and dbConfig.dbType eq 1`));
                                }
                              } else {
                                let f = p?.key?.slice(0, -1) + "types_id",
                                  v = p?.key;
                                if (p?.dbConfig?.collectionType)
                                  f = p?.key?.slice(0, -1) + "types_id";
                                else {
                                  let g = p?.relation?.source;
                                  ((v = g), (f = g?.slice(0, -1) + "types_id"));
                                }
                                ((c.relation.source = `${v}`),
                                  (c.relation.expr = ""),
                                  (n.relation.expr = `dbConfig.source eq '${a}'and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                  (i.relation.expr = `dbConfig.source eq '${a}' and key nin ['check','name','_id']`),
                                  (t.relation.expr = `dbConfig.source eq '${a}' and key nin ['time','id'] and dbConfig.dbType eq 1`));
                              }
                            }
                            if (
                              "reprtResSrc" == e.changed &&
                              "matrix" == e.type
                            ) {
                              let i = (0, s.ln)(
                                  this.genericGridsterPolicy.body,
                                  "isExpr1",
                                ),
                                t = (0, s.ln)(
                                  this.genericGridsterPolicy.body,
                                  "dtType",
                                ),
                                o = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "filters",
                                ),
                                n = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "paramVal",
                                ),
                                c = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "fieldVal",
                                ),
                                a = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "rowValues",
                                ),
                                u = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "columnValues",
                                ),
                                d = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "operation",
                                ),
                                h = (0, s.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resExpr1",
                                ),
                                m = (0, s.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resId1",
                                );
                              if ("change" == e.action) {
                                ((t[1240].fValue = []),
                                  (t.fValue = []),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: [],
                                    key: "dtType",
                                  }),
                                  (this.data.dtType = []),
                                  (this.genericdata.dtType = []),
                                  (h[1240].fValue = ""),
                                  (h.fValue = []),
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
                                  (o[1240].fValue = ""),
                                  (o.fValue = ""),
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
                                    key: "operation",
                                  }),
                                  (this.data.operation = ""),
                                  (n[1240].fValue = []),
                                  (n.fValue = []),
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
                                  null == e.value
                                    ? ((i.edit.isEditable = !1),
                                      (i[1240].edit.isEditable = !1))
                                    : ((i.edit.isEditable = !0),
                                      (m.edit.isEditable = !0)),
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
                                  (this.data.columnValues = []));
                                let p =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.commonfilters || {};
                                ((p.dtType = []),
                                  (p.resExpr1 = ""),
                                  (p.resId1 = []),
                                  (p.isExpr1 = !1),
                                  this.commonService.setGlobalFormNewValue(
                                    "commonfilters",
                                    p,
                                  ),
                                  (p =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.filtersform123 || {}),
                                  (p.filters = ""),
                                  (p.operation = ""),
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
                                  (p.paramVal = []),
                                  (p.fieldVal = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "values123",
                                    p,
                                  ));
                              }
                              if (e.value) {
                                t.edit.isEditable = !0;
                                let p = this.commonService
                                  .getNavbarFieldsData()
                                  .find((f) => f._id == e.value);
                                if (p) {
                                  console.log(
                                    "$HARDCODE AFFECTED matching type12",
                                    p,
                                  );
                                  let f = [],
                                    v = this.commonService.getGlobalFormValue(),
                                    g = v.newValue.commonfilters.dtType,
                                    w = v.oldValue.commonfilters.dtType;
                                  if (
                                    v.newValue.commonfilters?.hasOwnProperty(
                                      "dtType",
                                    )
                                  )
                                    ((f = g),
                                      f.length > 0 && f.push("00000000"));
                                  else if (w) {
                                    w.length > 0 && (f = ["00000000"]);
                                    for (let y of w)
                                      y._id
                                        ? f.push(y._id)
                                        : "object" != typeof y && f.push(y);
                                  }
                                  if (p.dbConfig?.collectionType) {
                                    ((t.edit.isEditable = !0),
                                      (t.relation.source =
                                        p.key?.slice(0, -1) + "types"));
                                    let y = [p.key];
                                    for (let I of f) y.push(I + "_pd");
                                    if (f.length > 0) {
                                      let I = p?.key?.slice(0, -1) + "types_id";
                                      ((m.relation.source = `${p.key}`),
                                        (m.relation.expr = `${I} in [${f.map((V) => `'${V?._id || V?.key || V}'`)}]`),
                                        (h.relation.expr = `dbConfig.source in [${y.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id','resId','rId'] and create.canStore eq true and typeId in ['00000000']`),
                                        (o.relation.expr = `typeId in [${f.map((V) => `'${V?._id || V?.key || V}'`)}] and dbConfig.source in [${y.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id']`),
                                        (c.relation.expr = `typeId in [${f.map((V) => `'${V?._id || V?.key || V}'`)}] and dbConfig.source eq '${p.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`));
                                    } else
                                      (p?.key?.slice(0, -1),
                                        (m.relation.source = `${p.key}`),
                                        (m.relation.expr = ""),
                                        (h.relation.expr = `dbConfig.source in [${y.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                        (o.relation.expr = `dbConfig.source in [${y.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id']`),
                                        (c.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`));
                                    console.log(
                                      "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                    );
                                  } else if (
                                    null != p.relation &&
                                    p.relation.source
                                  ) {
                                    let y = this.commonService
                                      .getNavbarFieldsData()
                                      .find(
                                        (I) => I.key == p?.relation?.source,
                                      );
                                    if (
                                      (console.log(
                                        "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                        y,
                                      ),
                                      y && y.dbConfig?.collectionType)
                                    ) {
                                      ((t.edit.isEditable = !0),
                                        (t.relation.source =
                                          y.key?.slice(0, -1) + "types"));
                                      let I = [p.key];
                                      for (let V of f) I.push(V + "_pd");
                                      if (f.length > 0) {
                                        let V =
                                          y?.key?.slice(0, -1) + "types_id";
                                        ((m.relation.source = `${y.key}`),
                                          (m.relation.expr = `${V} in [${f.map((C) => `'${C?._id || C?.key || C}'`)}]`),
                                          (h.relation.expr = `dbConfig.source in ['${y.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                          (o.relation.expr = `typeId in [${f.map((C) => `'${C?._id || C?.key || C}'`)}] and dbConfig.source in [${I.filter((C) => "" !== C).map((C) => `'${C}'`)}] and key nin ['check','name','_id']`),
                                          (c.relation.expr = `typeId in [${f.map((C) => `'${C?._id || C?.key || C}'`)}] and dbConfig.source eq '${p.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`));
                                      } else
                                        (y?.key?.slice(0, -1),
                                          (m.relation.source = `${y.key}`),
                                          (m.relation.expr = ""),
                                          (h.relation.expr = `dbConfig.source in ['${y.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                          (o.relation.expr = `dbConfig.source in [${I.filter((C) => "" !== C).map((C) => `'${C}'`)}] and key nin ['check','name','_id']`),
                                          (c.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`));
                                    } else
                                      ((t.edit.isEditable = !1),
                                        (t.relation.source = "fields"),
                                        (m.relation.source = "devices"),
                                        (m.relation.expr = ""),
                                        (h.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                        (o.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['check','name','_id']`),
                                        (c.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`));
                                  } else
                                    ((t.edit.isEditable = !1),
                                      (t.relation.source = "fields"),
                                      (m.relation.source = "devices"),
                                      (m.relation.expr = ""),
                                      (h.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                      (o.relation.expr = `dbConfig.source eq '${p.key}' and key nin ['check','name','_id']`));
                                  ((n.edit.isEditable = !(
                                    !p ||
                                    ("devices" != p.key &&
                                      "consumptions" != p.key)
                                  )),
                                    (d.edit.isEditable = !(
                                      !p || "devices" != p.key
                                    )),
                                    p && "devices" == p.key
                                      ? f.length > 0
                                        ? ((a.relation.expr = `typeId in [${f.map((y) => `'${y?._id || y?.key || y}'`)}] and key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true`),
                                          (u.relation.expr = `typeId in [${f.map((y) => `'${y?._id || y?.key || y}'`)}] and key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true`))
                                        : ((a.relation.expr =
                                            "key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true"),
                                          (u.relation.expr =
                                            "key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true"))
                                      : ((u.relation.expr = `dbConfig.source eq '${p.key}' and create.canStore eq true`),
                                        (a.relation.expr = `dbConfig.source eq '${p.key}' and create.canStore eq true`)));
                                }
                              } else
                                ((t.edit.isEditable = !1),
                                  (i.edit.isEditable = !1),
                                  (n.edit.isEditable = !1),
                                  (t.relation.source = "fields"),
                                  (m.relation.source = "devices"),
                                  (m.relation.expr = ""));
                            }
                            if ("dtType" == e.changed && "matrix" == e.type) {
                              let i = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "filters",
                                ),
                                t = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "fieldVal",
                                ),
                                o = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "paramVal",
                                ),
                                n = (0, s.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resExpr1",
                                ),
                                c = (0, s.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resId1",
                                ),
                                a = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "rowValues",
                                ),
                                u = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "columnValues",
                                );
                              if ("change" == e.action) {
                                ((i[1240].fValue = ""),
                                  (i.fValue = ""),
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
                                  (o[1240].fValue = []),
                                  (o.fValue = []),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: [],
                                    key: "paramVal",
                                  }),
                                  (this.data.paramVal = []));
                                let g =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.filtersform123 || {};
                                ((g.filters = ""),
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
                                  ));
                              }
                              let d = "",
                                h = "",
                                m = this.commonService.getGlobalFormValue(),
                                p = m.newValue.commonfilters.reprtResSrc,
                                f = m.oldValue.commonfilters.reprtResSrc;
                              h = m.newValue.commonfilters?.hasOwnProperty(
                                "reprtResSrc",
                              )
                                ? p
                                : f;
                              let v = this.commonService
                                .getNavbarFieldsData()
                                .find((g) => g._id == h);
                              if (
                                (v && (d = v.key),
                                e.value && Array.isArray(e.value))
                              ) {
                                let g = structuredClone(e.value);
                                g.length > 0 && g.push("00000000");
                                let w = [d];
                                if ("devices" == d)
                                  for (let y of g)
                                    w.push(
                                      "object" == typeof y
                                        ? y._id + "_pd"
                                        : y + "_pd",
                                    );
                                if (g.length > 0) {
                                  let y = v?.key?.slice(0, -1) + "types_id",
                                    I = v?.key,
                                    V = !0;
                                  if (v?.dbConfig?.collectionType)
                                    y = v?.key?.slice(0, -1) + "types_id";
                                  else {
                                    let C = v?.relation?.source;
                                    ((I = C),
                                      (y = C?.slice(0, -1) + "types_id"),
                                      (V = !1));
                                  }
                                  if (V && "change" == e.action) {
                                    ((a[1240].fValue = []),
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
                                      (this.data.columnValues = []));
                                    let C =
                                      this.commonService.getGlobalFormValue()
                                        .newValue.columns123 || {};
                                    ((C.columnValues = []),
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
                                      ));
                                  }
                                  ((c.relation.source = `${I}`),
                                    (c.relation.expr = `${y} in [${g.map((C) => `'${C?._id || C?.key || C}'`)}]`),
                                    (n.relation.expr = v?.relation?.source
                                      ? `dbConfig.source in ['${v?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`
                                      : `dbConfig.source in [${w.filter((C) => "" !== C).map((C) => `'${C}'`)}] and key nin ['check','name','_id','rId','resId']  and create.canStore eq true and typeId in ['00000000']`),
                                    (i.relation.expr = `typeId in [${g.map((C) => `'${C?._id || C?.key || C}'`)}] and dbConfig.source in [${w.filter((C) => "" !== C).map((C) => `'${C}'`)}] and key nin ['check','name','_id']`),
                                    (t.relation.expr = `typeId in [${g.map((C) => `'${C?._id || C?.key || C}'`)}] and dbConfig.source eq '${d}' and key nin ['time','id'] and dbConfig.dbType eq 1`));
                                } else {
                                  let y = v?.key?.slice(0, -1) + "types_id",
                                    I = v?.key;
                                  if (v?.dbConfig?.collectionType)
                                    y = v?.key?.slice(0, -1) + "types_id";
                                  else {
                                    let V = v?.relation?.source;
                                    ((I = V),
                                      (y = V?.slice(0, -1) + "types_id"));
                                  }
                                  ((c.relation.source = `${I}`),
                                    (c.relation.expr = ""),
                                    (n.relation.expr = v?.relation?.source
                                      ? `dbConfig.source in ['${v?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`
                                      : `dbConfig.source in [${w.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`),
                                    (i.relation.expr = `dbConfig.source in [${w.filter((V) => "" !== V).map((V) => `'${V}'`)}] and key nin ['check','name','_id']`),
                                    (t.relation.expr = `dbConfig.source eq '${d}' and key nin ['time','id'] and dbConfig.dbType eq 1`));
                                }
                                d && "devices" == d
                                  ? g.length > 0
                                    ? ((u.relation.expr = `typeId in [${g.map((y) => `'${y?._id || y?.key || y}'`)}] and key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true`),
                                      (a.relation.expr = `typeId in [${g.map((y) => `'${y?._id || y?.key || y}'`)}] and key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true`))
                                    : ((u.relation.expr =
                                        "key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true"),
                                      (a.relation.expr =
                                        "key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true"))
                                  : ((u.relation.expr = `dbConfig.source eq '${d}' and create.canStore eq true`),
                                    (a.relation.expr = `dbConfig.source eq '${d}' and create.canStore eq true`));
                              } else
                                ((i.relation.expr = `dbConfig.source eq '${d}' and key nin ['check','name','_id']`),
                                  (t.relation.expr = `dbConfig.source eq '${d}' and key nin ['time','id'] and dbConfig.dbType eq 1`),
                                  d && "devices" == d
                                    ? ((a.relation.expr =
                                        "key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true"),
                                      (u.relation.expr =
                                        "key nin ['time','id','name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true"))
                                    : ((u.relation.expr = `dbConfig.source eq '${d}' and create.canStore eq true`),
                                      (a.relation.expr = `dbConfig.source eq '${d}' and create.canStore eq true`)));
                            }
                            if (
                              "paramVal" == e.changed &&
                              ("matrix" == e.type || "meterlog" == e.type) &&
                              "change" == e.action
                            ) {
                              let i = (0, s.ln)(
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
                                  ((t.fieldVal = []),
                                    this.commonService.setGlobalFormNewValue(
                                      "values123",
                                      t,
                                    ));
                                } else if ("meterlog" == e.type) {
                                  let t =
                                    this.commonService.getGlobalFormValue()
                                      .newValue.column || {};
                                  ((t.fieldVal = []),
                                    this.commonService.setGlobalFormNewValue(
                                      "column",
                                      t,
                                    ));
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
                                let i = (0, s.ln)(
                                    this.genericGridsterPolicy.body,
                                    "resExpr1",
                                  ),
                                  t = (0, s.ln)(
                                    this.genericGridsterPolicy.body,
                                    "isExpr1",
                                  ),
                                  o = (0, s.ln)(
                                    this.genericGridsterPolicy.body,
                                    "resId1",
                                  );
                                ((null == e.value || null == e.value) &&
                                  (e.value = !1),
                                  i &&
                                    ((i.edit.isEditable = e.value),
                                    (i[1240].edit.isEditable = e.value)),
                                  o &&
                                    t &&
                                    (t.edit.isEditable
                                      ? ((o.edit.isEditable = !e.value),
                                        (o[1240].edit.isEditable = !e.value))
                                      : ((o.edit.isEditable = !1),
                                        (o[1240].edit.isEditable = !1))),
                                  console.log("$toggle ResExpr1 ", i));
                              }
                            } else {
                              let i = (0, s.ln)(
                                  this.genericGridsterPolicy.body,
                                  "resExpr1",
                                ),
                                t = (0, s.ln)(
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
                                ((i[1240].fValue = ""),
                                  (i.fValue = ""),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: "",
                                    key: "resExpr1",
                                  }),
                                  (this.data.resExpr1 = ""),
                                  (this.genericdata.resExpr1 = ""));
                                let o =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.commonfilters || {};
                                ((o.resExpr1 = ""),
                                  this.commonService.setGlobalFormNewValue(
                                    "commonfilters",
                                    o,
                                  ));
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
                                ((t[1240].fValue = []),
                                  (t.fValue = []),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: [],
                                    key: "resId1",
                                  }),
                                  (this.data.resId1 = []),
                                  (this.genericdata.resId1 = []));
                                let o =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.commonfilters || {};
                                ((o.resId1 = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "commonfilters",
                                    o,
                                  ));
                              }
                              console.log("$toggle ResExpr1 ", i);
                            }
                            if (
                              "datatype" == e.changed &&
                              "meterlog" == e.type &&
                              "change" == e.action
                            ) {
                              let i = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "paramVal",
                                ),
                                t = (0, s.ln)(
                                  this.gridsterPolicy.body,
                                  "fieldVal",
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
                                ((i[1240].fValue = []),
                                  (i.fValue = []),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: [],
                                    key: "paramVal",
                                  }),
                                  (this.data.paramVal = []));
                                let o =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.reportfilters23 || {};
                                ((o.paramVal = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "reportfilters23",
                                    o,
                                  ));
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
                                ((t[1240].fValue = []),
                                  (t.fValue = []),
                                  this.commonService.setHardCodeAffected({
                                    type: "valuechange",
                                    value: [],
                                    key: "fieldVal",
                                  }),
                                  (this.data.fieldVal = []));
                                let o =
                                  this.commonService.getGlobalFormValue()
                                    .newValue.reportfilters23 || {};
                                ((o.fieldVal = []),
                                  this.commonService.setGlobalFormNewValue(
                                    "reportfilters23",
                                    o,
                                  ));
                              }
                              console.log("$toggle paramVal ", i);
                            } else if (
                              "datatype" == e.changed &&
                              "meterlog" == e.type &&
                              "load" == e.action
                            ) {
                              let i = (0, s.ln)(
                                this.gridsterPolicy.body,
                                "paramVal",
                              );
                              ((null == e.value || null == e.value) &&
                                (e.value = !1),
                                i &&
                                  ((i.edit.isEditable = e.value),
                                  (i[1240].edit.isEditable = e.value)),
                                console.log("$toggle paramVal ", i));
                            }
                            (0, s.yM)(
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
                        let l = this.route.url;
                        ((l = l.replace("detail", "list")),
                          this.route.navigateByUrl(l));
                      }
                      this.viewMapMode = e;
                    })),
                  (this.commonViewMapSubscription = this.commonService
                    .getCommonViewMapSubscription()
                    .subscribe((e) => {
                      (e.hasOwnProperty("isCommon") &&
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
                          this.collectionId && this.getViewMap(e.id, !1, !0)));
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
                        (this.resourceId &&
                          this.socketService.leaveRoom(
                            this.collection + "_" + this.resourceId,
                            this.socketConnected,
                          ),
                          (this.resourceId = e.resourceId),
                          this.commonService.setResourceID(this.resourceId));
                      else if ("true" != e.magic) {
                        const i = this.route.url.replace("detail", "list");
                        (console.log("Reeplacing url here!!!!", i),
                          this.route.navigateByUrl(i));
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
                        const t = i.find((o) => o._id === this.collectionId);
                        (console.log(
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
                            ))));
                      }
                      (void 0 !== e.key &&
                        ((this.navigationKey = e.key),
                        this.commonService.setNavigationKey(e.key)),
                        null != this.resourceId &&
                          "addResource" != this.resourceId &&
                          "addRecord" != this.resourceId &&
                          this.getViewMap());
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
                          (this.getViewMap("00000000", !0, !1, !0),
                            this.getViewMap(this.resourceType, !1, !1, !0));
                        else {
                          const t = this.activatedRoute.snapshot.queryParams;
                          let o = this.commonService.getDeveloperMode(),
                            n = this.commonService.getDeveloperAccess();
                          (1 == o &&
                            0 == n &&
                            ((o = !1),
                            this.commonService.setDeveloperModeSubscription(o)),
                            setTimeout(() => {
                              (this.route.navigate(["list"], {
                                queryParams: {
                                  key: this.navigationKey,
                                  collection: t.collection,
                                  developer: o,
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
                                ));
                            }, 100));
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
                          (console.log("trigger getViewMap", e),
                            (this.viewMapDataArray = l));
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
                        const r = (0, s.xV)(e.data);
                        for (let i of this.genericFields)
                          if (i._id == e.data._id) {
                            l = !0;
                            let t = Object.keys(r);
                            for (let o of t)
                              if (
                                "object" != typeof r[o] ||
                                Array.isArray(r[o])
                              )
                                i[o] = r[o];
                              else
                                for (let n of Object.keys(r[o]))
                                  i[o][n] = r[o][n];
                          }
                        if (this.fields)
                          for (let i of this.fields)
                            if (i._id == e.data._id) {
                              l = !1;
                              let t = Object.keys(r);
                              for (let o of t)
                                if (
                                  "object" != typeof r[o] ||
                                  Array.isArray(r[o])
                                )
                                  i[o] = r[o];
                                else
                                  for (let n of Object.keys(r[o]))
                                    i[o][n] = r[o][n];
                            }
                        if (l) {
                          (0, s.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const i = (0, s.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((c) => {
                            const a = (0, s.XK)(
                                c[1240].childs,
                                F.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              u = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            ((c[1240].layout.rows = Math.ceil(1.5 * u) + 3),
                              (this.genericContainerHeight =
                                1.5 * u * 16 + 48));
                          });
                          let o = Object.keys(this.genericGridsterPolicy.body),
                            n = 0;
                          for (let c of o)
                            if (
                              104 == this.genericGridsterPolicy.body[c].fType
                            ) {
                              let a =
                                this.genericGridsterPolicy.body[c]?.[1240]
                                  ?.layout?.rows;
                              n += a;
                            }
                          for (let c of o)
                            101 == this.genericGridsterPolicy.body[c].fType &&
                              (this.genericGridsterPolicy.body[
                                c
                              ][1240].layout.y = n);
                        } else {
                          (0, s.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const i = (0, s.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((o) => {
                            const n = (0, s.XK)(
                                o[1240].childs,
                                F.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              c = Math.max(n.maxHeight[0], n.maxHeight[1]);
                            o[1240].layout.rows = Math.ceil(1.5 * c) + 5;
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
                          (0, s.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const r = (0, s.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          r.forEach((n) => {
                            const c = (0, s.XK)(
                                n[1240].childs,
                                F.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              a = Math.max(c.maxHeight[0], c.maxHeight[1]);
                            ((n[1240].layout.rows = Math.ceil(1.5 * a) + 3),
                              (this.genericContainerHeight =
                                1.5 * a * 16 + 48));
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            o = 0;
                          for (let n of t)
                            if (
                              104 == this.genericGridsterPolicy.body[n].fType
                            ) {
                              let c =
                                this.genericGridsterPolicy.body[n]?.[1240]
                                  ?.layout?.rows;
                              o += c;
                            }
                          for (let n of t)
                            101 == this.genericGridsterPolicy.body[n].fType &&
                              (this.genericGridsterPolicy.body[
                                n
                              ][1240].layout.y = o);
                        } else {
                          (0, s.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const r = (0, s.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          r.forEach((t) => {
                            const o = (0, s.XK)(
                                t[1240].childs,
                                F.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              n = Math.max(o.maxHeight[0], o.maxHeight[1]);
                            t[1240].layout.rows = Math.ceil(1.5 * n) + 5;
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
                          (0, s.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const r = (0, s.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          r.forEach((n) => {
                            const c = (0, s.XK)(
                                n[1240].childs,
                                F.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              a = Math.max(c.maxHeight[0], c.maxHeight[1]);
                            ((n[1240].layout.rows = Math.ceil(1.5 * a) + 3),
                              (this.genericContainerHeight =
                                1.5 * a * 16 + 48));
                          });
                          let t = Object.keys(this.genericGridsterPolicy.body),
                            o = 0;
                          for (let n of t)
                            if (
                              104 == this.genericGridsterPolicy.body[n].fType
                            ) {
                              let c =
                                this.genericGridsterPolicy.body[n]?.[1240]
                                  ?.layout?.rows;
                              o += c;
                            }
                          for (let n of t)
                            101 == this.genericGridsterPolicy.body[n].fType &&
                              (this.genericGridsterPolicy.body[
                                n
                              ][1240].layout.y = o);
                        } else if (0 == l) {
                          (0, s.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const r = (0, s.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            i = this.commonService.getMagicMode();
                          r.forEach((t) => {
                            const o = (0, s.XK)(
                                t[1240].childs,
                                F.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              n = Math.max(o.maxHeight[0], o.maxHeight[1]);
                            t[1240].layout.rows = Math.ceil(1.5 * n) + 5;
                          });
                        } else {
                          (0, s.BD)(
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
                          ((0, s.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((o) => {
                            const n = (0, s.XK)(
                                o[1240].childs,
                                F.Fv,
                                "1240",
                                r,
                                this.commonService,
                              ),
                              c = Math.max(n.maxHeight[0], n.maxHeight[1]);
                            ((o[1240].layout.rows = Math.ceil(1.5 * c) + 3),
                              (this.genericContainerHeight =
                                1.5 * c * 16 + 48));
                          }),
                            (0, s.BD)(
                              this.gridsterPolicy.body,
                              this.fields,
                              this.fieldViews,
                              this.data,
                              0,
                              0,
                              0,
                              this.commonService,
                            ),
                            (0, s.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ).forEach((o) => {
                              const n = (0, s.XK)(
                                  o[1240].childs,
                                  F.Fv,
                                  "1240",
                                  r,
                                  this.commonService,
                                ),
                                c = Math.max(n.maxHeight[0], n.maxHeight[1]);
                              o[1240].layout.rows = Math.ceil(1.5 * c) + 5;
                            }));
                        }
                      }
                      if ("create" == e.type) {
                        let r,
                          l = e.data.viewMap;
                        if (l._id == this.entireCommonViewMap._id) {
                          if (
                            ((this.genericGridsterPolicy.body = structuredClone(
                              l.view.body,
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
                              l.view.body,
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
                          (0, s.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const i = (0, s.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((c) => {
                            const a = (0, s.XK)(
                                c[1240].childs,
                                F.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              u = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            ((c[1240].layout.rows = Math.ceil(1.5 * u) + 3),
                              (this.genericContainerHeight =
                                1.5 * u * 16 + 48));
                          });
                          let o = Object.keys(this.genericGridsterPolicy.body),
                            n = 0;
                          for (let c of o)
                            if (
                              104 == this.genericGridsterPolicy.body[c].fType
                            ) {
                              let a =
                                this.genericGridsterPolicy.body[c]?.[1240]
                                  ?.layout?.rows;
                              n += a;
                            }
                          for (let c of o)
                            101 == this.genericGridsterPolicy.body[c].fType &&
                              (this.genericGridsterPolicy.body[
                                c
                              ][1240].layout.y = n);
                        } else if (0 == r) {
                          (0, s.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const i = (0, s.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((o) => {
                            const n = (0, s.XK)(
                                o[1240].childs,
                                F.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              c = Math.max(n.maxHeight[0], n.maxHeight[1]);
                            o[1240].layout.rows = Math.ceil(1.5 * c) + 3;
                          });
                        } else {
                          (0, s.BD)(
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
                          (0, s.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((a) => {
                            const u = (0, s.XK)(
                                a[1240].childs,
                                F.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              d = Math.max(u.maxHeight[0], u.maxHeight[1]);
                            ((a[1240].layout.rows = Math.ceil(1.5 * d) + 3),
                              (this.genericContainerHeight =
                                1.5 * d * 16 + 48));
                          });
                          let o = Object.keys(this.genericGridsterPolicy.body),
                            n = 0;
                          for (let a of o)
                            if (
                              104 == this.genericGridsterPolicy.body[a].fType
                            ) {
                              let u =
                                this.genericGridsterPolicy.body[a]?.[1240]
                                  ?.layout?.rows;
                              n += u;
                            }
                          for (let a of o)
                            101 == this.genericGridsterPolicy.body[a].fType &&
                              (this.genericGridsterPolicy.body[
                                a
                              ][1240].layout.y = n);
                          ((0, s.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          ),
                            (0, s.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ).forEach((a) => {
                              const u = (0, s.XK)(
                                  a[1240].childs,
                                  F.Fv,
                                  "1240",
                                  i,
                                  this.commonService,
                                ),
                                d = Math.max(u.maxHeight[0], u.maxHeight[1]);
                              a[1240].layout.rows = Math.ceil(1.5 * d) + 5;
                            }));
                        }
                      }
                      if ("delete" == e.type) {
                        let r,
                          l = e.data.viewMap;
                        l._id == this.entireCommonViewMap._id
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              l.view.body,
                            ))
                          : (this.gridsterPolicy.body = structuredClone(
                              l.view.body,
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
                          (0, s.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const i = (0, s.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((c) => {
                            const a = (0, s.XK)(
                                c[1240].childs,
                                F.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              u = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            ((c[1240].layout.rows = Math.ceil(1.5 * u) + 3),
                              (this.genericContainerHeight =
                                1.5 * u * 16 + 48));
                          });
                          let o = Object.keys(this.genericGridsterPolicy.body),
                            n = 0;
                          for (let c of o)
                            if (
                              104 == this.genericGridsterPolicy.body[c].fType
                            ) {
                              let a =
                                this.genericGridsterPolicy.body[c]?.[1240]
                                  ?.layout?.rows;
                              n += a;
                            }
                          for (let c of o)
                            101 == this.genericGridsterPolicy.body[c].fType &&
                              (this.genericGridsterPolicy.body[
                                c
                              ][1240].layout.y = n);
                        } else if (0 == r) {
                          (0, s.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const i = (0, s.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            t = this.commonService.getMagicMode();
                          i.forEach((o) => {
                            const n = (0, s.XK)(
                                o[1240].childs,
                                F.Fv,
                                "1240",
                                t,
                                this.commonService,
                              ),
                              c = Math.max(n.maxHeight[0], n.maxHeight[1]);
                            o[1240].layout.rows = Math.ceil(1.5 * c) + 5;
                          });
                        } else {
                          (0, s.BD)(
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
                          (0, s.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((a) => {
                            const u = (0, s.XK)(
                                a[1240].childs,
                                F.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              d = Math.max(u.maxHeight[0], u.maxHeight[1]);
                            ((a[1240].layout.rows = Math.ceil(1.5 * d) + 3),
                              (this.genericContainerHeight =
                                1.5 * d * 16 + 48));
                          });
                          let o = Object.keys(this.genericGridsterPolicy.body),
                            n = 0;
                          for (let a of o)
                            if (
                              104 == this.genericGridsterPolicy.body[a].fType
                            ) {
                              let u =
                                this.genericGridsterPolicy.body[a]?.[1240]
                                  ?.layout?.rows;
                              n += u;
                            }
                          for (let a of o)
                            101 == this.genericGridsterPolicy.body[a].fType &&
                              (this.genericGridsterPolicy.body[
                                a
                              ][1240].layout.y = n);
                          ((0, s.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          ),
                            (0, s.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ).forEach((a) => {
                              const u = (0, s.XK)(
                                  a[1240].childs,
                                  F.Fv,
                                  "1240",
                                  i,
                                  this.commonService,
                                ),
                                d = Math.max(u.maxHeight[0], u.maxHeight[1]);
                              a[1240].layout.rows = Math.ceil(1.5 * d) + 5;
                            }));
                        }
                      }
                    })),
                  (this.magicListener = this.commonService
                    .getMagicModeToggle()
                    .subscribe((e) => {
                      "boolean" == typeof e.isMagicEnabled &&
                        (this.isMagicModeEnabled = e.isMagicEnabled);
                    })));
              }
              ngOnDestroy() {
                (this.commonService.setResourceID(""),
                  this.commonService.setWidgetInformation({}),
                  this.commonService.resetWidgetOptions(),
                  this.commonService.setOtherViewMaps({}),
                  this.commonService.setWidgetOptions({}, "readResource"),
                  this.commonService.setViewInformation([], [], {}, !1),
                  this.commonService.setViewInformation([], [], {}, !0));
                for (let l in this.widgetsViewMapPerCardInCommon)
                  this.widgetsViewMapPerCardInCommon[l] = void 0;
                console.log(
                  "this is the collection in detail view while destroying the component",
                  this.collection,
                  this.collectionId,
                );
                const e = Object.values(
                  this.commonService.getNavbarFieldsData(),
                ).find((l) => l._id === this.collectionId);
                (this.socketConnected &&
                  e?.realTimeUpdate &&
                  this.socketService.leaveRoom(
                    this.collection + "_" + this.resourceId,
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
                  clearTimeout(this.timeOutId),
                  this.commonService.resetTabIndexes());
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
              constructor(e, l, r, i, t, o, n) {
                var c = this;
                ((this.backendService = e),
                  (this.commonService = l),
                  (this.route = r),
                  (this.activatedRoute = i),
                  (this.snackBar = t),
                  (this.dialog = o),
                  (this.socketService = n),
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
                        d = a.querySelector(".grid-stack-content");
                      return "components" == u && "1" == (d ? d.id : "");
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
                        d = a.querySelector(".grid-stack-content");
                      return "components" == u && "1" == (d ? d.id : "");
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
                    var a = (function R(M) {
                      return function () {
                        var E = this,
                          e = arguments;
                        return new Promise(function (l, r) {
                          var i = M.apply(E, e);
                          function t(n) {
                            D(i, l, r, t, o, "next", n);
                          }
                          function o(n) {
                            D(i, l, r, t, o, "throw", n);
                          }
                          t(void 0);
                        });
                      };
                    })(function* (u) {
                      let d;
                      const h = c.commonService.getGlobalFormValue(),
                        m = h.oldValue.commonForm1.name,
                        p = h.newValue.commonForm1.subtestnametwo
                          ? h.newValue.commonForm1.subtestnametwo
                          : h.oldValue.commonForm1.subtestnametwo;
                      (console.log("runTest for:", m, p, h),
                        c.snackBar.openFromComponent(k.B, {
                          duration: 3e4,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Loading...",
                            message: `${m}: ${p}`,
                          },
                        }));
                      try {
                        const f = yield fetch(
                          window.location.protocol +
                            "//" +
                            window.location.hostname +
                            "/api/runPlaywrightTests",
                          {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              testName: m,
                              subTestName: p,
                            }),
                          },
                        );
                        if (f.ok) {
                          const v = yield f.json();
                          ((c.reportHtml = v.report),
                            (d = v.result),
                            console.log(
                              "Test started successfully",
                              f,
                              c.reportHtml,
                            ),
                            c.snackBar.openFromComponent(k.B, {
                              duration: 5e3,
                              horizontalPosition: "start",
                              verticalPosition: "bottom",
                              data: {
                                isSuccess: d.includes("passed"),
                                isError: d.includes("failed"),
                                title: `${d}`,
                                message:
                                  p && p.length > 0 && "none" != p
                                    ? `${m}: ${p}`
                                    : `${m}`,
                              },
                            }));
                        } else {
                          const v = yield f.json();
                          (console.error("Error:", v),
                            alert("Test failed: " + v.details || 0));
                        }
                      } catch (f) {
                        console.error("Request failed:", f);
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
                          a,
                        ),
                        (0, s.E0)(
                          a,
                          this.genericGridsterPolicy,
                          this.commonService,
                          !0,
                        ));
                    })));
              }
              sendCommand(e) {
                const l = { _id: this.resourceId };
                ((l[e.key + ""] = 1),
                  e.fType == F.Pf.STRING && (l[e.key + ""] = "1"));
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
                      ((0, s.wI)(t.data),
                        this.snackBar.openFromComponent(k.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Command Sent Successfully",
                          },
                        }));
                    },
                    (t) => {
                      this.snackBar.openFromComponent(
                        k.B,
                        (0, s.Wq)([], t.error.message),
                      );
                    },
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
                          ((0, s.wI)(i.data),
                            this.snackBar.openFromComponent(
                              k.B,
                              (0, s.Wq)(i.data, i.message),
                            ));
                        },
                        (i) => {
                          this.snackBar.openFromComponent(
                            k.B,
                            (0, s.Wq)([], i.error.message),
                          );
                        },
                      )
                  : this.snackBar.openFromComponent(
                      k.B,
                      (0, s.Wq)([], "Cannot test a rule before creation"),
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
                (console.log("Export has been called ", l),
                  this.commonService.getGlobalFormValue());
                let i = this.accumulateProperties(l.newValue);
                console.log("export new data", structuredClone(i));
                let t = i;
                ((0, s.t1)(this.genericGridsterPolicy.body, t),
                  (0, s.t1)(this.gridsterPolicy.body, t));
                const o = this.commonService.getUserCredentials();
                ((t._id = this.resourceId),
                  console.log("Export has been called ", t));
                let n = {
                  orgs_id: o.orgId,
                  users_id: o.userId,
                  roles_id: o.roleId,
                  reporttypes_id: this.viewMapType,
                  data: t,
                  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                };
                (console.log("$reportData ", n, t, this.genericGridsterPolicy),
                  (this.snackBarRef = this.snackBar.openFromComponent(k.B, {
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "Exporting Report..." },
                  })),
                  this.backendService.export(n).subscribe(
                    (c) => {
                      console.log("success", c);
                      const a = c.headers.get("Content-Disposition");
                      let u = "default_name.xlsx";
                      if (a) {
                        const m = a.match(/filename="?([^"]+)"?/);
                        (console.log("$contentDisposition ", a, m),
                          m && m[1] && (u = m[1]));
                      }
                      this.snackBarRef && this.snackBarRef.dismiss();
                      const d = window.URL.createObjectURL(c.body),
                        h = document.createElement("a");
                      ((h.href = d),
                        (h.download = u),
                        h.click(),
                        window.URL.revokeObjectURL(d),
                        this.snackBar.openFromComponent(k.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Data Exported Successfully",
                          },
                        }));
                    },
                    (c) => {
                      (console.log("error", c),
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
                        )));
                    },
                  ));
              }
              extractErrorMessage(e) {
                const l = new FileReader();
                ((l.onload = () => {
                  try {
                    const r = JSON.parse(l.result);
                    (console.error("Error message:", r.message),
                      this.snackBar.openFromComponent(k.B, {
                        duration: 5e3,
                        horizontalPosition: "start",
                        verticalPosition: "bottom",
                        data: {
                          isError: !0,
                          title: "Something went wrong",
                          message: r.message || "Error",
                        },
                      }));
                  } catch (r) {
                    console.error("Error parsing the error response:", r);
                  }
                }),
                  (l.onerror = () => {
                    console.error("Error reading the Blob error response");
                  }),
                  l.readAsText(e));
              }
              updateAsset(e) {
                const l = this.commonService.getGlobalFormValue(),
                  r = (0, s.zx)(l.oldValue, l.newValue),
                  c =
                    (Object.keys(r),
                    (0, s.cg)(l.oldValue, l.newValue),
                    this.commonService
                      .getNavbarFieldsData()
                      .find((u) => u.key == this.collection)
                      ?.name?.slice(0, -1));
                this.dialog
                  .open(x.v, {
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
                          valRepresentation: 69,
                        },
                      },
                    },
                  })
                  .afterClosed()
                  .subscribe((u) => {
                    if (!(0, s.p)(u)) {
                      const d = this.commonService.getUserCredentials();
                      let h = {
                        orgs_id: d.orgId,
                        users_id: d.userId,
                        roles_id: d.roleId,
                        source: this.collection,
                        resource_id: this.resourceId,
                      };
                      (console.log("calling import Api"),
                        (this.isBodyLoading = !0),
                        (this.bodyContainer.nativeElement.style.display =
                          "none"),
                        this.backendService.importResourceType(h).subscribe(
                          (m) => {
                            (console.log("$Asset successfully Updated ", m),
                              (this.isBodyLoading = !1),
                              (this.bodyContainer.nativeElement.style.opacity =
                                "0"),
                              (this.bodyContainer.nativeElement.style.display =
                                "block"),
                              setTimeout(() => {
                                ((this.bodyContainer.nativeElement.style.transition =
                                  "opacity 0.3s ease-in-out"),
                                  (this.bodyContainer.nativeElement.style.opacity =
                                    "1"));
                              }, 10),
                              208 != m.status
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
                                  }));
                          },
                          (m) => {
                            (this.setBodyLoaderFalse(),
                              console.log("$Asset update error", m),
                              this.snackBar.openFromComponent(
                                k.B,
                                (0, s.Wq)(
                                  [],
                                  m.error?.message || "An Error occurred ",
                                ),
                              ));
                          },
                        ));
                    }
                  });
              }
              publishAsset(e) {
                const l = this.commonService.getGlobalFormValue(),
                  r = (0, s.zx)(l.oldValue, l.newValue),
                  i = Object.keys(r),
                  t = (0, s.cg)(l.oldValue, l.newValue);
                (this.commonService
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
                          (0, s.p)(u) || this.callExportApi(t);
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
                          (0, s.p)(u) || this.callExportApi(t);
                        }));
              }
              callExportApi(e) {
                console.log("$CALLEXPORT API ", e);
                const l = this.commonService.getUserCredentials(),
                  t = this.commonService
                    .getNavbarFieldsData()
                    .find((n) => n.key == this.collection)
                    ?.name?.slice(0, -1);
                let o = {
                  orgs_id: l.orgId,
                  users_id: l.userId,
                  roles_id: l.roleId,
                  source: this.collection,
                  resource_id: this.resourceId,
                };
                ((this.bodyContainer.nativeElement.style.display = "none"),
                  (this.isBodyLoading = !0),
                  this.backendService.publishAsset(o).subscribe(
                    (n) => {
                      (console.log("$Asset successfully published ", n),
                        (this.bodyContainer.nativeElement.style.opacity = "0"),
                        (this.bodyContainer.nativeElement.style.display =
                          "block"),
                        setTimeout(() => {
                          ((this.bodyContainer.nativeElement.style.transition =
                            "opacity 0.3s ease-in-out"),
                            (this.bodyContainer.nativeElement.style.opacity =
                              "1"));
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
                        }));
                      const c = this.activatedRoute.snapshot.queryParams;
                      let a = this.commonService.getDeveloperMode();
                      this.route.navigate(["/list"], {
                        queryParams: {
                          collection: c.collection,
                          collectionId: c.collectionId,
                          tabId: c.tabId,
                          developer: a,
                        },
                      });
                    },
                    (n) => {
                      (console.log("$Asset published error", n),
                        this.setBodyLoaderFalse(),
                        this.snackBar.openFromComponent(
                          k.B,
                          (0, s.Wq)(
                            [],
                            n.error?.message || "An Error occurred ",
                          ),
                        ));
                    },
                  ));
              }
              navigateToDeviceDetailPage(e) {
                let l = this.commonService.getDeveloperMode(),
                  r = this.commonService.getDeveloperAccess();
                1 == l &&
                  0 == r &&
                  ((l = !1),
                  this.commonService.setDeveloperModeSubscription(l));
                const t = this.commonService.getNavbarFields().devices;
                let o = `detail?collection=devices&magic=true&tabId=${t}&collectionId=${t}&developer=${l}&typeId=${this.resourceId}`;
                (this.commonService.setDbConfig({ collectionType: !0 }),
                  this.commonService.setMagicModeToggle({ isMagicEnabled: !0 }),
                  this.route
                    .navigateByUrl("/loader", { skipLocationChange: !1 })
                    .then(() => {
                      this.route.navigateByUrl(o);
                    }));
              }
              getViewMap(e, l, r, i) {
                const t = this.commonService.getUserCredentials();
                let o = {
                  orgs_id: t.orgId,
                  users_id: t.userId,
                  roles_id: t.roleId,
                  source: this.collectionId,
                  viewType: 2,
                };
                ((null == r ||
                  ("workflows" == this.collection &&
                    "addRecord" != this.resourceId)) &&
                  (o.resourceId =
                    "workflows" == this.collection &&
                    "addRecord" != this.resourceId
                      ? null != this.resourceId
                        ? this.resourceId
                        : e
                      : this.resourceId),
                  null != e &&
                    e.length > 0 &&
                    "workflows" != this.collection &&
                    (o.type = e),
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
                  this.backendService.getViewMap(o).subscribe(
                    (n) => {
                      ((this.getViewMapResult = n),
                        (this.isapiLoaded = !0),
                        this.processViewMapResponse(n, i, l),
                        (this.noViewMapFound = !1));
                    },
                    (n) => {
                      (console.log("errorINDETAILVIEW", n),
                        (this.isLoading = !1),
                        this.setBodyLoaderFalse(),
                        (this.noViewMapFound = !0),
                        (0, s.Vz)(n, this.route, this.snackBar));
                    },
                  ));
              }
              processViewMapResponse(e, l, r, i) {
                let t;
                ((this.isLoading = !1),
                  null == this.viewMapTypes &&
                    (this.viewMapTypes.push([]), this.viewMapTypes.push([])));
                let o = 0,
                  n = {},
                  c = !1;
                if (
                  (e.result.viewmaps.forEach((a) => {
                    2 == a.viewType && (o += 1);
                  }),
                  (this.noViewMapFound =
                    !this.isMagicModeEnabled &&
                    "workflows" != this.collection &&
                    1 == o &&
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
                          (n = a),
                          (c = !0),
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
                    ((0, s.aH)(this.widgetViewMaps, t.view.body, w),
                      (0, s.aH)(this.widgetViewMaps, t.view.header, w),
                      w.forEach((y) => {
                        let I = this.widgetViewMaps.find((V) => V._id == y);
                        this.widgetViewMapsInType.push(structuredClone(I));
                      }),
                      this.widgetViewMapsInType.forEach((y) => {
                        if (void 0 !== m) {
                          const [I, V, C, G, fe] = (0, s.BT)(
                            y.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          g.push(...V);
                        }
                        ((v = { ...v, ...a }), (this.canvasKeysInType = m));
                      }));
                  }
                  (this.commonService.setCompleteViewMap(t),
                    (this.viewMap = structuredClone(t.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    ));
                  const [a, u, d, h, m, p] = (0, s.BT)(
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
                  let f = "",
                    v = a,
                    g = u || [];
                  (this.otherViewMaps.length > 0 &&
                    ((0, s.YW)(
                      t.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(f, v, g, r, i, p));
                }
                c && this.getGenericViewMap(n, i);
              }
              getGenericViewMap(e, l) {
                this.commonService.getUserCredentials();
                let t = e;
                if (null != t) {
                  if (this.widgetViewMaps.length > 0) {
                    let f = [];
                    ((0, s.aH)(this.widgetViewMaps, t.view.body, f),
                      (0, s.aH)(this.widgetViewMaps, t.view.header, f),
                      f.forEach((v) => {
                        let g = this.widgetViewMaps.find((w) => w._id == v);
                        g &&
                          this.widgetViewMapsInCommon.push(structuredClone(g));
                      }),
                      this.widgetViewMapsInCommon.forEach((v) => {
                        if (((this.getFieldViewIds = []), void 0 !== u)) {
                          const [g, w, y, I, V] = (0, s.BT)(
                            v.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          p.push(...w);
                        }
                        ((m = { ...m, ...o }), (this.canvasKeysInCommon = u));
                      }));
                  }
                  ((this.genericViewMapId = t._id),
                    this.commonService.setCompleteViewMap(t),
                    (this.genericViewMap = structuredClone(t.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    ));
                  const [o, n, c, a, u, d] = (0, s.BT)(
                    this.genericViewMap,
                    {},
                    [],
                    [],
                    [],
                    {},
                    [],
                    {},
                  );
                  let h = "",
                    m = o,
                    p = n || [];
                  (this.otherViewMaps.length > 0 &&
                    ((0, s.YW)(
                      t.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(h, m, p, !0, l, d));
                }
              }
              getViewData(e, l, r, i, t, o) {
                let n = (0, s.ZN)(l, "", [], e, "", "", "");
                const c = this.commonService.getUserCredentials(),
                  a = (0, s.p)(t?.readSource) ? 0 : t?.readSource;
                if (Object.keys(n).length > 1) {
                  n = this.resourceId
                    ? { ...n, query: `_id eq '${this.resourceId}' ` }
                    : { ...n, query: "_id eq 'readResource' " };
                  let u = {
                      orgs_id: c.orgId,
                      users_id: c.userId,
                      roles_id: c.roleId,
                      fields: n,
                      fieldViews: r.filter((h) => null != h && "" != h),
                      conditionSource: `getSource eq ${i && null != this.commonReadSource ? this.commonReadSource : null != this.typeReadSource ? this.typeReadSource : a}`,
                      collection: this.collection,
                    },
                    d = this.commonService
                      .getNavbarFieldsData()
                      .find((h) => h._id == this.collectionId);
                  (console.log(
                    "This is the read api payload here ",
                    this.collectionType,
                    "" != this.viewMapType,
                    this.resourceId,
                    this.collection,
                    d,
                    this.commonService.getNavbarFieldsData(),
                  ),
                    d &&
                      1 == d.dbConfig?.collectionType &&
                      "" != this.viewMapType &&
                      ("addResource" == this.resourceId ||
                        "addRecord" == this.resourceId ||
                        null == this.resourceId) &&
                      (u = { ...u, typeId: this.viewMapType }),
                    this.backendService.readv4(u).subscribe(
                      (h) => {
                        if (
                          ((this.isLoading = !1),
                          console.log(
                            "This is the result of read api from detail",
                            h,
                          ),
                          null != h.result.data?.inpr &&
                            this.commonService.setDbInprStatus(
                              h.result.data.inpr,
                            ),
                          "addResource" === this.resourceId)
                        ) {
                          const m =
                            this.commonService.getselectElementForAddResource();
                          (null != m &&
                            null ==
                              h.result.data[
                                `${this.collection.slice(0, -1)}types_id`
                              ] &&
                            (h.result.data[
                              `${this.collection.slice(0, -1)}types_id`
                            ] = m),
                            null != m &&
                              null == h.result.data.uniquecode &&
                              (h.result.data.uniquecode = m.uniquecode));
                        }
                        if (
                          (i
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
                          i
                            ? (this.genericGridsterPolicy.header =
                                structuredClone(this.genericViewMap.header))
                            : (this.gridsterPolicy.header = structuredClone(
                                this.viewMap.header,
                              )),
                          i
                            ? (this.genericGridsterPolicy.body =
                                structuredClone(this.genericViewMap.body))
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
                            const m = this.commonService.getNavbarPolicy().body;
                            (0, s.ln)(m, this.navigationKey);
                          }
                          (this.makeGenericPolicy(),
                            this.commonService.emitGenericGridster(
                              this.genericGridsterPolicy,
                            ),
                            this.viewMapType ||
                              (this.commonService.emitGridster(
                                this.genericGridsterPolicy,
                              ),
                              this.commonService.setMagicModeLoaderListener(
                                !1,
                              )));
                        } else
                          (null != this.data &&
                            "UT_LINE9007" == h.result?.data?.uniquecode &&
                            ((this.data.mOp1 = -1),
                            (this.data.mOp2 = -1),
                            (this.data.mOp3 = -1),
                            (this.data.mOp4 = -1),
                            (this.data.mOp5 = -1),
                            (this.data.mOp6 = -1)),
                            this.makePolicy(),
                            this.commonService.emitGridster(
                              this.gridsterPolicy,
                            ),
                            this.commonService.setMagicModeLoaderListener(!1));
                        if (
                          (this.isMagicModeEnabled ||
                            (0, s.fV)(this.commonService),
                          i)
                        ) {
                          if (
                            ((this.widgetFieldsInCommon =
                              h.result.fields.filter((f) => 109 == f.fType)),
                            (this.widgetCardFieldsInCommon =
                              h.result.fields.filter((f) => 15 == f.fType)),
                            void 0 !== this.canvasKeysInCommon &&
                              this.canvasKeysInCommon.length > 0)
                          ) {
                            let f = this.getCanvasChilds(
                              this.genericGridsterPolicy.body,
                              this.canvasKeysInCommon[0],
                            );
                            (this.canvasKeysInCommon.forEach((g) => {
                              ((this.widgetDataPerCanvasKeyInCommon[g] = {}),
                                (this.widgetDataPerCanvasKeyInCommon[g] =
                                  h.result.data[g]));
                            }),
                              Object.keys(f || {}).forEach((g) => {
                                Object.keys(
                                  this.widgetViewMapsInCommon,
                                ).forEach((y) => {
                                  this.widgetViewMapsInCommon[y]._id ==
                                    f[g].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[g] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[y],
                                      ));
                                });
                              }));
                          }
                          let m = Object.keys(
                              this.widgetsViewMapPerCardInCommon,
                            ),
                            p = [];
                          (h.result.fields.forEach((f) => {
                            "widgets" == f.dbConfig.source && p.push(f);
                          }),
                            m.forEach((f, v) => {
                              let w = this.widgetCardFieldsInCommon.filter(
                                  (V) => V._id == f,
                                )[0].value,
                                y = this.widgetsViewMapPerCardInCommon[f],
                                I = h.result.data[
                                  this.canvasKeysInCommon[0]
                                ].filter((V) => V._id == w)[0];
                              ((this.widgetDataPerIdInCommon[f] = I),
                                (0, s.BD)(
                                  y.view.header,
                                  structuredClone(p),
                                  h.result.fieldView,
                                  structuredClone(I),
                                ));
                            }),
                            this.commonService.setWidgetData(
                              this.widgetDataPerIdInCommon,
                            ));
                        } else {
                          if (
                            ((this.widgetFieldsInType = h.result.fields.filter(
                              (f) => 109 == f.fType,
                            )),
                            (this.widgetCardFieldsInType =
                              h.result.fields.filter((f) => 15 == f.fType)),
                            console.log(
                              "Canvas Keys in type ",
                              this.canvasKeysInType,
                            ),
                            this.canvasKeysInType &&
                              this.canvasKeysInType.length > 0)
                          ) {
                            let f = {};
                            for (let g of this.canvasKeysInType) {
                              let w = this.getCanvasChilds(
                                this.gridsterPolicy.body,
                                g,
                              );
                              f = { ...f, ...w };
                            }
                            (Object.keys(f || {}).forEach((g) => {
                              Object.keys(this.widgetViewMapsInType).forEach(
                                (y) => {
                                  this.widgetViewMapsInType[y]._id ==
                                    f[g].viewMapId &&
                                    (this.widgetsViewMapPerCardInType[g] =
                                      structuredClone(
                                        this.widgetViewMapsInType[y],
                                      ));
                                },
                              );
                            }),
                              this.canvasKeysInType.forEach((g) => {
                                ((this.widgetDataPerCanvasKeyInType[g] = {}),
                                  (this.widgetDataPerCanvasKeyInType[g] =
                                    h.result.data[g]));
                              }));
                          }
                          let m = Object.keys(this.widgetsViewMapPerCardInType),
                            p = [];
                          (h.result.fields.forEach((f) => {
                            "widgets" == f.dbConfig.source && p.push(f);
                          }),
                            m.forEach((f, v) => {
                              let w = this.widgetCardFieldsInType.filter(
                                (V) => V._id == f,
                              )[0].value;
                              Array.isArray(w) && (w = w[0]);
                              let y = this.widgetsViewMapPerCardInType[f],
                                I = {};
                              (this.canvasKeysInType.forEach((V) => {
                                h.result.data[V].forEach((G) => {
                                  G._id == w && (I = structuredClone(G));
                                });
                              }),
                                (this.widgetDataPerIdInType[f] =
                                  structuredClone(I)),
                                (0, s.BD)(
                                  y.view.header,
                                  structuredClone(p),
                                  structuredClone(h.result.fieldView),
                                  structuredClone(I),
                                ));
                            }),
                            this.commonService.setWidgetData(
                              this.widgetDataPerIdInType,
                            ),
                            this.widgetReadInType(h.result.data));
                        }
                        (i
                          ? this.restoreLayoutOfGenericPolicy()
                          : this.restoreLayoutOfTypePolicy(),
                          o &&
                            Object.keys(o).length > 0 &&
                            this.fetchTabData(o, h.result.fieldView),
                          this.genericGridsterPolicy &&
                            ((this.foundValueTypeField = (0, s.ln)(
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
                            )));
                      },
                      (h) => {
                        (console.log("!! error from read"),
                          this.commonService.setMagicModeLoaderListener(!1),
                          (this.isLoading = !1),
                          this.setBodyLoaderFalse());
                      },
                    ));
                } else
                  ((this.isLoading = !1),
                    i
                      ? ((this.genericGridsterPolicy.header = {}),
                        (this.genericGridsterPolicy.body = {}))
                      : ((this.gridsterPolicy.header = {}),
                        (this.gridsterPolicy.body = {})));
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
                  let o = e[t],
                    n = "",
                    c = 1 / 0;
                  for (let u of o)
                    null != i[u] &&
                      i[u].x < c &&
                      ((n = i[u].field_id), (c = i[u].x));
                  let a = {
                    tabKey: n,
                    viewMapId: "00000058",
                    tabContainerId: t,
                  };
                  if (a.tabKey && a.viewMapId && a.tabContainerId) {
                    let u = {},
                      d = !1;
                    this.entireTypeViewMap &&
                    this.entireTypeViewMap._id == a.viewMapId
                      ? (u = structuredClone(this.entireTypeViewMap))
                      : this.entireCommonViewMap &&
                        this.entireCommonViewMap._id == a.viewMapId &&
                        ((d = !0),
                        (u = structuredClone(this.entireCommonViewMap)));
                    let h = u.view?.body[a.tabContainerId]?.childs;
                    if (h) {
                      let m = h[a.tabKey].childs;
                      if ((console.log("This is the viewMap", m), m)) {
                        let p = {},
                          f = [];
                        ((0, s.t0)(m, p, f, "", [], []),
                          this.getTabData("", p, f, a, d),
                          console.log("These are the keys", p, f, m));
                      }
                    }
                  }
                }
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((l) => {
                  let r = this.widgetsViewMapPerCardInType[l._id];
                  const [i, t, o, n, c] = (0, s.BT)(r.view, {}, []);
                  let a = Object.keys(i);
                  this.widgetFieldsInType.forEach((u) => {
                    if (a.includes(u.key)) {
                      let d = l.value;
                      Array.isArray(d) && (d = d[0]);
                      let h = [];
                      this.canvasKeysInType.forEach((w) => {
                        e[w].forEach((I) => {
                          I._id == d && (h = I);
                        });
                      });
                      let m = h;
                      const p = this.commonService.getUserCredentials(),
                        f = {
                          orgs_id: p.orgId,
                          users_id: p.userId,
                          roles_id: p.roleId,
                          resourceId: m?._id,
                          fields: {},
                        };
                      f.fields[u.key] = 1;
                      let v = `[${m?.parameters?.map((w) => `'${w}'`).join(",")}]`,
                        g = `[${m?.resourceId.map((w) => `'${w}'`).join(",")}]`;
                      ((f.fields.query = `parameters in ${v} and timeRange eq ${m?.timeRange} and resourceId in ${g} and source eq '${m?.source}' and mathOperation eq '${m?.mathOperation}'`),
                        this.backendService.readWidget(f).subscribe((w) => {
                          let y = m.options;
                          ((y.series.data = w.body.result.data[u.key]),
                            (0, s.DG)(r.view.body, u.key, y),
                            this.commonService.setWidgetDataListener(l._id));
                        }));
                    }
                  });
                });
              }
              widgetReadInCommon(e) {
                this.widgetCardFieldsInCommon.forEach((l) => {
                  let r = this.widgetsViewMapPerCardInCommon[l._id];
                  console.log("widgetCardViewMap ", r);
                  const [i, t, o, n, c] = (0, s.BT)(r?.view, {}, []);
                  let a = Object.keys(i);
                  this.widgetFieldsInCommon.forEach((u) => {
                    if (a.includes(u.key)) {
                      console.log("This is the viewMap");
                      let d = l.value,
                        h = [];
                      this.canvasKeysInCommon.forEach((w) => {
                        h = e[w].filter((y) => y._id == d);
                      });
                      let m = h[0];
                      const p = this.commonService.getUserCredentials(),
                        f = {
                          orgs_id: p.orgId,
                          users_id: p.userId,
                          roles_id: p.roleId,
                          resourceId: m?._id,
                          fields: {},
                        };
                      f.fields[u.key] = 1;
                      let v = `[${m?.parameters?.map((w) => `'${w}'`).join(",")}]`,
                        g = `[${m?.resourceId.map((w) => `'${w}'`).join(",")}]`;
                      ((f.fields.query = `parameters in ${v} and timeRange eq ${m?.timeRange} and resourceId in ${g} and source eq '${m?.source}' and mathOperation eq '${m?.mathOperation}'`),
                        this.backendService.readWidget(f).subscribe((w) => {
                          let y = m.options;
                          ((y.series.data = w.body.result.data[u.key]),
                            (0, s.DG)(r.view.body, u.key, y),
                            this.commonService.setWidgetDataListener(l._id));
                        }));
                    }
                  });
                });
              }
              getCanvasChilds(e, l) {
                if (void 0 !== e)
                  for (let r in e) {
                    if (
                      e[r].key == l &&
                      !(0, s.p)(e[r].childs) &&
                      void 0 !== e[r].childs
                    )
                      return e[r].childs;
                    if (!(0, s.p)(e[r].childs) && void 0 !== e[r].childs) {
                      let i = this.getCanvasChilds(e[r].childs, l);
                      if (i) return i;
                    }
                  }
              }
              makePolicy() {
                ((this.gridsterPolicy.header = structuredClone(
                  this.viewMap.header,
                )),
                  (0, s.BD)(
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
                    (0, s.BD)(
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
                    ));
              }
              returnChilds(e) {
                return Object.keys(e || {});
              }
              restoreLayoutOfGenericPolicy() {
                const e = (0, s.qp)(
                    this.genericGridsterPolicy.body,
                    "1240",
                    26,
                    [],
                  ),
                  l = this.isMagicModeEnabled;
                e.forEach((r) => {
                  const i = (0, s.XK)(
                      r[1240].childs,
                      F.Fv,
                      "1240",
                      l,
                      this.commonService,
                    ),
                    t = Math.max(i.maxHeight[0], i.maxHeight[1]);
                  ((r[1240].layout.rows = Math.ceil(1.5 * t) + 3),
                    (this.genericContainerHeight = 1.5 * t * 16 + 48));
                });
              }
              restoreLayoutOfTypePolicy() {
                if (this.gridsterPolicy.body) {
                  const e = (0, s.qp)(this.gridsterPolicy.body, "1240", 26, []),
                    l = this.isMagicModeEnabled;
                  e.forEach((r) => {
                    const i = (0, s.XK)(
                        r[1240].childs,
                        F.Fv,
                        "1240",
                        l,
                        this.commonService,
                      ),
                      t = Math.max(i.maxHeight[0], i.maxHeight[1]);
                    r[1240].layout.rows = Math.ceil(1.5 * t) + 5;
                  });
                }
              }
              makeGenericPolicy() {
                ((this.genericGridsterPolicy.header = structuredClone(
                  this.genericViewMap.header,
                )),
                  (0, s.pV)(
                    this.genericGridsterPolicy.header,
                    structuredClone(W.WJ),
                    this.genericdata,
                    0,
                    0,
                    0,
                    {
                      name: this.collection,
                      id: this.collectionId,
                      resourceId: this.resourceId,
                    },
                    this.genericGridsterPolicy.body,
                    2,
                    this.commonService,
                  ),
                  Object.keys(this.genericGridsterPolicy.header).forEach(
                    (e) => {
                      if (
                        this.genericGridsterPolicy.header[e] &&
                        "name" === this.genericGridsterPolicy.header[e].key
                      ) {
                        if ("addRecord" === this.resourceId)
                          ((this.genericGridsterPolicy.header[e].fValue =
                            "Add Record"),
                            (this.genericGridsterPolicy.header[e][1240].fValue =
                              "Add Record"));
                        else if ("addResource" === this.resourceId) {
                          const l =
                            this.commonService.getselectElementForAddResource();
                          (this.genericGridsterPolicy.header[e] &&
                            (this.genericGridsterPolicy.header[e].fValue =
                              `Add ${l?.name}`),
                            this.genericGridsterPolicy.header[e][1240] &&
                              (this.genericGridsterPolicy.header[
                                e
                              ][1240].fValue = `Add ${l?.name}`));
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
                  console.log(
                    "Detail component.ts nameField ",
                    this.nameField,
                    this.nameField?.fValue,
                  ),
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
                  console.log(
                    "makingPolicy",
                    this.genericGridsterPolicy,
                    structuredClone(this.genericdata),
                    this.genericFields,
                  ),
                  (this.genericGridsterPolicy.body = structuredClone(
                    this.genericViewMap.body,
                  )),
                  (0, s.BD)(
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
                  ));
              }
              addRecord(e) {
                if (
                  "addRecord" == this.resourceId ||
                  "addResource" == this.resourceId
                ) {
                  let r = this.commonService.getGlobalFormValue();
                  console.log("ADD RECORD", structuredClone(r));
                  const i = (0, s.zx)(r.oldValue, r.newValue, !1);
                  let t = Object.keys(i),
                    o = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      t,
                    );
                  t.length > 0 &&
                    (o = o.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, t),
                    ));
                  let n = F.an;
                  const c = Object.keys(i);
                  for (let a of c) {
                    const u = o.find((d) => d[a]);
                    if (
                      u &&
                      ((n = (0, s.dl)(u[a], i, a, this.snackBar)), n === F.an)
                    )
                      return;
                  }
                  if (n === F.MR) {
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
                    (Object.keys(i).length > 0 &&
                      ((this.isBodyLoading = !0),
                      this.bodyContainer &&
                        ((this.gridInits = 0),
                        (this.bodyContainer.nativeElement.style.display =
                          "none")),
                      null == this.timeOutId && this.loaderFallBackCondition(),
                      this.backendService.write(u).subscribe(
                        (d) => {
                          let h = (0, s.wI)(d.data);
                          if (h.success) {
                            let m = !1;
                            if (
                              (d.data.forEach((p) => {
                                F.UP.includes(p.status) ||
                                  ((m = !0),
                                  this.snackBar.openFromComponent(
                                    k.B,
                                    (0, s.Wq)([], p.message, "write"),
                                  ));
                              }),
                              !m)
                            ) {
                              this.commonService.resetGlobalFormValue();
                              const p =
                                this.activatedRoute.snapshot.queryParams;
                              let f = this.commonService.getDeveloperMode(),
                                v = this.commonService.getDeveloperAccess();
                              (1 == f &&
                                0 == v &&
                                ((f = !1),
                                this.commonService.setDeveloperModeSubscription(
                                  f,
                                )),
                                this.snackBar.openFromComponent(
                                  k.B,
                                  (0, s.Wq)(d.data, d.message),
                                ),
                                this.route.navigate(["/list"], {
                                  queryParams: {
                                    collection: p.collection,
                                    collectionId: p.collectionId,
                                    tabId: p.tabId,
                                    developer: f,
                                  },
                                }));
                            }
                          } else
                            ((this.isBodyLoading = !1),
                              this.bodyContainer &&
                                ((this.bodyContainer.nativeElement.style.opacity =
                                  "0"),
                                (this.bodyContainer.nativeElement.style.display =
                                  "block"),
                                setTimeout(() => {
                                  ((this.bodyContainer.nativeElement.style.transition =
                                    "opacity 0.3s ease-in-out"),
                                    (this.bodyContainer.nativeElement.style.opacity =
                                      "1"));
                                }, 10)),
                              this.snackBar.openFromComponent(
                                k.B,
                                (0, s.Wq)(
                                  [],
                                  d.data[h.failedIndex || 0].message,
                                  "write",
                                ),
                              ));
                        },
                        (d) => {
                          (this.setBodyLoaderFalse(),
                            this.snackBar.openFromComponent(
                              k.B,
                              (0, s.Wq)([], d.error.message),
                            ));
                        },
                      )),
                      console.log("Add Record has been called"));
                  } else
                    this.snackBar.openFromComponent(
                      k.B,
                      (0, s.Wq)([], "No data to save", "write"),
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
                  let r = this.commonService.getGlobalFormValue();
                  const i = (0, s.zx)(r.oldValue, r.newValue, !1);
                  (console.log(
                    "THESE ARE THE VALUES FROM FORM",
                    r.oldValue,
                    r.newValue,
                    i,
                  ),
                    i?.uniquecode &&
                      "UT_PIE 2861" != i.uniquecode &&
                      (0, s.EN)(i.groupBy1) &&
                      delete i.groupBy1,
                    i.hasOwnProperty("ostatus") && (i.ostatus = 0),
                    ("reports" == this.collection ||
                      "widgets" == this.collection) &&
                      i.hasOwnProperty("uniquecode") &&
                      delete i.uniquecode);
                  let t = Object.keys(i),
                    o = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      t,
                    );
                  t.length > 0 &&
                    (o = o.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, t),
                    ));
                  let n = F.an;
                  const c = Object.keys(i);
                  for (let a of c) {
                    const u = o.find((d) => d[a]);
                    if (
                      u &&
                      ((n = (0, s.dl)(u[a], i, a, this.snackBar)), n === F.an)
                    )
                      return;
                  }
                  if (n === F.MR) {
                    let a =
                      this.collection.substring(0, this.collection.length - 1) +
                      "types_id";
                    ((i[a] = this.resourceType),
                      "widgets" == this.collection &&
                        Object.keys(i).forEach((p) => {
                          p.includes("groupBy") &&
                            "UT_PIE 2861" != this.data.uniquecode &&
                            delete i[p];
                        }));
                    const u = this.commonService.getUserCredentials(),
                      d = {
                        orgs_id: u.orgId,
                        users_id: u.userId,
                        roles_id: u.roleId,
                        data: [i],
                        collection: this.collection,
                        viewMapId: [this.genericViewMapId],
                        action: 1,
                        typeId: this.resourceType,
                      };
                    (this.viewMapId && d.viewMapId.push(this.viewMapId),
                      Object.keys(i).length > 0 &&
                        (console.log("updated data in global save", d),
                        (this.isBodyLoading = !0),
                        this.bodyContainer &&
                          ((this.gridInits = 0),
                          (this.bodyContainer.nativeElement.style.display =
                            "none")),
                        null == this.timeOutId &&
                          this.loaderFallBackCondition(),
                        this.backendService.write(d).subscribe(
                          (h) => {
                            let m = (0, s.wI)(h.data);
                            if (m.success) {
                              let p = !1,
                                f = this.commonService.getDeveloperMode(),
                                v = this.commonService.getDeveloperAccess();
                              if (
                                (1 == f &&
                                  0 == v &&
                                  ((f = !1),
                                  this.commonService.setDeveloperModeSubscription(
                                    f,
                                  )),
                                h.data.forEach((g) => {
                                  F.UP.includes(g.status) ||
                                    ((p = !0),
                                    this.snackBar.openFromComponent(
                                      k.B,
                                      (0, s.Wq)([], g.message, "write"),
                                    ));
                                }),
                                p)
                              )
                                this.snackBar.openFromComponent(
                                  k.B,
                                  (0, s.Wq)([], h.data[0].message, "write"),
                                );
                              else {
                                this.snackBar.openFromComponent(
                                  k.B,
                                  (0, s.Wq)(h.data, h.message),
                                );
                                const g =
                                  this.activatedRoute.snapshot.queryParams;
                                if (
                                  (this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: g.collection,
                                      collectionId: g.collectionId,
                                      tabId: g.tabId,
                                      developer: f,
                                    },
                                  }),
                                  !p)
                                ) {
                                  const w =
                                    this.activatedRoute.snapshot.queryParams;
                                  this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: w.collection,
                                      collectionId: w.collectionId,
                                      tabId: w.tabId,
                                      developer: f,
                                    },
                                  });
                                }
                              }
                            } else
                              ((this.isBodyLoading = !1),
                                this.bodyContainer &&
                                  ((this.bodyContainer.nativeElement.style.opacity =
                                    "0"),
                                  (this.bodyContainer.nativeElement.style.display =
                                    "block"),
                                  setTimeout(() => {
                                    ((this.bodyContainer.nativeElement.style.transition =
                                      "opacity 0.3s ease-in-out"),
                                      (this.bodyContainer.nativeElement.style.opacity =
                                        "1"));
                                  }, 10)),
                                this.snackBar.openFromComponent(
                                  k.B,
                                  (0, s.Wq)(
                                    [],
                                    h.data[m.failedIndex || 0].message,
                                    "write",
                                  ),
                                ));
                          },
                          (h) => {
                            (console.log("!! error from updateAPI"),
                              this.setBodyLoaderFalse(),
                              this.snackBar.openFromComponent(
                                k.B,
                                (0, s.Wq)([], h.error.message),
                              ));
                          },
                        )));
                  } else
                    this.snackBar.openFromComponent(
                      k.B,
                      (0, s.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let l,
                    r,
                    i = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let o = (0, s.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== o && (l = o);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let o = (0, s.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== o && (r = o);
                  }
                  if (void 0 !== l && null == r) {
                    let o = [];
                    (Object.keys(l.childs).forEach((c) => {
                      o.push(l.childs[c][1240].layout);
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
                        existingWidgetDimension: o,
                      }));
                  } else if (null == l && void 0 !== r) {
                    let o = [];
                    (Object.keys(r.childs).forEach((c) => {
                      o.push(r.childs[c][1240].layout);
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
                        existingWidgetDimension: o,
                      }));
                  } else console.error("No Canvas Found");
                  this.dialog.open(H.I, {
                    height: "80vh",
                    width: "60vw",
                    data: i,
                  });
                }
              }
              changePassword(e) {
                (console.log("change password called in detail view"),
                  this.dialog.open(U, { height: "29vh", width: "24vw" }));
              }
              globalFetch(e) {
                ((this.isBodyLoading = !0),
                  this.bodyContainer &&
                    ((this.gridInits = 0),
                    (this.bodyContainer.nativeElement.style.display = "none")),
                  null == this.timeOutId && this.loaderFallBackCondition(),
                  this.processViewMapResponse(
                    this.getViewMapResult,
                    !1,
                    !1,
                    e,
                  ));
              }
              globalSubmit(e) {
                const l = this.commonService.getGlobalFormValue(),
                  r = (0, s.zx)(l.oldValue, l.newValue);
                let i = Object.keys(r),
                  t = this.findMatchingFields(
                    this.genericGridsterPolicy.body,
                    i,
                  );
                i.length > 0 &&
                  (t = t.concat(
                    this.findMatchingFields(this.gridsterPolicy.body, i),
                  ));
                let o = F.MR;
                if (!this.isMagicModeEnabled) {
                  const c = Object.keys(r);
                  for (let a of c) {
                    const u = t.find((d) => d[a]);
                    if (u) {
                      let d = u[a];
                      if (
                        ((o = (0, s.dl)(d, r, a, this.snackBar)),
                        console.log(
                          "Global Submit has been called",
                          l,
                          structuredClone(d),
                          structuredClone(r),
                        ),
                        o === F.an)
                      )
                        return;
                    }
                  }
                }
                if (0 == Object.keys(r).length)
                  return void this.snackBar.openFromComponent(k.B, {
                    duration: 2e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "No changes to save" },
                  });
                let n = {};
                if (
                  ((n =
                    (0, s.p)(e.partialEdit) || e.partialEdit
                      ? r
                      : (0, s.cg)(l.oldValue, l.newValue)),
                  console.log(
                    "This is the value while saving detail view ",
                    n,
                    l.oldValue,
                  ),
                  l?.oldValue?.commonForm1?.uniquecode &&
                    "UT_PIE 2861" != l?.oldValue?.commonForm1?.uniquecode &&
                    (0, s.EN)(n?.groupBy1) &&
                    delete n.groupBy1,
                  o === F.MR)
                ) {
                  "widgets" == this.collection &&
                    Object.keys(n).forEach((h) => {
                      h.includes("groupBy") &&
                        "UT_PIE 2861" != this.genericdata.uniqueCode &&
                        delete n[h];
                    });
                  const c = this.commonService.getUserCredentials();
                  r._id = this.resourceId;
                  let a = {
                    orgs_id: c.orgId,
                    users_id: c.userId,
                    roles_id: c.roleId,
                    data: [n],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId],
                    action: 1,
                  };
                  (this.viewMapId && a.viewMapId.push(this.viewMapId),
                    console.log(
                      "updated data in global save",
                      a,
                      this.genericdata,
                      this.data,
                    ),
                    (this.isBodyLoading = !0),
                    this.bodyContainer &&
                      ((this.gridInits = 0),
                      (this.bodyContainer.nativeElement.style.display =
                        "none")),
                    null == this.timeOutId && this.loaderFallBackCondition(),
                    this.backendService.updateAPI(a).subscribe(
                      (u) => {
                        let d = (0, s.wI)(u.data);
                        if (d.success) {
                          const h = u.data[0].data;
                          (console.log(
                            "UPDATE API RESULTS ",
                            u,
                            structuredClone(this.genericdata),
                            structuredClone(h),
                          ),
                            (this.data = { ...this.data, ...h }),
                            (this.genericdata = { ...this.genericdata, ...h }),
                            this.viewMap &&
                              (this.makePolicy(),
                              this.restoreLayoutOfTypePolicy()),
                            this.makeGenericPolicy(),
                            this.restoreLayoutOfGenericPolicy(),
                            this.commonService.resetGlobalFormValue(),
                            "widgets" == this.collection &&
                              (console.log("trying to fix widgets", n),
                              this.commonService.triggerPreviewWidget(n)),
                            this.snackBar.openFromComponent(
                              k.B,
                              (0, s.Wq)(u.data, u.message),
                            ));
                        } else
                          this.snackBar.openFromComponent(
                            k.B,
                            (0, s.Wq)([], u.data[d.failedIndex || 0].message),
                          );
                      },
                      (u) => {
                        (console.log("!! error from updateAPI"),
                          this.setBodyLoaderFalse(),
                          this.snackBar.openFromComponent(
                            k.B,
                            (0, s.Wq)([], u?.error?.data?.[0]?.message),
                          ));
                      },
                    ));
                }
              }
              findMatchingFields(e, l) {
                let r = [];
                for (const i in e) {
                  const t = e[i];
                  let o;
                  if (
                    (t.key &&
                      ((o = l.indexOf(t.key)),
                      -1 !== o && (r.push({ [t.key]: t }), l.splice(o, 1))),
                    t.childs)
                  ) {
                    const n = this.findMatchingFields(t.childs, l);
                    r = r.concat(n);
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
                ((this.isBodyLoading = !0),
                  this.bodyContainer &&
                    ((this.gridInits = 0),
                    (this.bodyContainer.nativeElement.style.display = "none")),
                  null == this.timeOutId && this.loaderFallBackCondition(),
                  this.backendService.delete(r).subscribe(
                    (i) => {
                      (console.log("!! response from delete"),
                        this.deleteWidgetFieldView(e));
                    },
                    (i) => {
                      console.log("!! error from delete");
                    },
                  ));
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
                    (i) => {},
                  );
              }
              removeWidgetFromViewMap(e) {
                let r,
                  l = !1;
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
                      ? ((l = (0, s.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (r = this.entireCommonViewMap))
                      : !i &&
                        t &&
                        ((l = (0, s.QM)(
                          this.entireTypeViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (r = this.entireTypeViewMap)),
                    l)
                  ) {
                    const o = this.commonService.getUserCredentials();
                    this.backendService
                      .updateAPI({
                        orgs_id: o.orgId,
                        users_id: o.userId,
                        roles_id: o.roleId,
                        data: [{ _id: r._id, view: r.view }],
                        action: 1,
                        collection: "viewmaps",
                      })
                      .subscribe(
                        (a) => {
                          let u = (0, s.wI)(a.data);
                          u.success
                            ? this.updateResource(e, r, i, t)
                            : this.snackBar.openFromComponent(
                                k.B,
                                (0, s.Wq)(
                                  [],
                                  a.data[u.failedIndex || 0].message,
                                ),
                              );
                        },
                        (a) => {},
                      );
                  }
                }
              }
              updateResource(e, l, r, i) {
                let n,
                  t = [],
                  o = [];
                r && !i
                  ? ((o = structuredClone(this.widgetCardFieldsInCommon)),
                    (n = this.widgetDataPerCanvasKeyInCommon))
                  : !r &&
                    i &&
                    ((o = structuredClone(this.widgetCardFieldsInType)),
                    (n = this.widgetDataPerCanvasKeyInType));
                let c = {};
                (void 0 !== n[e.canvasId] &&
                  n[e.canvasId].forEach((d) => {
                    d._id !== e.resourceId && t.push(d._id);
                  }),
                  (c._id = this.resourceId),
                  (c[e.canvasId] = t));
                const a = this.commonService.getUserCredentials(),
                  u = {
                    orgs_id: a.orgId,
                    users_id: a.userId,
                    roles_id: a.roleId,
                    data: [c],
                    collection: this.collection,
                    viewMapId: l._id,
                    action: 1,
                  };
                (void 0 !== this.viewMapType && (u.typeId = this.viewMapType),
                  this.backendService.updateAPI(u).subscribe(
                    (d) => {
                      let h = (0, s.wI)(d.data);
                      h.success ||
                        this.snackBar.openFromComponent(
                          k.B,
                          (0, s.Wq)([], d.data[h.failedIndex || 0].message),
                        );
                    },
                    (d) => {},
                  ));
              }
              checkIfFieldViewIsPresentInViewMap(e, l) {
                for (let r in e)
                  if (
                    e.hasOwnProperty(r) &&
                    (e[r].fieldviews_id === l ||
                      (e[r].childs &&
                        this.checkIfFieldViewIsPresentInViewMap(
                          e[r].childs,
                          l,
                        )))
                  )
                    return !0;
                return !1;
              }
              getTabData(e, l, r, i, t, o) {
                console.log(
                  "$getting generic view map",
                  t,
                  structuredClone(o),
                  i,
                );
                let n = (0, s.ZN)(l, "", [], e, "", "", "");
                const c = this.commonService.getUserCredentials(),
                  a = (0, s.p)(o?.readSource) ? 0 : o?.readSource;
                if (Object.keys(n).length > 1) {
                  const u = {
                    orgs_id: c.orgId,
                    users_id: c.userId,
                    roles_id: c.roleId,
                    fields: { ...n, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: r.filter((d) => null != d),
                    conditionSource: `getSource eq ${a}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(u).subscribe(
                    (d) => {
                      if (
                        (t
                          ? (this.genericFields.concat(d.result.fields),
                            this.genericFieldViews.concat(d.result.fieldView),
                            (this.genericdata = {
                              ...this.genericdata,
                              ...d.result.data,
                            }),
                            this.commonService.setViewInformation(
                              this.genericFields,
                              this.genericFieldViews,
                              this.genericdata,
                              !0,
                            ))
                          : (this.fields.concat(d.result.fields),
                            this.fieldViews.concat(d.result.fieldView),
                            (this.data = { ...this.data, ...d.result.data }),
                            this.commonService.setViewInformation(
                              this.fields,
                              this.fieldViews,
                              this.data,
                              !1,
                            )),
                        t)
                      ) {
                        (0, s.BD)(
                          this.genericGridsterPolicy.body[
                            i.tabContainerId
                          ][1240].childs[i.tabKey].childs,
                          d.result.fields,
                          d.result.fieldView,
                          this.genericdata,
                          0,
                          0,
                          0,
                          this.commonService,
                        );
                        const h = (0, s.qp)(
                            this.genericGridsterPolicy.body[
                              i.tabContainerId
                            ][1240].childs[i.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          m = this.commonService.getMagicMode();
                        (h.forEach((p) => {
                          const f = (0, s.XK)(
                              p[1240].childs,
                              F.Fv,
                              "1240",
                              m,
                              this.commonService,
                            ),
                            v = Math.max(f.maxHeight[0], f.maxHeight[1]);
                          p[1240].layout.rows = Math.ceil(1.5 * v) + 5;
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
                            this.commonService.setMagicModeLoaderListener(!1)));
                      } else {
                        (0, s.BD)(
                          this.gridsterPolicy.body[i.tabContainerId][1240]
                            .childs[i.tabKey].childs,
                          d.result.fields,
                          d.result.fieldView,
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
                        const h = (0, s.qp)(
                            this.gridsterPolicy.body[i.tabContainerId][1240]
                              .childs[i.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          m = this.commonService.getMagicMode();
                        (h.forEach((p) => {
                          const f = (0, s.XK)(
                              p[1240].childs,
                              F.Fv,
                              "1240",
                              m,
                              this.commonService,
                            ),
                            v = Math.max(f.maxHeight[0], f.maxHeight[1]);
                          p[1240].layout.rows = Math.ceil(1.5 * v) + 5;
                        }),
                          (i.type = "policy"),
                          console.log("SETTING TAB POLICY", i),
                          this.commonService.setTabPolicy(i),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          this.commonService.setMagicModeLoaderListener(!1));
                      }
                      (console.log("ADDINGAFECTE"),
                        this.isMagicModeEnabled ||
                          (0, s.fV)(this.commonService));
                    },
                    (d) => {
                      (console.log("!! error from read", d),
                        this.commonService.setMagicModeLoaderListener(!1),
                        (this.isLoading = !1));
                    },
                  );
                } else
                  ((this.isLoading = !1),
                    t
                      ? ((this.genericGridsterPolicy.header = {}),
                        (this.genericGridsterPolicy.body = {}))
                      : ((this.gridsterPolicy.header = {}),
                        (this.gridsterPolicy.body = {})));
              }
              utcToEpoch(e) {
                const l = new Date(e);
                return Math.floor(l.getTime() / 1e3);
              }
              throwError(e) {
                this.snackBar.openFromComponent(k.B, (0, s.Wq)([], e));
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
                    this.setBodyLoaderFalse());
                }, F.Fb);
              }
              setBodyLoaderFalse() {
                ((this.isBodyLoading = !1),
                  this.bodyContainer &&
                    ((this.bodyContainer.nativeElement.style.opacity = "0"),
                    (this.bodyContainer.nativeElement.style.display = "block"),
                    setTimeout(() => {
                      ((this.bodyContainer.nativeElement.style.transition =
                        "opacity 0.3s ease-in-out"),
                        (this.bodyContainer.nativeElement.style.opacity = "1"));
                    }, 10)));
              }
              setBreadCrumb(e, l, r, i) {
                const t = { name: e.name, url: l, params: r };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  console.log(
                    "Main component.ts common setBreadCrumb ",
                    this.breadcrumb,
                    " crumb ",
                    t,
                  ),
                  (0, s.kT)(
                    this.route.url,
                    this.breadcrumb[this.breadcrumb.length - 2],
                  ))
                )
                  (console.log("Detail component common if condition"),
                    (i =
                      JSON.parse(sessionStorage.getItem("poppedItem")) || []),
                    i?.push(this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.breadcrumb = this.breadcrumb.splice(
                      0,
                      this.breadcrumb.length - 1,
                    )));
                else {
                  const o = this.breadcrumb[this.breadcrumb.length - 1],
                    n = this.breadcrumb[this.breadcrumb.length - 2];
                  (console.log("Detail component else common is here", o),
                    (!this.breadcrumb.length ||
                      (o &&
                        t &&
                        o.params.collectionId != t.params.collectionId) ||
                      o.params.tabId != t.params.tabId ||
                      (n && "graphical" == n.url && t.url == o.url) ||
                      (t.url != o.url &&
                        t.params.collectionId == o.params.collectionId) ||
                      (t.url == o.url &&
                        t.params.collectionId == o.params.collectionId &&
                        t.name != o.name)) &&
                      (console.log(
                        "Detail component.ts common else inside if stasified",
                      ),
                      ((n && "graphical" == n.url && t.url == o.url) ||
                        (o.params.collectionId != t.params.collectionId &&
                          o.params.tabId != t.params.tabId) ||
                        (t.url == o.url &&
                          t.params.collectionId == o.params.collectionId &&
                          t.name != o.name)) &&
                        this.breadcrumb.pop(),
                      console.log(
                        "Detail component.ts common breadcrumb ",
                        this.breadcrumb,
                      ),
                      this.breadcrumb.push(t)));
                }
                this.commonService.setBreadcrumb(this.breadcrumb, i);
              }
              showReport(e) {
                if (this.reportHtml) {
                  const l = new Blob([this.reportHtml], { type: "text/html" }),
                    r = URL.createObjectURL(l);
                  window.open(r, "_blank");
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
              static #e = (this.ɵfac = function (l) {
                return new (l || M)(
                  b.Y36(q.v),
                  b.Y36(B.v),
                  b.Y36(P.F0),
                  b.Y36(P.gz),
                  b.Y36(O.ux),
                  b.Y36(A.uw),
                  b.Y36(j.$),
                );
              });
              static #i = (this.ɵcmp = b.Xpm({
                type: M,
                selectors: [["app-detail-view"]],
                viewQuery: function (l, r) {
                  if ((1 & l && b.Gf(X, 5), 2 & l)) {
                    let i;
                    b.iGM((i = b.CRH())) && (r.bodyContainer = i.first);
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
                  (1 & l &&
                    (b.TgZ(0, "div", 0, 1),
                    b.YNc(2, Q, 1, 0, "app-breadcrumb", 2),
                    b.YNc(3, ie, 2, 1, "div", 3),
                    b.TgZ(4, "div", 4),
                    b.YNc(5, te, 2, 1, "div", 5),
                    b.YNc(6, se, 1, 17, "app-ui-builder", 6),
                    b.YNc(7, re, 1, 11, "app-ui-builder", 7),
                    b.qZA()(),
                    b.YNc(8, ae, 2, 0, "div", 8)),
                    2 & l &&
                      (b.xp6(2),
                      b.Q6J("ngIf", !r.isMagicModeEnabled),
                      b.xp6(1),
                      b.Q6J("ngIf", !r.isMagicModeEnabled),
                      b.xp6(2),
                      b.Q6J(
                        "ngIf",
                        r.viewMapType &&
                          "widgets" == r.collection &&
                          r.isapiLoaded &&
                          !r.isMagicModeEnabled,
                      ),
                      b.xp6(1),
                      b.Q6J(
                        "ngIf",
                        r.isPolicyPresent(r.genericGridsterPolicy.body),
                      ),
                      b.xp6(1),
                      b.Q6J("ngIf", !r.noViewMapFound && r.collectionType),
                      b.xp6(1),
                      b.Q6J("ngIf", r.isBodyLoading)));
                },
                dependencies: [T.O5, T.PC, z.g, Z.q, Y.K, J.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:none}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:54px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:3;background-color:var(--global-header-background)}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:var(--detail-body-color)!important;height:calc(100% - 86px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:44%;left:40%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:var(--global-loader-spinner-color);position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.previewWindow[_ngcontent-%COMP%]{position:sticky;top:0;z-index:3;height:17rem;margin-bottom:1rem}.loaderBackground[_ngcontent-%COMP%]{width:100vw;height:100vh;background-color:var(--global-loader-background);z-index:9999}',
                ],
              }));
            }
            return M;
          })(),
        },
      ];
      let le = (() => {
        class M {
          static #e = (this.ɵfac = function (l) {
            return new (l || M)();
          });
          static #i = (this.ɵmod = b.oAB({ type: M }));
          static #t = (this.ɵinj = b.cJS({
            imports: [P.Bz.forChild(ne), P.Bz],
          }));
        }
        return M;
      })();
      var de = S(2170),
        ce = S(5533);
      let he = (() => {
        class M {
          static #e = (this.ɵfac = function (l) {
            return new (l || M)();
          });
          static #i = (this.ɵmod = b.oAB({ type: M }));
          static #t = (this.ɵinj = b.cJS({
            imports: [T.ez, le, ce.h, de.MainModule],
          }));
        }
        return M;
      })();
    },
  },
]);
