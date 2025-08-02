"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [498],
  {
    7498: (Pe, $, g) => {
      g.r($), g.d($, { ListViewModule: () => ye });
      var x = g(6814),
        V = g(1896),
        f = g(8612),
        m = g(5500),
        q = g(2181),
        H = g(3620),
        Y = g(5313),
        R = g(4370),
        b = g(6970),
        y = g(268),
        s = g(5879),
        N = g(4658),
        G = g(7462),
        K = g(9347),
        U = g(2939),
        L = g(617),
        T = g(6223),
        Q = g(9206),
        W = g(2434),
        X = g(4898);
      function ee(h, I) {
        if (1 & h) {
          const e = s.EpF();
          s.TgZ(0, "app-chips", 12),
            s.NdJ("chipRemoved", function (t) {
              s.CHM(e);
              const o = s.oxw();
              return s.KtG(o.handleChipRemoved(t));
            }),
            s.qZA();
        }
        if (2 & h) {
          const e = s.oxw();
          s.Q6J("chips", e.chips)("element", e.element);
        }
      }
      const te = function (h) {
        return { error: h };
      };
      let ie = (() => {
        class h {
          constructor(e, i, t, o, a) {
            (this.router = e),
              (this.commonService = i),
              (this.backendService = t),
              (this.dialogRef = o),
              (this.snackbar = a),
              (this.chips = []),
              (this.inputValue = ""),
              (this.emailValid = !0),
              (this.selectedRole = ""),
              (this.VAL_REPRESENTATION = b.nR),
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
                    color: "#fff",
                    background: "#326EE9 !important",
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
                  (t.result.data.listTable = t.result.data.listTable.map((o) =>
                    o._id && o.name ? { key: o._id, name: o.name } : o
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
                const c = document.querySelector(".textArea");
                c && (c.scrollTop = c.scrollHeight);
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
                o = this.inputValue.trim();
              if (t.test(o)) {
                this.chips.push(o),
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
                ? this.snackbar.openFromComponent(m.B, {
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
                ? this.snackbar.openFromComponent(m.B, {
                    duration: 5e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: {
                      isError: !0,
                      message: "Please enter mails",
                      title: "Error",
                    },
                  })
                : this.snackbar.openFromComponent(m.B, {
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
                  for (let o in t.body.data) {
                    const a = t.body.data.map((d) => d.status),
                      c = a.every((d) => d === y.wO || d === y.oo),
                      p = a.every(
                        (d) =>
                          d === y.y3 ||
                          d === y.WY ||
                          d === y.xe ||
                          d === y.Hi ||
                          d === y.be
                      ),
                      r = a.filter((d) => d !== y.wO && d !== y.oo).length,
                      l = t.body.data.length;
                    return c
                      ? (this.snackbar.openFromComponent(m.B, {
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
                      : p
                      ? void this.snackbar.openFromComponent(m.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isError: !0,
                            message: "Failed to send emails",
                            title: "Error!",
                          },
                        })
                      : (this.snackbar.openFromComponent(m.B, {
                          duration: 5e5,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Success",
                            message: `${
                              l - r
                            } out of the ${l} emails were sent successfully`,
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
            return new (i || h)(
              s.Y36(V.F0),
              s.Y36(N.v),
              s.Y36(G.v),
              s.Y36(K.so),
              s.Y36(U.ux)
            );
          });
          static #t = (this.ɵcmp = s.Xpm({
            type: h,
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
                s.YNc(7, ee, 1, 2, "app-chips", 6),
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
                    t.chips.length > 0 ? "" : "Type Email and Press Enter"
                  )("ngClass", s.VKq(7, te, !t.emailValid)),
                  s.xp6(2),
                  s.Q6J("element", t.element)(
                    "magicModeEnabled",
                    t.magicModeEnabled
                  ),
                  s.xp6(2),
                  s.Q6J("element", t.inviteBtn));
            },
            dependencies: [x.mk, x.O5, L.Hw, T.Fj, T.JJ, T.On, Q.r, W.k, X.J],
            styles: [
              ".inviteModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:var(--modal-header-color);justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040;position:relative}.wholeModal[_ngcontent-%COMP%]{height:264px;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529;font-size:var(--H2)}.inviteModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:end;align-items:center;box-shadow:0 0 4px #00000040}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.textArea[_ngcontent-%COMP%]{width:200px;height:72px;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:flex-start;border:1px solid #adb5bd;border-radius:4px;padding:5px;overflow:auto;position:relative}.textArea[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb{margin-right:14px}.textArea[_ngcontent-%COMP%]:has(.input-span:focus){border:2px solid #326ee9}.chip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;padding:2px 5px;background-color:#fff;border:1px solid #adb5bd;border-radius:25px;margin:2px;height:24px;font-size:var(--H3);padding-inline-start:8px}.input-span.error[_ngcontent-%COMP%]{border:1px solid red;height:26px;overflow:hidden;border-radius:16px;line-height:12px;margin-top:1px}.dropdownElement[_ngcontent-%COMP%]{width:100%}.input-span[_ngcontent-%COMP%]{outline:none;resize:none;font-size:var(--H3);flex-grow:1;min-width:10px;border:none;padding:5px;box-sizing:border-box;width:auto;color:#6c757d;height:100%}.input-span[_ngcontent-%COMP%]:hover{background-color:#f8f9fa}.button[_ngcontent-%COMP%]{width:200px;height:24.45px;gap:24px;opacity:0px}.inviteModalBody[_ngcontent-%COMP%]{height:183px;display:grid;align-items:center;justify-content:center}.inviteButton[_ngcontent-%COMP%]{height:32px;width:4rem;background:transparent;color:#326ee9;border-radius:4px;margin-right:12px;background:var(--modal-body-color)}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:12px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.dropDownOpen[_ngcontent-%COMP%]{transform:rotate(180deg)}.dropDownClose[_ngcontent-%COMP%]{transform:rotate(0)}.dropdownIcon[_ngcontent-%COMP%]{stroke:#495057;width:.75rem}.disabled[_ngcontent-%COMP%]   .dropdownIcon[_ngcontent-%COMP%]{stroke:#adb5bd}.labelAndIcon[_ngcontent-%COMP%]{display:flex;width:17.6ch;max-width:23ch}.maxWidth[_ngcontent-%COMP%]{max-width:12.5rem}.dropdownContainer[_ngcontent-%COMP%]{display:flex;width:100%;height:1.5rem;max-width:100%;min-width:100%;justify-content:center;margin-left:6px;margin-top:-26px}.dropdownContainer[_ngcontent-%COMP%]   .dropdownLabel[_ngcontent-%COMP%]{font-size:var(--H3);color:#6c757d;margin-right:4px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.dropdown[_ngcontent-%COMP%]{display:flex;justify-content:space-between;width:100%}.dropDownInputField[_ngcontent-%COMP%]     .mat-mdc-text-field-wrapper.mdc-text-field--outlined .mat-mdc-form-field-infix{padding-top:0!important}.matOptions[_ngcontent-%COMP%]{height:2rem}.matOptions[_ngcontent-%COMP%]     .mdc-list-item__primary-text{width:100%;display:flex;justify-content:center}  .mdc-text-field--outlined{--mdc-outlined-text-field-focus-outline-color: var( --textbox-border-active-color );--mdc-outlined-text-field-outline-color: var(--textbox-border-color);--mdc-outlined-text-field-hover-outline-color: var( --textbox-border-hover-color );--mdc-outlined-text-field-disabled-outline-color: var( --textbox-border-disabled-color )}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.buttonLoader[_ngcontent-%COMP%]{margin:0 auto;width:30px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/7px 7px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 6px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}.input-span[_ngcontent-%COMP%]::placeholder{color:#adb5bd}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}",
            ],
          }));
        }
        return h;
      })();
      var se = g(2915),
        oe = g(1960),
        Z = g(2966),
        re = g(796),
        ae = g(5209),
        ne = g(5013);
      function le(h, I) {
        if ((1 & h && s._UZ(0, "app-ui-view", 10), 2 & h)) {
          const e = s.oxw(3);
          s.Q6J("gridsterPolicy", e.gridsterPolicy.header)(
            "sourceFieldView",
            e.sourceFieldView
          )("gridTemplate", e.headerGrid)("viewType", 1);
        }
      }
      function ce(h, I) {
        if (
          (1 & h &&
            (s.TgZ(0, "div", 8),
            s._UZ(1, "app-breadcrumb"),
            s.YNc(2, le, 1, 4, "app-ui-view", 9),
            s.qZA()),
          2 & h)
        ) {
          const e = s.oxw(2);
          s.xp6(2), s.Q6J("ngIf", e.apiData);
        }
      }
      const de = function (h) {
        return { "height-unset": h };
      };
      function he(h, I) {
        if (
          (1 & h &&
            (s.TgZ(0, "div", 4),
            s.YNc(1, ce, 3, 1, "div", 5),
            s.TgZ(2, "div", 6),
            s._UZ(3, "app-ui-builder", 7),
            s.qZA()()),
          2 & h)
        ) {
          const e = s.oxw();
          s.Q6J("ngClass", s.VKq(12, de, e.tableLoading)),
            s.xp6(1),
            s.Q6J("ngIf", !e.isMagicModeEnabled),
            s.xp6(2),
            s.Q6J("bgColor", "--list-body-color")(
              "gridsterPolicy",
              e.gridsterPolicy.body
            )("tableData", e.tableData)("isListView", !0)("gridKey", "body")(
              "viewMap",
              e.viewMap
            )("viewMapId", e.viewMapId + "body")("totalColumns", 12)(
              "sfgData",
              e.sfgData
            )("sourceFieldView", e.sourceFieldView);
        }
      }
      function ue(h, I) {
        1 & h && (s.TgZ(0, "div", 11), s._UZ(1, "mat-icon", 12), s.qZA()),
          2 & h && (s.xp6(1), s.Q6J("svgIcon", "buttonLoader"));
      }
      function pe(h, I) {
        1 & h && (s.TgZ(0, "div", 13), s._UZ(1, "div", 14), s.qZA());
      }
      function ge(h, I) {
        1 & h && s._UZ(0, "mat-icon", 15),
          2 & h && s.Q6J("svgIcon", "listViewFail");
      }
      const fe = [
        {
          path: "",
          component: (() => {
            class h {
              constructor(e, i, t, o, a, c, p) {
                (this.commonService = e),
                  (this.backendService = i),
                  (this.snackBar = t),
                  (this.activatedRoute = o),
                  (this.route = a),
                  (this.dialog = c),
                  (this.location = p),
                  (this.headerGrid =
                    "'name . . . . . actionButton addButton' 'searchBox searchBox searchBox searchBox . . . paginator'"),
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
                  (this.dataSource = new Y.by([])),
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
                        (0, f.E0)(l, this.gridsterPolicy, e);
                    }));
                const r = this.route.getCurrentNavigation();
                if (null != r && null != r.extras && null != r.extras.state) {
                  this.isNavigateData = !0;
                  const l = r?.extras?.state;
                  if (
                    (console.log(
                      "List view navigated data is here constructor",
                      r,
                      " params ",
                      l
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
                    let d = e.getMagicModeAccess();
                    this.isMagicModeEnabled =
                      null != l.magic && "true" == l.magic && 1 == d;
                  }
                } else this.isNavigateData = !1;
              }
              ngOnInit() {
                console.log(
                  "List view navigated data is here url magic mode ",
                  this.location.path()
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
                    .pipe((0, q.h)((e) => "table" == e))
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
                        if (
                          t &&
                          t.body &&
                          (console.log("clearing modalset", t.body, this.tabId),
                          t.body[this.tabId] &&
                            (this.sourceFieldView =
                              t.body[this.tabId].fieldviews_id),
                          !this.sourceFieldView)
                        ) {
                          const o = this.commonService.getClickedNavbarField();
                          (this.sourceFieldView = o?.fieldviews_id),
                            console.log(
                              "soruceFieldviews after",
                              this.sourceFieldView,
                              o
                            );
                        }
                      }
                      const i = this.commonService.getPreviousUrl();
                      (null != e.magic || this.tabId !== i) &&
                        ((this.isMagicModeEnabled =
                          "true" == e.magic &&
                          1 == this.commonService.getMagicModeAccess()),
                        console.log("clearing modalsas", this.sourceFieldView),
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
                      if (e[this.sourceFieldView]) {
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
                        const i = (0, f.xV)(e.data);
                        console.log(
                          "This is the updated data unflattenData ",
                          i
                        );
                        for (let t of this.fieldData)
                          if (t._id == e.data._id) {
                            let o = Object.keys(i);
                            for (let a of o)
                              if (
                                "object" != typeof i[a] ||
                                Array.isArray(i[a])
                              )
                                t[a] = i[a];
                              else
                                for (let c of Object.keys(i[a] || {}))
                                  console.log("This is updated data field ", t),
                                    (t[a][c] = i[a][c]);
                          }
                        (0, f.BD)(
                          this.gridsterPolicy.body,
                          this.fieldData,
                          this.fieldViewData,
                          this.apiData,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj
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
                        (0, f.BD)(
                          this.gridsterPolicy.body,
                          this.fieldData,
                          this.fieldViewData,
                          this.apiData,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj
                        );
                      }
                      if ("delete" == e.type) {
                        if (
                          ((this.gridsterPolicy.body = structuredClone(
                            e.data.viewMap.view.body
                          )),
                          this.fieldViewData)
                        )
                          for (let t of this.fieldViewData)
                            for (let o of e.data.fieldViews)
                              t._id == o.data._id &&
                                t.view &&
                                (t.view = o.data.view);
                        (0, f.BD)(
                          this.gridsterPolicy.body,
                          this.fieldData,
                          this.fieldViewData,
                          this.apiData,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj
                        );
                      }
                      if ("reorder" == e.type) {
                        if (this.fieldViewData)
                          for (let i of this.fieldViewData)
                            for (let t of e.data.update)
                              i._id == t.data._id &&
                                i.view &&
                                (i.view = t.data.view);
                        (0, f.BD)(
                          this.gridsterPolicy.body,
                          this.fieldData,
                          this.fieldViewData,
                          this.apiData,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj
                        );
                      }
                      if ("create" == e.type) {
                        if (
                          ((this.gridsterPolicy.body = structuredClone(
                            e.data.viewMap.view.body
                          )),
                          this.fieldData)
                        ) {
                          let t = e.data.field;
                          for (let o of t) this.fieldData.push(o.data);
                        }
                        if (this.fieldViewData) {
                          let t = e.data.fieldViews;
                          for (let o of t) this.fieldViewData.push(o.data);
                        }
                        if (this.fieldViewData)
                          for (let t of this.fieldViewData)
                            for (let o of e.data.update)
                              t._id == o.data._id &&
                                t.view &&
                                (t.view = o.data.view);
                        (0, f.BD)(
                          this.gridsterPolicy.body,
                          this.fieldData,
                          this.fieldViewData,
                          this.apiData,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj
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
                            this.selectedNavbarField.expr.user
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
                          this.gridsterPolicy.body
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
                    (o) => {
                      console.log("!! response from read"),
                        (this.viewMap = o.result.viewmaps[0].view),
                        (this.viewMapId = o.result.viewmaps[0]._id),
                        (this.sourceCollection = o.result.viewmaps[0].source),
                        (this.limitFromViewMap =
                          o.result.viewmaps[0].lmt || 10),
                        (this.resourcePerPage = this.limitFromViewMap);
                      let a = o.result.viewmaps[0].srt;
                      (this.sortInViewMap = a),
                        this.commonService.setCompleteViewMap(
                          o.result.viewmaps[0]
                        );
                      const c = o.result.fields;
                      let p = o.result.viewmaps[0].saveSearch;
                      this.commonService.setItemsPerPage(this.limitFromViewMap),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId
                        );
                      const l = {};
                      if (p && !this.isMagicModeEnabled) {
                        const v = c.find((M) => M._id === p);
                        if (
                          (console.log(
                            "List view getViewMap getSaveSearchField ",
                            v
                          ),
                          v)
                        ) {
                          const M = v.value;
                          console.log(
                            "List view getViewMap saveSearchValue ",
                            M
                          );
                          const J = M.split(" ");
                          console.log(
                            "List view getViewMap saveSearchSplit ",
                            J
                          );
                          const k = [],
                            S = [];
                          for (let _ of J)
                            if ("and" === _ || "or" === _) S.push(_);
                            else {
                              const E = c.find((we) => we._id === _);
                              E &&
                                (E.fType == b.Pf.FILTER
                                  ? S.push(E.expr?.user)
                                  : k.push(`${E.key}`));
                            }
                          (l.filterAndGroupBy = M),
                            (l.completeQuery = `${
                              0 != S.length ? S.join(" ") + " " : ""
                            }${k.join(" ")}`),
                            (l.saved_section = v.key),
                            0 != S.length && (l.query = S.join(" ")),
                            0 != k.length &&
                              ((l.groupBy = k.join(" ")),
                              (this.sfgData.sfg_type = "group")),
                            0 !== Object.keys(l).length &&
                              ((this.filterObj = { ...this.filterObj, ...l }),
                              this.commonService.setFilter({
                                [this.sourceFieldView]: this.filterObj,
                              })),
                            console.log(
                              "List view getViewMap filterbySaveSearch ",
                              l
                            );
                        }
                      }
                      const [d, n, u, w, P] = (0, f.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {}
                      );
                      let B = [];
                      l.query && (B = l.query);
                      let F = d,
                        z = n || [];
                      (this.tableKeys = u || []),
                        (this.fieldViewIds = n || []),
                        this.commonService.setFieldViewsId(n),
                        this.commonService.setFieldProjection(F),
                        this.commonService.setTableKeys(this.tableKeys),
                        (this.fieldProjection = F);
                      let O = "",
                        A = "",
                        D = "";
                      if (void 0 !== u && u.length > 0) {
                        let v = u.find((M) => 0 == M.elementType);
                        this.activePage < 1 && (this.activePage = 1),
                          (A = `${v.key} skip ${
                            (this.activePage - 1) * this.limitFromViewMap
                          }`),
                          (O =
                            null != this.limitFromViewMap
                              ? `${v.key} limit ${this.limitFromViewMap}`
                              : ""),
                          (D = null != a ? a : "");
                      }
                      this.commonService.setLimitAndSort(
                        this.limitFromViewMap,
                        a
                      ),
                        e && (this.sfgData.sfg_type = "list");
                      let j = !1;
                      const C = this.commonService.getFilter();
                      if (
                        (console.log("Get filter value is here ", C),
                        C && C[this.sourceFieldView])
                      ) {
                        for (let v in C[this.sourceFieldView])
                          C[this.sourceFieldView][v] &&
                            ((j = !0),
                            "groupBy" === v &&
                              (this.sfgData.sfg_type =
                                C[this.sourceFieldView][v].length > 0
                                  ? "group"
                                  : "list"));
                        console.log(
                          "Get filter value is here isFilter flag ",
                          j
                        ),
                          j
                            ? ((this.filterObject = C[this.sourceFieldView]),
                              (this.activePage = 1),
                              (this.resourcePerPage = this.limitFromViewMap),
                              (this.isFilterApply = !0),
                              this.applyFilter(C[this.sourceFieldView]))
                            : this.getViewData(B, F, z, A, O, D);
                      } else this.getViewData(B, F, z, A, O, D);
                    },
                    (o) => {
                      console.log("!! error from read"),
                        (this.isListViewLoading = !1),
                        (this.tableLoading = !1),
                        clearTimeout(this.timeoutId),
                        (this.viewApiSuccess = !1),
                        (0, f.Vz)(o, this.route, this.snackBar);
                    }
                  );
              }
              getViewData(e, i, t, o, a, c) {
                let p = structuredClone(i);
                (this.isListViewLoading = !0),
                  (this.tableLoading = !0),
                  null == this.timeoutId && this.loaderFallBackCondition();
                let r = (0, f.ZN)(p, e, this.tableKeys, "", o, a, c);
                const l = this.commonService.getUserCredentials();
                if (
                  (this.isMagicModeEnabled &&
                    ((this.filterObj.search = ""),
                    (this.filterObj.groupBy = ""),
                    (this.filterObj.query = "")),
                  null != this.filterObj.search &&
                    this.filterObj.search.length > 0 &&
                    this.tableKeys.forEach((n) => {
                      r[n.key].search = this.filterObj.search;
                    }),
                  null != this.filterObj.groupBy &&
                  this.filterObj.groupBy.length > 0 &&
                  "group" === this.sfgData.sfg_type
                    ? ((this.grpArr = this.filterObj.groupBy.split(" ")),
                      this.commonService.setGroupByArr(
                        structuredClone(this.grpArr)
                      ),
                      (this.currGrp = this.grpArr.shift()),
                      this.tableKeys.forEach((n) => {
                        r[n.key].groupBy =
                          n.key + " groupBy '" + this.currGrp + "'";
                      }))
                    : ((this.grpArr = []),
                      this.commonService.setGroupByArr(this.grpArr)),
                  this.tableKeys.forEach((n) => {
                    r[n.key] &&
                      r[n.key].query.length <= 0 &&
                      delete r[n.key].query;
                  }),
                  1 === this.tableKeys.length)
                ) {
                  const n = this.tableKeys[0].key;
                  (this.selectedNavbarField =
                    this.commonService.getClickedNavbarField()),
                    console.log(
                      "input for filter... updatedd ",
                      this.selectedNavbarField
                    ),
                    r[n] &&
                      (r[n].query &&
                        r[n].search &&
                        r[n].groupBy &&
                        this.selectedNavbarField?.expr?.user &&
                        (r[n].query && r[n].query.length > 0
                          ? (r[n].query += this.selectedNavbarField?.expr?.user)
                          : ((0, f.p)(r[n].query) || 0 == r[n].query.length) &&
                            (r[n].query =
                              this.selectedNavbarField?.expr?.user)),
                      console.log(
                        "adding query",
                        this.selectedNavbarField?.expr?.user,
                        r
                      ),
                      this.selectedNavbarField?.expr?.user &&
                        (r[n].query
                          ? ((r[n].query += this.selectedNavbarField.expr.user),
                            (r.paginator.query +=
                              this.selectedNavbarField.expr.user))
                          : (r[n].query = this.selectedNavbarField.expr.user)));
                }
                const d = {
                  orgs_id: l.orgId,
                  users_id: l.userId,
                  roles_id: l.roleId,
                  fields: r,
                  fieldViews: t,
                  collection: this.collection,
                  showHidden: this.showHiddenElement,
                };
                this.commonService.setDeleteTableItems([]),
                  this.commonService.setTableDataLoader(!0),
                  this.backendService.readv4(d).subscribe(
                    (n) => {
                      console.log("!! response from read"),
                        (this.fieldData = n.result.fields),
                        (this.fieldViewData = n.result.fieldView);
                      for (let u of this.fieldViewData)
                        u?.view[1240]?.valRepresentation == b.HJ.TABLE &&
                          ((u.view[1240].layout.x = 0),
                          (u.view[1240].layout.y = 0));
                      if (
                        ((this.apiData = n.result.data),
                        this.isPageChange || this.isGroupPage)
                      ) {
                        if (!this.isMagicModeEnabled) {
                          (0, f.pV)(
                            this.gridsterPolicy.header,
                            Z.A9,
                            n.result.data,
                            this.resourceCount,
                            this.resourcePerPage,
                            this.activePage,
                            { name: this.collection, id: this.collectionId },
                            this.viewMap.body,
                            1,
                            this.commonService
                          );
                          for (let u in this.gridsterPolicy.header)
                            null != this.gridsterPolicy.header[u][1240] &&
                              24 ==
                                this.gridsterPolicy.header[u][1240]
                                  .valRepresentation &&
                              (this.isGroupPage
                                ? (this.groupResourceCount =
                                    n.result.data[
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
                        }
                      } else
                        (this.gridsterPolicy.header = structuredClone(
                          this.viewMap.header
                        )),
                          (0, f.pV)(
                            this.gridsterPolicy.header,
                            Z.A9,
                            n.result.data,
                            this.resourceCount,
                            this.resourcePerPage,
                            this.activePage,
                            { name: this.collection, id: this.collectionId },
                            this.viewMap.body,
                            1,
                            this.commonService
                          );
                      if (
                        ((this.gridsterPolicy.body =
                          this.gridsterPolicy.body &&
                          0 != Object.keys(this.gridsterPolicy.body).length &&
                          "group" === this.sfgData.sfg_type &&
                          !this.isFilterApply &&
                          Array.isArray(n.result.data.listTable) &&
                          n.result.data.listTable.length > 0
                            ? this.gridsterPolicy.body
                            : structuredClone(this.viewMap.body)),
                        this.commonService.setTempFieldsAndFieldViews({
                          fields: n.result.fields,
                          fieldViews: n.result.fieldView,
                        }),
                        (0, f.BD)(
                          this.gridsterPolicy.body,
                          "list" == this.sfgData.sfg_type
                            ? n.result.fields
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fields,
                          "list" == this.sfgData.sfg_type
                            ? n.result.fieldView
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fieldViews,
                          n.result.data,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj
                        ),
                        this.tableKeys.forEach((u) => {
                          this.groupByElements = n.result?.data
                            ? n.result?.data[u.key]
                            : [];
                        }),
                        Object.keys(this.gridsterPolicy.body).forEach((u) => {
                          if (this.gridsterPolicy.body[u].groupChild) {
                            const w = (0, f.a$)(
                              this.gridsterPolicy.body[u].fValue,
                              this.commonService,
                              this.gridsterPolicy.body[u].groupChild,
                              this.sfgData.sfg_type,
                              this.filterObj,
                              this.activeGroupbyPage,
                              this.groupResourceCount
                            );
                            this.gridsterPolicy.body[u].fValue = w;
                          }
                        }),
                        (this.isFilterApply = !1),
                        (this.groupByElements = n.result.data),
                        this.grpArr.length > 0 &&
                          this.createSfgData(this.gridsterPolicy.body),
                        this.commonService.emitGridster(this.gridsterPolicy),
                        (0, f.fV)(this.commonService),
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
                            this.collectionId
                          ),
                          null != this.selectedElement &&
                            this.setBreadCrumb(this.selectedElement, "list", {
                              tabId: this.tabId,
                              collection: this.collection,
                              collectionId: this.collectionId,
                            }));
                      }
                    },
                    (n) => {
                      this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1),
                        (this.tableLoading = !1),
                        clearTimeout(this.timeoutId);
                      let u = {};
                      (u[this.tableKeys[0].key] = null),
                        (0, f.BD)(
                          this.gridsterPolicy.body,
                          this.fields,
                          this.fieldViews,
                          u,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj
                        ),
                        console.log("!! error from read", n);
                    }
                  );
              }
              applyAffecteeInTable() {
                console.log(
                  "$tablecard applyAffecteeInTable",
                  this.gridsterPolicy.body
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
                        const o = t.affectee;
                        console.log(
                          "$tablecard Per pol affectee is here $tablecard",
                          o
                        );
                        for (let a of o)
                          if (a.action && a.action.includes(b.HA.onLoad)) {
                            console.log(
                              "Logging the state of componentPolicy listview",
                              this.gridsterPolicy,
                              a
                            );
                            const c = structuredClone(
                              (0, f.ln)(
                                this.gridsterPolicy.body,
                                this.tableKeys[0].key
                              )
                            );
                            c[1240]?.fValue?.find((p) => {
                              null != this.gridsterPolicy &&
                                a &&
                                ((p = (0, f.E0)(
                                  { field: a },
                                  this.gridsterPolicy,
                                  this.commonService,
                                  !1,
                                  !0,
                                  p
                                )),
                                (c.fValue = c.fValue.map(
                                  (r) => (
                                    ((void 0 !== r.idx &&
                                      void 0 !== p.idx &&
                                      r.idx === p.idx) ||
                                      (void 0 === r.idx &&
                                        void 0 === p.idx &&
                                        r._id === p._id)) &&
                                      (console.log(
                                        "$changing row due to affected ",
                                        r,
                                        p,
                                        r.idx == p.idx,
                                        r._id == p._id
                                      ),
                                      (r = p)),
                                    r
                                  )
                                )),
                                console.log("$tablecard $rowID ", c._id, p),
                                this.commonService.setTableCardAffectedChanges(
                                  c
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
                if ((0, f.p)(i)) return;
                console.log("$updateAsset", i);
                const a = this.commonService
                    .getNavbarFieldsData()
                    .find((r) => r.key == this.collection)
                    ?.name?.slice(0, -1),
                  c = this.commonService.getUserCredentials();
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
                          valRepresentation: 69,
                        },
                      },
                    },
                  })
                  .afterClosed()
                  .subscribe((r) => {
                    if (!(0, f.p)(r)) {
                      let l = {
                        orgs_id: c.orgId,
                        users_id: c.userId,
                        roles_id: c.roleId,
                        unique_id: i.uniqueCode,
                        source: this.collection,
                        version: i.version,
                      };
                      (this.isListViewLoading = !0),
                        (this.tableLoading = !0),
                        this.backendService.importResourceType(l).subscribe(
                          (d) => {
                            console.log("$Asset successfully Updated ", d),
                              (this.isListViewLoading = !1),
                              (this.tableLoading = !1),
                              204 == d.status
                                ? this.snackBar.openFromComponent(m.B, {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {
                                      isInfo: !0,
                                      title: `${a} is not published yet `,
                                    },
                                  })
                                : (this.snackBar.openFromComponent(m.B, {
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
                          (d) => {
                            (this.isListViewLoading = !1),
                              (this.tableLoading = !1),
                              console.log("$Asset update error", d),
                              this.snackBar.openFromComponent(
                                m.B,
                                (0, f.Wq)(
                                  [],
                                  d.error?.message || "An Error occurred "
                                )
                              );
                          }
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
                    (o) => {
                      console.log("success", o);
                      const a = o.headers.get("Content-Disposition");
                      let c = "default_name.xlsx";
                      if (a) {
                        const l = a.match(/filename="?([^"]+)"?/);
                        console.log("$contentDisposition ", a, l),
                          l && l[1] && (c = l[1]);
                      }
                      const p = window.URL.createObjectURL(o.body),
                        r = document.createElement("a");
                      (r.href = p),
                        (r.download = c),
                        r.click(),
                        window.URL.revokeObjectURL(p),
                        this.snackBar.openFromComponent(m.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Data Exported Successfully",
                          },
                        });
                    },
                    (o) => {
                      console.log("error", o),
                        this.extractErrorMessage(o.error);
                    }
                  );
              }
              extractErrorMessage(e) {
                const i = new FileReader();
                (i.onload = () => {
                  try {
                    const t = JSON.parse(i.result);
                    console.error("Error message:", t.message),
                      this.snackBar.openFromComponent(m.B, {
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
                      : `(${t}) and ${this.currGrp} eq ${
                          "string" == typeof e.value
                            ? "'" + e.value + "'"
                            : e.value
                        }`
                    : "Others" == e.value
                    ? `${this.currGrp} exists false`
                    : `${this.currGrp} eq ${
                        "string" == typeof e.value
                          ? "'" + e.value + "'"
                          : e.value
                      }`),
                    (i = { ...i, query: t }),
                    this.grpArr && this.grpArr.length > 0
                      ? (i = { ...i, groupBy: this.grpArr.join(" ") })
                      : ((i = { ...i, groupBy: "" }),
                        (this.filterObj.groupBy = ""));
                }
                this.applyFilter(i);
              }
              addResourceModal(e) {
                if (!this.isMagicModeEnabled) {
                  e.collection = this.collection;
                  const i = window.innerWidth <= b.$j;
                  this.dialog.open(R.B, {
                    height: "80vh",
                    width: i ? "100%" : "60vw",
                    maxWidth: "100vw",
                    maxHeight: "90vh",
                    hasBackdrop: !0,
                    autoFocus: !1,
                    position: i ? { bottom: "0" } : void 0,
                    panelClass: i ? "mobile-dialog" : "desktop-dialog",
                    data: e,
                  });
                }
              }
              importResourceModal(e) {
                if (!this.isMagicModeEnabled) {
                  (e.collection = this.collection), (e.useImport = !0);
                  const i = window.innerWidth <= b.$j;
                  this.dialog.open(R.B, {
                    height: "80vh",
                    width: i ? "100%" : "60vw",
                    maxWidth: "100vw",
                    maxHeight: "90vh",
                    hasBackdrop: !0,
                    autoFocus: !1,
                    position: i ? { bottom: "0" } : void 0,
                    panelClass: i ? "mobile-dialog" : "desktop-dialog",
                    data: e,
                  });
                }
              }
              inviteModal(e) {
                if (!this.isMagicModeEnabled) {
                  e.collection = this.collection;
                  const i = window.innerWidth <= b.$j;
                  this.dialog
                    .open(ie, {
                      height: "265px",
                      width: i ? "80vw" : "250px",
                      data: e,
                    })
                    .afterClosed()
                    .subscribe((o) => {
                      null != o &&
                        ((this.activePage = 0),
                        (this.isGroupPage = !1),
                        (this.isPageChange = !0),
                        this.applyFilter(this.filterObject));
                    });
                }
              }
              actionClicked(e) {
                this.isMagicModeEnabled ||
                  this.dialog
                    .open(se.d, { height: "10rem", width: "25rem", data: e })
                    .afterClosed()
                    .subscribe((t) => {
                      let o = this.commonService.getDeleteTableItems();
                      if (t && 0 != o.length) {
                        console.log("table items", o, t);
                        const a = this.commonService.getUserCredentials();
                        if ("removeAction" === t.element.key) {
                          let c = {
                            orgs_id: a.orgId,
                            users_id: a.userId,
                            roles_id: a.roleId,
                            collection: this.collection,
                            resourceIds: o,
                          };
                          (this.isListViewLoading = !0),
                            (this.tableLoading = !0),
                            this.backendService.delete(c).subscribe(
                              (p) => {
                                let r = 0,
                                  l = 0,
                                  d = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                p.data.forEach((n) => {
                                  b.UP.includes(n.status)
                                    ? b.UP.includes(n.status) && l++
                                    : r++;
                                }),
                                  r > 0
                                    ? r === o.length
                                      ? ((d.data.isError = !0),
                                        (d.data.title =
                                          "Failed to delete records"))
                                      : ((d.data.isSuccess = !0),
                                        (d.data.title = `${
                                          o.length - r
                                        } out of the ${
                                          o.length
                                        } records deleted successfully`),
                                        this.applyFilter(this.filterObject))
                                    : ((d.data.isSuccess = !0),
                                      (d.data.title = `Record${
                                        r > 1 ? "s" : ""
                                      } deleted successfully`),
                                      this.applyFilter(this.filterObject),
                                      l ==
                                        this.apiData[this.tableKeys[0].key]
                                          .length &&
                                        ((this.activePage -= 1),
                                        (this.activePage =
                                          this.activePage <= 0
                                            ? 0
                                            : this.activePage))),
                                  (this.isListViewLoading = !1),
                                  (this.tableLoading = !1),
                                  this.snackBar.openFromComponent(m.B, d);
                              },
                              (p) => {
                                (this.isListViewLoading = !1),
                                  (this.tableLoading = !0),
                                  console.log("Error while deleting");
                                let r = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(m.B, {
                                  ...r,
                                  data: {
                                    ...r.data,
                                    isError: !0,
                                    title: p.error.message,
                                  },
                                });
                              }
                            );
                        } else if ("archiveAction" === t.element.key) {
                          const c = this.commonService.getDbConfig(),
                            p = o.map((l) => ({ state: 4, _id: l })),
                            r = {
                              orgs_id: a.orgId,
                              action: 1,
                              users_id: a.userId,
                              roles_id: a.roleId,
                              data: p,
                              collection: this.collection,
                            };
                          c &&
                            c.collectionType &&
                            null != c.collectionType &&
                            (1 == c.collectionType
                              ? ((r.typeId = "00000001"),
                                (r.viewMapId = this.viewMapId.substring(0, 8)))
                              : 0 == c.collectionType &&
                                (r.viewMapId = this.viewMapId.substring(0, 8))),
                            this.backendService.updateAPI(r).subscribe(
                              (l) => {
                                if ((0, f.wI)(l.data).success) {
                                  let n = 0,
                                    u = {
                                      duration: 5e3,
                                      horizontalPosition: "start",
                                      verticalPosition: "bottom",
                                      data: {},
                                    };
                                  l.data.forEach((w) => {
                                    b.UP.includes(w) || n++;
                                  }),
                                    n > 0
                                      ? ((u.data.isError = !0),
                                        n === o.length
                                          ? (u.data.title =
                                              "Failed to update records")
                                          : ((u.data.title = `${
                                              o.length - n
                                            } out of the ${
                                              o.length
                                            } records updated successfully`),
                                            this.applyFilter(
                                              this.filterObject
                                            )))
                                      : ((u.data.isSuccess = !0),
                                        (u.data.title = `Record${
                                          n > 1 ? "s" : ""
                                        } updated successfully`),
                                        this.applyFilter(this.filterObject)),
                                    this.snackBar.openFromComponent(m.B, u);
                                } else {
                                  let n = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                  this.snackBar.openFromComponent(m.B, {
                                    ...n,
                                    data: {
                                      ...n.data,
                                      isError: !0,
                                      title:
                                        "Failed to archive records. Please check the status of the records.",
                                    },
                                  });
                                }
                              },
                              (l) => {
                                console.log("Error while updating"),
                                  (this.isListViewLoading = !0),
                                  (this.tableLoading = !0);
                                let d = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(m.B, {
                                  ...d,
                                  data: {
                                    ...d.data,
                                    isError: !0,
                                    title: l.error.message,
                                  },
                                });
                              }
                            );
                        }
                      }
                    });
              }
              applyFilter(e) {
                this.applyFilterObj || (this.applyFilterObj = e);
                const [i, t, o, a, c] = (0, f.BT)(
                  this.viewMap,
                  {},
                  [],
                  [],
                  [],
                  {}
                );
                let p = [],
                  r = i,
                  l = t || [];
                (this.tableKeys = o || []),
                  (this.fieldViewIds = t || []),
                  this.commonService.setFieldViewsId(t),
                  this.commonService.setFieldProjection(r),
                  (this.fieldProjection = r);
                let d = "",
                  n = "",
                  u = "",
                  w = o.find((P) => 0 == P.elementType);
                (n = `${w.key} limit ${this.resourcePerPage}`),
                  this.activePage < 1 && (this.activePage = 1),
                  this.activeGroupbyPage < 1 && (this.activeGroupbyPage = 1),
                  (d = `${w.key} skip ${
                    this.isGroupPage
                      ? (this.activeGroupbyPage > 0
                          ? this.activeGroupbyPage - 1
                          : this.activeGroupbyPage) * this.resourcePerPage
                      : (this.activePage > 0
                          ? this.activePage - 1
                          : this.activePage) * this.resourcePerPage
                  }`),
                  null != this.sortInViewMap && (u = this.sortInViewMap),
                  void 0 !== o &&
                    o.length > 0 &&
                    (null != e.query && e.query?.length > 0
                      ? ((p = e.query), (this.filterObj.query = e.query))
                      : (this.filterObj.query = ""),
                    (this.filterObj.groupBy =
                      null != e.groupBy && e.groupBy?.length > 0
                        ? e.groupBy
                        : ""),
                    null != e.parameters && e.parameters
                      ? ((this.filterObj.search = ""),
                        e.parameters.forEach((P) => {
                          "value" == P.type
                            ? (this.filterObj.search += `${P.key} regex '${P.editableValue}' `)
                            : "operator" == P.type &&
                              (this.filterObj.search += `${P.key} `);
                        }))
                      : null != e.searchText &&
                        e.searchText.length > 0 &&
                        (this.filterObj.search = `name regex '${e.searchText}'`)),
                  (this.filterObj.search = this.collapseOrRegexExpressions(
                    this.filterObj.search
                  )),
                  console.log(
                    "query, projection, fieldviews_id, skip, limit, sort",
                    this.filterObj
                  ),
                  this.getViewData(p, r, l, d, n, u);
              }
              collapseOrRegexExpressions(e) {
                const i = e.split(/\s+or\s+/i),
                  t = [],
                  o = /^(\w+)\s+(\w+)\s+'([^']+)'$/;
                for (const p of i) {
                  const r = p.trim().match(o);
                  if (!r) return e;
                  t.push({
                    key: r[1],
                    operator: r[2],
                    value: r[3],
                    original: r[0],
                  });
                }
                const a = {};
                t.forEach(({ key: p, operator: r, value: l }) => {
                  const d = `${p}___${r}`;
                  (a[d] = a[d] || []), a[d].push(l);
                });
                const c = [];
                for (const [p, r] of Object.entries(a)) {
                  const [l, d] = p.split("___");
                  if (1 === r.length) c.push(`${l} ${d} '${r[0]}'`);
                  else {
                    const n = r.map((u) => `'${u}'`).join(",");
                    c.push(`${l} ${d} [${n}]`);
                  }
                }
                return c.join(" or ");
              }
              loaderFallBackCondition() {
                this.timeoutId = setTimeout(() => {
                  this.tableLoading &&
                    (this.snackBar.openFromComponent(m.B, {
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
                }, b.Fb);
              }
              setSelectedModel(e, i, t) {
                for (let o in e)
                  12 === e[o].fType || 21 === e[o].fType
                    ? i === e[o]._id && (this.selectedElement = e[o])
                    : e[o].childs && this.setSelectedModel(e[o].childs, i, t);
                return e;
              }
              setBreadCrumb(e, i, t, o) {
                const a = { name: e.name, url: i, params: t };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  (0, f.kT)(
                    this.route.url,
                    this.breadcrumb[this.breadcrumb.length - 2]
                  ))
                )
                  (o = JSON.parse(sessionStorage.getItem("poppedItem")) || []),
                    o?.push(this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.breadcrumb = this.breadcrumb.splice(
                      0,
                      this.breadcrumb.length - 1
                    ));
                else {
                  const c = this.breadcrumb[this.breadcrumb.length - 1],
                    p = this.breadcrumb[this.breadcrumb.length - 2];
                  (!this.breadcrumb.length ||
                    (c &&
                      a &&
                      ((a?.url != c?.url && c.params.tabId == a.params.tabId) ||
                        c.params.tabId != a.params.tabId))) &&
                    (((p && "graphical" == p?.url && a?.url == c?.url) ||
                      (a?.url != c?.url &&
                        c?.params.collectionId == a?.params.collectionId &&
                        c?.params.tabId == a?.params.tabId) ||
                      (c?.params.collectionId != a?.params.collectionId &&
                        c?.params.tabId != a?.params.tabId)) &&
                      this.breadcrumb.pop(),
                    this.breadcrumb.push(a));
                }
                this.commonService.setBreadcrumb(this.breadcrumb, o);
              }
              static #e = (this.ɵfac = function (i) {
                return new (i || h)(
                  s.Y36(N.v),
                  s.Y36(G.v),
                  s.Y36(U.ux),
                  s.Y36(V.gz),
                  s.Y36(V.F0),
                  s.Y36(K.uw),
                  s.Y36(x.Ye)
                );
              });
              static #t = (this.ɵcmp = s.Xpm({
                type: h,
                selectors: [["app-list-view-component"]],
                features: [s.TTD],
                decls: 4,
                vars: 4,
                consts: [
                  ["class", "listViewComponent", 3, "ngClass", 4, "ngIf"],
                  ["class", "loaderContainer", 4, "ngIf"],
                  ["class", "loaderBackground", 4, "ngIf"],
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
                    3,
                    "gridsterPolicy",
                    "sourceFieldView",
                    "gridTemplate",
                    "viewType",
                    4,
                    "ngIf",
                  ],
                  [
                    3,
                    "gridsterPolicy",
                    "sourceFieldView",
                    "gridTemplate",
                    "viewType",
                  ],
                  [1, "loaderContainer"],
                  [1, "iconStyle", "buttonLoader", 3, "svgIcon"],
                  [1, "loaderBackground"],
                  [1, "overlayLoader"],
                  [1, "listViewFail", 3, "svgIcon"],
                ],
                template: function (i, t) {
                  1 & i &&
                    (s.YNc(0, he, 4, 14, "div", 0),
                    s.YNc(1, ue, 2, 1, "div", 1),
                    s.YNc(2, pe, 2, 0, "div", 2),
                    s.YNc(3, ge, 1, 1, "mat-icon", 3)),
                    2 & i &&
                      (s.Q6J("ngIf", !t.isListViewLoading),
                      s.xp6(1),
                      s.Q6J("ngIf", t.tableLoading && !t.isListViewLoading),
                      s.xp6(1),
                      s.Q6J("ngIf", t.isListViewLoading && t.tableLoading),
                      s.xp6(1),
                      s.Q6J("ngIf", !t.isListViewLoading && !t.viewApiSuccess));
                },
                dependencies: [x.mk, x.O5, re.q, ae.K, ne.L, L.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:110px;display:block;overflow-x:hidden;overflow-y:hidden;position:relative;z-index:1;background-color:var(--global-header-background)}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 110px);display:block;overflow-x:hidden;overflow-y:auto;background-color:var(--list-body-color)}.listViewFail[_ngcontent-%COMP%]{height:100%;width:100%;top:25%;left:30%;position:relative;height:40%;width:40%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:44%;left:40%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:var(--global-loader-spinner-color);position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;width:2rem;height:2rem}.loaderContainer[_ngcontent-%COMP%]{display:flex;height:90%;justify-content:center;align-items:center}.height-unset[_ngcontent-%COMP%]{height:unset!important}.loaderBackground[_ngcontent-%COMP%]{width:100vw;height:100vh;background-color:var(--global-loader-background)}',
                ],
              }));
            }
            return h;
          })(),
        },
      ];
      let me = (() => {
        class h {
          static #e = (this.ɵfac = function (i) {
            return new (i || h)();
          });
          static #t = (this.ɵmod = s.oAB({ type: h }));
          static #i = (this.ɵinj = s.cJS({
            imports: [V.Bz.forChild(fe), V.Bz],
          }));
        }
        return h;
      })();
      var be = g(5533),
        ve = g(9104);
      let ye = (() => {
        class h {
          static #e = (this.ɵfac = function (i) {
            return new (i || h)();
          });
          static #t = (this.ɵmod = s.oAB({ type: h }));
          static #i = (this.ɵinj = s.cJS({
            imports: [x.ez, me, be.h, ve.MainModule, L.Ps],
          }));
        }
        return h;
      })();
    },
  },
]);
