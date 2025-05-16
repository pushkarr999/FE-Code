"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [797],
  {
    5797: (le, D, V) => {
      V.r(D), V.d(D, { DetailViewModule: () => de });
      var S = V(1896);
      function _(g, k, e, t, i, s, o) {
        try {
          var a = g[s](o),
            n = a.value;
        } catch (d) {
          return void e(d);
        }
        a.done ? k(n) : Promise.resolve(n).then(t, i);
      }
      var G = V(2181),
        $ = V(8937),
        v = V(5500),
        C = V(6970),
        l = V(8612),
        y = V(5879),
        B = V(7700),
        A = V(4658),
        R = V(7462),
        O = V(2939),
        q = V(617),
        K = V(9206),
        L = V(9336);
      let N = (() => {
        class g {
          constructor(e, t, i, s, o) {
            (this.dialogRef = e),
              (this.commonService = t),
              (this.backendService = i),
              (this.router = s),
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
                  v.B,
                  (0, l.Wq)(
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
                          v.B,
                          (0, l.Wq)(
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
                          v.B,
                          (0, l.Wq)([], o.error.message, "changePassword"),
                        );
                    },
                  );
              } else if ("" == this.currentPasswordElement.fValue)
                return void this.snackBar.openFromComponent(
                  v.B,
                  (0, l.Wq)([], "Current Password field is mandatory."),
                );
            } else
              this.snackBar.openFromComponent(v.B, {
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
            const t = { email: e.emailId, type: "forgot" };
            this.backendService.sendLink(t).subscribe(
              (i) => {
                this.commonService.setAuthDetail(t),
                  this.snackBar.openFromComponent(
                    v.B,
                    (0, l.Wq)(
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
                  v.B,
                  (0, l.Wq)([], i.error.message, "mail"),
                );
              },
            );
          }
          close() {
            this.dialogRef.close();
          }
          static #e = (this.ɵfac = function (t) {
            return new (t || g)(
              y.Y36(B.so),
              y.Y36(A.v),
              y.Y36(R.v),
              y.Y36(S.F0),
              y.Y36(O.ux),
            );
          });
          static #i = (this.ɵcmp = y.Xpm({
            type: g,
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
            template: function (t, i) {
              1 & t &&
                (y.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                y._uU(3, "Change Password "),
                y.qZA(),
                y.TgZ(4, "mat-icon", 3),
                y.NdJ("click", function () {
                  return i.close();
                }),
                y.qZA()(),
                y.TgZ(5, "div", 4)(6, "div", 5)(7, "div", 6),
                y._UZ(8, "app-textbox", 7),
                y.qZA(),
                y.TgZ(9, "div", 8),
                y._UZ(10, "app-textbox", 7),
                y.qZA()()(),
                y.TgZ(11, "div", 9)(12, "app-button", 10),
                y.NdJ("click", function () {
                  return i.forgotClicked();
                }),
                y.qZA(),
                y.TgZ(13, "app-button", 10),
                y.NdJ("click", function (o) {
                  return i.updateClicked(o);
                }),
                y.qZA()()()),
                2 & t &&
                  (y.xp6(8),
                  y.Q6J("element", i.currentPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  y.xp6(2),
                  y.Q6J("element", i.newPasswordElement)(
                    "isChangePassModal",
                    !0,
                  ),
                  y.xp6(2),
                  y.Q6J("element", i.forgotPassBtn),
                  y.xp6(1),
                  y.Q6J("element", i.updateBtn));
            },
            dependencies: [q.Hw, K.r, L.X],
            styles: [
              ".changePasswordModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;position:absolute;top:0;right:0;left:0}.wholeModal[_ngcontent-%COMP%]{height:100%;width:100%;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529;font-size:12px}.changePassModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;padding:0 24px;bottom:0;position:absolute;right:0;left:0}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.changePasswordModalBody[_ngcontent-%COMP%]{min-height:58%;max-height:68%;display:flex;align-items:center;justify-content:center;position:absolute;inset:40px 0}.textboxContainerDiv[_ngcontent-%COMP%]{display:flex;height:70%;flex-direction:column;width:90%;justify-content:space-evenly}",
            ],
          }));
        }
        return g;
      })();
      var T = V(1960),
        U = V(5617),
        E = V(6814),
        W = V(7767),
        j = V(796),
        z = V(5013);
      const Y = ["bodyContainer"];
      function Z(g, k) {
        1 & g && y._UZ(0, "app-breadcrumb");
      }
      function J(g, k) {
        if ((1 & g && y._UZ(0, "app-ui-builder", 11), 2 & g)) {
          const e = y.oxw(2);
          y.Q6J("bgColor", "#fff")(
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
      function X(g, k) {
        if (
          (1 & g &&
            (y.TgZ(0, "div", 9),
            y.YNc(1, J, 1, 8, "app-ui-builder", 10),
            y.qZA()),
          2 & g)
        ) {
          const e = y.oxw();
          y.xp6(1), y.Q6J("ngIf", e.genericGridsterPolicy.header);
        }
      }
      function Q(g, k) {
        if (
          (1 & g &&
            (y.TgZ(0, "div", 12), y._UZ(1, "app-preview-window", 13), y.qZA()),
          2 & g)
        ) {
          const e = y.oxw();
          y.xp6(1), y.Q6J("widgetTypeId", e.viewMapType);
        }
      }
      const ee = function (g, k, e, t) {
        return {
          height: g,
          display: "block",
          "box-shadow": k,
          position: e,
          "z-index": t,
        };
      };
      function ie(g, k) {
        if ((1 & g && y._UZ(0, "app-ui-builder", 14), 2 & g)) {
          const e = y.oxw();
          y.Q6J(
            "ngStyle",
            y.l5B(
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
      function te(g, k) {
        if ((1 & g && y._UZ(0, "app-ui-builder", 15), 2 & g)) {
          const e = y.oxw();
          y.Q6J("bgColor", "#F9FAFA")("gridsterPolicy", e.gridsterPolicy.body)(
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
      function se(g, k) {
        1 & g && y._UZ(0, "div", 16);
      }
      const oe = [
        {
          path: "",
          component: (() => {
            class g {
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
                          let o = s[e.tabKey]?.childs;
                          if (o) {
                            let a = {},
                              n = [];
                            (0, l.t0)(o, a, n, "", [], []),
                              this.getTabData("", a, n, e, i);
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
                        this.bodyContainer &&
                          this.gridInits == this.numberOfGridsForLoaderInit)
                      )
                        if (
                          (console.log("Stop the loader now", this.timeOutId),
                          1 == this.collectionType)
                        ) {
                          let t = Object.keys(
                              this.entireCommonViewMap?.view?.body,
                            ).length,
                            i = 0;
                          this.entireTypeViewMap &&
                            (i = Object.keys(
                              this.entireTypeViewMap?.view?.body,
                            ).length),
                            t + i == this.numberOfGridsForLoaderInit &&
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
                      if ("valuechange" != e.type) {
                        if (
                          (console.log("affected triggered hardcode", e),
                          "reprtResSrc" == e.changed && "meterlog" == e.type)
                        ) {
                          let t = (0, l.ln)(this.gridsterPolicy.body, "dtType"),
                            i = (0, l.ln)(this.gridsterPolicy.body, "filters"),
                            s = (0, l.ln)(this.gridsterPolicy.body, "paramVal"),
                            o = (0, l.ln)(this.gridsterPolicy.body, "fieldVal"),
                            a = (0, l.ln)(this.gridsterPolicy.body, "datatype");
                          if ("change" == e.action) {
                            (t[1240].fValue = []),
                              (t.fValue = []),
                              this.commonService.setHardCodeAffected({
                                type: "valuechange",
                                value: [],
                                key: "dtType",
                              }),
                              (this.data.dtType = []),
                              (i[1240].fValue = ""),
                              (i.fValue = ""),
                              this.commonService.setHardCodeAffected({
                                type: "valuechange",
                                value: "",
                                key: "filters",
                              }),
                              (this.data.filters = ""),
                              (s[1240].fValue = []),
                              (s.fValue = []),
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
                              (this.data.fieldVal = []);
                            let n =
                              this.commonService.getGlobalFormValue().newValue
                                .reportfilters23 || {};
                            (n.dtType = []),
                              (n.filters = ""),
                              this.commonService.setGlobalFormNewValue(
                                "reportfilters23",
                                n,
                              ),
                              (n =
                                this.commonService.getGlobalFormValue().newValue
                                  .column || {}),
                              (n.paramVal = []),
                              (n.fieldVal = []),
                              this.commonService.setGlobalFormNewValue(
                                "column",
                                n,
                              );
                          }
                          if (
                            (console.log(
                              "THIS IS FIELD FILTERS",
                              structuredClone(i),
                            ),
                            e.value)
                          ) {
                            (t.edit.isEditable = !0),
                              (i.edit.isEditable = !0),
                              (o.edit.isEditable = !0);
                            let n = this.commonService
                              .getNavbarFieldsData()
                              .find((d) => d._id == e.value);
                            if (n) {
                              console.log(
                                "$HARDCODE AFFECTED matching type12",
                                n,
                              );
                              let d = ["00000000"],
                                r = this.commonService.getGlobalFormValue(),
                                u = r.newValue.reportfilters23.dtType,
                                c = r.oldValue.reportfilters23.dtType;
                              if (u) (d = u), d.push("00000000");
                              else if (c) {
                                d = ["00000000"];
                                for (let p of c) p._id && d.push(p._id);
                              }
                              if (n.dbConfig?.collectionType) {
                                (t.edit.isEditable = !0),
                                  (i.edit.isEditable = !0),
                                  (t.relation.source =
                                    n.key?.slice(0, -1) + "types");
                                let p = [n.key];
                                for (let f of d) p.push(f + "_pd");
                                (i.relation.expr = `typeId in [${d.map((f) => `'${f?._id || f?.key || f}'`)}] and dbConfig.source in [${p.filter((f) => "" !== f).map((f) => `'${f}'`)}] and key nin ['check','name','_id']`),
                                  (o.relation.expr = `typeId in [${d.map((f) => `'${f?._id || f?.key || f}'`)}] and dbConfig.source eq '${n.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`),
                                  console.log(
                                    "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                  );
                              } else if (
                                null != n.relation &&
                                n.relation.source
                              ) {
                                let p = this.commonService
                                  .getNavbarFieldsData()
                                  .find((f) => f.key == n?.relation?.source);
                                if (
                                  (console.log(
                                    "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                    p,
                                  ),
                                  p && p.dbConfig?.collectionType)
                                ) {
                                  (t.edit.isEditable = !0),
                                    (i.edit.isEditable = !0),
                                    (t.relation.source =
                                      p.key?.slice(0, -1) + "types");
                                  let f = [n.key];
                                  for (let h of d) f.push(h + "_pd");
                                  (i.relation.expr = `typeId in [${d.map((h) => `'${h?._id || h?.key || h}'`)}] and dbConfig.source in [${f.filter((h) => "" !== h).map((h) => `'${h}'`)}] and key nin ['check','name','_id']`),
                                    (o.relation.expr = `typeId in [${d.map((h) => `'${h?._id || h?.key || h}'`)}] and dbConfig.source eq '${n.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                } else
                                  (t.edit.isEditable = !1),
                                    (t.relation.source = "fields"),
                                    (i.relation.expr = `typeId in ['00000000'] and dbConfig.source eq '${n.key}' and key nin ['check','name','_id']`),
                                    (o.relation.expr = `typeId in ['00000000'] and dbConfig.source eq '${n.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                              } else
                                (t.edit.isEditable = !1),
                                  (t.relation.source = "fields"),
                                  (i.relation.expr = `typeId in ['00000000'] and dbConfig.source eq '${n.key}' and key nin ['check','name','_id']`);
                              n && "devices" == n.key
                                ? ((s.edit.isEditable = !0),
                                  (a.edit.isEditable = !0))
                                : ((s.edit.isEditable = !1),
                                  (a.edit.isEditable = !1));
                            }
                          } else
                            (t.edit.isEditable = !1),
                              (i.edit.isEditable = !1),
                              (s.edit.isEditable = !1),
                              (o.edit.isEditable = !1),
                              (a.edit.isEditable = !1),
                              (t.relation.source = "fields");
                        }
                        if ("dtType" == e.changed && "meterlog" == e.type) {
                          let t = (0, l.ln)(
                              this.gridsterPolicy.body,
                              "filters",
                            ),
                            i = (0, l.ln)(this.gridsterPolicy.body, "fieldVal");
                          if ("change" == e.action) {
                            (t[1240].fValue = ""),
                              (t.fValue = ""),
                              this.commonService.setHardCodeAffected({
                                type: "valuechange",
                                value: "",
                                key: "filters",
                              }),
                              (this.data.filters = []),
                              (i[1240].fValue = []),
                              (i.fValue = []),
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
                                this.commonService.getGlobalFormValue().newValue
                                  .column || {}),
                              (u.fieldVal = ""),
                              this.commonService.setGlobalFormNewValue(
                                "column",
                                u,
                              );
                          }
                          let s = "",
                            o = "",
                            a = this.commonService.getGlobalFormValue();
                          o =
                            a.newValue.reportfilters23.reprtResSrc ||
                            a.oldValue.reportfilters23.reprtResSrc;
                          let r = this.commonService
                            .getNavbarFieldsData()
                            .find((u) => u._id == o);
                          if (
                            (r && (s = r.key),
                            e.value && Array.isArray(e.value))
                          ) {
                            let u = structuredClone(e.value);
                            u.push("00000000");
                            let c = [s];
                            for (let p of u) c.push(p + "_pd");
                            (t.relation.expr = `typeId in [${u.map((p) => `'${p?._id || p?.key || p}'`)}] and dbConfig.source in [${c.filter((p) => "" !== p).map((p) => `'${p}'`)}] and key nin ['check','name','_id']`),
                              (i.relation.expr = `typeId in [${u.map((p) => `'${p?._id || p?.key || p}'`)}] and dbConfig.source eq '${s}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                          } else
                            (t.relation.expr = `typeId in ['00000000'] and dbConfig.source eq '${s}' and key nin ['check','name','_id']`),
                              (i.relation.expr = `typeId in ['00000000'] and dbConfig.source eq '${s}' and key nin ['time','id'] and dbConfig.dbType eq 1`);
                        }
                        if ("reprtResSrc" == e.changed && "matrix" == e.type) {
                          let t = (0, l.ln)(this.gridsterPolicy.body, "dtType"),
                            i = (0, l.ln)(this.gridsterPolicy.body, "filters"),
                            s = (0, l.ln)(this.gridsterPolicy.body, "paramVal"),
                            o = (0, l.ln)(this.gridsterPolicy.body, "fieldVal"),
                            a = (0, l.ln)(
                              this.gridsterPolicy.body,
                              "rowValues",
                            ),
                            n = (0, l.ln)(
                              this.gridsterPolicy.body,
                              "columnValues",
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
                              (i[1240].fValue = ""),
                              (i.fValue = ""),
                              this.commonService.setHardCodeAffected({
                                type: "valuechange",
                                value: "",
                                key: "filters",
                              }),
                              (this.data.filters = ""),
                              (s[1240].fValue = []),
                              (s.fValue = []),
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
                              (a[1240].fValue = []),
                              (a.fValue = []),
                              this.commonService.setHardCodeAffected({
                                type: "valuechange",
                                value: [],
                                key: "rowValues",
                              }),
                              (this.data.rowValues = []),
                              (n[1240].fValue = []),
                              (n.fValue = []),
                              this.commonService.setHardCodeAffected({
                                type: "valuechange",
                                value: [],
                                key: "columnValues",
                              }),
                              (this.data.columnValues = []);
                            let d =
                              this.commonService.getGlobalFormValue().newValue
                                .reportfilters123 || {};
                            (d.dtType = []),
                              this.commonService.setGlobalFormNewValue(
                                "reportfilters123",
                                d,
                              ),
                              (d =
                                this.commonService.getGlobalFormValue().newValue
                                  .filtersform123 || {}),
                              (d.filters = ""),
                              this.commonService.setGlobalFormNewValue(
                                "filtersform123",
                                d,
                              ),
                              (d =
                                this.commonService.getGlobalFormValue().newValue
                                  .columns123 || {}),
                              (d.columnValues = []),
                              this.commonService.setGlobalFormNewValue(
                                "columns123",
                                d,
                              ),
                              (d =
                                this.commonService.getGlobalFormValue().newValue
                                  .rows123 || {}),
                              (d.rowValues = []),
                              this.commonService.setGlobalFormNewValue(
                                "rows123",
                                d,
                              ),
                              (d =
                                this.commonService.getGlobalFormValue().newValue
                                  .values123 || {}),
                              (d.paramVal = []),
                              (d.fieldVal = []),
                              this.commonService.setGlobalFormNewValue(
                                "values123",
                                d,
                              );
                          }
                          if (e.value) {
                            t.edit.isEditable = !0;
                            let d = this.commonService
                              .getNavbarFieldsData()
                              .find((r) => r._id == e.value);
                            if (d) {
                              console.log(
                                "$HARDCODE AFFECTED matching type12",
                                d,
                              );
                              let r = ["00000000"],
                                u = this.commonService.getGlobalFormValue(),
                                c = u.newValue.reportfilters123.dtType,
                                p = u.oldValue.reportfilters123.dtType;
                              if (c) (r = c), r.push("00000000");
                              else if (p) {
                                r = ["00000000"];
                                for (let f of p) f._id && r.push(f._id);
                              }
                              if (d.dbConfig?.collectionType) {
                                (t.edit.isEditable = !0),
                                  (t.relation.source =
                                    d.key?.slice(0, -1) + "types");
                                let f = [d.key];
                                for (let h of r) f.push(h + "_pd");
                                (i.relation.expr = `typeId in [${r.map((h) => `'${h?._id || h?.key || h}'`)}] and dbConfig.source in [${f.filter((h) => "" !== h).map((h) => `'${h}'`)}] and key nin ['check','name','_id']`),
                                  (o.relation.expr = `typeId in [${r.map((h) => `'${h?._id || h?.key || h}'`)}] and dbConfig.source eq '${d.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`),
                                  console.log(
                                    "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                  );
                              } else if (
                                null != d.relation &&
                                d.relation.source
                              ) {
                                let f = this.commonService
                                  .getNavbarFieldsData()
                                  .find((h) => h.key == d?.relation?.source);
                                if (
                                  (console.log(
                                    "$HARDCODE FIELDS FOUND MATCHING TYPE",
                                    f,
                                  ),
                                  f && f.dbConfig?.collectionType)
                                ) {
                                  (t.edit.isEditable = !0),
                                    (t.relation.source =
                                      f.key?.slice(0, -1) + "types");
                                  let h = [f.key];
                                  for (let m of r) h.push(m + "_pd");
                                  (i.relation.expr = `typeId in [${r.map((m) => `'${m?._id || m?.key || m}'`)}] and dbConfig.source in [${h.filter((m) => "" !== m).map((m) => `'${m}'`)}] and key nin ['check','name','_id']`),
                                    (o.relation.expr = `typeId in [${r.map((m) => `'${m?._id || m?.key || m}'`)}] and dbConfig.source eq '${d.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                                } else
                                  (t.edit.isEditable = !1),
                                    (t.relation.source = "fields"),
                                    (i.relation.expr = `typeId in ['00000000'] and dbConfig.source eq '${d.key}' and key nin ['check','name','_id']`),
                                    (o.relation.expr = `typeId in ['00000000'] and dbConfig.source eq '${d.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`);
                              } else
                                (t.edit.isEditable = !1),
                                  (t.relation.source = "fields"),
                                  (i.relation.expr = `typeId in ['00000000'] and dbConfig.source eq '${d.key}' and key nin ['check','name','_id']`);
                              (s.edit.isEditable = !(
                                !d ||
                                ("devices" != d.key && "consumptions" != d.key)
                              )),
                                d && "devices" == d.key
                                  ? ((a.relation.expr = `typeId in [${r.map((f) => `'${f?._id || f?.key || f}'`)}] and key nin ['name','time','id'] and dbConfig.dbType eq 1`),
                                    (n.relation.expr = `typeId in [${r.map((f) => `'${f?._id || f?.key || f}'`)}] and key nin ['name','time','id'] and dbConfig.dbType eq 1`))
                                  : ((n.relation.expr = `dbConfig.source eq '${d.key}'`),
                                    (a.relation.expr = `dbConfig.source eq '${d.key}'`));
                            }
                          } else
                            (t.edit.isEditable = !1),
                              (s.edit.isEditable = !1),
                              (t.relation.source = "fields");
                        }
                        if ("dtType" == e.changed && "matrix" == e.type) {
                          let t = (0, l.ln)(
                              this.gridsterPolicy.body,
                              "filters",
                            ),
                            i = (0, l.ln)(this.gridsterPolicy.body, "fieldVal"),
                            s = (0, l.ln)(
                              this.gridsterPolicy.body,
                              "rowValues",
                            ),
                            o = (0, l.ln)(
                              this.gridsterPolicy.body,
                              "columnValues",
                            );
                          if ("change" == e.action) {
                            (t[1240].fValue = ""),
                              (t.fValue = ""),
                              this.commonService.setHardCodeAffected({
                                type: "valuechange",
                                value: "",
                                key: "filters",
                              }),
                              (this.data.filters = ""),
                              (i[1240].fValue = []),
                              (i.fValue = []),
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
                                key: "rowValues",
                              }),
                              (this.data.rowValues = []),
                              (o[1240].fValue = []),
                              (o.fValue = []),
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
                                this.commonService.getGlobalFormValue().newValue
                                  .columns123 || {}),
                              (p.columnValues = []),
                              this.commonService.setGlobalFormNewValue(
                                "columns123",
                                p,
                              ),
                              (p =
                                this.commonService.getGlobalFormValue().newValue
                                  .rows123 || {}),
                              (p.rowValues = []),
                              this.commonService.setGlobalFormNewValue(
                                "rows123",
                                p,
                              ),
                              (p =
                                this.commonService.getGlobalFormValue().newValue
                                  .values123 || {}),
                              (p.fieldVal = []),
                              this.commonService.setGlobalFormNewValue(
                                "values123",
                                p,
                              );
                          }
                          let a = "",
                            n = "",
                            d = this.commonService.getGlobalFormValue();
                          n =
                            d.newValue.reportfilters123.reprtResSrc ||
                            d.oldValue.reportfilters123.reprtResSrc;
                          let c = this.commonService
                            .getNavbarFieldsData()
                            .find((p) => p._id == n);
                          if (
                            (c && (a = c.key),
                            e.value && Array.isArray(e.value))
                          ) {
                            let p = structuredClone(e.value);
                            p.push("00000000");
                            let f = [a];
                            for (let h of p) f.push(h + "_pd");
                            (t.relation.expr = `typeId in [${p.map((h) => `'${h?._id || h?.key || h}'`)}] and dbConfig.source in [${f.filter((h) => "" !== h).map((h) => `'${h}'`)}] and key nin ['check','name','_id']`),
                              (i.relation.expr = `typeId in [${p.map((h) => `'${h?._id || h?.key || h}'`)}] and dbConfig.source eq '${a}' and key nin ['time','id'] and dbConfig.dbType eq 1`),
                              a && "devices" == a
                                ? ((o.relation.expr = `typeId in [${p.map((h) => `'${h?._id || h?.key || h}'`)}] and key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12]`),
                                  (s.relation.expr = `typeId in [${p.map((h) => `'${h?._id || h?.key || h}'`)}] and key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12]`))
                                : ((o.relation.expr = `dbConfig.source eq '${a}'`),
                                  (s.relation.expr = `dbConfig.source eq '${a}'`));
                          } else
                            (t.relation.expr = `typeId in ['00000000'] and dbConfig.source eq '${a}' and key nin ['check','name','_id']`),
                              (i.relation.expr = `typeId in ['00000000'] and dbConfig.source eq '${a}' and key nin ['time','id'] and dbConfig.dbType eq 1`),
                              a && "devices" == a
                                ? ((s.relation.expr =
                                    "typeId in ['00000000'] and key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12]"),
                                  (o.relation.expr =
                                    "typeId in ['00000000'] and key nin ['time','id','name'] and dbConfig.dbType eq 1 and fType nin [12]"))
                                : ((o.relation.expr = `dbConfig.source eq '${a}'`),
                                  (s.relation.expr = `dbConfig.source eq '${a}'`));
                        }
                      }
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
                        const s = this.route.url.replace("detail", "list");
                        console.log("Reeplacing url here!!!!", s),
                          this.route.navigateByUrl(s);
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
                          let a = this.commonService.getDeveloperMode(),
                            n = this.commonService.getDeveloperAccess();
                          1 == a &&
                            0 == n &&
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
                    })),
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
                          console.log("trigger getViewMap", e),
                            (this.viewMapDataArray = t);
                          let i = this.commonService.getDeveloperMode(),
                            s = this.commonService.getDeveloperAccess();
                          1 == i &&
                            0 == s &&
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
                        let t = !0;
                        const i = (0, l.xV)(e.data);
                        for (let s of this.genericFields)
                          if (s._id == e.data._id) {
                            t = !0;
                            let o = Object.keys(i);
                            for (let a of o)
                              if (
                                "object" != typeof i[a] ||
                                Array.isArray(i[a])
                              )
                                s[a] = i[a];
                              else
                                for (let n of Object.keys(i[a]))
                                  s[a][n] = i[a][n];
                          }
                        if (this.fields)
                          for (let s of this.fields)
                            if (s._id == e.data._id) {
                              t = !1;
                              let o = Object.keys(i);
                              for (let a of o)
                                if (
                                  "object" != typeof i[a] ||
                                  Array.isArray(i[a])
                                )
                                  s[a] = i[a];
                                else
                                  for (let n of Object.keys(i[a]))
                                    s[a][n] = i[a][n];
                            }
                        if (t) {
                          (0, l.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const s = (0, l.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            o = this.commonService.getMagicMode();
                          s.forEach((d) => {
                            const r = (0, l.XK)(
                                d[1240].childs,
                                C.Fv,
                                "1240",
                                o,
                                this.commonService,
                              ),
                              u = Math.max(r.maxHeight[0], r.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * u) + 3),
                              (this.genericContainerHeight = 1.5 * u * 16 + 48);
                          });
                          let a = Object.keys(this.genericGridsterPolicy.body),
                            n = 0;
                          for (let d of a)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let r =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              n += r;
                            }
                          for (let d of a)
                            101 == this.genericGridsterPolicy.body[d].fType &&
                              (this.genericGridsterPolicy.body[
                                d
                              ][1240].layout.y = n);
                        } else {
                          (0, l.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const s = (0, l.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            o = this.commonService.getMagicMode();
                          s.forEach((a) => {
                            const n = (0, l.XK)(
                                a[1240].childs,
                                C.Fv,
                                "1240",
                                o,
                                this.commonService,
                              ),
                              d = Math.max(n.maxHeight[0], n.maxHeight[1]);
                            a[1240].layout.rows = Math.ceil(1.5 * d) + 5;
                          });
                        }
                      }
                      if (
                        "fieldView" == e.type ||
                        "form_global_fieldviews" == e.type ||
                        "form_fieldviews" == e.type
                      ) {
                        let t = !0;
                        for (let i of this.genericFieldViews)
                          i._id == e.data._id &&
                            ((t = !0), i.view && (i.view = e.data.view));
                        if (this.fieldViews)
                          for (let i of this.fieldViews)
                            i._id == e.data._id &&
                              ((t = !1), i.view && (i.view = e.data.view));
                        if (t) {
                          (0, l.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const i = (0, l.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            s = this.commonService.getMagicMode();
                          i.forEach((n) => {
                            const d = (0, l.XK)(
                                n[1240].childs,
                                C.Fv,
                                "1240",
                                s,
                                this.commonService,
                              ),
                              r = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            (n[1240].layout.rows = Math.ceil(1.5 * r) + 3),
                              (this.genericContainerHeight = 1.5 * r * 16 + 48);
                          });
                          let o = Object.keys(this.genericGridsterPolicy.body),
                            a = 0;
                          for (let n of o)
                            if (
                              104 == this.genericGridsterPolicy.body[n].fType
                            ) {
                              let d =
                                this.genericGridsterPolicy.body[n]?.[1240]
                                  ?.layout?.rows;
                              a += d;
                            }
                          for (let n of o)
                            101 == this.genericGridsterPolicy.body[n].fType &&
                              (this.genericGridsterPolicy.body[
                                n
                              ][1240].layout.y = a);
                        } else {
                          (0, l.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const i = (0, l.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            s = this.commonService.getMagicMode();
                          i.forEach((o) => {
                            const a = (0, l.XK)(
                                o[1240].childs,
                                C.Fv,
                                "1240",
                                s,
                                this.commonService,
                              ),
                              n = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            o[1240].layout.rows = Math.ceil(1.5 * n) + 5;
                          });
                        }
                      }
                      if ("reorder" == e.type) {
                        let t;
                        for (let i of this.genericFieldViews)
                          for (let s of e.data.update)
                            i._id == s.data._id &&
                              ((t = !0), i.view && (i.view = s.data.view));
                        if (this.fieldViews)
                          for (let i of this.fieldViews)
                            for (let s of e.data.update)
                              i._id == s.data._id &&
                                ((t = !1), i.view && (i.view = s.data.view));
                        if (1 == t) {
                          (0, l.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const i = (0, l.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            s = this.commonService.getMagicMode();
                          i.forEach((n) => {
                            const d = (0, l.XK)(
                                n[1240].childs,
                                C.Fv,
                                "1240",
                                s,
                                this.commonService,
                              ),
                              r = Math.max(d.maxHeight[0], d.maxHeight[1]);
                            (n[1240].layout.rows = Math.ceil(1.5 * r) + 3),
                              (this.genericContainerHeight = 1.5 * r * 16 + 48);
                          });
                          let o = Object.keys(this.genericGridsterPolicy.body),
                            a = 0;
                          for (let n of o)
                            if (
                              104 == this.genericGridsterPolicy.body[n].fType
                            ) {
                              let d =
                                this.genericGridsterPolicy.body[n]?.[1240]
                                  ?.layout?.rows;
                              a += d;
                            }
                          for (let n of o)
                            101 == this.genericGridsterPolicy.body[n].fType &&
                              (this.genericGridsterPolicy.body[
                                n
                              ][1240].layout.y = a);
                        } else if (0 == t) {
                          (0, l.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const i = (0, l.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            s = this.commonService.getMagicMode();
                          i.forEach((o) => {
                            const a = (0, l.XK)(
                                o[1240].childs,
                                C.Fv,
                                "1240",
                                s,
                                this.commonService,
                              ),
                              n = Math.max(a.maxHeight[0], a.maxHeight[1]);
                            o[1240].layout.rows = Math.ceil(1.5 * n) + 5;
                          });
                        } else {
                          (0, l.BD)(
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
                          (0, l.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((a) => {
                            const n = (0, l.XK)(
                                a[1240].childs,
                                C.Fv,
                                "1240",
                                i,
                                this.commonService,
                              ),
                              d = Math.max(n.maxHeight[0], n.maxHeight[1]);
                            (a[1240].layout.rows = Math.ceil(1.5 * d) + 3),
                              (this.genericContainerHeight = 1.5 * d * 16 + 48);
                          }),
                            (0, l.BD)(
                              this.gridsterPolicy.body,
                              this.fields,
                              this.fieldViews,
                              this.data,
                              0,
                              0,
                              0,
                              this.commonService,
                            ),
                            (0, l.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ).forEach((a) => {
                              const n = (0, l.XK)(
                                  a[1240].childs,
                                  C.Fv,
                                  "1240",
                                  i,
                                  this.commonService,
                                ),
                                d = Math.max(n.maxHeight[0], n.maxHeight[1]);
                              a[1240].layout.rows = Math.ceil(1.5 * d) + 5;
                            });
                        }
                      }
                      if ("create" == e.type) {
                        let i,
                          t = e.data.viewMap;
                        if (t._id == this.entireCommonViewMap._id) {
                          if (
                            ((this.genericGridsterPolicy.body = structuredClone(
                              t.view.body,
                            )),
                            this.genericFields)
                          ) {
                            let s = e.data.field;
                            for (let o of s) this.genericFields.push(o.data);
                          }
                          if (this.genericFieldViews) {
                            let s = e.data.fieldViews;
                            for (let o of s)
                              this.genericFieldViews.push(o.data);
                          }
                        } else {
                          if (
                            ((this.gridsterPolicy.body = structuredClone(
                              t.view.body,
                            )),
                            this.fields)
                          ) {
                            let s = e.data.field;
                            for (let o of s) this.fields.push(o.data);
                          }
                          if (this.fieldViews) {
                            let s = e.data.fieldViews;
                            for (let o of s) this.fieldViews.push(o.data);
                          }
                        }
                        for (let s of this.genericFieldViews)
                          for (let o of e.data.update)
                            s._id == o.data._id &&
                              ((i = !0), s.view && (s.view = o.data.view));
                        if (this.fieldViews)
                          for (let s of this.fieldViews)
                            for (let o of e.data.update)
                              s._id == o.data._id &&
                                ((i = !1), s.view && (s.view = o.data.view));
                        if ((console.log("found in generic", i), 1 == i)) {
                          (0, l.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const s = (0, l.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            o = this.commonService.getMagicMode();
                          s.forEach((d) => {
                            const r = (0, l.XK)(
                                d[1240].childs,
                                C.Fv,
                                "1240",
                                o,
                                this.commonService,
                              ),
                              u = Math.max(r.maxHeight[0], r.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * u) + 3),
                              (this.genericContainerHeight = 1.5 * u * 16 + 48);
                          });
                          let a = Object.keys(this.genericGridsterPolicy.body),
                            n = 0;
                          for (let d of a)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let r =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              n += r;
                            }
                          for (let d of a)
                            101 == this.genericGridsterPolicy.body[d].fType &&
                              (this.genericGridsterPolicy.body[
                                d
                              ][1240].layout.y = n);
                        } else if (0 == i) {
                          (0, l.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const s = (0, l.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            o = this.commonService.getMagicMode();
                          s.forEach((a) => {
                            const n = (0, l.XK)(
                                a[1240].childs,
                                C.Fv,
                                "1240",
                                o,
                                this.commonService,
                              ),
                              d = Math.max(n.maxHeight[0], n.maxHeight[1]);
                            a[1240].layout.rows = Math.ceil(1.5 * d) + 3;
                          });
                        } else {
                          (0, l.BD)(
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
                          (0, l.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((r) => {
                            const u = (0, l.XK)(
                                r[1240].childs,
                                C.Fv,
                                "1240",
                                s,
                                this.commonService,
                              ),
                              c = Math.max(u.maxHeight[0], u.maxHeight[1]);
                            (r[1240].layout.rows = Math.ceil(1.5 * c) + 3),
                              (this.genericContainerHeight = 1.5 * c * 16 + 48);
                          });
                          let a = Object.keys(this.genericGridsterPolicy.body),
                            n = 0;
                          for (let r of a)
                            if (
                              104 == this.genericGridsterPolicy.body[r].fType
                            ) {
                              let u =
                                this.genericGridsterPolicy.body[r]?.[1240]
                                  ?.layout?.rows;
                              n += u;
                            }
                          for (let r of a)
                            101 == this.genericGridsterPolicy.body[r].fType &&
                              (this.genericGridsterPolicy.body[
                                r
                              ][1240].layout.y = n);
                          (0, l.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          ),
                            (0, l.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ).forEach((r) => {
                              const u = (0, l.XK)(
                                  r[1240].childs,
                                  C.Fv,
                                  "1240",
                                  s,
                                  this.commonService,
                                ),
                                c = Math.max(u.maxHeight[0], u.maxHeight[1]);
                              r[1240].layout.rows = Math.ceil(1.5 * c) + 5;
                            });
                        }
                      }
                      if ("delete" == e.type) {
                        let i,
                          t = e.data.viewMap;
                        t._id == this.entireCommonViewMap._id
                          ? (this.genericGridsterPolicy.body = structuredClone(
                              t.view.body,
                            ))
                          : (this.gridsterPolicy.body = structuredClone(
                              t.view.body,
                            ));
                        for (let s of this.genericFieldViews)
                          for (let o of e.data.fieldViews)
                            s._id == o.data._id &&
                              ((i = !0), s.view && (s.view = o.data.view));
                        if (this.fieldViews)
                          for (let s of this.fieldViews)
                            for (let o of e.data.fieldViews)
                              s._id == o.data._id &&
                                ((i = !1), s.view && (s.view = o.data.view));
                        if ((console.log("found in generic", i), 1 == i)) {
                          (0, l.BD)(
                            this.genericGridsterPolicy.body,
                            this.genericFields,
                            this.genericFieldViews,
                            this.genericdata,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const s = (0, l.qp)(
                              this.genericGridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            o = this.commonService.getMagicMode();
                          s.forEach((d) => {
                            const r = (0, l.XK)(
                                d[1240].childs,
                                C.Fv,
                                "1240",
                                o,
                                this.commonService,
                              ),
                              u = Math.max(r.maxHeight[0], r.maxHeight[1]);
                            (d[1240].layout.rows = Math.ceil(1.5 * u) + 3),
                              (this.genericContainerHeight = 1.5 * u * 16 + 48);
                          });
                          let a = Object.keys(this.genericGridsterPolicy.body),
                            n = 0;
                          for (let d of a)
                            if (
                              104 == this.genericGridsterPolicy.body[d].fType
                            ) {
                              let r =
                                this.genericGridsterPolicy.body[d]?.[1240]
                                  ?.layout?.rows;
                              n += r;
                            }
                          for (let d of a)
                            101 == this.genericGridsterPolicy.body[d].fType &&
                              (this.genericGridsterPolicy.body[
                                d
                              ][1240].layout.y = n);
                        } else if (0 == i) {
                          (0, l.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          );
                          const s = (0, l.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ),
                            o = this.commonService.getMagicMode();
                          s.forEach((a) => {
                            const n = (0, l.XK)(
                                a[1240].childs,
                                C.Fv,
                                "1240",
                                o,
                                this.commonService,
                              ),
                              d = Math.max(n.maxHeight[0], n.maxHeight[1]);
                            a[1240].layout.rows = Math.ceil(1.5 * d) + 5;
                          });
                        } else {
                          (0, l.BD)(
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
                          (0, l.qp)(
                            this.genericGridsterPolicy.body,
                            "1240",
                            26,
                            [],
                          ).forEach((r) => {
                            const u = (0, l.XK)(
                                r[1240].childs,
                                C.Fv,
                                "1240",
                                s,
                                this.commonService,
                              ),
                              c = Math.max(u.maxHeight[0], u.maxHeight[1]);
                            (r[1240].layout.rows = Math.ceil(1.5 * c) + 3),
                              (this.genericContainerHeight = 1.5 * c * 16 + 48);
                          });
                          let a = Object.keys(this.genericGridsterPolicy.body),
                            n = 0;
                          for (let r of a)
                            if (
                              104 == this.genericGridsterPolicy.body[r].fType
                            ) {
                              let u =
                                this.genericGridsterPolicy.body[r]?.[1240]
                                  ?.layout?.rows;
                              n += u;
                            }
                          for (let r of a)
                            101 == this.genericGridsterPolicy.body[r].fType &&
                              (this.genericGridsterPolicy.body[
                                r
                              ][1240].layout.y = n);
                          (0, l.BD)(
                            this.gridsterPolicy.body,
                            this.fields,
                            this.fieldViews,
                            this.data,
                            0,
                            0,
                            0,
                            this.commonService,
                          ),
                            (0, l.qp)(
                              this.gridsterPolicy.body,
                              "1240",
                              26,
                              [],
                            ).forEach((r) => {
                              const u = (0, l.XK)(
                                  r[1240].childs,
                                  C.Fv,
                                  "1240",
                                  s,
                                  this.commonService,
                                ),
                                c = Math.max(u.maxHeight[0], u.maxHeight[1]);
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
              constructor(e, t, i, s, o, a, n) {
                var d = this;
                (this.backendService = e),
                  (this.commonService = t),
                  (this.route = i),
                  (this.activatedRoute = s),
                  (this.snackBar = o),
                  (this.dialog = a),
                  (this.socketService = n),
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
                      let u = r.getAttribute("id") || "0",
                        c = r.querySelector(".grid-stack-content");
                      return "components" == u && "1" == (c ? c.id : "");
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
                      let u = r.getAttribute("id") || "0",
                        c = r.querySelector(".grid-stack-content");
                      return "components" == u && "1" == (c ? c.id : "");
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
                    var r = (function H(g) {
                      return function () {
                        var k = this,
                          e = arguments;
                        return new Promise(function (t, i) {
                          var s = g.apply(k, e);
                          function o(n) {
                            _(s, t, i, o, a, "next", n);
                          }
                          function a(n) {
                            _(s, t, i, o, a, "throw", n);
                          }
                          o(void 0);
                        });
                      };
                    })(function* (u) {
                      let c;
                      const p = d.commonService.getGlobalFormValue(),
                        f = p.oldValue.commonForm1.name,
                        h = p.newValue.commonForm1.subtestnametwo
                          ? p.newValue.commonForm1.subtestnametwo
                          : p.oldValue.commonForm1.subtestnametwo;
                      console.log("runTest for:", f, h, p),
                        d.snackBar.openFromComponent(v.B, {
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
                          const b = yield m.json();
                          (d.reportHtml = b.report),
                            (c = b.result),
                            console.log(
                              "Test started successfully",
                              m,
                              d.reportHtml,
                            ),
                            d.snackBar.openFromComponent(v.B, {
                              duration: 5e3,
                              horizontalPosition: "start",
                              verticalPosition: "bottom",
                              data: {
                                isSuccess: c.includes("passed"),
                                isError: c.includes("failed"),
                                title: `${c}`,
                                message:
                                  h && h.length > 0 && "none" != h
                                    ? `${f}: ${h}`
                                    : `${f}`,
                              },
                            });
                        } else {
                          const b = yield m.json();
                          console.error("Error:", b),
                            alert("Test failed: " + b.details || 0);
                        }
                      } catch (m) {
                        console.error("Request failed:", m);
                      }
                    });
                    return function (u) {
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
                        (0, l.E0)(
                          r,
                          this.genericGridsterPolicy,
                          this.commonService,
                          !0,
                        ));
                    }));
              }
              sendCommand(e) {
                const t = { _id: this.resourceId };
                (t[e.key + ""] = 1),
                  e.fType == C.Pf.STRING && (t[e.key + ""] = "1");
                const i = this.commonService.getUserCredentials();
                this.backendService
                  .updateAPI({
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    data: [t],
                    collection: this.collection,
                    typeId: this.viewMapType,
                    viewMapId: [this.genericViewMapId, this.viewMapId],
                    action: 1,
                  })
                  .subscribe(
                    (o) => {
                      (0, l.wI)(o.data),
                        this.snackBar.openFromComponent(v.B, {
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
                        v.B,
                        (0, l.Wq)([], o.error.message),
                      );
                    },
                  );
              }
              accumulateProperties(e) {
                const t = {};
                for (const i of Object.values(e))
                  if (i && "object" == typeof i)
                    for (const [s, o] of Object.entries(i))
                      null != o && (t[s] = o);
                return t;
              }
              exportData(e) {
                const t = this.commonService.getGlobalFormValue();
                console.log("Export has been called ", t),
                  this.commonService.getGlobalFormValue();
                let s = this.accumulateProperties(t.newValue);
                console.log("export new data", s);
                let o = s;
                (0, l.t1)(this.genericGridsterPolicy.body, o),
                  (0, l.t1)(this.gridsterPolicy.body, o);
                const a = this.commonService.getUserCredentials();
                (o._id = this.resourceId),
                  console.log("Export has been called ", o);
                let n = {
                  orgs_id: a.orgId,
                  users_id: a.userId,
                  roles_id: a.roleId,
                  reporttypes_id: this.viewMapType,
                  data: o,
                  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                };
                console.log("$reportData ", n, o, this.genericGridsterPolicy),
                  (this.snackBarRef = this.snackBar.openFromComponent(v.B, {
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "Exporting Report..." },
                  })),
                  this.backendService.export(n).subscribe(
                    (d) => {
                      console.log("success", d);
                      const r = d.headers.get("Content-Disposition");
                      let u = "default_name.xlsx";
                      if (r) {
                        const f = r.match(/filename="?([^"]+)"?/);
                        console.log("$contentDisposition ", r, f),
                          f && f[1] && (u = f[1]);
                      }
                      this.snackBarRef && this.snackBarRef.dismiss();
                      const c = window.URL.createObjectURL(d.body),
                        p = document.createElement("a");
                      (p.href = c),
                        (p.download = u),
                        p.click(),
                        window.URL.revokeObjectURL(c),
                        this.snackBar.openFromComponent(v.B, {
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
                          v.B,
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
                const t = new FileReader();
                (t.onload = () => {
                  try {
                    const i = JSON.parse(t.result);
                    console.error("Error message:", i.message),
                      this.snackBar.openFromComponent(v.B, {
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
                  (t.onerror = () => {
                    console.error("Error reading the Blob error response");
                  }),
                  t.readAsText(e);
              }
              updateAsset(e) {
                const t = this.commonService.getGlobalFormValue(),
                  i = (0, l.zx)(t.oldValue, t.newValue),
                  d =
                    (Object.keys(i),
                    (0, l.cg)(t.oldValue, t.newValue),
                    this.commonService
                      .getNavbarFieldsData()
                      .find((u) => u.key == this.collection)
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
                          valRepresentation: 2,
                        },
                      },
                    },
                  })
                  .afterClosed()
                  .subscribe((u) => {
                    if (!(0, l.p)(u)) {
                      const c = this.commonService.getUserCredentials();
                      let p = {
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
                        this.backendService.importResourceType(p).subscribe(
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
                                ? (this.snackBar.openFromComponent(v.B, {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {
                                      isSuccess: !0,
                                      title: `${d} Updated Successfully`,
                                    },
                                  }),
                                  this.globalFetch({}))
                                : this.snackBar.openFromComponent(v.B, {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {
                                      isInfo: !0,
                                      title: `${d} is up to date`,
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
                                v.B,
                                (0, l.Wq)(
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
                const t = this.commonService.getGlobalFormValue(),
                  i = (0, l.zx)(t.oldValue, t.newValue),
                  s = Object.keys(i),
                  o = (0, l.cg)(t.oldValue, t.newValue);
                this.commonService
                  .getNavbarFieldsData()
                  .find((r) => r.key == this.collection)
                  ?.name?.slice(0, -1),
                  console.log("publishing asset ", i, o, t),
                  s.length > 0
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
                        .subscribe((u) => {
                          (0, l.p)(u) || this.callExportApi(o);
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
                        .subscribe((u) => {
                          (0, l.p)(u) || this.callExportApi(o);
                        });
              }
              callExportApi(e) {
                console.log("$CALLEXPORT API ", e);
                const t = this.commonService.getUserCredentials(),
                  o = this.commonService
                    .getNavbarFieldsData()
                    .find((n) => n.key == this.collection)
                    ?.name?.slice(0, -1);
                let a = {
                  orgs_id: t.orgId,
                  users_id: t.userId,
                  roles_id: t.roleId,
                  source: this.collection,
                  resource_id: this.resourceId,
                };
                (this.bodyContainer.nativeElement.style.display = "none"),
                  (this.isBodyLoading = !0),
                  this.backendService.publishAsset(a).subscribe(
                    (n) => {
                      console.log("$Asset successfully published ", n),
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
                        this.snackBar.openFromComponent(v.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: `${o} Published Successfully`,
                          },
                        });
                      const d = this.activatedRoute.snapshot.queryParams;
                      let r = this.commonService.getDeveloperMode();
                      this.route.navigate(["/list"], {
                        queryParams: {
                          collection: d.collection,
                          collectionId: d.collectionId,
                          tabId: d.tabId,
                          developer: r,
                        },
                      });
                    },
                    (n) => {
                      console.log("$Asset published error", n),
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
                          v.B,
                          (0, l.Wq)(
                            [],
                            n.error?.message || "An Error occurred ",
                          ),
                        );
                    },
                  );
              }
              navigateToDeviceDetailPage(e) {
                let t = this.commonService.getDeveloperMode(),
                  i = this.commonService.getDeveloperAccess();
                1 == t &&
                  0 == i &&
                  ((t = !1),
                  this.commonService.setDeveloperModeSubscription(t));
                const o = this.commonService.getNavbarFields().devices;
                let a = `detail?collection=devices&magic=true&tabId=${o}&collectionId=${o}&developer=${t}&typeId=${this.resourceId}`;
                this.commonService.setDbConfig({ collectionType: !0 }),
                  this.commonService.setMagicModeToggle({ isMagicEnabled: !0 }),
                  this.route
                    .navigateByUrl("/loader", { skipLocationChange: !1 })
                    .then(() => {
                      this.route.navigateByUrl(a);
                    });
              }
              getViewMap(e, t, i, s) {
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
                  0 != t &&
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
                    (n) => {
                      (this.getViewMapResult = n),
                        this.processViewMapResponse(n, s, t),
                        (this.noViewMapFound = !1);
                    },
                    (n) => {
                      (this.isLoading = !1), (this.noViewMapFound = !0);
                    },
                  );
              }
              processViewMapResponse(e, t, i, s) {
                let o;
                (this.isLoading = !1),
                  null == this.viewMapTypes &&
                    (this.viewMapTypes.push([]), this.viewMapTypes.push([]));
                let a = 0,
                  n = {},
                  d = !1;
                if (
                  (e.result.viewmaps.forEach((r) => {
                    2 == r.viewType && (a += 1);
                  }),
                  (this.noViewMapFound =
                    !this.isMagicModeEnabled &&
                    "workflows" != this.collection &&
                    1 == a &&
                    null == t),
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
                          (n = r),
                          (d = !0),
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
                    let w = [];
                    (0, l.aH)(this.widgetViewMaps, o.view.body, w),
                      (0, l.aH)(this.widgetViewMaps, o.view.header, w),
                      w.forEach((I) => {
                        let P = this.widgetViewMaps.find((F) => F._id == I);
                        this.widgetViewMapsInType.push(structuredClone(P));
                      }),
                      this.widgetViewMapsInType.forEach((I) => {
                        if (void 0 !== f) {
                          const [P, F, x, he, ue] = (0, l.BT)(
                            I.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          M.push(...F);
                        }
                        (b = { ...b, ...r }), (this.canvasKeysInType = f);
                      });
                  }
                  this.commonService.setCompleteViewMap(o),
                    (this.viewMap = structuredClone(o.view)),
                    this.commonService.setViewDetails(
                      this.viewMap,
                      this.viewMapId,
                    );
                  const [r, u, c, p, f, h] = (0, l.BT)(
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
                    b = r,
                    M = u || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, l.YW)(
                      o.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(m, b, M, i, s, h);
                }
                d && this.getGenericViewMap(n, s);
              }
              getGenericViewMap(e, t) {
                this.commonService.getUserCredentials();
                let o = e;
                if (null != o) {
                  if (this.widgetViewMaps.length > 0) {
                    let m = [];
                    (0, l.aH)(this.widgetViewMaps, o.view.body, m),
                      (0, l.aH)(this.widgetViewMaps, o.view.header, m),
                      m.forEach((b) => {
                        let M = this.widgetViewMaps.find((w) => w._id == b);
                        M &&
                          this.widgetViewMapsInCommon.push(structuredClone(M));
                      }),
                      this.widgetViewMapsInCommon.forEach((b) => {
                        if (((this.getFieldViewIds = []), void 0 !== u)) {
                          const [M, w, I, P, F] = (0, l.BT)(
                            b.view,
                            {},
                            [],
                            [],
                            [],
                            {},
                            [],
                          );
                          h.push(...w);
                        }
                        (f = { ...f, ...a }), (this.canvasKeysInCommon = u);
                      });
                  }
                  (this.genericViewMapId = o._id),
                    this.commonService.setCompleteViewMap(o),
                    (this.genericViewMap = structuredClone(o.view)),
                    this.commonService.setViewDetails(
                      this.genericViewMap,
                      this.genericViewMapId,
                    );
                  const [a, n, d, r, u, c] = (0, l.BT)(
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
                    h = n || [];
                  this.otherViewMaps.length > 0 &&
                    ((0, l.YW)(
                      o.view.body,
                      this.otherViewMaps,
                      this.otherViewMapsMappedAgainstFieldId,
                    ),
                    this.commonService.setOtherViewMaps(
                      this.otherViewMapsMappedAgainstFieldId,
                    )),
                    this.getViewData(p, f, h, !0, t, c);
                }
              }
              getViewData(e, t, i, s, o, a) {
                let n = (0, l.ZN)(t, "", [], e, "", "", "");
                const d = this.commonService.getUserCredentials(),
                  r = (0, l.p)(o?.readSource) ? 0 : o?.readSource;
                if (Object.keys(n).length > 1) {
                  n = this.resourceId
                    ? { ...n, query: `_id eq '${this.resourceId}' ` }
                    : { ...n, query: "_id eq 'readResource' " };
                  const u = {
                    orgs_id: d.orgId,
                    users_id: d.userId,
                    roles_id: d.roleId,
                    fields: n,
                    fieldViews: i.filter((c) => null != c),
                    conditionSource: `getSource eq ${s && null != this.commonReadSource ? this.commonReadSource : null != this.typeReadSource ? this.typeReadSource : r}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(u).subscribe(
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
                        (s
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
                          const p = this.commonService.getNavbarPolicy().body;
                          (0, l.ln)(p, this.navigationKey);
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
                      if (((0, l.fV)(this.commonService), s)) {
                        if (
                          ((this.widgetFieldsInCommon = c.result.fields.filter(
                            (h) => 109 == h.fType,
                          )),
                          (this.widgetCardFieldsInCommon =
                            c.result.fields.filter((h) => 15 == h.fType)),
                          void 0 !== this.canvasKeysInCommon &&
                            this.canvasKeysInCommon.length > 0)
                        ) {
                          let h = this.getCanvasChilds(
                            this.genericGridsterPolicy.body,
                            this.canvasKeysInCommon[0],
                          );
                          this.canvasKeysInCommon.forEach((b) => {
                            (this.widgetDataPerCanvasKeyInCommon[b] = {}),
                              (this.widgetDataPerCanvasKeyInCommon[b] =
                                c.result.data[b]);
                          }),
                            Object.keys(h || {}).forEach((b) => {
                              Object.keys(this.widgetViewMapsInCommon).forEach(
                                (w) => {
                                  this.widgetViewMapsInCommon[w]._id ==
                                    h[b].viewMapId &&
                                    (this.widgetsViewMapPerCardInCommon[b] =
                                      structuredClone(
                                        this.widgetViewMapsInCommon[w],
                                      ));
                                },
                              );
                            });
                        }
                        let p = Object.keys(this.widgetsViewMapPerCardInCommon),
                          f = [];
                        c.result.fields.forEach((h) => {
                          "widgets" == h.dbConfig.source && f.push(h);
                        }),
                          p.forEach((h, m) => {
                            let M = this.widgetCardFieldsInCommon.filter(
                                (P) => P._id == h,
                              )[0].value,
                              w = this.widgetsViewMapPerCardInCommon[h],
                              I = c.result.data[
                                this.canvasKeysInCommon[0]
                              ].filter((P) => P._id == M)[0];
                            (this.widgetDataPerIdInCommon[h] = I),
                              (0, l.BD)(
                                w.view.header,
                                structuredClone(f),
                                c.result.fieldView,
                                structuredClone(I),
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInCommon,
                          );
                      } else {
                        if (
                          ((this.widgetFieldsInType = c.result.fields.filter(
                            (h) => 109 == h.fType,
                          )),
                          (this.widgetCardFieldsInType = c.result.fields.filter(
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
                          for (let b of this.canvasKeysInType) {
                            let M = this.getCanvasChilds(
                              this.gridsterPolicy.body,
                              b,
                            );
                            h = { ...h, ...M };
                          }
                          Object.keys(h || {}).forEach((b) => {
                            Object.keys(this.widgetViewMapsInType).forEach(
                              (w) => {
                                this.widgetViewMapsInType[w]._id ==
                                  h[b].viewMapId &&
                                  (this.widgetsViewMapPerCardInType[b] =
                                    structuredClone(
                                      this.widgetViewMapsInType[w],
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
                        let p = Object.keys(this.widgetsViewMapPerCardInType),
                          f = [];
                        c.result.fields.forEach((h) => {
                          "widgets" == h.dbConfig.source && f.push(h);
                        }),
                          p.forEach((h, m) => {
                            let M = this.widgetCardFieldsInType.filter(
                              (P) => P._id == h,
                            )[0].value;
                            Array.isArray(M) && (M = M[0]);
                            let w = this.widgetsViewMapPerCardInType[h],
                              I = {};
                            this.canvasKeysInType.forEach((P) => {
                              c.result.data[P].forEach((x) => {
                                x._id == M && (I = structuredClone(x));
                              });
                            }),
                              (this.widgetDataPerIdInType[h] =
                                structuredClone(I)),
                              (0, l.BD)(
                                w.view.header,
                                structuredClone(f),
                                structuredClone(c.result.fieldView),
                                structuredClone(I),
                              );
                          }),
                          this.commonService.setWidgetData(
                            this.widgetDataPerIdInType,
                          ),
                          this.widgetReadInType(c.result.data);
                      }
                      s
                        ? this.restoreLayoutOfGenericPolicy()
                        : this.restoreLayoutOfTypePolicy(),
                        a &&
                          Object.keys(a).length > 0 &&
                          this.fetchTabData(a, c.result.fieldView),
                        this.genericGridsterPolicy &&
                          ((this.foundValueTypeField = (0, l.ln)(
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
                  let a = e[o],
                    n = "",
                    d = 1 / 0;
                  for (let u of a)
                    null != s[u] &&
                      s[u].x < d &&
                      ((n = s[u].field_id), (d = s[u].x));
                  let r = {
                    tabKey: n,
                    viewMapId: "00000058",
                    tabContainerId: o,
                  };
                  if (r.tabKey && r.viewMapId && r.tabContainerId) {
                    let u = {},
                      c = !1;
                    this.entireTypeViewMap &&
                    this.entireTypeViewMap._id == r.viewMapId
                      ? (u = structuredClone(this.entireTypeViewMap))
                      : this.entireCommonViewMap &&
                        this.entireCommonViewMap._id == r.viewMapId &&
                        ((c = !0),
                        (u = structuredClone(this.entireCommonViewMap)));
                    let p = u.view?.body[r.tabContainerId]?.childs;
                    if (p) {
                      let f = p[r.tabKey].childs;
                      if ((console.log("This is the viewMap", f), f)) {
                        let h = {},
                          m = [];
                        (0, l.t0)(f, h, m, "", [], []),
                          this.getTabData("", h, m, r, c),
                          console.log("These are the keys", h, m, f);
                      }
                    }
                  }
                }
              }
              widgetReadInType(e) {
                this.widgetCardFieldsInType.forEach((t) => {
                  let i = this.widgetsViewMapPerCardInType[t._id];
                  const [s, o, a, n, d] = (0, l.BT)(i.view, {}, []);
                  let r = Object.keys(s);
                  this.widgetFieldsInType.forEach((u) => {
                    if (r.includes(u.key)) {
                      let c = t.value;
                      Array.isArray(c) && (c = c[0]);
                      let p = [];
                      this.canvasKeysInType.forEach((w) => {
                        e[w].forEach((P) => {
                          P._id == c && (p = P);
                        });
                      });
                      let f = p;
                      const h = this.commonService.getUserCredentials(),
                        m = {
                          orgs_id: h.orgId,
                          users_id: h.userId,
                          roles_id: h.roleId,
                          resourceId: f?._id,
                          fields: {},
                        };
                      m.fields[u.key] = 1;
                      let b = `[${f?.parameters?.map((w) => `'${w}'`).join(",")}]`,
                        M = `[${f?.resourceId.map((w) => `'${w}'`).join(",")}]`;
                      (m.fields.query = `parameters in ${b} and timeRange eq ${f?.timeRange} and resourceId in ${M} and source eq '${f?.source}' and mathOperation eq '${f?.mathOperation}'`),
                        this.backendService.readWidget(m).subscribe((w) => {
                          let I = f.options;
                          (I.series.data = w.body.result.data[u.key]),
                            (0, l.DG)(i.view.body, u.key, I),
                            this.commonService.setWidgetDataListener(t._id);
                        });
                    }
                  });
                });
              }
              widgetReadInCommon(e) {
                this.widgetCardFieldsInCommon.forEach((t) => {
                  let i = this.widgetsViewMapPerCardInCommon[t._id];
                  console.log("widgetCardViewMap ", i);
                  const [s, o, a, n, d] = (0, l.BT)(i?.view, {}, []);
                  let r = Object.keys(s);
                  this.widgetFieldsInCommon.forEach((u) => {
                    if (r.includes(u.key)) {
                      console.log("This is the viewMap");
                      let c = t.value,
                        p = [];
                      this.canvasKeysInCommon.forEach((w) => {
                        p = e[w].filter((I) => I._id == c);
                      });
                      let f = p[0];
                      const h = this.commonService.getUserCredentials(),
                        m = {
                          orgs_id: h.orgId,
                          users_id: h.userId,
                          roles_id: h.roleId,
                          resourceId: f?._id,
                          fields: {},
                        };
                      m.fields[u.key] = 1;
                      let b = `[${f?.parameters?.map((w) => `'${w}'`).join(",")}]`,
                        M = `[${f?.resourceId.map((w) => `'${w}'`).join(",")}]`;
                      (m.fields.query = `parameters in ${b} and timeRange eq ${f?.timeRange} and resourceId in ${M} and source eq '${f?.source}' and mathOperation eq '${f?.mathOperation}'`),
                        this.backendService.readWidget(m).subscribe((w) => {
                          let I = f.options;
                          (I.series.data = w.body.result.data[u.key]),
                            (0, l.DG)(i.view.body, u.key, I),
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
                      !(0, l.p)(e[i].childs) &&
                      void 0 !== e[i].childs
                    )
                      return e[i].childs;
                    if (!(0, l.p)(e[i].childs) && void 0 !== e[i].childs) {
                      let s = this.getCanvasChilds(e[i].childs, t);
                      if (s) return s;
                    }
                  }
              }
              makePolicy() {
                (this.gridsterPolicy.header = structuredClone(
                  this.viewMap.header,
                )),
                  (0, l.BD)(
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
                    (0, l.BD)(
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
                const e = (0, l.qp)(
                    this.genericGridsterPolicy.body,
                    "1240",
                    26,
                    [],
                  ),
                  t = this.isMagicModeEnabled;
                e.forEach((i) => {
                  const s = (0, l.XK)(
                      i[1240].childs,
                      C.Fv,
                      "1240",
                      t,
                      this.commonService,
                    ),
                    o = Math.max(s.maxHeight[0], s.maxHeight[1]);
                  (i[1240].layout.rows = Math.ceil(1.5 * o) + 3),
                    (this.genericContainerHeight = 1.5 * o * 16 + 48);
                });
              }
              restoreLayoutOfTypePolicy() {
                if (this.gridsterPolicy.body) {
                  const e = (0, l.qp)(this.gridsterPolicy.body, "1240", 26, []),
                    t = this.isMagicModeEnabled;
                  e.forEach((i) => {
                    const s = (0, l.XK)(
                        i[1240].childs,
                        C.Fv,
                        "1240",
                        t,
                        this.commonService,
                      ),
                      o = Math.max(s.maxHeight[0], s.maxHeight[1]);
                    i[1240].layout.rows = Math.ceil(1.5 * o) + 5;
                  });
                }
              }
              makeGenericPolicy() {
                (this.genericGridsterPolicy.header = structuredClone(
                  this.genericViewMap.header,
                )),
                  (0, l.BD)(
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
                          const t =
                            this.commonService.getselectElementForAddResource();
                          this.genericGridsterPolicy.header[e] &&
                            (this.genericGridsterPolicy.header[e].fValue =
                              `Add ${t?.name}`),
                            this.genericGridsterPolicy.header[e][1240] &&
                              (this.genericGridsterPolicy.header[
                                e
                              ][1240].fValue = `Add ${t?.name}`);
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
                  (0, l.BD)(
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
                  const s = (0, l.zx)(i.oldValue, i.newValue, !1);
                  let o = Object.keys(s),
                    a = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      o,
                    );
                  o.length > 0 &&
                    (a = a.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, o),
                    ));
                  let n = C.an;
                  const d = Object.keys(s);
                  for (let r of d) {
                    const u = a.find((c) => c[r]);
                    if (
                      u &&
                      ((n = (0, l.dl)(u[r], s, r, this.snackBar)), n === C.an)
                    )
                      return;
                  }
                  if (n === C.MR) {
                    const r = this.commonService.getUserCredentials(),
                      u = {
                        orgs_id: r.orgId,
                        users_id: r.userId,
                        roles_id: r.roleId,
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
                      this.backendService.write(u).subscribe(
                        (c) => {
                          let p = (0, l.wI)(c.data);
                          if (p.success) {
                            let f = !1;
                            if (
                              (c.data.forEach((h) => {
                                C.UP.includes(h.status) ||
                                  ((f = !0),
                                  this.snackBar.openFromComponent(
                                    v.B,
                                    (0, l.Wq)([], h.message, "write"),
                                  ));
                              }),
                              !f)
                            ) {
                              this.commonService.resetGlobalFormValue();
                              const h =
                                this.activatedRoute.snapshot.queryParams;
                              let m = this.commonService.getDeveloperMode(),
                                b = this.commonService.getDeveloperAccess();
                              1 == m &&
                                0 == b &&
                                ((m = !1),
                                this.commonService.setDeveloperModeSubscription(
                                  m,
                                )),
                                this.snackBar.openFromComponent(
                                  v.B,
                                  (0, l.Wq)(c.data, c.message),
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
                                v.B,
                                (0, l.Wq)(
                                  [],
                                  c.data[p.failedIndex || 0].message,
                                  "write",
                                ),
                              );
                        },
                        (c) => {
                          this.snackBar.openFromComponent(
                            v.B,
                            (0, l.Wq)([], c.error.message),
                          );
                        },
                      )),
                      console.log("Add Record has been called");
                  } else
                    this.snackBar.openFromComponent(
                      v.B,
                      (0, l.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addResource(e) {
                if ("addResource" == this.resourceId) {
                  let i = this.commonService.getGlobalFormValue();
                  const s = (0, l.zx)(i.oldValue, i.newValue, !1);
                  let o = Object.keys(s),
                    a = this.findMatchingFields(
                      this.genericGridsterPolicy.body,
                      o,
                    );
                  o.length > 0 &&
                    (a = a.concat(
                      this.findMatchingFields(this.gridsterPolicy.body, o),
                    ));
                  let n = C.an;
                  const d = Object.keys(s);
                  for (let r of d) {
                    const u = a.find((c) => c[r]);
                    if (
                      u &&
                      ((n = (0, l.dl)(u[r], s, r, this.snackBar)), n === C.an)
                    )
                      return;
                  }
                  if (n === C.MR) {
                    s[
                      this.collection.substring(0, this.collection.length - 1) +
                        "types_id"
                    ] = this.resourceType;
                    const u = this.commonService.getUserCredentials(),
                      c = {
                        orgs_id: u.orgId,
                        users_id: u.userId,
                        roles_id: u.roleId,
                        data: [s],
                        collection: this.collection,
                        viewMapId: [this.genericViewMapId],
                        action: 1,
                        typeId: this.resourceType,
                      };
                    this.viewMapId && c.viewMapId.push(this.viewMapId),
                      Object.keys(s).length > 0 &&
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
                            let f = (0, l.wI)(p.data);
                            if (f.success) {
                              let h = !1,
                                m = this.commonService.getDeveloperMode(),
                                b = this.commonService.getDeveloperAccess();
                              if (
                                (1 == m &&
                                  0 == b &&
                                  ((m = !1),
                                  this.commonService.setDeveloperModeSubscription(
                                    m,
                                  )),
                                p.data.forEach((M) => {
                                  C.UP.includes(M.status) ||
                                    ((h = !0),
                                    this.snackBar.openFromComponent(
                                      v.B,
                                      (0, l.Wq)([], M.message, "write"),
                                    ));
                                }),
                                h)
                              )
                                this.snackBar.openFromComponent(
                                  v.B,
                                  (0, l.Wq)([], p.data[0].message, "write"),
                                );
                              else {
                                this.snackBar.openFromComponent(
                                  v.B,
                                  (0, l.Wq)(p.data, p.message),
                                );
                                const M =
                                  this.activatedRoute.snapshot.queryParams;
                                if (
                                  (this.route.navigate(["/list"], {
                                    queryParams: {
                                      collection: M.collection,
                                      collectionId: M.collectionId,
                                      tabId: M.tabId,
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
                                  v.B,
                                  (0, l.Wq)(
                                    [],
                                    p.data[f.failedIndex || 0].message,
                                    "write",
                                  ),
                                );
                          },
                          (p) => {
                            console.log("!! error from updateAPI"),
                              this.snackBar.openFromComponent(
                                v.B,
                                (0, l.Wq)([], p.error.message),
                              );
                          },
                        ));
                  } else
                    this.snackBar.openFromComponent(
                      v.B,
                      (0, l.Wq)([], "No data to save", "write"),
                    );
                } else this.globalSubmit(e);
              }
              addWidgetModal(e) {
                if (!this.isMagicModeEnabled) {
                  let t,
                    i,
                    s = {};
                  if (void 0 !== this.genericGridsterPolicy) {
                    let a = (0, l.yN)(
                      e.resourceId,
                      this.genericGridsterPolicy.body,
                    );
                    void 0 !== a && (t = a);
                  }
                  if (void 0 !== this.gridsterPolicy && !this.noViewMapFound) {
                    let a = (0, l.yN)(e.resourceId, this.gridsterPolicy.body);
                    void 0 !== a && (i = a);
                  }
                  if (void 0 !== t && null == i) {
                    let a = [];
                    Object.keys(t.childs).forEach((d) => {
                      a.push(t.childs[d][1240].layout);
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
                        existingWidgetDimension: a,
                      });
                  } else if (null == t && void 0 !== i) {
                    let a = [];
                    Object.keys(i.childs).forEach((d) => {
                      a.push(i.childs[d][1240].layout);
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
                        existingWidgetDimension: a,
                      });
                  } else console.error("No Canvas Found");
                  this.dialog.open($.I, {
                    height: "75vh",
                    width: "60vw",
                    data: s,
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
                const t = this.commonService.getGlobalFormValue(),
                  i = (0, l.zx)(t.oldValue, t.newValue);
                console.log("Global Submit has been called", t);
                let s = Object.keys(i),
                  o = this.findMatchingFields(
                    this.genericGridsterPolicy.body,
                    s,
                  );
                s.length > 0 &&
                  (o = o.concat(
                    this.findMatchingFields(this.gridsterPolicy.body, s),
                  ));
                let a = C.MR;
                if (!this.isMagicModeEnabled) {
                  const d = Object.keys(i);
                  for (let r of d) {
                    const u = o.find((c) => c[r]);
                    if (
                      u &&
                      ((a = (0, l.dl)(u[r], i, r, this.snackBar)), a === C.an)
                    )
                      return;
                  }
                }
                if (0 == Object.keys(i).length)
                  return void this.snackBar.openFromComponent(v.B, {
                    duration: 2e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: { isInfo: !0, title: "No changes to save" },
                  });
                let n = {};
                if (
                  ((n =
                    (0, l.p)(e.partialEdit) || e.partialEdit
                      ? i
                      : (0, l.cg)(t.oldValue, t.newValue)),
                  a === C.MR)
                ) {
                  const d = this.commonService.getUserCredentials();
                  i._id = this.resourceId;
                  let r = {
                    orgs_id: d.orgId,
                    users_id: d.userId,
                    roles_id: d.roleId,
                    data: [n],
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
                      (u) => {
                        let c = (0, l.wI)(u.data);
                        if (c.success) {
                          const p = u.data[0].data;
                          (this.data = { ...this.data, ...p }),
                            (this.genericdata = { ...this.genericdata, ...p }),
                            this.viewMap &&
                              (this.makePolicy(),
                              this.restoreLayoutOfTypePolicy()),
                            this.makeGenericPolicy(),
                            this.restoreLayoutOfGenericPolicy(),
                            this.commonService.resetGlobalFormValue(),
                            this.snackBar.openFromComponent(
                              v.B,
                              (0, l.Wq)(u.data, u.message),
                            );
                        } else
                          this.snackBar.openFromComponent(
                            v.B,
                            (0, l.Wq)([], u.data[c.failedIndex || 0].message),
                          );
                      },
                      (u) => {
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
                            v.B,
                            (0, l.Wq)([], ""),
                          );
                      },
                    );
                }
              }
              findMatchingFields(e, t) {
                let i = [];
                for (const s in e) {
                  const o = e[s];
                  let a;
                  if (
                    (o.key &&
                      ((a = t.indexOf(o.key)),
                      -1 !== a && (i.push({ [o.key]: o }), t.splice(a, 1))),
                    o.childs)
                  ) {
                    const n = this.findMatchingFields(o.childs, t);
                    i = i.concat(n);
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
                      ? ((t = (0, l.QM)(
                          this.entireCommonViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireCommonViewMap))
                      : !s &&
                        o &&
                        ((t = (0, l.QM)(
                          this.entireTypeViewMap.view.body,
                          e.fieldviews_id,
                        )),
                        (i = this.entireTypeViewMap)),
                    t)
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
                          let u = (0, l.wI)(r.data);
                          u.success
                            ? this.updateResource(e, i, s, o)
                            : this.snackBar.openFromComponent(
                                v.B,
                                (0, l.Wq)(
                                  [],
                                  r.data[u.failedIndex || 0].message,
                                ),
                              );
                        },
                        (r) => {},
                      );
                  }
                }
              }
              updateResource(e, t, i, s) {
                let n,
                  o = [],
                  a = [];
                i && !s
                  ? ((a = structuredClone(this.widgetCardFieldsInCommon)),
                    (n = this.widgetDataPerCanvasKeyInCommon))
                  : !i &&
                    s &&
                    ((a = structuredClone(this.widgetCardFieldsInType)),
                    (n = this.widgetDataPerCanvasKeyInType));
                let d = {};
                void 0 !== n[e.canvasId] &&
                  n[e.canvasId].forEach((c) => {
                    c._id !== e.resourceId && o.push(c._id);
                  }),
                  (d._id = this.resourceId),
                  (d[e.canvasId] = o);
                const r = this.commonService.getUserCredentials(),
                  u = {
                    orgs_id: r.orgId,
                    users_id: r.userId,
                    roles_id: r.roleId,
                    data: [d],
                    collection: this.collection,
                    viewMapId: t._id,
                    action: 1,
                  };
                void 0 !== this.viewMapType && (u.typeId = this.viewMapType),
                  this.backendService.updateAPI(u).subscribe(
                    (c) => {
                      let p = (0, l.wI)(c.data);
                      p.success ||
                        this.snackBar.openFromComponent(
                          v.B,
                          (0, l.Wq)([], c.data[p.failedIndex || 0].message),
                        );
                    },
                    (c) => {},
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
              getTabData(e, t, i, s, o, a) {
                console.log(
                  "$getting generic view map",
                  o,
                  structuredClone(a),
                  s,
                );
                let n = (0, l.ZN)(t, "", [], e, "", "", "");
                const d = this.commonService.getUserCredentials(),
                  r = (0, l.p)(a?.readSource) ? 0 : a?.readSource;
                if (Object.keys(n).length > 1) {
                  const u = {
                    orgs_id: d.orgId,
                    users_id: d.userId,
                    roles_id: d.roleId,
                    fields: { ...n, query: `_id eq '${this.resourceId}' ` },
                    fieldViews: i.filter((c) => null != c),
                    conditionSource: `getSource eq ${r}`,
                    collection: this.collection,
                  };
                  this.backendService.readv4(u).subscribe(
                    (c) => {
                      if (
                        (o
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
                        o)
                      ) {
                        (0, l.BD)(
                          this.genericGridsterPolicy.body[
                            s.tabContainerId
                          ][1240].childs[s.tabKey].childs,
                          c.result.fields,
                          c.result.fieldView,
                          this.genericdata,
                          0,
                          0,
                          0,
                          this.commonService,
                        );
                        const p = (0, l.qp)(
                            this.genericGridsterPolicy.body[
                              s.tabContainerId
                            ][1240].childs[s.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          f = this.commonService.getMagicMode();
                        p.forEach((h) => {
                          const m = (0, l.XK)(
                              h[1240].childs,
                              C.Fv,
                              "1240",
                              f,
                              this.commonService,
                            ),
                            b = Math.max(m.maxHeight[0], m.maxHeight[1]);
                          h[1240].layout.rows = Math.ceil(1.5 * b) + 5;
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
                        (0, l.BD)(
                          this.gridsterPolicy.body[s.tabContainerId][1240]
                            .childs[s.tabKey].childs,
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
                        const p = (0, l.qp)(
                            this.gridsterPolicy.body[s.tabContainerId][1240]
                              .childs[s.tabKey].childs,
                            "1240",
                            26,
                            [],
                          ),
                          f = this.commonService.getMagicMode();
                        p.forEach((h) => {
                          const m = (0, l.XK)(
                              h[1240].childs,
                              C.Fv,
                              "1240",
                              f,
                              this.commonService,
                            ),
                            b = Math.max(m.maxHeight[0], m.maxHeight[1]);
                          h[1240].layout.rows = Math.ceil(1.5 * b) + 5;
                        }),
                          (s.type = "policy"),
                          console.log("SETTING TAB POLICY", s),
                          this.commonService.setTabPolicy(s),
                          this.commonService.emitGridster(this.gridsterPolicy),
                          this.commonService.setMagicModeLoaderListener(!1);
                      }
                      console.log("ADDINGAFECTE"),
                        (0, l.fV)(this.commonService);
                    },
                    (c) => {
                      console.log("!! error from read", c),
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
                this.snackBar.openFromComponent(v.B, (0, l.Wq)([], e));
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
                    (this.snackBar.openFromComponent(v.B, {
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
                }, C.Fb);
              }
              setBreadCrumb(e, t, i, s) {
                const o = { name: e.name, url: t, params: i };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  console.log(
                    "Main component.ts common setBreadCrumb ",
                    this.breadcrumb,
                    " crumb ",
                    o,
                  ),
                  (0, l.kT)(
                    this.route.url,
                    this.breadcrumb[this.breadcrumb.length - 2],
                  ))
                )
                  console.log("Detail component common if condition"),
                    (s =
                      JSON.parse(sessionStorage.getItem("poppedItem")) || []),
                    s?.push(this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.breadcrumb = this.breadcrumb.splice(
                      0,
                      this.breadcrumb.length - 1,
                    ));
                else {
                  const a = this.breadcrumb[this.breadcrumb.length - 1],
                    n = this.breadcrumb[this.breadcrumb.length - 2];
                  console.log("Detail component else common is here", a),
                    (!this.breadcrumb.length ||
                      (a &&
                        o &&
                        a.params.collectionId != o.params.collectionId) ||
                      a.params.tabId != o.params.tabId ||
                      (n && "graphical" == n.url && o.url == a.url) ||
                      (o.url != a.url &&
                        o.params.collectionId == a.params.collectionId)) &&
                      (console.log(
                        "Detail component.ts common else inside if stasified",
                      ),
                      ((n && "graphical" == n.url && o.url == a.url) ||
                        (a.params.collectionId != o.params.collectionId &&
                          a.params.tabId != o.params.tabId)) &&
                        this.breadcrumb.pop(),
                      console.log(
                        "Detail component.ts common breadcrumb ",
                        this.breadcrumb,
                      ),
                      this.breadcrumb.push(o));
                }
                this.commonService.setBreadcrumb(this.breadcrumb, s);
              }
              showReport(e) {
                if (this.reportHtml) {
                  const t = new Blob([this.reportHtml], { type: "text/html" }),
                    i = URL.createObjectURL(t);
                  window.open(i, "_blank");
                } else
                  this.snackBar.openFromComponent(v.B, {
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
              static #e = (this.ɵfac = function (t) {
                return new (t || g)(
                  y.Y36(R.v),
                  y.Y36(A.v),
                  y.Y36(S.F0),
                  y.Y36(S.gz),
                  y.Y36(O.ux),
                  y.Y36(B.uw),
                  y.Y36(U.$),
                );
              });
              static #i = (this.ɵcmp = y.Xpm({
                type: g,
                selectors: [["app-detail-view"]],
                viewQuery: function (t, i) {
                  if ((1 & t && y.Gf(Y, 5), 2 & t)) {
                    let s;
                    y.iGM((s = y.CRH())) && (i.bodyContainer = s.first);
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
                template: function (t, i) {
                  1 & t &&
                    (y.TgZ(0, "div", 0, 1),
                    y.YNc(2, Z, 1, 0, "app-breadcrumb", 2),
                    y.YNc(3, X, 2, 1, "div", 3),
                    y.TgZ(4, "div", 4),
                    y.YNc(5, Q, 2, 1, "div", 5),
                    y.YNc(6, ie, 1, 18, "app-ui-builder", 6),
                    y.YNc(7, te, 1, 11, "app-ui-builder", 7),
                    y.qZA()(),
                    y.YNc(8, se, 1, 0, "div", 8)),
                    2 & t &&
                      (y.xp6(2),
                      y.Q6J("ngIf", !i.isMagicModeEnabled),
                      y.xp6(1),
                      y.Q6J("ngIf", !i.isMagicModeEnabled),
                      y.xp6(2),
                      y.Q6J("ngIf", i.viewMapType && "widgets" == i.collection),
                      y.xp6(1),
                      y.Q6J(
                        "ngIf",
                        i.isPolicyPresent(i.genericGridsterPolicy.body),
                      ),
                      y.xp6(1),
                      y.Q6J("ngIf", !i.noViewMapFound && i.collectionType),
                      y.xp6(1),
                      y.Q6J("ngIf", i.isBodyLoading));
                },
                dependencies: [E.O5, E.PC, W.g, j.q, z.L],
                styles: [
                  '.detailView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]{height:100%;display:none}.detailViewComponent[_ngcontent-%COMP%]   .headerdetailView[_ngcontent-%COMP%]{height:97px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:3}.detailViewComponent[_ngcontent-%COMP%]   .bodydetailView[_ngcontent-%COMP%]{background-color:#fff!important;height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.detailViewComponent[_ngcontent-%COMP%]   .footerdetailView[_ngcontent-%COMP%]{height:10%;display:block}.overlayLoader[_ngcontent-%COMP%]{position:absolute;width:100vw;height:100vh;background-color:#00000080;z-index:10;top:0;left:0}.overlayLoader[_ngcontent-%COMP%]   .loader[_ngcontent-%COMP%]{display:block;position:absolute;top:50%;left:50%}.overlayDetailLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.overlayDetailLoader[_ngcontent-%COMP%]:before, .overlayDetailLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayDetailLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.previewWindow[_ngcontent-%COMP%]{position:sticky;top:0;z-index:3;height:17rem;margin-bottom:1rem}',
                ],
              }));
            }
            return g;
          })(),
        },
      ];
      let re = (() => {
        class g {
          static #e = (this.ɵfac = function (t) {
            return new (t || g)();
          });
          static #i = (this.ɵmod = y.oAB({ type: g }));
          static #t = (this.ɵinj = y.cJS({
            imports: [S.Bz.forChild(oe), S.Bz],
          }));
        }
        return g;
      })();
      var ae = V(7375),
        ne = V(9478);
      let de = (() => {
        class g {
          static #e = (this.ɵfac = function (t) {
            return new (t || g)();
          });
          static #i = (this.ɵmod = y.oAB({ type: g }));
          static #t = (this.ɵinj = y.cJS({
            imports: [E.ez, re, ne.h, ae.MainModule],
          }));
        }
        return g;
      })();
    },
  },
]);
