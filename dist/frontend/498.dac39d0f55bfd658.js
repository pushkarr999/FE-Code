"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [498],
  {
    7498: (se, L, m) => {
      m.r(L), m.d(L, { ListViewModule: () => be });
      var I = m(6814),
        D = m(1896),
        o = m(2426),
        w = m(5500),
        Q = m(2181),
        H = m(3620),
        E = m(5313),
        j = m(4370),
        x = m(6970),
        P = m(268),
        s = m(5879),
        R = m(4658),
        $ = m(7462),
        U = m(7700),
        K = m(2939),
        y = m(617),
        _ = m(6223),
        d = m(9206),
        f = m(2434),
        v = m(4898);
      function C(p, A) {
        if (1 & p) {
          const e = s.EpF();
          s.TgZ(0, "app-chips", 12),
            s.NdJ("chipRemoved", function (t) {
              s.CHM(e);
              const r = s.oxw();
              return s.KtG(r.handleChipRemoved(t));
            }),
            s.qZA();
        }
        if (2 & p) {
          const e = s.oxw();
          s.Q6J("chips", e.chips)("element", e.element);
        }
      }
      const B = function (p) {
        return { error: p };
      };
      let S = (() => {
        class p {
          constructor(e, i, t, r, a) {
            (this.router = e),
              (this.commonService = i),
              (this.backendService = t),
              (this.dialogRef = r),
              (this.snackbar = a),
              (this.chips = []),
              (this.inputValue = ""),
              (this.emailValid = !0),
              (this.selectedRole = ""),
              (this.VAL_REPRESENTATION = x.nR),
              (this.magicModeEnabled = !1),
              (this.element = {
                1240: {
                  isVisible: !0,
                  valRepresentation: 37,
                  layout: { x: 0, y: 0, rows: 3, cols: 3 },
                  theme: { width: "100%" },
                  visibility: 3,
                  valueType: 3,
                  fValue: "",
                  key: "rolesDropdownInInviteUser",
                  fIcon: "removeUC",
                  relation: {
                    source: "roles",
                    projectionKey: "name",
                    queryKey: "_id",
                  },
                  edit: { isEditable: !0 },
                  "edit.isEditable": !0,
                  fType: 7,
                  placeHolder: "Select a role",
                },
                visibility: 3,
                valueType: 3,
                fValue: "",
                key: "rolesDropdownInInviteUser",
                fIcon: "removeUC",
                relation: {
                  source: "roles",
                  projectionKey: "name",
                  queryKey: "_id",
                },
                edit: { isEditable: !0 },
                "edit.isEditable": !0,
                fType: 7,
                placeHolder: "Select a role",
                valueOptions: [],
              }),
              (this.inviteBtn = {
                edit: { isEditable: !0 },
                name: "Invite",
                key: "invite",
                1240: {
                  name: "Invite",
                  key: "invite",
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
                  isVisible: !0,
                  valRepresentation: 2,
                },
              });
          }
          ngOnInit() {
            (this.magicModeEnabled = !(
              !this.router.url.includes("magic=true") ||
              1 != this.commonService.getMagicModeAccess()
            )),
              setTimeout(() => {
                document.getElementById(".input-span")?.focus();
              }, 0);
          }
          callAPI() {
            if (
              6 == this.element.fType ||
              3 == this.element.fType ||
              8 == this.element.fType ||
              7 == this.element.fType
            ) {
              const e = this.commonService.getUserCredentials(),
                i = {
                  orgs_id: e.orgId,
                  users_id: e.userId,
                  roles_id: e.roleId,
                  fields: {},
                  collection: "roles",
                  showHidden: !1,
                };
              (i.fields.listTable = {}),
                (i.fields.listTable._id = 1),
                (i.fields.listTable.name = 1),
                this.backendService.readv4(i).subscribe((t) => {
                  (t.result.data.listTable = t.result.data.listTable.map((r) =>
                    r._id && r.name ? { key: r._id, name: r.name } : r,
                  )),
                    (this.element.valueOptions = t.result.data.listTable);
                });
            }
          }
          callDropDownCta(e) {}
          convertToChip(e) {
            const i = e;
            if ("Enter" === i.key) {
              i.preventDefault();
              const t = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                a = i.target.value.trim();
              if (t.test(a)) {
                this.chips.push(a),
                  (this.inputValue = ""),
                  (this.emailValid = !0);
                const h = document.querySelector(".textArea");
                h && (h.scrollTop = h.scrollHeight);
              } else this.emailValid = !1;
            }
          }
          removeChip(e) {
            this.chips = this.chips.filter((i) => i !== e);
          }
          handleChipAdded(e) {
            this.chips.push(e);
          }
          handleChipRemoved(e) {
            this.chips = this.chips.filter((i) => i !== e);
          }
          inviteClicked() {
            if ("" != this.inputValue) {
              const t = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                r = this.inputValue.trim();
              if (t.test(r)) {
                this.chips.push(r),
                  (this.inputValue = ""),
                  (this.emailValid = !0);
                const a = document.querySelector(".textArea");
                a && (a.scrollTop = a.scrollHeight);
              } else this.emailValid = !1;
            }
            this.selectedRole = this.element.fValue;
            const e = this.commonService.getUserCredentials(),
              i = {
                orgs_id: e.orgId,
                users_id: e.userId,
                roles_id: e.roleId,
                email: e.emailId,
                type: "invitation",
                invites: this.chips.map((t) => ({
                  email: t,
                  orgs_id: e.orgId,
                  roles_id: this.selectedRole,
                })),
              };
            0 == Object.keys(i.invites).length || "" == this.selectedRole
              ? "" == this.selectedRole && Object.keys(i.invites).length > 0
                ? this.snackbar.openFromComponent(w.B, {
                    duration: 5e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: {
                      isError: !0,
                      message: "Please select role",
                      title: "Error",
                    },
                  })
                : "" != this.selectedRole && 0 == Object.keys(i.invites).length
                  ? this.snackbar.openFromComponent(w.B, {
                      duration: 5e3,
                      horizontalPosition: "start",
                      verticalPosition: "bottom",
                      data: {
                        isError: !0,
                        message: "Please enter mails",
                        title: "Error",
                      },
                    })
                  : this.snackbar.openFromComponent(w.B, {
                      duration: 5e3,
                      horizontalPosition: "start",
                      verticalPosition: "bottom",
                      data: {
                        isError: !0,
                        message: "Please enter all information",
                        title: "Error",
                      },
                    })
              : this.backendService.sendLink(i).subscribe((t) => {
                  for (let r in t.body.data) {
                    const a = t.body.data.map((b) => b.status),
                      h = a.every((b) => b === P.wO || b === P.oo),
                      g = a.every(
                        (b) =>
                          b === P.y3 ||
                          b === P.WY ||
                          b === P.xe ||
                          b === P.Hi ||
                          b === P.be,
                      ),
                      n = a.filter((b) => b !== P.wO && b !== P.oo).length,
                      l = t.body.data.length;
                    return h
                      ? (this.snackbar.openFromComponent(w.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            message: "E-Mails Sent Successfully",
                            title: "Success!",
                          },
                        }),
                        void this.close(t))
                      : g
                        ? void this.snackbar.openFromComponent(w.B, {
                            duration: 5e3,
                            horizontalPosition: "start",
                            verticalPosition: "bottom",
                            data: {
                              isError: !0,
                              message: "Failed to send emails",
                              title: "Error!",
                            },
                          })
                        : (this.snackbar.openFromComponent(w.B, {
                            duration: 5e5,
                            horizontalPosition: "start",
                            verticalPosition: "bottom",
                            data: {
                              isSuccess: !0,
                              title: "Success",
                              message: `${l - n} out of the ${l} emails were sent successfully`,
                            },
                          }),
                          void this.close(t));
                  }
                });
          }
          close(e) {
            this.dialogRef.close(e);
          }
          static #e = (this.ɵfac = function (i) {
            return new (i || p)(
              s.Y36(D.F0),
              s.Y36(R.v),
              s.Y36($.v),
              s.Y36(U.so),
              s.Y36(K.ux),
            );
          });
          static #t = (this.ɵcmp = s.Xpm({
            type: p,
            selectors: [["app-invite-modal"]],
            decls: 13,
            vars: 9,
            consts: [
              [1, "wholeModal"],
              [1, "inviteModalHeader"],
              [1, "headerLabel"],
              ["svgIcon", "removeUC", 1, "headerCross", 3, "click"],
              [1, "inviteModalBody"],
              [1, "textArea"],
              [3, "chips", "element", "chipRemoved", 4, "ngIf"],
              [
                1,
                "input-span",
                3,
                "ngModel",
                "placeholder",
                "ngClass",
                "ngModelChange",
                "keydown.enter",
              ],
              [1, "dropdownContainer"],
              [1, "dropdownElement", 3, "element", "magicModeEnabled"],
              [1, "inviteModalFooter"],
              [1, "inviteButton", 3, "element", "submitEmitter"],
              [3, "chips", "element", "chipRemoved"],
            ],
            template: function (i, t) {
              1 & i &&
                (s.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                s._uU(3, "Invite Users "),
                s.qZA(),
                s.TgZ(4, "mat-icon", 3),
                s.NdJ("click", function () {
                  return t.close(void 0);
                }),
                s.qZA()(),
                s.TgZ(5, "div", 4)(6, "div", 5),
                s.YNc(7, C, 1, 2, "app-chips", 6),
                s.TgZ(8, "textarea", 7),
                s.NdJ("ngModelChange", function (a) {
                  return (t.inputValue = a);
                })("keydown.enter", function (a) {
                  return t.convertToChip(a);
                }),
                s.qZA()(),
                s.TgZ(9, "div", 8),
                s._UZ(10, "app-dropdown", 9),
                s.qZA()(),
                s.TgZ(11, "div", 10)(12, "app-button", 11),
                s.NdJ("submitEmitter", function () {
                  return t.inviteClicked();
                }),
                s.qZA()()()),
                2 & i &&
                  (s.xp6(7),
                  s.Q6J("ngIf", t.chips.length > 0),
                  s.xp6(1),
                  s.Q6J("ngModel", t.inputValue)(
                    "placeholder",
                    t.chips.length > 0 ? "" : "Type Email and Press Enter",
                  )("ngClass", s.VKq(7, B, !t.emailValid)),
                  s.xp6(2),
                  s.Q6J("element", t.element)(
                    "magicModeEnabled",
                    t.magicModeEnabled,
                  ),
                  s.xp6(2),
                  s.Q6J("element", t.inviteBtn));
            },
            dependencies: [I.mk, I.O5, y.Hw, _.Fj, _.JJ, _.On, d.r, f.k, v.J],
            styles: [
              ".inviteModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040}.wholeModal[_ngcontent-%COMP%]{height:264px;width:250px;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529;font-size:12px}.inviteModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:end;align-items:center;box-shadow:0 0 4px #00000040}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.textArea[_ngcontent-%COMP%]{width:200px;height:72px;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:flex-start;border:1px solid #adb5bd;border-radius:4px;padding:5px;overflow:auto;position:relative}.textArea[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb{margin-right:14px}.textArea[_ngcontent-%COMP%]:has(.input-span:focus){border:2px solid #326ee9}.chip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;padding:2px 5px;background-color:#fff;border:1px solid #adb5bd;border-radius:25px;margin:2px;height:24px;font-size:12px;padding-inline-start:8px}.input-span.error[_ngcontent-%COMP%]{border:1px solid red;height:26px;overflow:hidden;border-radius:16px;line-height:12px;margin-top:1px}.dropdownElement[_ngcontent-%COMP%]{width:100%}.input-span[_ngcontent-%COMP%]{outline:none;resize:none;font-size:.75rem;flex-grow:1;min-width:10px;border:none;padding:5px;box-sizing:border-box;width:auto;color:#6c757d;height:100%}.input-span[_ngcontent-%COMP%]:hover{background-color:#f8f9fa}.button[_ngcontent-%COMP%]{width:200px;height:24.45px;gap:24px;opacity:0px}.inviteModalBody[_ngcontent-%COMP%]{height:183px;display:grid;align-items:center;justify-content:center}.inviteButton[_ngcontent-%COMP%]{height:32px;width:4rem;background:transparent;color:#326ee9;border:1px solid #326ee9;border-radius:4px;margin-right:12px}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:12px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.dropDownOpen[_ngcontent-%COMP%]{transform:rotate(180deg)}.dropDownClose[_ngcontent-%COMP%]{transform:rotate(0)}.dropdownIcon[_ngcontent-%COMP%]{stroke:#495057;width:.75rem}.disabled[_ngcontent-%COMP%]   .dropdownIcon[_ngcontent-%COMP%]{stroke:#adb5bd}.labelAndIcon[_ngcontent-%COMP%]{display:flex;width:17.6ch;max-width:23ch}.maxWidth[_ngcontent-%COMP%]{max-width:12.5rem}.dropdownContainer[_ngcontent-%COMP%]{display:flex;width:100%;height:1.5rem;max-width:100%;min-width:100%;justify-content:center}.dropdownContainer[_ngcontent-%COMP%]   .dropdownLabel[_ngcontent-%COMP%]{font-size:.75rem;color:#6c757d;margin-right:4px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.dropdown[_ngcontent-%COMP%]{display:flex;justify-content:space-between;width:100%}.dropDownInputField[_ngcontent-%COMP%]     .mat-mdc-text-field-wrapper.mdc-text-field--outlined .mat-mdc-form-field-infix{padding-top:0!important}.matOptions[_ngcontent-%COMP%]{height:2rem}.matOptions[_ngcontent-%COMP%]     .mdc-list-item__primary-text{width:100%;display:flex;justify-content:center}  .mdc-text-field--outlined{--mdc-outlined-text-field-focus-outline-color: var( --textbox-border-active-color );--mdc-outlined-text-field-outline-color: var(--textbox-border-color);--mdc-outlined-text-field-hover-outline-color: var( --textbox-border-hover-color );--mdc-outlined-text-field-disabled-outline-color: var( --textbox-border-disabled-color )}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.buttonLoader[_ngcontent-%COMP%]{margin:0 auto;width:30px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/7px 7px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 6px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}.input-span[_ngcontent-%COMP%]::placeholder{color:#adb5bd}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}",
            ],
          }));
        }
        return p;
      })();
      var ee = m(2915),
        oe = m(1960),
        re = m(796),
        ae = m(5013);
      function ne(p, A) {
        if (
          (1 & p &&
            (s.TgZ(0, "div", 8),
            s._UZ(1, "app-breadcrumb")(2, "app-ui-builder", 9),
            s.qZA()),
          2 & p)
        ) {
          const e = s.oxw(2);
          s.xp6(2),
            s.Q6J("bgColor", "#fff")(
              "gridstackOptions",
              e.gridstackHeaderOptions,
            )("gridsterPolicy", e.gridsterPolicy.header)("gridKey", "header")(
              "viewMap",
              e.viewMap,
            )("viewMapId", e.viewMapId + "header")("totalColumns", 12)(
              "sourceFieldView",
              e.sourceFieldView,
            );
        }
      }
      const le = function (p) {
        return { "height-unset": p };
      };
      function ce(p, A) {
        if (
          (1 & p &&
            (s.TgZ(0, "div", 4),
            s.YNc(1, ne, 3, 8, "div", 5),
            s.TgZ(2, "div", 6),
            s._UZ(3, "app-ui-builder", 7),
            s.qZA()()),
          2 & p)
        ) {
          const e = s.oxw();
          s.Q6J("ngClass", s.VKq(12, le, e.tableLoading)),
            s.xp6(1),
            s.Q6J("ngIf", !e.isMagicModeEnabled),
            s.xp6(2),
            s.Q6J("bgColor", "#FFFFFF")(
              "gridsterPolicy",
              e.gridsterPolicy.body,
            )("tableData", e.tableData)("isListView", !0)("gridKey", "body")(
              "viewMap",
              e.viewMap,
            )("viewMapId", e.viewMapId + "body")("totalColumns", 12)(
              "sfgData",
              e.sfgData,
            )("sourceFieldView", e.sourceFieldView);
        }
      }
      function de(p, A) {
        1 & p && (s.TgZ(0, "div", 10), s._UZ(1, "mat-icon", 11), s.qZA()),
          2 & p && (s.xp6(1), s.Q6J("svgIcon", "buttonLoader"));
      }
      function he(p, A) {
        1 & p && s._UZ(0, "div", 12);
      }
      function ue(p, A) {
        1 & p && s._UZ(0, "mat-icon", 13),
          2 & p && s.Q6J("svgIcon", "listViewFail");
      }
      const pe = [
        {
          path: "",
          component: (() => {
            class p {
              constructor(e, i, t, r, a, h, g) {
                (this.commonService = e),
                  (this.backendService = i),
                  (this.snackBar = t),
                  (this.activatedRoute = r),
                  (this.route = a),
                  (this.dialog = h),
                  (this.location = g),
                  (this.tableData = {}),
                  (this.resourceCount = 150),
                  (this.resourcePerPage = 50),
                  (this.activePage = 1),
                  (this.activeGroupbyPage = 1),
                  (this.isMagicModeEnabled = !1),
                  (this.sourceCollection = ""),
                  (this.isLoading = !0),
                  (this.limitFromViewMap = 10),
                  (this.isListViewLoading = !0),
                  (this.isGroupPage = !1),
                  (this.viewApiSuccess = !0),
                  (this.showHiddenElement = !1),
                  (this.tableKeys = []),
                  (this.fieldViewIds = []),
                  (this.fieldProjection = {}),
                  (this.groupByElements = []),
                  (this.filterObject = {}),
                  (this.listViewData = {
                    type: "list",
                    data: [{ sId: "001", name: "DEVICE 1" }],
                  }),
                  (this.groupByData = {}),
                  (this.sfgData = { sfg_type: "list" }),
                  (this.groupBy = []),
                  (this.gridsterPolicy = { header: {}, body: {} }),
                  (this.gridstackHeaderOptions = {
                    float: !0,
                    cellHeight: 16,
                    acceptWidgets: !1,
                  }),
                  (this.isPageChange = !1),
                  (this.tableLoading = !1),
                  (this.isNavigateData = !1),
                  (this.viewMapId = ""),
                  (this.limit = ""),
                  (this.fields = []),
                  (this.fieldViews = []),
                  (this.filterObj = { search: "", query: "", groupBy: "" }),
                  (this.groupByApplied = !1),
                  (this.grpArr = []),
                  (this.currGrp = ""),
                  (this.isFilterApply = !1),
                  (this.dataSource = new E.by([])),
                  (this.columnWidth = 100),
                  (this.groupId = 1),
                  (this.element = this.gridsterPolicy.body.childs),
                  (this.selectedElement = null),
                  (this.sourceFieldView = ""),
                  (this.applyAffecteeSubscription = this.commonService
                    .getApplyAffectee()
                    .subscribe((l) => {
                      l &&
                        l.field &&
                        !this.isMagicModeEnabled &&
                        (0, o.E0)(l, this.gridsterPolicy, e);
                    }));
                const n = this.route.getCurrentNavigation();
                if (null != n && null != n.extras && null != n.extras.state) {
                  this.isNavigateData = !0;
                  const l = n?.extras?.state;
                  if (
                    (console.log(
                      "List view navigated data is here constructor",
                      n,
                      " params ",
                      l,
                    ),
                    l)
                  ) {
                    null != l.collection &&
                      ((this.collection = l.collection),
                      (this.tabId = l.tabId),
                      this.commonService.setNavigationKey(this.tabId)),
                      null != l.collectionId &&
                        (this.collectionId = l.collectionId),
                      null == l.tabId &&
                        this.route.navigateByUrl("noPageFound");
                    let b = e.getMagicModeAccess();
                    this.isMagicModeEnabled =
                      null != l.magic && "true" == l.magic && 1 == b;
                  }
                } else this.isNavigateData = !1;
              }
              ngOnInit() {
                console.log(
                  "List view navigated data is here url magic mode ",
                  this.location.path(),
                ),
                  this.commonService
                    .getTableCardValueChanges()
                    .subscribe((e) => {
                      console.log("$socket receiveed in list"),
                        this.applyAffecteeInTable();
                    }),
                  (this.isMagicModeEnabled = !(
                    !this.location.path().includes("magic=true") ||
                    1 != this.commonService.getMagicModeAccess()
                  )),
                  this.commonService.setDeleteTableItems([]),
                  (this.gridInitSubscription = this.commonService
                    .getGridInitialized()
                    .pipe((0, Q.h)((e) => "table" == e))
                    .subscribe((e) => {
                      console.log("This is the element table"),
                        "table" == e &&
                          ((this.tableLoading = !1),
                          clearTimeout(this.timeoutId));
                    })),
                  (this.activatedRouteSubscription =
                    this.activatedRoute.queryParams.subscribe((e) => {
                      if (!this.isNavigateData) {
                        null != e.collection &&
                          ((this.collection = e.collection),
                          (this.tabId = e.tabId),
                          this.commonService.setNavigationKey(this.tabId)),
                          null != e.collectionId &&
                            (this.collectionId = e.collectionId),
                          null == e.tabId &&
                            this.route.navigateByUrl("noPageFound");
                        const t = this.commonService.getNavbarPolicy();
                        t &&
                          t.body &&
                          t.body[this.tabId] &&
                          (this.sourceFieldView =
                            t.body[this.tabId].fieldviews_id);
                      }
                      const i = this.commonService.getPreviousUrl();
                      (null != e.magic || this.tabId !== i) &&
                        ((this.isMagicModeEnabled =
                          "true" == e.magic &&
                          1 == this.commonService.getMagicModeAccess()),
                        this.sourceFieldView &&
                          (this.commonService.setGroupbySelected({}),
                          this.commonService.setFilter({
                            [this.sourceFieldView]: {
                              filterAndGroupBy: "",
                              completeQuery: "",
                              saved_section: "",
                              searchText: "",
                              query: "",
                              groupBy: "",
                            },
                          }),
                          this.commonService.setChipsForFilter([]))),
                        this.commonService.setPreviousUrl(this.tabId);
                    })),
                  (this.getCompleteViewMapSubscription = this.commonService
                    .getCompleteViewMap()
                    .subscribe((e) => {
                      console.log("This is my complete viewMap", e),
                        this.viewMapId == e._id && (this.viewMap = e.view),
                        e?.srt &&
                          ((this.sortInViewMap = e?.srt),
                          console.log("got viewmapp in list view", e)),
                        e?.lmt &&
                          ((this.limitFromViewMap = e?.lmt),
                          (this.resourcePerPage = this.limitFromViewMap));
                    })),
                  (this.applyFilterSubscription = this.commonService
                    .getApplyFilterListener()
                    .subscribe((e) => {
                      if (
                        (console.log("Obj of applyFilterSubscription ", e),
                        e[this.sourceFieldView])
                      ) {
                        const i = e[this.sourceFieldView];
                        (this.sfgData.sfg_type =
                          i.groupBy.length > 0 ? "group" : "list"),
                          this.commonService.setFilter({
                            [this.sourceFieldView]: { ...this.filterObj, ...i },
                          }),
                          (this.filterObject = i),
                          this.isMagicModeEnabled &&
                            ((this.filterObj.search = ""),
                            (this.filterObj.groupBy = ""),
                            (this.filterObj.query = "")),
                          (this.activePage = 1),
                          (this.resourcePerPage = this.limitFromViewMap),
                          (this.isFilterApply = !0),
                          this.applyFilter(i);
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
                        const i = (0, o.xV)(e.data);
                        console.log(
                          "This is the updated data unflattenData ",
                          i,
                        );
                        for (let t of this.fieldData)
                          if (t._id == e.data._id) {
                            let r = Object.keys(i);
                            for (let a of r)
                              if (
                                "object" != typeof i[a] ||
                                Array.isArray(i[a])
                              )
                                t[a] = i[a];
                              else
                                for (let h of Object.keys(i[a]))
                                  console.log("This is updated data field ", t),
                                    (t[a][h] = i[a][h]);
                          }
                        (0, o.BD)(
                          this.gridsterPolicy.body,
                          this.fieldData,
                          this.fieldViewData,
                          this.apiData,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj,
                        );
                      }
                      if (
                        "fieldView" == e.type ||
                        "form_global_fieldviews" == e.type ||
                        "form_fieldviews" == e.type
                      ) {
                        if (this.fieldViewData)
                          for (let i of this.fieldViewData)
                            i._id == e.data._id &&
                              i.view &&
                              (i.view = e.data.view);
                        (0, o.BD)(
                          this.gridsterPolicy.body,
                          this.fieldData,
                          this.fieldViewData,
                          this.apiData,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj,
                        );
                      }
                      if ("delete" == e.type) {
                        if (
                          ((this.gridsterPolicy.body = structuredClone(
                            e.data.viewMap.view.body,
                          )),
                          this.fieldViewData)
                        )
                          for (let t of this.fieldViewData)
                            for (let r of e.data.fieldViews)
                              t._id == r.data._id &&
                                t.view &&
                                (t.view = r.data.view);
                        (0, o.BD)(
                          this.gridsterPolicy.body,
                          this.fieldData,
                          this.fieldViewData,
                          this.apiData,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj,
                        );
                      }
                      if ("reorder" == e.type) {
                        if (this.fieldViewData)
                          for (let i of this.fieldViewData)
                            for (let t of e.data.update)
                              i._id == t.data._id &&
                                i.view &&
                                (i.view = t.data.view);
                        (0, o.BD)(
                          this.gridsterPolicy.body,
                          this.fieldData,
                          this.fieldViewData,
                          this.apiData,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj,
                        );
                      }
                      if ("create" == e.type) {
                        if (
                          ((this.gridsterPolicy.body = structuredClone(
                            e.data.viewMap.view.body,
                          )),
                          this.fieldData)
                        ) {
                          let t = e.data.field;
                          for (let r of t) this.fieldData.push(r.data);
                        }
                        if (this.fieldViewData) {
                          let t = e.data.fieldViews;
                          for (let r of t) this.fieldViewData.push(r.data);
                        }
                        if (this.fieldViewData)
                          for (let t of this.fieldViewData)
                            for (let r of e.data.update)
                              t._id == r.data._id &&
                                t.view &&
                                (t.view = r.data.view);
                        (0, o.BD)(
                          this.gridsterPolicy.body,
                          this.fieldData,
                          this.fieldViewData,
                          this.apiData,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj,
                        );
                      }
                    })),
                  (this.magicModeToggleSubscription = this.commonService
                    .getMagicModeToggle()
                    .subscribe((e) => {
                      "boolean" == typeof e.isMagicEnabled &&
                        (this.isMagicModeEnabled = e.isMagicEnabled),
                        this.commonService.setTableDataLoader(!0),
                        this.getViewMap(!0);
                    })),
                  (this.paginatorSubscription = this.commonService
                    .getPageListener()
                    .subscribe((e) => {
                      (this.activePage = e),
                        (this.isGroupPage = !1),
                        (this.isPageChange = !0),
                        this.applyFilter(this.filterObject),
                        console.log("applying filter pagelistener ", e);
                    })),
                  (this.ctaSubscription = this.commonService
                    .getCtaListener()
                    .pipe((0, H.b)(300))
                    .subscribe((e) => {
                      e.cta &&
                        (0 == e.cta.click?.type && this.ctaFunctionCaller(e),
                        (this.selectedNavbarField =
                          this.commonService.getClickedNavbarField()),
                        (this.navbarPolicy =
                          this.commonService.getNavbarPolicy()),
                        this.navbarPolicy &&
                          console.log(
                            "navbar policy in list view",
                            this.navbarPolicy,
                            this.selectedNavbarField.expr.user,
                          ));
                    })),
                  (this.groupByExpansionSubscription = this.commonService
                    .getExpansionOpenGroupBy()
                    .subscribe((e) => {
                      this.isGroupPage = !0;
                      const i = this.commonService.getSelectedGroupBy();
                      null != i &&
                        this.commonService.setPreviousSelectedGroupBy(i),
                        (this.gridsterPolicy.body = structuredClone(
                          this.gridsterPolicy.body,
                        )),
                        (this.filterObj = e.groupby);
                      const t = e.groupby.groupBy.split(" ");
                      0 != t.length && (this.currGrp = t[0]),
                        (this.grpArr = t.slice(1)),
                        (this.resourcePerPage = e.paginator.itemPerPage),
                        (this.activePage = e.paginator.pageNumber),
                        this.commonService.setSelectedGroupBy(e),
                        (this.tableLoading = !0),
                        null == this.timeoutId &&
                          this.loaderFallBackCondition(),
                        this.groupByClicked(e);
                    })),
                  this.getViewMap();
              }
              ngOnChanges(e) {}
              ngOnDestroy() {
                console.log("$list view Destroyed"),
                  this.commonService.setSelectedElementKey({
                    key: "",
                    grid: "",
                    gridKey: "",
                  }),
                  this.updateDataInPolicySubscription &&
                    this.updateDataInPolicySubscription.unsubscribe(),
                  this.activatedRouteSubscription &&
                    this.activatedRouteSubscription.unsubscribe(),
                  this.magicModeToggleSubscription &&
                    this.magicModeToggleSubscription.unsubscribe(),
                  this.paginatorSubscription &&
                    this.paginatorSubscription.unsubscribe(),
                  this.ctaSubscription && this.ctaSubscription.unsubscribe(),
                  this.applyFilterSubscription &&
                    this.applyFilterSubscription.unsubscribe(),
                  this.groupByExpansionSubscription &&
                    this.groupByExpansionSubscription.unsubscribe(),
                  this.groupByPaginationSubscription &&
                    this.groupByPaginationSubscription.unsubscribe(),
                  this.commonService.setItemsPerPage(null),
                  this.applyAffecteeSubscription &&
                    this.applyAffecteeSubscription.unsubscribe(),
                  this.getCompleteViewMapSubscription &&
                    this.getCompleteViewMapSubscription.unsubscribe(),
                  this.gridInitSubscription &&
                    this.gridInitSubscription.unsubscribe(),
                  clearTimeout(this.timeoutId);
              }
              getViewMap(e = !1) {
                console.log("....getViewMap called"),
                  (this.isListViewLoading = !0),
                  (this.tableLoading = !0),
                  null == this.timeoutId && this.loaderFallBackCondition();
                const i = this.commonService.getUserCredentials();
                this.backendService
                  .getViewMap({
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    tabId: this.tabId,
                    source: this.collectionId,
                    viewType: 1,
                  })
                  .subscribe(
                    (r) => {
                      console.log("!! response from read"),
                        (this.viewMap = r.result.viewmaps[0].view),
                        (this.viewMapId = r.result.viewmaps[0]._id),
                        (this.sourceCollection = r.result.viewmaps[0].source),
                        (this.limitFromViewMap =
                          r.result.viewmaps[0].lmt || 10),
                        (this.resourcePerPage = this.limitFromViewMap);
                      let a = r.result.viewmaps[0].srt;
                      (this.sortInViewMap = a),
                        this.commonService.setCompleteViewMap(
                          r.result.viewmaps[0],
                        );
                      const h = r.result.fields;
                      let g = r.result.viewmaps[0].saveSearch;
                      this.commonService.setItemsPerPage(this.limitFromViewMap),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId,
                        );
                      const l = {};
                      if (g && !this.isMagicModeEnabled) {
                        const M = h.find((k) => k._id === g);
                        if (
                          (console.log(
                            "List view getViewMap getSaveSearchField ",
                            M,
                          ),
                          M)
                        ) {
                          const k = M.value;
                          console.log(
                            "List view getViewMap saveSearchValue ",
                            k,
                          );
                          const ie = k.split(" ");
                          console.log(
                            "List view getViewMap saveSearchSplit ",
                            ie,
                          );
                          const J = [],
                            T = [];
                          for (let z of ie)
                            if ("and" === z || "or" === z) T.push(z);
                            else {
                              const Y = h.find((ve) => ve._id === z);
                              Y &&
                                (Y.fType == x.Pf.FILTER
                                  ? T.push(Y.expr?.user)
                                  : J.push(`${Y.key}`));
                            }
                          (l.filterAndGroupBy = k),
                            (l.completeQuery = `${0 != T.length ? T.join(" ") + " " : ""}${J.join(" ")}`),
                            (l.saved_section = M.key),
                            0 != T.length && (l.query = T.join(" ")),
                            0 != J.length &&
                              ((l.groupBy = J.join(" ")),
                              (this.sfgData.sfg_type = "group")),
                            0 !== Object.keys(l).length &&
                              ((this.filterObj = { ...this.filterObj, ...l }),
                              this.commonService.setFilter({
                                [this.sourceFieldView]: this.filterObj,
                              })),
                            console.log(
                              "List view getViewMap filterbySaveSearch ",
                              l,
                            );
                        }
                      }
                      const [b, c, u, O, F] = (0, o.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let q = [];
                      l.query && (q = l.query);
                      let N = b,
                        te = c || [];
                      (this.tableKeys = u || []),
                        (this.fieldViewIds = c || []),
                        this.commonService.setFieldViewsId(c),
                        this.commonService.setFieldProjection(N),
                        this.commonService.setTableKeys(this.tableKeys),
                        (this.fieldProjection = N);
                      let Z = "",
                        W = "",
                        G = "";
                      if (void 0 !== u && u.length > 0) {
                        let M = u.find((k) => 0 == k.elementType);
                        this.activePage < 1 && (this.activePage = 1),
                          (W = `${M.key} skip ${(this.activePage - 1) * this.limitFromViewMap}`),
                          (Z =
                            null != this.limitFromViewMap
                              ? `${M.key} limit ${this.limitFromViewMap}`
                              : ""),
                          (G = null != a ? a : "");
                      }
                      this.commonService.setLimitAndSort(
                        this.limitFromViewMap,
                        a,
                      ),
                        e && (this.sfgData.sfg_type = "list");
                      let X = !1;
                      const V = this.commonService.getFilter();
                      if (
                        (console.log("Get filter value is here ", V),
                        V && V[this.sourceFieldView])
                      ) {
                        for (let M in V[this.sourceFieldView])
                          V[this.sourceFieldView][M] &&
                            ((X = !0),
                            "groupBy" === M &&
                              (this.sfgData.sfg_type =
                                V[this.sourceFieldView][M].length > 0
                                  ? "group"
                                  : "list"));
                        console.log(
                          "Get filter value is here isFilter flag ",
                          X,
                        ),
                          X
                            ? ((this.filterObject = V[this.sourceFieldView]),
                              (this.activePage = 1),
                              (this.resourcePerPage = this.limitFromViewMap),
                              (this.isFilterApply = !0),
                              this.applyFilter(V[this.sourceFieldView]))
                            : this.getViewData(q, N, te, W, Z, G);
                      } else this.getViewData(q, N, te, W, Z, G);
                    },
                    (r) => {
                      console.log("!! error from read"),
                        (this.isListViewLoading = !1),
                        (this.tableLoading = !1),
                        clearTimeout(this.timeoutId),
                        (this.viewApiSuccess = !1);
                    },
                  );
              }
              getViewData(e, i, t, r, a, h) {
                let g = structuredClone(i);
                (this.isListViewLoading = !0),
                  (this.tableLoading = !0),
                  null == this.timeoutId && this.loaderFallBackCondition();
                let n = (0, o.ZN)(g, e, this.tableKeys, "", r, a, h);
                const l = this.commonService.getUserCredentials();
                if (
                  (this.isMagicModeEnabled &&
                    ((this.filterObj.search = ""),
                    (this.filterObj.groupBy = ""),
                    (this.filterObj.query = "")),
                  null != this.filterObj.search &&
                    this.filterObj.search.length > 0 &&
                    this.tableKeys.forEach((c) => {
                      n[c.key].search = this.filterObj.search;
                    }),
                  null != this.filterObj.groupBy &&
                  this.filterObj.groupBy.length > 0 &&
                  "group" === this.sfgData.sfg_type
                    ? ((this.grpArr = this.filterObj.groupBy.split(" ")),
                      this.commonService.setGroupByArr(
                        structuredClone(this.grpArr),
                      ),
                      (this.currGrp = this.grpArr.shift()),
                      this.tableKeys.forEach((c) => {
                        n[c.key].groupBy =
                          c.key + " groupBy '" + this.currGrp + "'";
                      }))
                    : ((this.grpArr = []),
                      this.commonService.setGroupByArr(this.grpArr)),
                  this.tableKeys.forEach((c) => {
                    n[c.key] &&
                      n[c.key].query.length <= 0 &&
                      delete n[c.key].query;
                  }),
                  1 === this.tableKeys.length)
                ) {
                  const c = this.tableKeys[0].key;
                  (this.selectedNavbarField =
                    this.commonService.getClickedNavbarField()),
                    console.log(
                      "input for filter... updatedd ",
                      this.selectedNavbarField,
                    ),
                    n[c] &&
                      n[c].query &&
                      n[c].search &&
                      n[c].groupBy &&
                      this.selectedNavbarField?.expr?.user &&
                      (n[c].query && n[c].query.length > 0
                        ? (n[c].query += this.selectedNavbarField?.expr?.user)
                        : ((0, o.p)(n[c].query) || 0 == n[c].query.length) &&
                          (n[c].query = this.selectedNavbarField?.expr?.user));
                }
                const b = {
                  orgs_id: l.orgId,
                  users_id: l.userId,
                  roles_id: l.roleId,
                  fields: n,
                  fieldViews: t,
                  collection: this.collection,
                  showHidden: this.showHiddenElement,
                };
                this.commonService.setDeleteTableItems([]),
                  this.commonService.setTableDataLoader(!0),
                  this.backendService.readv4(b).subscribe(
                    (c) => {
                      console.log("!! response from read"),
                        (this.fieldData = c.result.fields),
                        (this.fieldViewData = c.result.fieldView);
                      for (let u of this.fieldViewData)
                        u?.view[1240]?.valRepresentation == x.HJ.TABLE &&
                          ((u.view[1240].layout.x = 0),
                          (u.view[1240].layout.y = 0));
                      if (
                        ((this.apiData = c.result.data),
                        this.isPageChange || this.isGroupPage)
                      )
                        for (let u in this.gridsterPolicy.header)
                          null != this.gridsterPolicy.header[u][1240] &&
                            24 ==
                              this.gridsterPolicy.header[u][1240]
                                .valRepresentation &&
                            (this.isGroupPage
                              ? (this.groupResourceCount =
                                  c.result.data[
                                    this.gridsterPolicy.header[u].key
                                  ])
                              : ((this.gridsterPolicy.header[
                                  u
                                ][1240].itemCount = this.resourceCount),
                                (this.gridsterPolicy.header[
                                  u
                                ][1240].itemPerPage = this.resourcePerPage),
                                (this.gridsterPolicy.header[
                                  u
                                ][1240].pageNumber = this.activePage),
                                (this.gridsterPolicy.header[u] = {
                                  ...this.gridsterPolicy.header[u],
                                })));
                      else
                        (this.gridsterPolicy.header = structuredClone(
                          this.viewMap.header,
                        )),
                          (0, o.BD)(
                            this.gridsterPolicy.header,
                            c.result.fields,
                            c.result.fieldView || [],
                            c.result.data,
                            this.resourceCount,
                            this.resourcePerPage,
                            this.activePage,
                            this.commonService,
                          );
                      if (
                        ((this.gridsterPolicy.body =
                          this.gridsterPolicy.body &&
                          0 != Object.keys(this.gridsterPolicy.body).length &&
                          "group" === this.sfgData.sfg_type &&
                          !this.isFilterApply &&
                          Array.isArray(c.result.data.listTable) &&
                          c.result.data.listTable.length > 0
                            ? this.gridsterPolicy.body
                            : structuredClone(this.viewMap.body)),
                        this.commonService.setTempFieldsAndFieldViews({
                          fields: c.result.fields,
                          fieldViews: c.result.fieldView,
                        }),
                        (0, o.BD)(
                          this.gridsterPolicy.body,
                          "list" == this.sfgData.sfg_type
                            ? c.result.fields
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fields,
                          "list" == this.sfgData.sfg_type
                            ? c.result.fieldView
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fieldViews,
                          c.result.data,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj,
                        ),
                        this.tableKeys.forEach((u) => {
                          this.groupByElements = c.result?.data
                            ? c.result?.data[u.key]
                            : [];
                        }),
                        Object.keys(this.gridsterPolicy.body).forEach((u) => {
                          if (this.gridsterPolicy.body[u].groupChild) {
                            const O = (0, o.a$)(
                              this.gridsterPolicy.body[u].fValue,
                              this.commonService,
                              this.gridsterPolicy.body[u].groupChild,
                              this.sfgData.sfg_type,
                              this.filterObj,
                              this.activeGroupbyPage,
                              this.groupResourceCount,
                            );
                            this.gridsterPolicy.body[u].fValue = O;
                          }
                        }),
                        (this.isFilterApply = !1),
                        (this.groupByElements = c.result.data),
                        this.grpArr.length > 0 &&
                          this.createSfgData(this.gridsterPolicy.body),
                        this.commonService.emitGridster(this.gridsterPolicy),
                        (0, o.fV)(this.commonService),
                        this.applyAffecteeInTable(),
                        this.commonService.setMagicModeLoaderListener(!1),
                        this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1),
                        (this.isGroupPage = !1),
                        (this.activeGroupbyPage = 1),
                        !this.isMagicModeEnabled)
                      ) {
                        const u = this.commonService.getNavbarPolicy();
                        u &&
                          u.body &&
                          (this.setSelectedModel(
                            u.body,
                            this.tabId,
                            this.collectionId,
                          ),
                          null != this.selectedElement &&
                            this.setBreadCrumb(this.selectedElement, "list", {
                              tabId: this.tabId,
                              collection: this.collection,
                              collectionId: this.collectionId,
                            }));
                      }
                    },
                    (c) => {
                      this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1),
                        (this.tableLoading = !1),
                        clearTimeout(this.timeoutId);
                      let u = {};
                      (u[this.tableKeys[0].key] = null),
                        (0, o.BD)(
                          this.gridsterPolicy.body,
                          this.fields,
                          this.fieldViews,
                          u,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj,
                        ),
                        console.log("!! error from read", c);
                    },
                  );
              }
              applyAffecteeInTable() {
                console.log(
                  "$tablecard applyAffecteeInTable",
                  this.gridsterPolicy.body,
                );
                for (let e in this.gridsterPolicy.body) {
                  console.log("$tablecard perPOl ", e);
                  for (let i in this.gridsterPolicy.body[e].childs)
                    if (this.gridsterPolicy.body[e].childs) {
                      const t = this.gridsterPolicy.body[e].childs[i];
                      if (
                        (console.log("$tablecard perPOl ", t),
                        (t.affectee && 0 != t.affectee.length) ||
                          (t[1240] &&
                            t[1240].affectee &&
                            0 != t[1240].affectee.length))
                      ) {
                        const r = t.affectee;
                        console.log(
                          "$tablecard Per pol affectee is here $tablecard",
                          r,
                        );
                        for (let a of r)
                          if (a.action && a.action.includes(x.HA.onLoad)) {
                            console.log(
                              "Logging the state of componentPolicy listview",
                              this.gridsterPolicy,
                              a,
                            );
                            const h = structuredClone(
                              (0, o.ln)(
                                this.gridsterPolicy.body,
                                this.tableKeys[0].key,
                              ),
                            );
                            h[1240]?.fValue?.find((g) => {
                              null != this.gridsterPolicy &&
                                a &&
                                ((g = (0, o.E0)(
                                  { field: a },
                                  this.gridsterPolicy,
                                  this.commonService,
                                  !1,
                                  !0,
                                  g,
                                )),
                                (h.fValue = h.fValue.map(
                                  (n) => (
                                    ((void 0 !== n.idx &&
                                      void 0 !== g.idx &&
                                      n.idx === g.idx) ||
                                      (void 0 === n.idx &&
                                        void 0 === g.idx &&
                                        n._id === g._id)) &&
                                      (console.log(
                                        "$changing row due to affected ",
                                        n,
                                        g,
                                        n.idx == g.idx,
                                        n._id == g._id,
                                      ),
                                      (n = g)),
                                    n
                                  ),
                                )),
                                console.log("$tablecard $rowID ", h._id, g),
                                this.commonService.setTableCardAffectedChanges(
                                  h,
                                ));
                            });
                          }
                      }
                    }
                }
              }
              ctaFunctionCaller(e) {
                if (e.cta && e.cta.click.detail?.url)
                  switch (e.cta.click.detail?.url) {
                    case "addResourceModal":
                      this.addResourceModal(e);
                      break;
                    case "importResourceModal":
                      this.importResourceModal(e);
                      break;
                    case "inviteModal":
                      this.inviteModal(e);
                      break;
                    case "updateAsset":
                      this.updateAsset(e);
                      break;
                    case "remove":
                    case "archive":
                      this.actionClicked(e);
                      break;
                    case "exportList":
                      this.exportData(e);
                  }
              }
              updateAsset(e) {
                const i = e.row;
                if ((0, o.p)(i)) return;
                console.log("$updateAsset", i);
                const a = this.commonService
                    .getNavbarFieldsData()
                    .find((n) => n.key == this.collection)
                    ?.name?.slice(0, -1),
                  h = this.commonService.getUserCredentials();
                this.dialog
                  .open(oe.v, {
                    height: "10rem",
                    width: "27rem",
                    data: {
                      header: "Retrieve",
                      bodyText: `Are you sure you want to Retrieve ${a}? Once retrieved, it will overwrite existing record`,
                      footerBtn: {
                        name: "Retrieve",
                        key: "saveCurrentFilter",
                        disabled: !1,
                        1240: {
                          theme: {
                            border: "1px solid #326EE9 !important",
                            "font-family": "poppins",
                            "--btn-hover-color": "#F8F9FA",
                            "--btn-click-color": "#E9ECEF",
                            "--button-disabled-color": "yellow  ",
                          },
                          isVisible: !0,
                          valRepresentation: 2,
                        },
                      },
                    },
                  })
                  .afterClosed()
                  .subscribe((n) => {
                    if (!(0, o.p)(n)) {
                      let l = {
                        orgs_id: h.orgId,
                        users_id: h.userId,
                        roles_id: h.roleId,
                        unique_id: i.uniqueCode,
                        source: this.collection,
                        version: i.version,
                      };
                      (this.isListViewLoading = !0),
                        (this.tableLoading = !0),
                        this.backendService.importResourceType(l).subscribe(
                          (b) => {
                            console.log("$Asset successfully Updated ", b),
                              (this.isListViewLoading = !1),
                              (this.tableLoading = !1),
                              204 == b.status
                                ? this.snackBar.openFromComponent(w.B, {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {
                                      isInfo: !0,
                                      title: `${a} is not published yet `,
                                    },
                                  })
                                : (this.snackBar.openFromComponent(w.B, {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {
                                      isSuccess: !0,
                                      title: `${a} Updated Successfully`,
                                    },
                                  }),
                                  (this.activePage = 0),
                                  (this.isGroupPage = !1),
                                  (this.isPageChange = !0),
                                  this.applyFilter(this.filterObject));
                          },
                          (b) => {
                            (this.isListViewLoading = !1),
                              (this.tableLoading = !1),
                              console.log("$Asset update error", b),
                              this.snackBar.openFromComponent(
                                w.B,
                                (0, o.Wq)(
                                  [],
                                  b.error?.message || "An Error occurred ",
                                ),
                              );
                          },
                        );
                    }
                  });
              }
              exportData(e) {
                console.log("$exportData", structuredClone(e), e);
                const i = this.commonService.getUserCredentials(),
                  t = {
                    reportId: e.cta.click.detail.data.params.resourceId,
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                  };
                console.log("reportData", t),
                  this.backendService.export(t).subscribe(
                    (r) => {
                      console.log("success", r);
                      const a = r.headers.get("Content-Disposition");
                      let h = "default_name.xlsx";
                      if (a) {
                        const l = a.match(/filename="?([^"]+)"?/);
                        console.log("$contentDisposition ", a, l),
                          l && l[1] && (h = l[1]);
                      }
                      const g = window.URL.createObjectURL(r.body),
                        n = document.createElement("a");
                      (n.href = g),
                        (n.download = h),
                        n.click(),
                        window.URL.revokeObjectURL(g),
                        this.snackBar.openFromComponent(w.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Data Exported Successfully",
                          },
                        });
                    },
                    (r) => {
                      console.log("error", r),
                        this.extractErrorMessage(r.error);
                    },
                  );
              }
              extractErrorMessage(e) {
                const i = new FileReader();
                (i.onload = () => {
                  try {
                    const t = JSON.parse(i.result);
                    console.error("Error message:", t.message),
                      this.snackBar.openFromComponent(w.B, {
                        duration: 5e3,
                        horizontalPosition: "start",
                        verticalPosition: "bottom",
                        data: {
                          isError: !0,
                          title: "Something went wrong",
                          message: t.message || "Error",
                        },
                      });
                  } catch (t) {
                    console.error("Error parsing the error response:", t);
                  }
                }),
                  (i.onerror = () => {
                    console.error("Error reading the Blob error response");
                  }),
                  i.readAsText(e);
              }
              createSfgData(e) {
                for (let i in e);
              }
              onPanelOpened(e) {
                this.groupByClicked(e);
              }
              onPanelClosed(e) {}
              groupByClicked(e = "") {
                let i = structuredClone(this.filterObj);
                if (void 0 !== this.currGrp) {
                  let t = i.query;
                  (t = t
                    ? "Others" == e.value
                      ? `(${t}) and ${this.currGrp} exists false`
                      : `(${t}) and ${this.currGrp} eq ${"string" == typeof e.value ? "'" + e.value + "'" : e.value}`
                    : "Others" == e.value
                      ? `${this.currGrp} exists false`
                      : `${this.currGrp} eq ${"string" == typeof e.value ? "'" + e.value + "'" : e.value}`),
                    (i = { ...i, query: t }),
                    this.grpArr && this.grpArr.length > 0
                      ? (i = { ...i, groupBy: this.grpArr.join(" ") })
                      : ((i = { ...i, groupBy: "" }),
                        (this.filterObj.groupBy = ""));
                }
                this.applyFilter(i);
              }
              addResourceModal(e) {
                this.isMagicModeEnabled ||
                  ((e.collection = this.collection),
                  this.dialog.open(j.B, {
                    height: "75vh",
                    width: "60vw",
                    data: e,
                  }));
              }
              importResourceModal(e) {
                this.isMagicModeEnabled ||
                  ((e.collection = this.collection),
                  (e.useImport = !0),
                  this.dialog.open(j.B, {
                    height: "75vh",
                    width: "60vw",
                    data: e,
                  }));
              }
              inviteModal(e) {
                this.isMagicModeEnabled ||
                  ((e.collection = this.collection),
                  this.dialog
                    .open(S, { height: "265px", width: "250px", data: e })
                    .afterClosed()
                    .subscribe((t) => {
                      null != t &&
                        ((this.activePage = 0),
                        (this.isGroupPage = !1),
                        (this.isPageChange = !0),
                        this.applyFilter(this.filterObject));
                    }));
              }
              actionClicked(e) {
                this.isMagicModeEnabled ||
                  this.dialog
                    .open(ee.d, { height: "10rem", width: "25rem", data: e })
                    .afterClosed()
                    .subscribe((t) => {
                      let r = this.commonService.getDeleteTableItems();
                      if (t && 0 != r.length) {
                        console.log("table items", r);
                        const a = this.commonService.getUserCredentials();
                        if ("removeAction" === t.element.key)
                          this.backendService
                            .delete({
                              orgs_id: a.orgId,
                              users_id: a.userId,
                              roles_id: a.roleId,
                              collection: this.collection,
                              resourceIds: r,
                            })
                            .subscribe(
                              (g) => {
                                let n = 0,
                                  l = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                g.data.forEach((b) => {
                                  x.UP.includes(b.status) || n++;
                                }),
                                  n > 0
                                    ? n === r.length
                                      ? ((l.data.isError = !0),
                                        (l.data.title =
                                          "Failed to delete records"))
                                      : ((l.data.isSuccess = !0),
                                        (l.data.title = `${r.length - n} out of the ${r.length} records deleted successfully`),
                                        this.applyFilter(this.filterObject))
                                    : ((l.data.isSuccess = !0),
                                      (l.data.title = `Record${n > 1 ? "s" : ""} deleted successfully`),
                                      this.applyFilter(this.filterObject)),
                                  this.snackBar.openFromComponent(w.B, l);
                              },
                              (g) => {
                                console.log("Error while deleting");
                                let n = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(w.B, {
                                  ...n,
                                  data: {
                                    ...n.data,
                                    isError: !0,
                                    title: g.error.message,
                                  },
                                });
                              },
                            );
                        else if ("archiveAction" === t.element.key) {
                          const h = this.commonService.getDbConfig(),
                            g = r.map((l) => ({ state: 4, _id: l })),
                            n = {
                              orgs_id: a.orgId,
                              action: 1,
                              users_id: a.userId,
                              roles_id: a.roleId,
                              data: g,
                              collection: this.collection,
                            };
                          h &&
                            h.collectionType &&
                            null != h.collectionType &&
                            (1 == h.collectionType
                              ? ((n.typeId = "00000001"),
                                (n.viewMapId = this.viewMapId.substring(0, 8)))
                              : 0 == h.collectionType &&
                                (n.viewMapId = this.viewMapId.substring(0, 8))),
                            this.backendService.updateAPI(n).subscribe(
                              (l) => {
                                if ((0, o.wI)(l.data).success) {
                                  let c = 0,
                                    u = {
                                      duration: 5e3,
                                      horizontalPosition: "start",
                                      verticalPosition: "bottom",
                                      data: {},
                                    };
                                  l.data.forEach((O) => {
                                    x.UP.includes(O) || c++;
                                  }),
                                    c > 0
                                      ? ((u.data.isError = !0),
                                        c === r.length
                                          ? (u.data.title =
                                              "Failed to update records")
                                          : ((u.data.title = `${r.length - c} out of the ${r.length} records updated successfully`),
                                            this.applyFilter(
                                              this.filterObject,
                                            )))
                                      : ((u.data.isSuccess = !0),
                                        (u.data.title = `Record${c > 1 ? "s" : ""} updated successfully`),
                                        this.applyFilter(this.filterObject)),
                                    this.snackBar.openFromComponent(w.B, u);
                                } else {
                                  let c = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                  this.snackBar.openFromComponent(w.B, {
                                    ...c,
                                    data: {
                                      ...c.data,
                                      isError: !0,
                                      title:
                                        "Failed to archive records. Please check the status of the records.",
                                    },
                                  });
                                }
                              },
                              (l) => {
                                console.log("Error while updating");
                                let b = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(w.B, {
                                  ...b,
                                  data: {
                                    ...b.data,
                                    isError: !0,
                                    title: l.error.message,
                                  },
                                });
                              },
                            );
                        }
                      }
                    });
              }
              applyFilter(e) {
                this.applyFilterObj || (this.applyFilterObj = e);
                const [i, t, r, a, h] = (0, o.BT)(
                  this.viewMap,
                  {},
                  [],
                  [],
                  [],
                  {},
                );
                let g = [],
                  n = i,
                  l = t || [];
                (this.tableKeys = r || []),
                  (this.fieldViewIds = t || []),
                  this.commonService.setFieldViewsId(t),
                  this.commonService.setFieldProjection(n),
                  (this.fieldProjection = n);
                let b = "",
                  c = "",
                  u = "",
                  O = r.find((F) => 0 == F.elementType);
                (c = `${O.key} limit ${this.resourcePerPage}`),
                  this.activePage < 1 && (this.activePage = 1),
                  this.activeGroupbyPage < 1 && (this.activeGroupbyPage = 1),
                  (b = `${O.key} skip ${this.isGroupPage ? (this.activeGroupbyPage > 0 ? this.activeGroupbyPage - 1 : this.activeGroupbyPage) * this.resourcePerPage : (this.activePage > 0 ? this.activePage - 1 : this.activePage) * this.resourcePerPage}`),
                  null != this.sortInViewMap && (u = this.sortInViewMap),
                  void 0 !== r &&
                    r.length > 0 &&
                    (null != e.query && e.query?.length > 0
                      ? ((g = e.query), (this.filterObj.query = e.query))
                      : (this.filterObj.query = ""),
                    (this.filterObj.groupBy =
                      null != e.groupBy && e.groupBy?.length > 0
                        ? e.groupBy
                        : ""),
                    null != e.parameters && e.parameters
                      ? ((this.filterObj.search = ""),
                        e.parameters.forEach((F) => {
                          "value" == F.type
                            ? (this.filterObj.search += `${F.key} regex '${F.editableValue}' `)
                            : "operator" == F.type &&
                              (this.filterObj.search += `${F.key} `);
                        }))
                      : null != e.searchText &&
                        e.searchText.length > 0 &&
                        (this.filterObj.search = `name regex '${e.searchText}'`)),
                  this.getViewData(g, n, l, b, c, u);
              }
              loaderFallBackCondition() {
                this.timeoutId = setTimeout(() => {
                  this.tableLoading &&
                    (this.snackBar.openFromComponent(w.B, {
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
                    (this.tableLoading = !1));
                }, x.Fb);
              }
              setSelectedModel(e, i, t) {
                for (let r in e)
                  12 === e[r].fType || 21 === e[r].fType
                    ? i === e[r]._id && (this.selectedElement = e[r])
                    : e[r].childs && this.setSelectedModel(e[r].childs, i, t);
                return e;
              }
              setBreadCrumb(e, i, t, r) {
                const a = { name: e.name, url: i, params: t };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  (0, o.kT)(
                    this.route.url,
                    this.breadcrumb[this.breadcrumb.length - 2],
                  ))
                )
                  (r = JSON.parse(sessionStorage.getItem("poppedItem")) || []),
                    r?.push(this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.breadcrumb = this.breadcrumb.splice(
                      0,
                      this.breadcrumb.length - 1,
                    ));
                else {
                  const h = this.breadcrumb[this.breadcrumb.length - 1],
                    g = this.breadcrumb[this.breadcrumb.length - 2];
                  (!this.breadcrumb.length ||
                    (h &&
                      a &&
                      ((a?.url != h?.url && h.params.tabId == a.params.tabId) ||
                        h.params.tabId != a.params.tabId))) &&
                    (((g && "graphical" == g?.url && a?.url == h?.url) ||
                      (a?.url != h?.url &&
                        h?.params.collectionId == a?.params.collectionId &&
                        h?.params.tabId == a?.params.tabId) ||
                      (h?.params.collectionId != a?.params.collectionId &&
                        h?.params.tabId != a?.params.tabId)) &&
                      this.breadcrumb.pop(),
                    this.breadcrumb.push(a));
                }
                this.commonService.setBreadcrumb(this.breadcrumb, r);
              }
              static #e = (this.ɵfac = function (i) {
                return new (i || p)(
                  s.Y36(R.v),
                  s.Y36($.v),
                  s.Y36(K.ux),
                  s.Y36(D.gz),
                  s.Y36(D.F0),
                  s.Y36(U.uw),
                  s.Y36(I.Ye),
                );
              });
              static #t = (this.ɵcmp = s.Xpm({
                type: p,
                selectors: [["app-list-view-component"]],
                features: [s.TTD],
                decls: 4,
                vars: 4,
                consts: [
                  ["class", "listViewComponent", 3, "ngClass", 4, "ngIf"],
                  ["class", "loaderContainer", 4, "ngIf"],
                  ["class", "overlayLoader", 4, "ngIf"],
                  ["class", "listViewFail", 3, "svgIcon", 4, "ngIf"],
                  [1, "listViewComponent", 3, "ngClass"],
                  ["class", "headerListView", 4, "ngIf"],
                  [1, "bodyListView"],
                  [
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "tableData",
                    "isListView",
                    "gridKey",
                    "viewMap",
                    "viewMapId",
                    "totalColumns",
                    "sfgData",
                    "sourceFieldView",
                  ],
                  [1, "headerListView"],
                  [
                    2,
                    "height",
                    "97px",
                    "display",
                    "block",
                    3,
                    "bgColor",
                    "gridstackOptions",
                    "gridsterPolicy",
                    "gridKey",
                    "viewMap",
                    "viewMapId",
                    "totalColumns",
                    "sourceFieldView",
                  ],
                  [1, "loaderContainer"],
                  [1, "iconStyle", "buttonLoader", 3, "svgIcon"],
                  [1, "overlayLoader"],
                  [1, "listViewFail", 3, "svgIcon"],
                ],
                template: function (i, t) {
                  1 & i &&
                    (s.YNc(0, ce, 4, 14, "div", 0),
                    s.YNc(1, de, 2, 1, "div", 1),
                    s.YNc(2, he, 1, 0, "div", 2),
                    s.YNc(3, ue, 1, 1, "mat-icon", 3)),
                    2 & i &&
                      (s.Q6J("ngIf", !t.isListViewLoading),
                      s.xp6(1),
                      s.Q6J("ngIf", t.tableLoading && !t.isListViewLoading),
                      s.xp6(1),
                      s.Q6J("ngIf", t.isListViewLoading && t.tableLoading),
                      s.xp6(1),
                      s.Q6J("ngIf", !t.isListViewLoading && !t.viewApiSuccess));
                },
                dependencies: [I.mk, I.O5, re.q, ae.L, y.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:129.5px;display:block;overflow-x:hidden;overflow-y:hidden;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:auto}.listViewFail[_ngcontent-%COMP%]{height:100%;width:100%;top:25%;left:30%;position:relative;height:40%;width:40%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;width:2rem;height:2rem}.loaderContainer[_ngcontent-%COMP%]{display:flex;height:90%;justify-content:center;align-items:center}.height-unset[_ngcontent-%COMP%]{height:unset!important}',
                ],
              }));
            }
            return p;
          })(),
        },
      ];
      let me = (() => {
        class p {
          static #e = (this.ɵfac = function (i) {
            return new (i || p)();
          });
          static #t = (this.ɵmod = s.oAB({ type: p }));
          static #i = (this.ɵinj = s.cJS({
            imports: [D.Bz.forChild(pe), D.Bz],
          }));
        }
        return p;
      })();
      var ge = m(2604),
        fe = m(2170);
      let be = (() => {
        class p {
          static #e = (this.ɵfac = function (i) {
            return new (i || p)();
          });
          static #t = (this.ɵmod = s.oAB({ type: p }));
          static #i = (this.ɵinj = s.cJS({
            imports: [I.ez, me, ge.h, fe.MainModule, y.Ps],
          }));
        }
        return p;
      })();
    },
    5013: (se, L, m) => {
      m.d(L, { L: () => K });
      var I = m(2426),
        D = m(5500),
        o = m(5879),
        w = m(4658),
        Q = m(1896),
        H = m(2939),
        E = m(6814),
        j = m(617),
        x = m(6311);
      function P(y, _) {
        if ((1 & y && o._UZ(0, "mat-icon", 9), 2 & y)) {
          const d = o.oxw(),
            f = d.$implicit,
            v = d.index,
            C = o.oxw();
          o.Q6J("svgIcon", C.getIcon(f, v));
        }
      }
      function s(y, _) {
        if ((1 & y && o._UZ(0, "mat-icon", 10), 2 & y)) {
          const d = o.oxw().index,
            f = o.oxw();
          o.Q6J(
            "ngClass",
            d === f.visibleCrumbs.length - 2 ? "frontArrowActive" : "",
          );
        }
      }
      function R(y, _) {
        if (1 & y) {
          const d = o.EpF();
          o.TgZ(0, "div", 11),
            o.NdJ("click", function () {
              const v = o.CHM(d),
                C = v.$implicit,
                B = v.index,
                S = o.oxw(2);
              return o.KtG(S.onClick(C, B, "hidden"));
            }),
            o._UZ(1, "mat-icon", 9),
            o.TgZ(2, "a", 12),
            o._uU(3),
            o.ALo(4, "slice"),
            o.qZA()();
        }
        if (2 & y) {
          const d = _.$implicit,
            f = o.oxw(2);
          o.xp6(1),
            o.Q6J("svgIcon", f.getIcon(d, 0)),
            o.xp6(2),
            o.Oqu(
              d.name && d.name.length > 25
                ? o.Dn7(4, 2, d.name, 0, 22) + "..."
                : d.name,
            );
        }
      }
      function $(y, _) {
        if (1 & y) {
          const d = o.EpF();
          o.TgZ(0, "span", 2)(1, "span", 2),
            o.YNc(2, P, 1, 1, "mat-icon", 3),
            o.TgZ(3, "a", 4),
            o.NdJ("click", function () {
              const v = o.CHM(d),
                C = v.$implicit,
                B = v.index,
                S = o.oxw();
              return o.KtG(S.onClick(C, B, "visible"));
            }),
            o._uU(4),
            o.ALo(5, "slice"),
            o.qZA(),
            o.YNc(6, s, 1, 1, "mat-icon", 5),
            o.TgZ(7, "mat-menu", 6, 7),
            o.YNc(9, R, 5, 6, "div", 8),
            o.qZA()()();
        }
        if (2 & y) {
          const d = _.$implicit,
            f = _.index,
            v = o.MAs(8),
            C = o.oxw();
          o.xp6(2),
            o.Q6J("ngIf", "..." != d.name && "" != d.url),
            o.xp6(1),
            o.Q6J(
              "ngClass",
              f === C.visibleCrumbs.length - 1
                ? "leadingCrumb"
                : "" != d.url
                  ? "trailingCrumb"
                  : "accordionCrumb",
            )("matMenuTriggerFor", "..." == d.name ? v : null),
            o.xp6(1),
            o.Oqu(
              d.name && d.name.length > 25
                ? o.Dn7(5, 6, d.name, 0, 22) + "..."
                : d.name,
            ),
            o.xp6(2),
            o.Q6J("ngIf", f != C.visibleCrumbs.length - 1),
            o.xp6(3),
            o.Q6J("ngForOf", C.hiddenCrumbs);
        }
      }
      const U = function (y) {
        return { "margin-inline": y };
      };
      let K = (() => {
        class y {
          constructor(d, f, v) {
            (this.commonService = d),
              (this.router = f),
              (this.snackBar = v),
              (this.currentUrl = this.router.url),
              (this.margin = 0);
          }
          ngOnDestroy() {
            this.breadCrumbSubscription &&
              this.breadCrumbSubscription.unsubscribe(),
              this.breadCrumbMarginSubscription &&
                this.breadCrumbMarginSubscription.unsubscribe();
          }
          ngOnInit() {
            if (
              ((this.breadcrumb = this.commonService.breadcrumb),
              (this.visibleCrumbs = this.commonService.visibleCrumb),
              (this.hiddenCrumbs = this.commonService.hiddenCrumb),
              (this.poppedItems = this.commonService.poppedItem),
              this.breadcrumb && 0 == this.breadcrumb.length)
            ) {
              let d = sessionStorage.getItem("lastBreadcrumb");
              if (this.poppedItems && 0 == this.poppedItems.length) {
                let f = sessionStorage.getItem("poppedItem");
                if (null != f) {
                  let v = JSON.parse(f);
                  this.poppedItems = v;
                }
              }
              if (null != d) {
                let f = JSON.parse(d);
                (this.breadcrumb = f),
                  this.commonService.setBreadcrumb(
                    this.breadcrumb,
                    this.poppedItems,
                  ),
                  (this.breadcrumb = this.commonService.breadcrumb),
                  (this.visibleCrumbs = this.commonService.visibleCrumb),
                  (this.hiddenCrumbs = this.commonService.hiddenCrumb),
                  (this.poppedItems = this.commonService.poppedItem),
                  (this.lastCrumb =
                    this.breadcrumb[this.breadcrumb.length - 1]);
              }
            }
            if (
              ((this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1]),
              (this.breadCrumbSubscription = this.commonService
                .getBreadcrumbListener()
                .subscribe((d) => {
                  (this.breadcrumb = this.commonService.breadcrumb),
                    (this.visibleCrumbs = this.commonService.visibleCrumb),
                    (this.hiddenCrumbs = this.commonService.hiddenCrumb),
                    (this.poppedItems = this.commonService.poppedItem),
                    (this.lastCrumb =
                      this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.wholeBreadcrumb = this.commonService.wholeBreadcrumb);
                })),
              (this.breadCrumbMarginSubscription = this.commonService
                .getBreadCrumbMarginListener()
                .subscribe((d) => {
                  setTimeout(() => {
                    this.margin = d;
                  }, 200);
                })),
              (0, I.kT)(
                this.currentUrl,
                this.breadcrumb[this.breadcrumb.length - 2],
              ) &&
                structuredClone(this.poppedItems) &&
                (this.poppedItems.push(
                  this.breadcrumb[this.breadcrumb.length - 1],
                ),
                (this.breadcrumb = this.breadcrumb.slice(
                  0,
                  this.breadcrumb.length - 1,
                )),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems,
                )),
              this.poppedItems &&
                this.poppedItems.length > 0 &&
                (0, I.kT)(
                  this.currentUrl,
                  this.poppedItems[this.poppedItems.length - 1],
                ) &&
                ((this.poppedItems = this.poppedItems.slice(
                  0,
                  this.poppedItems.length - 1,
                )),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems,
                )),
              2 == this.breadcrumb.length)
            ) {
              const d = this.breadcrumb[0],
                f = this.breadcrumb[1];
              d &&
                f &&
                d.params.tabId !== f.params.tabId &&
                ((this.breadcrumb = this.breadcrumb.slice(1)),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems,
                ));
            }
          }
          ngOnChanges(d) {}
          getIcon(d, f) {
            let v = "";
            return (
              "list" == d.url && (v = "listBreadcrumb"),
              "list" == d.url &&
                f === this.visibleCrumbs.length - 1 &&
                (v = "listBreadcrumbBlue"),
              "detail" == d.url && (v = "detailBreadcrumb"),
              "detail" == d.url &&
                f === this.visibleCrumbs.length - 1 &&
                (v = "detailBreadcrumbBlue"),
              "graphical" == d.url && (v = "canvasBreadcrumb"),
              "graphical" == d.url &&
                f === this.visibleCrumbs.length - 1 &&
                (v = "canvasBreadcrumbBlue"),
              v
            );
          }
          onClick(d, f, v) {
            if (
              "..." != d.name &&
              (this.lastCrumb.url != d.url ||
                !(0, I.JB)(this.lastCrumb.params, d.params))
            ) {
              const C = d.url,
                B = this.commonService.getMagicMode();
              let S = d.params;
              B && (S = { ...S, magic: !0 }),
                this.commonService.getDashboardChanged()
                  ? (this.commonService.setDashboardChanged(!1),
                    this.snackBar.openFromComponent(D.B, {
                      duration: 2e3,
                      horizontalPosition: "start",
                      verticalPosition: "bottom",
                      data: {
                        isInfo: !0,
                        title: "Unsaved Changes on Page",
                        message:
                          "There are few unsaved changes on the page. The changes will be lost if you proceed without saving",
                      },
                    }))
                  : (this.router
                      .navigateByUrl("/loader", { skipLocationChange: !0 })
                      .then(() => {
                        this.router.navigate([C], { queryParams: S });
                      }),
                    "visible" == v
                      ? (this.breadcrumb = this.breadcrumb.slice(
                          0,
                          this.hiddenCrumbs.length + f + 1,
                        ))
                      : "hidden" == v &&
                        (this.breadcrumb = this.breadcrumb.slice(0, f + 2)),
                    this.commonService.setBreadcrumb(this.breadcrumb));
            }
          }
          static #e = (this.ɵfac = function (f) {
            return new (f || y)(o.Y36(w.v), o.Y36(Q.F0), o.Y36(H.ux));
          });
          static #t = (this.ɵcmp = o.Xpm({
            type: y,
            selectors: [["app-breadcrumb"]],
            features: [o.TTD],
            decls: 2,
            vars: 4,
            consts: [
              [1, "breadcrumb", 3, "ngStyle"],
              ["class", "crumbText", 4, "ngFor", "ngForOf"],
              [1, "crumbText"],
              ["class", "breadcrumbIcon", 3, "svgIcon", 4, "ngIf"],
              [3, "ngClass", "matMenuTriggerFor", "click"],
              [
                "class",
                "frontArrow",
                "svgIcon",
                "frontArrowB",
                3,
                "ngClass",
                4,
                "ngIf",
              ],
              [1, "matMenu"],
              ["menu", "matMenu"],
              ["class", "menuItem", 3, "click", 4, "ngFor", "ngForOf"],
              [1, "breadcrumbIcon", 3, "svgIcon"],
              ["svgIcon", "frontArrowB", 1, "frontArrow", 3, "ngClass"],
              [1, "menuItem", 3, "click"],
              [1, "hiddenCrumbs"],
            ],
            template: function (f, v) {
              1 & f &&
                (o.TgZ(0, "div", 0), o.YNc(1, $, 10, 10, "span", 1), o.qZA()),
                2 & f &&
                  (o.Q6J("ngStyle", o.VKq(2, U, v.margin + "px")),
                  o.xp6(1),
                  o.Q6J("ngForOf", v.visibleCrumbs));
            },
            dependencies: [E.mk, E.sg, E.O5, E.PC, j.Hw, x.VK, x.p6, E.OU],
            styles: [
              ".breadcrumb{display:flex;background-color:#fff;padding-left:24px}.breadcrumbIcon{width:14px;padding-bottom:1px;padding-right:4px}.crumbText{display:flex;align-items:center;height:2rem}.leadingCrumb{color:var(--primary-color);font-weight:500;font-size:.75rem;line-height:.975rem;cursor:default}.trailingCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem}.accordionCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem;cursor:default}.leadingCrumbicon{fill:var(--primary-color)}.trailingCrumbicon{fill:var(--text-body-5-color)}.trailingCrumb:hover{text-decoration:underline;cursor:pointer}.frontArrowActive{stroke:var(--primary-color)!important}.frontArrow{stroke:#adb5bd;height:12px;padding-bottom:12px}.hiddenCrumbs{display:block;color:var(--text-body-6-color);font-weight:400;font-size:.75rem;line-height:.975rem}.matMenu{max-height:14rem!important;width:15rem;overflow:scroll;border-radius:.25rem;box-shadow:0 0 4px #00000040}.menuItem{height:2rem;padding-left:.5rem;display:flex;align-items:center}.menuItem:hover{background-color:var(--table-row-hover);cursor:pointer}.menuItem:active{background-color:var(--table-row-active)}::-webkit-scrollbar{width:4px;height:4px;flex-shrink:0}::-webkit-scrollbar-track{background:white;width:.5rem;border-radius:8px}::-webkit-scrollbar-thumb{border-right:4px white transparent;background-clip:padding-box;background:var(--text-body-5-color);border-radius:12px}\n",
            ],
            encapsulation: 2,
          }));
        }
        return y;
      })();
    },
  },
]);
