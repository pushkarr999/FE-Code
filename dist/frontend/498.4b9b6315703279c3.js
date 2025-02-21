"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [498],
  {
    7498: (q, A, m) => {
      m.r(A), m.d(A, { ListViewModule: () => pe });
      var M = m(6814),
        r = m(1896),
        w = m(8612),
        C = m(5500),
        V = m(2181),
        J = m(5313),
        T = m(4370),
        O = m(6970),
        x = m(268),
        s = m(5879),
        j = m(4658),
        R = m(7462),
        N = m(7700),
        y = m(2939),
        I = m(617),
        l = m(6223),
        g = m(9206),
        f = m(2434),
        P = m(4214);
      function B(p, L) {
        if (1 & p) {
          const e = s.EpF();
          s.TgZ(0, "app-chips", 12),
            s.NdJ("chipRemoved", function (i) {
              s.CHM(e);
              const o = s.oxw();
              return s.KtG(o.handleChipRemoved(i));
            }),
            s.qZA();
        }
        if (2 & p) {
          const e = s.oxw();
          s.Q6J("chips", e.chips)("element", e.element);
        }
      }
      const _ = function (p) {
        return { error: p };
      };
      let W = (() => {
        class p {
          constructor(e, t, i, o, a) {
            (this.router = e),
              (this.commonService = t),
              (this.backendService = i),
              (this.dialogRef = o),
              (this.snackbar = a),
              (this.chips = []),
              (this.inputValue = ""),
              (this.emailValid = !0),
              (this.selectedRole = ""),
              (this.VAL_REPRESENTATION = O.nR),
              (this.magicModeEnabled = !1),
              (this.element = {
                1240: {
                  valRepresentation: 37,
                  layout: { x: 0, y: 0, rows: 3, cols: 3 },
                  theme: { width: "100%" },
                },
                visibility: 3,
                canEdit: !0,
                valueType: 3,
                fValue: "",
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
                canEdit: !0,
                valRepresentation: 2,
              });
          }
          ngOnInit() {
            (this.magicModeEnabled = !!this.router.url.includes("magic")),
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
                t = {
                  orgs_id: e.orgId,
                  users_id: e.userId,
                  roles_id: e.roleId,
                  fields: {},
                  collection: "roles",
                  showHidden: !1,
                };
              (t.fields.listTable = {}),
                (t.fields.listTable._id = 1),
                (t.fields.listTable.name = 1),
                this.backendService.readv4(t).subscribe((i) => {
                  (i.result.data.listTable = i.result.data.listTable.map((o) =>
                    o._id && o.name ? { key: o._id, name: o.name } : o,
                  )),
                    (this.element.valueOptions = i.result.data.listTable);
                });
            }
          }
          callDropDownCta(e) {}
          convertToChip(e) {
            const t = e;
            if ("Enter" === t.key) {
              t.preventDefault();
              const i = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                a = t.target.value.trim();
              if (i.test(a)) {
                this.chips.push(a),
                  (this.inputValue = ""),
                  (this.emailValid = !0);
                const u = document.querySelector(".textArea");
                u && (u.scrollTop = u.scrollHeight);
              } else this.emailValid = !1;
            }
          }
          removeChip(e) {
            this.chips = this.chips.filter((t) => t !== e);
          }
          handleChipAdded(e) {
            this.chips.push(e);
          }
          handleChipRemoved(e) {
            this.chips = this.chips.filter((t) => t !== e);
          }
          inviteClicked() {
            if ("" != this.inputValue) {
              const i = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                o = this.inputValue.trim();
              if (i.test(o)) {
                this.chips.push(o),
                  (this.inputValue = ""),
                  (this.emailValid = !0);
                const a = document.querySelector(".textArea");
                a && (a.scrollTop = a.scrollHeight);
              } else this.emailValid = !1;
            }
            this.selectedRole = this.element.fValue;
            const e = this.commonService.getUserCredentials(),
              t = {
                orgs_id: e.orgId,
                users_id: e.userId,
                roles_id: e.roleId,
                email: e.emailId,
                type: "invitation",
                invites: this.chips.map((i) => ({
                  email: i,
                  orgs_id: e.orgId,
                  roles_id: this.selectedRole,
                })),
              };
            0 == Object.keys(t.invites).length || "" == this.selectedRole
              ? "" == this.selectedRole && Object.keys(t.invites).length > 0
                ? this.snackbar.openFromComponent(C.B, {
                    duration: 5e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: {
                      isError: !0,
                      message: "Please select role",
                      title: "Error",
                    },
                  })
                : "" != this.selectedRole && 0 == Object.keys(t.invites).length
                  ? this.snackbar.openFromComponent(C.B, {
                      duration: 5e3,
                      horizontalPosition: "start",
                      verticalPosition: "bottom",
                      data: {
                        isError: !0,
                        message: "Please enter mails",
                        title: "Error",
                      },
                    })
                  : this.snackbar.openFromComponent(C.B, {
                      duration: 5e3,
                      horizontalPosition: "start",
                      verticalPosition: "bottom",
                      data: {
                        isError: !0,
                        message: "Please enter all information",
                        title: "Error",
                      },
                    })
              : this.backendService.sendLink(t).subscribe((i) => {
                  for (let o in i.body.data) {
                    const a = i.body.data.map((b) => b.status),
                      u = a.every((b) => b === x.wO || b === x.oo),
                      v = a.every(
                        (b) =>
                          b === x.y3 ||
                          b === x.WY ||
                          b === x.xe ||
                          b === x.Hi ||
                          b === x.be,
                      ),
                      d = a.filter((b) => b !== x.wO && b !== x.oo).length,
                      c = i.body.data.length;
                    return u
                      ? (this.snackbar.openFromComponent(C.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            message: "E-Mails Sent Successfully",
                            title: "Success!",
                          },
                        }),
                        void this.close())
                      : v
                        ? void this.snackbar.openFromComponent(C.B, {
                            duration: 5e3,
                            horizontalPosition: "start",
                            verticalPosition: "bottom",
                            data: {
                              isError: !0,
                              message: "Failed to send emails",
                              title: "Error!",
                            },
                          })
                        : (this.snackbar.openFromComponent(C.B, {
                            duration: 5e5,
                            horizontalPosition: "start",
                            verticalPosition: "bottom",
                            data: {
                              isSuccess: !0,
                              title: "Success",
                              message: `${c - d} out of the ${c} emails were sent successfully`,
                            },
                          }),
                          void this.close());
                  }
                });
          }
          close() {
            this.dialogRef.close();
          }
          static #e = (this.ɵfac = function (t) {
            return new (t || p)(
              s.Y36(r.F0),
              s.Y36(j.v),
              s.Y36(R.v),
              s.Y36(N.so),
              s.Y36(y.ux),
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
            template: function (t, i) {
              1 & t &&
                (s.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                s._uU(3, "Invite Users "),
                s.qZA(),
                s.TgZ(4, "mat-icon", 3),
                s.NdJ("click", function () {
                  return i.close();
                }),
                s.qZA()(),
                s.TgZ(5, "div", 4)(6, "div", 5),
                s.YNc(7, B, 1, 2, "app-chips", 6),
                s.TgZ(8, "textarea", 7),
                s.NdJ("ngModelChange", function (a) {
                  return (i.inputValue = a);
                })("keydown.enter", function (a) {
                  return i.convertToChip(a);
                }),
                s.qZA()(),
                s.TgZ(9, "div", 8),
                s._UZ(10, "app-dropdown", 9),
                s.qZA()(),
                s.TgZ(11, "div", 10)(12, "app-button", 11),
                s.NdJ("submitEmitter", function () {
                  return i.inviteClicked();
                }),
                s.qZA()()()),
                2 & t &&
                  (s.xp6(7),
                  s.Q6J("ngIf", i.chips.length > 0),
                  s.xp6(1),
                  s.Q6J("ngModel", i.inputValue)(
                    "placeholder",
                    i.chips.length > 0 ? "" : "Type Email and Press Enter",
                  )("ngClass", s.VKq(7, _, !i.emailValid)),
                  s.xp6(2),
                  s.Q6J("element", i.element)(
                    "magicModeEnabled",
                    i.magicModeEnabled,
                  ),
                  s.xp6(2),
                  s.Q6J("element", i.inviteBtn));
            },
            dependencies: [M.mk, M.O5, I.Hw, l.Fj, l.JJ, l.On, g.r, f.k, P.J],
            styles: [
              ".inviteModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040}.wholeModal[_ngcontent-%COMP%]{height:264px;width:250px;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529;font-size:12px}.inviteModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:end;align-items:center;box-shadow:0 0 4px #00000040}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.textArea[_ngcontent-%COMP%]{width:200px;height:72px;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:flex-start;border:1px solid #adb5bd;border-radius:4px;padding:5px;overflow:auto;position:relative}.textArea[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb{margin-right:14px}.textArea[_ngcontent-%COMP%]:has(.input-span:focus){border:2px solid #326ee9}.chip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;padding:2px 5px;background-color:#fff;border:1px solid #adb5bd;border-radius:25px;margin:2px;height:24px;font-size:12px;padding-inline-start:8px}.input-span.error[_ngcontent-%COMP%]{border:1px solid red;height:26px;overflow:hidden;border-radius:16px;line-height:12px;margin-top:1px}.dropdownElement[_ngcontent-%COMP%]{width:100%}.input-span[_ngcontent-%COMP%]{outline:none;resize:none;font-size:.75rem;flex-grow:1;min-width:10px;border:none;padding:5px;box-sizing:border-box;width:auto;color:#6c757d;height:100%}.input-span[_ngcontent-%COMP%]:hover{background-color:#f8f9fa}.button[_ngcontent-%COMP%]{width:200px;height:24.45px;gap:24px;opacity:0px}.inviteModalBody[_ngcontent-%COMP%]{height:183px;display:grid;align-items:center;justify-content:center}.inviteButton[_ngcontent-%COMP%]{height:32px;width:4rem;background:transparent;color:#326ee9;border:1px solid #326ee9;border-radius:4px;margin-right:16px}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.dropDownOpen[_ngcontent-%COMP%]{transform:rotate(180deg)}.dropDownClose[_ngcontent-%COMP%]{transform:rotate(0)}.dropdownIcon[_ngcontent-%COMP%]{stroke:#495057;width:.75rem}.disabled[_ngcontent-%COMP%]   .dropdownIcon[_ngcontent-%COMP%]{stroke:#adb5bd}.labelAndIcon[_ngcontent-%COMP%]{display:flex;width:17.6ch;max-width:23ch}.maxWidth[_ngcontent-%COMP%]{max-width:12.5rem}.dropdownContainer[_ngcontent-%COMP%]{display:flex;width:100%;height:1.5rem;max-width:100%;min-width:100%;justify-content:center}.dropdownContainer[_ngcontent-%COMP%]   .dropdownLabel[_ngcontent-%COMP%]{font-size:.75rem;color:#6c757d;margin-right:4px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.dropdown[_ngcontent-%COMP%]{display:flex;justify-content:space-between;width:100%}.dropDownInputField[_ngcontent-%COMP%]     .mat-mdc-text-field-wrapper.mdc-text-field--outlined .mat-mdc-form-field-infix{padding-top:0!important}.matOptions[_ngcontent-%COMP%]{height:2rem}.matOptions[_ngcontent-%COMP%]     .mdc-list-item__primary-text{width:100%;display:flex;justify-content:center}  .mdc-text-field--outlined{--mdc-outlined-text-field-focus-outline-color: var( --textbox-border-active-color );--mdc-outlined-text-field-outline-color: var(--textbox-border-color);--mdc-outlined-text-field-hover-outline-color: var( --textbox-border-hover-color );--mdc-outlined-text-field-disabled-outline-color: var( --textbox-border-disabled-color )}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.buttonLoader[_ngcontent-%COMP%]{margin:0 auto;width:30px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/7px 7px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 6px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}.input-span[_ngcontent-%COMP%]::placeholder{color:#adb5bd}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}",
            ],
          }));
        }
        return p;
      })();
      var X = m(2915),
        ee = m(796),
        te = m(5013);
      function ie(p, L) {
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
            )("viewMapId", e.viewMapId + "header")("totalColumns", 12);
        }
      }
      const se = function (p) {
        return { "height-unset": p };
      };
      function oe(p, L) {
        if (
          (1 & p &&
            (s.TgZ(0, "div", 4),
            s.YNc(1, ie, 3, 7, "div", 5),
            s.TgZ(2, "div", 6),
            s._UZ(3, "app-ui-builder", 7),
            s.qZA()()),
          2 & p)
        ) {
          const e = s.oxw();
          s.Q6J("ngClass", s.VKq(11, se, e.tableLoading)),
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
            );
        }
      }
      function re(p, L) {
        1 & p && (s.TgZ(0, "div", 10), s._UZ(1, "mat-icon", 11), s.qZA()),
          2 & p && (s.xp6(1), s.Q6J("svgIcon", "buttonLoader"));
      }
      function ae(p, L) {
        1 & p && s._UZ(0, "div", 12);
      }
      function ne(p, L) {
        1 & p && s._UZ(0, "mat-icon", 13),
          2 & p && s.Q6J("svgIcon", "listViewFail");
      }
      const le = [
        {
          path: "",
          component: (() => {
            class p {
              constructor(e, t, i, o, a, u, v) {
                (this.commonService = e),
                  (this.backendService = t),
                  (this.snackBar = i),
                  (this.activatedRoute = o),
                  (this.route = a),
                  (this.dialog = u),
                  (this.location = v),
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
                  (this.dataSource = new J.by([])),
                  (this.columnWidth = 100),
                  (this.groupId = 1),
                  (this.element = this.gridsterPolicy.body.childs),
                  (this.selectedElement = null),
                  (this.applyAffecteeSubscription = this.commonService
                    .getApplyAffectee()
                    .subscribe((c) => {
                      c &&
                        c.field &&
                        !this.isMagicModeEnabled &&
                        (0, w.E0)(c, this.gridsterPolicy, e);
                    }));
                const d = this.route.getCurrentNavigation();
                if (null != d && null != d.extras && null != d.extras.state) {
                  this.isNavigateData = !0;
                  const c = d?.extras?.state;
                  console.log(
                    "List view navigated data is here constructor",
                    d,
                    " params ",
                    c,
                  ),
                    c &&
                      (null != c.collection &&
                        ((this.collection = c.collection),
                        (this.tabId = c.tabId),
                        this.commonService.setNavigationKey(this.tabId)),
                      null != c.collectionId &&
                        (this.collectionId = c.collectionId),
                      null == c.tabId &&
                        this.route.navigateByUrl("noPageFound"),
                      null != c.magic && (this.isMagicModeEnabled = c.magic));
                } else this.isNavigateData = !1;
              }
              ngOnInit() {
                console.log(
                  "List view navigated data is here url magic mode ",
                  this.location.path(),
                ),
                  (this.isMagicModeEnabled = !!this.location
                    .path()
                    .includes("magic=true")),
                  this.commonService.setFilter({
                    filterAndGroupBy: "",
                    completeQuery: "",
                    saved_section: "",
                    searchText: "",
                    query: "",
                    groupBy: "",
                  }),
                  this.commonService.setDeleteTableItems([]),
                  (this.gridInitSubscription = this.commonService
                    .getGridInitialized()
                    .pipe((0, V.h)((e) => "table" == e))
                    .subscribe((e) => {
                      console.log("This is the element table"),
                        "table" == e &&
                          ((this.tableLoading = !1),
                          clearTimeout(this.timeoutId));
                    })),
                  (this.activatedRouteSubscription =
                    this.activatedRoute.queryParams.subscribe((e) => {
                      this.isNavigateData ||
                        (null != e.collection &&
                          ((this.collection = e.collection),
                          (this.tabId = e.tabId),
                          this.commonService.setNavigationKey(this.tabId)),
                        null != e.collectionId &&
                          (this.collectionId = e.collectionId),
                        null == e.tabId &&
                          this.route.navigateByUrl("noPageFound")),
                        null != e.magic && (this.isMagicModeEnabled = e.magic);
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
                      (this.sfgData.sfg_type =
                        e.groupBy.length > 0 ? "group" : "list"),
                        this.commonService.setFilter({
                          ...this.filterObj,
                          ...e,
                        }),
                        (this.filterObject = e),
                        (this.activePage = 1),
                        (this.resourcePerPage = this.limitFromViewMap),
                        (this.isFilterApply = !0),
                        this.applyFilter(e);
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
                        const t = (0, w.xV)(e.data);
                        console.log(
                          "This is the updated data unflattenData ",
                          t,
                        );
                        for (let i of this.fieldData)
                          if (i._id == e.data._id) {
                            let o = Object.keys(t);
                            for (let a of o)
                              if (
                                "object" != typeof t[a] ||
                                Array.isArray(t[a])
                              )
                                i[a] = t[a];
                              else
                                for (let u of Object.keys(t[a]))
                                  console.log("This is updated data field ", i),
                                    (i[a][u] = t[a][u]);
                          }
                        (0, w.BD)(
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
                          for (let t of this.fieldViewData)
                            t._id == e.data._id &&
                              t.view &&
                              (t.view = e.data.view);
                        (0, w.BD)(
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
                          for (let i of this.fieldViewData)
                            for (let o of e.data.fieldViews)
                              i._id == o.data._id &&
                                i.view &&
                                (i.view = o.data.view);
                        (0, w.BD)(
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
                          for (let t of this.fieldViewData)
                            for (let i of e.data.update)
                              t._id == i.data._id &&
                                t.view &&
                                (t.view = i.data.view);
                        (0, w.BD)(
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
                          let i = e.data.field;
                          for (let o of i) this.fieldData.push(o.data);
                        }
                        if (this.fieldViewData) {
                          let i = e.data.fieldViews;
                          for (let o of i) this.fieldViewData.push(o.data);
                        }
                        if (this.fieldViewData)
                          for (let i of this.fieldViewData)
                            for (let o of e.data.update)
                              i._id == o.data._id &&
                                i.view &&
                                (i.view = o.data.view);
                        (0, w.BD)(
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
                        console.log("applying filter pagelistener");
                    })),
                  (this.ctaSubscription = this.commonService
                    .getCtaListener()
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
                      const t = this.commonService.getSelectedGroupBy();
                      null != t &&
                        this.commonService.setPreviousSelectedGroupBy(t),
                        (this.gridsterPolicy.body = structuredClone(
                          this.gridsterPolicy.body,
                        )),
                        (this.filterObj = e.groupby);
                      const i = e.groupby.groupBy.split(" ");
                      0 != i.length && (this.currGrp = i[0]),
                        (this.grpArr = i.slice(1)),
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
                  this.commonService.setChipsForFilter([]),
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
                const t = this.commonService.getUserCredentials();
                this.backendService
                  .getViewMap({
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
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
                      this.sortInViewMap = a;
                      const u = o.result.fields;
                      let v = o.result.viewmaps[0].saveSearch;
                      this.commonService.setItemsPerPage(this.limitFromViewMap),
                        this.commonService.setCompleteViewMap(
                          o.result.viewmaps[0],
                        ),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId,
                        );
                      const c = {};
                      if (v && !this.isMagicModeEnabled) {
                        const E = u.find((k) => k._id === v);
                        if (
                          (console.log(
                            "List view getViewMap getSaveSearchField ",
                            E,
                          ),
                          E)
                        ) {
                          const k = E.value;
                          console.log(
                            "List view getViewMap saveSearchValue ",
                            k,
                          );
                          const H = k.split(" ");
                          console.log(
                            "List view getViewMap saveSearchSplit ",
                            H,
                          );
                          const Z = [],
                            F = [];
                          for (let U of H)
                            if ("and" === U || "or" === U) F.push(U);
                            else {
                              const K = u.find((me) => me._id === U);
                              K &&
                                (K.fType == O.Pf.FILTER
                                  ? F.push(K.expr?.user)
                                  : Z.push(`${K.key}`));
                            }
                          (c.filterAndGroupBy = k),
                            (c.completeQuery = `${0 != F.length ? F.join(" ") + " " : ""}${Z.join(" ")}`),
                            (c.saved_section = E.key),
                            0 != F.length && (c.query = F.join(" ")),
                            0 != Z.length &&
                              ((c.groupBy = Z.join(" ")),
                              (this.sfgData.sfg_type = "group")),
                            0 !== Object.keys(c).length &&
                              ((this.filterObj = { ...this.filterObj, ...c }),
                              this.commonService.setFilter(this.filterObj)),
                            console.log(
                              "List view getViewMap filterbySaveSearch ",
                              c,
                            );
                        }
                      }
                      const [b, n, h, S, D] = (0, w.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let Q = [];
                      c.query && (Q = c.query);
                      let $ = b,
                        ue = n || [];
                      (this.tableKeys = h || []),
                        (this.fieldViewIds = n || []),
                        this.commonService.setFieldViewsId(n),
                        this.commonService.setFieldProjection($),
                        this.commonService.setTableKeys(this.tableKeys),
                        (this.fieldProjection = $);
                      let G = "",
                        Y = "",
                        z = "";
                      if (void 0 !== h && h.length > 0) {
                        let E = h.find((k) => 0 == k.elementType);
                        this.activePage < 1 && (this.activePage = 1),
                          (Y = `${E.key} skip ${(this.activePage - 1) * this.limitFromViewMap}`),
                          (G =
                            null != this.limitFromViewMap
                              ? `${E.key} limit ${this.limitFromViewMap}`
                              : ""),
                          (z = null != a ? a : "");
                      }
                      this.commonService.setLimitAndSort(
                        this.limitFromViewMap,
                        a,
                      ),
                        e && (this.sfgData.sfg_type = "list"),
                        this.getViewData(Q, $, ue, Y, G, z);
                    },
                    (o) => {
                      console.log("!! error from read"),
                        (this.isListViewLoading = !1),
                        (this.tableLoading = !1),
                        clearTimeout(this.timeoutId),
                        (this.viewApiSuccess = !1);
                    },
                  );
              }
              getViewData(e, t, i, o, a, u) {
                let v = structuredClone(t);
                (this.isListViewLoading = !0),
                  (this.tableLoading = !0),
                  null == this.timeoutId && this.loaderFallBackCondition();
                let d = (0, w.ZN)(v, e, this.tableKeys, "", o, a, u);
                const c = this.commonService.getUserCredentials();
                if (
                  (null != this.filterObj.search &&
                    this.filterObj.search.length > 0 &&
                    this.tableKeys.forEach((n) => {
                      d[n.key].search = this.filterObj.search;
                    }),
                  null != this.filterObj.groupBy &&
                  this.filterObj.groupBy.length > 0 &&
                  "group" === this.sfgData.sfg_type
                    ? ((this.grpArr = this.filterObj.groupBy.split(" ")),
                      this.commonService.setGroupByArr(
                        structuredClone(this.grpArr),
                      ),
                      (this.currGrp = this.grpArr.shift()),
                      this.tableKeys.forEach((n) => {
                        d[n.key].groupBy =
                          n.key + " groupBy '" + this.currGrp + "'";
                      }))
                    : ((this.grpArr = []),
                      this.commonService.setGroupByArr(this.grpArr)),
                  this.tableKeys.forEach((n) => {
                    d[n.key] &&
                      d[n.key].query.length <= 0 &&
                      delete d[n.key].query;
                  }),
                  1 === this.tableKeys.length)
                ) {
                  const n = this.tableKeys[0].key;
                  (this.selectedNavbarField =
                    this.commonService.getClickedNavbarField()),
                    console.log(
                      "input for filter... updatedd ",
                      this.selectedNavbarField,
                    ),
                    d[n] &&
                      (d[n].query &&
                        d[n].search &&
                        d[n].groupBy &&
                        (d.paginator.groupBy = d[n].groupBy),
                      this.selectedNavbarField?.expr?.user &&
                        (d[n].query && d[n].query.length > 0
                          ? (d[n].query += this.selectedNavbarField?.expr?.user)
                          : ((0, w.p)(d[n].query) || 0 == d[n].query.length) &&
                            (d[n].query =
                              this.selectedNavbarField?.expr?.user)));
                }
                const b = {
                  orgs_id: c.orgId,
                  users_id: c.userId,
                  roles_id: c.roleId,
                  fields: d,
                  fieldViews: i,
                  collection: this.collection,
                  showHidden: this.showHiddenElement,
                };
                this.commonService.setDeleteTableItems([]),
                  this.commonService.setTableDataLoader(!0),
                  this.backendService.readv4(b).subscribe(
                    (n) => {
                      console.log("!! response from read"),
                        (this.fieldData = n.result.fields),
                        (this.fieldViewData = n.result.fieldView);
                      for (let h of this.fieldViewData)
                        h?.view[1240]?.valRepresentation == O.HJ.TABLE &&
                          ((h.view[1240].layout.x = 0),
                          (h.view[1240].layout.y = 0));
                      if (
                        ((this.apiData = n.result.data),
                        this.isPageChange || this.isGroupPage)
                      )
                        for (let h in this.gridsterPolicy.header)
                          null != this.gridsterPolicy.header[h][1240] &&
                            24 ==
                              this.gridsterPolicy.header[h][1240]
                                .valRepresentation &&
                            (this.isGroupPage
                              ? (this.groupResourceCount =
                                  n.result.data[
                                    this.gridsterPolicy.header[h].key
                                  ])
                              : ((this.gridsterPolicy.header[
                                  h
                                ][1240].itemCount = this.resourceCount),
                                (this.gridsterPolicy.header[
                                  h
                                ][1240].itemPerPage = this.resourcePerPage),
                                (this.gridsterPolicy.header[
                                  h
                                ][1240].pageNumber = this.activePage),
                                (this.gridsterPolicy.header[h] = {
                                  ...this.gridsterPolicy.header[h],
                                })));
                      else
                        (this.gridsterPolicy.header = structuredClone(
                          this.viewMap.header,
                        )),
                          (0, w.BD)(
                            this.gridsterPolicy.header,
                            n.result.fields,
                            n.result.fieldView,
                            n.result.data,
                            this.resourceCount,
                            this.resourcePerPage,
                            this.activePage,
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
                        (0, w.BD)(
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
                          this.filterObj,
                        ),
                        this.tableKeys.forEach((h) => {
                          this.groupByElements = n.result?.data
                            ? n.result?.data[h.key]
                            : [];
                        }),
                        Object.keys(this.gridsterPolicy.body).forEach((h) => {
                          if (this.gridsterPolicy.body[h].groupChild) {
                            const S = (0, w.a$)(
                              this.gridsterPolicy.body[h].fValue,
                              this.commonService,
                              this.gridsterPolicy.body[h].groupChild,
                              this.sfgData.sfg_type,
                              this.filterObj,
                              this.activeGroupbyPage,
                              this.groupResourceCount,
                            );
                            this.gridsterPolicy.body[h].fValue = S;
                          }
                        }),
                        (this.isFilterApply = !1),
                        (this.groupByElements = n.result.data),
                        this.grpArr.length > 0 &&
                          this.createSfgData(this.gridsterPolicy.body),
                        this.commonService.emitGridster(this.gridsterPolicy),
                        (0, w.fV)(this.commonService),
                        this.commonService.setMagicModeLoaderListener(!1),
                        this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1),
                        (this.isGroupPage = !1),
                        (this.activeGroupbyPage = 1),
                        !this.isMagicModeEnabled)
                      ) {
                        const h = this.commonService.getNavbarPolicy();
                        h &&
                          h.body &&
                          (this.setSelectedModel(
                            h.body,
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
                    (n) => {
                      this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1),
                        (this.tableLoading = !1),
                        clearTimeout(this.timeoutId);
                      let h = {};
                      (h[this.tableKeys[0].key] = null),
                        (0, w.BD)(
                          this.gridsterPolicy.body,
                          this.fields,
                          this.fieldViews,
                          h,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj,
                        ),
                        console.log("!! error from read", n);
                    },
                  );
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
                    case "remove":
                    case "archive":
                      this.actionClicked(e);
                      break;
                    case "getData":
                      this.getData(e);
                      break;
                    case "exportList":
                      this.exportData(e);
                  }
              }
              exportData(e) {
                console.log("$exportData", structuredClone(e), e);
                const t = this.commonService.getUserCredentials(),
                  i = {
                    reportId: e.cta.click.detail.data.params.resourceId,
                    orgs_id: t.orgId,
                    users_id: t.userId,
                    roles_id: t.roleId,
                  };
                console.log("reportData", i),
                  this.backendService.export(i).subscribe(
                    (o) => {
                      console.log("success", o);
                      const a = o.headers.get("Content-Disposition");
                      let u = "default_name.xlsx";
                      if (a) {
                        const c = a.match(/filename="?([^"]+)"?/);
                        console.log("$contentDisposition ", a, c),
                          c && c[1] && (u = c[1]);
                      }
                      const v = window.URL.createObjectURL(o.body),
                        d = document.createElement("a");
                      (d.href = v),
                        (d.download = u),
                        d.click(),
                        window.URL.revokeObjectURL(v),
                        this.snackBar.openFromComponent(C.B, {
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
                    },
                  );
              }
              extractErrorMessage(e) {
                const t = new FileReader();
                (t.onload = () => {
                  try {
                    const i = JSON.parse(t.result);
                    console.error("Error message:", i.message),
                      this.snackBar.openFromComponent(C.B, {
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
              createSfgData(e) {
                for (let t in e);
              }
              onPanelOpened(e) {
                this.groupByClicked(e);
              }
              onPanelClosed(e) {}
              groupByClicked(e = "") {
                let t = structuredClone(this.filterObj);
                if (void 0 !== this.currGrp) {
                  let i = t.query;
                  (i = i
                    ? "Others" == e.value
                      ? `(${i}) and ${this.currGrp} exists false`
                      : `(${i}) and ${this.currGrp} eq ${"string" == typeof e.value ? "'" + e.value + "'" : e.value}`
                    : "Others" == e.value
                      ? `${this.currGrp} exists false`
                      : `${this.currGrp} eq ${"string" == typeof e.value ? "'" + e.value + "'" : e.value}`),
                    (t = { ...t, query: i }),
                    this.grpArr && this.grpArr.length > 0
                      ? (t = { ...t, groupBy: this.grpArr.join(" ") })
                      : ((t = { ...t, groupBy: "" }),
                        (this.filterObj.groupBy = ""));
                }
                this.applyFilter(t);
              }
              addResourceModal(e) {
                this.isMagicModeEnabled ||
                  ((e.collection = this.collection),
                  this.dialog.open(T.B, {
                    height: "75vh",
                    width: "60vw",
                    data: e,
                  }));
              }
              importResourceModal(e) {
                this.isMagicModeEnabled ||
                  ((e.collection = this.collection),
                  (e.useImport = !0),
                  this.dialog.open(T.B, {
                    height: "75vh",
                    width: "60vw",
                    data: e,
                  }));
              }
              inviteModal(e) {
                this.isMagicModeEnabled ||
                  ((e.collection = this.collection),
                  this.dialog.open(W, {
                    height: "265px",
                    width: "250px",
                    data: e,
                  }));
              }
              actionClicked(e) {
                this.isMagicModeEnabled ||
                  this.dialog
                    .open(X.d, { height: "10rem", width: "25rem", data: e })
                    .afterClosed()
                    .subscribe((i) => {
                      let o = this.commonService.getDeleteTableItems();
                      if (i && 0 != o.length) {
                        console.log("table items", o);
                        const a = this.commonService.getUserCredentials();
                        if ("removeAction" === i.element.key)
                          this.backendService
                            .delete({
                              orgs_id: a.orgId,
                              users_id: a.userId,
                              roles_id: a.roleId,
                              collection: this.collection,
                              resourceIds: o,
                            })
                            .subscribe(
                              (v) => {
                                let d = 0,
                                  c = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                v.data.forEach((b) => {
                                  O.UP.includes(b.status) || d++;
                                }),
                                  d > 0
                                    ? d === o.length
                                      ? ((c.data.isError = !0),
                                        (c.data.title =
                                          "Failed to delete records"))
                                      : ((c.data.isSuccess = !0),
                                        (c.data.title = `${o.length - d} out of the ${o.length} records deleted successfully`),
                                        this.applyFilter(this.filterObject))
                                    : ((c.data.isSuccess = !0),
                                      (c.data.title = `Record${d > 1 ? "s" : ""} deleted successfully`),
                                      this.applyFilter(this.filterObject)),
                                  this.snackBar.openFromComponent(C.B, c);
                              },
                              (v) => {
                                console.log("Error while deleting");
                                let d = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(C.B, {
                                  ...d,
                                  data: {
                                    ...d.data,
                                    isError: !0,
                                    title: v.error.message,
                                  },
                                });
                              },
                            );
                        else if ("archiveAction" === i.element.key) {
                          const u = this.commonService.getDbConfig(),
                            v = o.map((c) => ({ state: 4, _id: c })),
                            d = {
                              orgs_id: a.orgId,
                              action: 1,
                              users_id: a.userId,
                              roles_id: a.roleId,
                              data: v,
                              collection: this.collection,
                            };
                          u &&
                            u.collectionType &&
                            null != u.collectionType &&
                            (1 == u.collectionType
                              ? ((d.typeId = "00000001"),
                                (d.viewMapId = this.viewMapId.substring(0, 8)))
                              : 0 == u.collectionType &&
                                (d.viewMapId = this.viewMapId.substring(0, 8))),
                            this.backendService.updateAPI(d).subscribe(
                              (c) => {
                                if ((0, w.wI)(c.data).success) {
                                  let n = 0,
                                    h = {
                                      duration: 5e3,
                                      horizontalPosition: "start",
                                      verticalPosition: "bottom",
                                      data: {},
                                    };
                                  c.data.forEach((S) => {
                                    O.UP.includes(S) || n++;
                                  }),
                                    n > 0
                                      ? ((h.data.isError = !0),
                                        n === o.length
                                          ? (h.data.title =
                                              "Failed to update records")
                                          : ((h.data.title = `${o.length - n} out of the ${o.length} records updated successfully`),
                                            this.applyFilter(
                                              this.filterObject,
                                            )))
                                      : ((h.data.isSuccess = !0),
                                        (h.data.title = `Record${n > 1 ? "s" : ""} updated successfully`),
                                        this.applyFilter(this.filterObject)),
                                    this.snackBar.openFromComponent(C.B, h);
                                } else {
                                  let n = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                  this.snackBar.openFromComponent(C.B, {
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
                              (c) => {
                                console.log("Error while updating");
                                let b = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(C.B, {
                                  ...b,
                                  data: {
                                    ...b.data,
                                    isError: !0,
                                    title: c.error.message,
                                  },
                                });
                              },
                            );
                        }
                      }
                    });
              }
              getData(e) {
                this.tableData = structuredClone(this.groupByData);
              }
              applyFilter(e) {
                this.applyFilterObj || (this.applyFilterObj = e);
                const [t, i, o, a, u] = (0, w.BT)(
                  this.viewMap,
                  {},
                  [],
                  [],
                  [],
                  {},
                );
                let v = [],
                  d = t,
                  c = i || [];
                (this.tableKeys = o || []),
                  (this.fieldViewIds = i || []),
                  this.commonService.setFieldViewsId(i),
                  this.commonService.setFieldProjection(d),
                  (this.fieldProjection = d);
                let b = "",
                  n = "",
                  h = "",
                  S = o.find((D) => 0 == D.elementType);
                (n = `${S.key} limit ${this.resourcePerPage}`),
                  this.activePage < 1 && (this.activePage = 1),
                  this.activeGroupbyPage < 1 && (this.activeGroupbyPage = 1),
                  (b = `${S.key} skip ${this.isGroupPage ? (this.activeGroupbyPage > 0 ? this.activeGroupbyPage - 1 : this.activeGroupbyPage) * this.resourcePerPage : (this.activePage > 0 ? this.activePage - 1 : this.activePage) * this.resourcePerPage}`),
                  null != this.sortInViewMap && (h = this.sortInViewMap),
                  void 0 !== o &&
                    o.length > 0 &&
                    (null != e.query && e.query?.length > 0
                      ? ((v = e.query), (this.filterObj.query = e.query))
                      : (this.filterObj.query = ""),
                    (this.filterObj.groupBy =
                      null != e.groupBy && e.groupBy?.length > 0
                        ? e.groupBy
                        : ""),
                    null != e.parameters && e.parameters
                      ? ((this.filterObj.search = ""),
                        e.parameters.forEach((D) => {
                          "value" == D.type
                            ? (this.filterObj.search += `${D.key} regex '${D.editableValue}' `)
                            : "operator" == D.type &&
                              (this.filterObj.search += `${D.key} `);
                        }))
                      : null != e.searchText &&
                        e.searchText.length > 0 &&
                        (this.filterObj.search = `name regex '${e.searchText}'`)),
                  this.getViewData(v, d, c, b, n, h);
              }
              loaderFallBackCondition() {
                this.timeoutId = setTimeout(() => {
                  this.tableLoading &&
                    (this.snackBar.openFromComponent(C.B, {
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
                }, O.Fb);
              }
              setSelectedModel(e, t, i) {
                for (let o in e)
                  12 === e[o].fType || 21 === e[o].fType
                    ? t === e[o]._id && (this.selectedElement = e[o])
                    : e[o].childs && this.setSelectedModel(e[o].childs, t, i);
                return e;
              }
              setBreadCrumb(e, t, i, o) {
                const a = { name: e.name, url: t, params: i };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  (0, w.kT)(
                    this.route.url,
                    this.breadcrumb[this.breadcrumb.length - 2],
                  ))
                )
                  (o = JSON.parse(sessionStorage.getItem("poppedItem")) || []),
                    o?.push(this.breadcrumb[this.breadcrumb.length - 1]),
                    (this.breadcrumb = this.breadcrumb.splice(
                      0,
                      this.breadcrumb.length - 1,
                    ));
                else {
                  const u = this.breadcrumb[this.breadcrumb.length - 1],
                    v = this.breadcrumb[this.breadcrumb.length - 2];
                  (!this.breadcrumb.length ||
                    (u &&
                      a &&
                      ((a?.url != u?.url && u.params.tabId == a.params.tabId) ||
                        u.params.tabId != a.params.tabId))) &&
                    (((v && "graphical" == v?.url && a?.url == u?.url) ||
                      (a?.url != u?.url &&
                        u?.params.collectionId == a?.params.collectionId &&
                        u?.params.tabId == a?.params.tabId) ||
                      (u?.params.collectionId != a?.params.collectionId &&
                        u?.params.tabId != a?.params.tabId)) &&
                      this.breadcrumb.pop(),
                    this.breadcrumb.push(a));
                }
                this.commonService.setBreadcrumb(this.breadcrumb, o);
              }
              static #e = (this.ɵfac = function (t) {
                return new (t || p)(
                  s.Y36(j.v),
                  s.Y36(R.v),
                  s.Y36(y.ux),
                  s.Y36(r.gz),
                  s.Y36(r.F0),
                  s.Y36(N.uw),
                  s.Y36(M.Ye),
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
                  ],
                  [1, "loaderContainer"],
                  [1, "iconStyle", "buttonLoader", 3, "svgIcon"],
                  [1, "overlayLoader"],
                  [1, "listViewFail", 3, "svgIcon"],
                ],
                template: function (t, i) {
                  1 & t &&
                    (s.YNc(0, oe, 4, 13, "div", 0),
                    s.YNc(1, re, 2, 1, "div", 1),
                    s.YNc(2, ae, 1, 0, "div", 2),
                    s.YNc(3, ne, 1, 1, "mat-icon", 3)),
                    2 & t &&
                      (s.Q6J("ngIf", !i.isListViewLoading),
                      s.xp6(1),
                      s.Q6J("ngIf", i.tableLoading && !i.isListViewLoading),
                      s.xp6(1),
                      s.Q6J("ngIf", i.isListViewLoading && i.tableLoading),
                      s.xp6(1),
                      s.Q6J("ngIf", !i.isListViewLoading && !i.viewApiSuccess));
                },
                dependencies: [M.mk, M.O5, ee.q, te.L, I.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:129.5px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:auto}.listViewFail[_ngcontent-%COMP%]{height:100%;width:100%;top:25%;left:30%;position:relative;height:40%;width:40%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;width:2rem;height:2rem}.loaderContainer[_ngcontent-%COMP%]{display:flex;height:90%;justify-content:center;align-items:center}.height-unset[_ngcontent-%COMP%]{height:unset!important}',
                ],
              }));
            }
            return p;
          })(),
        },
      ];
      let ce = (() => {
        class p {
          static #e = (this.ɵfac = function (t) {
            return new (t || p)();
          });
          static #t = (this.ɵmod = s.oAB({ type: p }));
          static #i = (this.ɵinj = s.cJS({
            imports: [r.Bz.forChild(le), r.Bz],
          }));
        }
        return p;
      })();
      var de = m(6194),
        he = m(7375);
      let pe = (() => {
        class p {
          static #e = (this.ɵfac = function (t) {
            return new (t || p)();
          });
          static #t = (this.ɵmod = s.oAB({ type: p }));
          static #i = (this.ɵinj = s.cJS({
            imports: [M.ez, ce, de.h, he.MainModule, I.Ps],
          }));
        }
        return p;
      })();
    },
    5013: (q, A, m) => {
      m.d(A, { L: () => N });
      var M = m(8612),
        r = m(5879),
        w = m(4658),
        C = m(1896),
        V = m(6814),
        J = m(617),
        T = m(6311);
      function O(y, I) {
        if ((1 & y && r._UZ(0, "mat-icon", 9), 2 & y)) {
          const l = r.oxw(),
            g = l.$implicit,
            f = l.index,
            P = r.oxw();
          r.Q6J("svgIcon", P.getIcon(g, f));
        }
      }
      function x(y, I) {
        if ((1 & y && r._UZ(0, "mat-icon", 10), 2 & y)) {
          const l = r.oxw().index,
            g = r.oxw();
          r.Q6J(
            "ngClass",
            l === g.visibleCrumbs.length - 2 ? "frontArrowActive" : "",
          );
        }
      }
      function s(y, I) {
        if (1 & y) {
          const l = r.EpF();
          r.TgZ(0, "div", 11),
            r.NdJ("click", function () {
              const f = r.CHM(l),
                P = f.$implicit,
                B = f.index,
                _ = r.oxw(2);
              return r.KtG(_.onClick(P, B, "hidden"));
            }),
            r._UZ(1, "mat-icon", 9),
            r.TgZ(2, "a", 12),
            r._uU(3),
            r.ALo(4, "slice"),
            r.qZA()();
        }
        if (2 & y) {
          const l = I.$implicit,
            g = r.oxw(2);
          r.xp6(1),
            r.Q6J("svgIcon", g.getIcon(l, 0)),
            r.xp6(2),
            r.Oqu(
              l.name && l.name.length > 25
                ? r.Dn7(4, 2, l.name, 0, 22) + "..."
                : l.name,
            );
        }
      }
      function j(y, I) {
        if (1 & y) {
          const l = r.EpF();
          r.TgZ(0, "span", 2)(1, "span", 2),
            r.YNc(2, O, 1, 1, "mat-icon", 3),
            r.TgZ(3, "a", 4),
            r.NdJ("click", function () {
              const f = r.CHM(l),
                P = f.$implicit,
                B = f.index,
                _ = r.oxw();
              return r.KtG(_.onClick(P, B, "visible"));
            }),
            r._uU(4),
            r.ALo(5, "slice"),
            r.qZA(),
            r.YNc(6, x, 1, 1, "mat-icon", 5),
            r.TgZ(7, "mat-menu", 6, 7),
            r.YNc(9, s, 5, 6, "div", 8),
            r.qZA()()();
        }
        if (2 & y) {
          const l = I.$implicit,
            g = I.index,
            f = r.MAs(8),
            P = r.oxw();
          r.xp6(2),
            r.Q6J("ngIf", "..." != l.name && "" != l.url),
            r.xp6(1),
            r.Q6J(
              "ngClass",
              g === P.visibleCrumbs.length - 1
                ? "leadingCrumb"
                : "" != l.url
                  ? "trailingCrumb"
                  : "accordionCrumb",
            )("matMenuTriggerFor", "..." == l.name ? f : null),
            r.xp6(1),
            r.Oqu(
              l.name && l.name.length > 25
                ? r.Dn7(5, 6, l.name, 0, 22) + "..."
                : l.name,
            ),
            r.xp6(2),
            r.Q6J("ngIf", g != P.visibleCrumbs.length - 1),
            r.xp6(3),
            r.Q6J("ngForOf", P.hiddenCrumbs);
        }
      }
      const R = function (y) {
        return { "margin-inline": y };
      };
      let N = (() => {
        class y {
          constructor(l, g) {
            (this.commonService = l),
              (this.router = g),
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
              let l = sessionStorage.getItem("lastBreadcrumb");
              if (this.poppedItems && 0 == this.poppedItems.length) {
                let g = sessionStorage.getItem("poppedItem");
                if (null != g) {
                  let f = JSON.parse(g);
                  this.poppedItems = f;
                }
              }
              if (null != l) {
                let g = JSON.parse(l);
                (this.breadcrumb = g),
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
                .subscribe((l) => {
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
                .subscribe((l) => {
                  setTimeout(() => {
                    this.margin = l;
                  }, 200);
                })),
              (0, M.kT)(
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
                (0, M.kT)(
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
              const l = this.breadcrumb[0],
                g = this.breadcrumb[1];
              l &&
                g &&
                l.params.tabId !== g.params.tabId &&
                ((this.breadcrumb = this.breadcrumb.slice(1)),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems,
                ));
            }
          }
          ngOnChanges(l) {}
          getIcon(l, g) {
            let f = "";
            return (
              "list" == l.url && (f = "listBreadcrumb"),
              "list" == l.url &&
                g === this.visibleCrumbs.length - 1 &&
                (f = "listBreadcrumbBlue"),
              "detail" == l.url && (f = "detailBreadcrumb"),
              "detail" == l.url &&
                g === this.visibleCrumbs.length - 1 &&
                (f = "detailBreadcrumbBlue"),
              "graphical" == l.url && (f = "canvasBreadcrumb"),
              "graphical" == l.url &&
                g === this.visibleCrumbs.length - 1 &&
                (f = "canvasBreadcrumbBlue"),
              f
            );
          }
          onClick(l, g, f) {
            if (
              "..." != l.name &&
              (this.lastCrumb.url != l.url ||
                !(0, M.JB)(this.lastCrumb.params, l.params))
            ) {
              const P = l.url,
                B = this.commonService.getMagicMode();
              let _ = l.params;
              B && (_ = { ..._, magic: !0 }),
                this.router
                  .navigateByUrl("/loader", { skipLocationChange: !0 })
                  .then(() => {
                    this.router.navigate([P], { queryParams: _ });
                  }),
                "visible" == f
                  ? (this.breadcrumb = this.breadcrumb.slice(
                      0,
                      this.hiddenCrumbs.length + g + 1,
                    ))
                  : "hidden" == f &&
                    (this.breadcrumb = this.breadcrumb.slice(0, g + 2)),
                this.commonService.setBreadcrumb(this.breadcrumb);
            }
          }
          static #e = (this.ɵfac = function (g) {
            return new (g || y)(r.Y36(w.v), r.Y36(C.F0));
          });
          static #t = (this.ɵcmp = r.Xpm({
            type: y,
            selectors: [["app-breadcrumb"]],
            features: [r.TTD],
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
            template: function (g, f) {
              1 & g &&
                (r.TgZ(0, "div", 0), r.YNc(1, j, 10, 10, "span", 1), r.qZA()),
                2 & g &&
                  (r.Q6J("ngStyle", r.VKq(2, R, f.margin + "px")),
                  r.xp6(1),
                  r.Q6J("ngForOf", f.visibleCrumbs));
            },
            dependencies: [V.mk, V.sg, V.O5, V.PC, J.Hw, T.VK, T.p6, V.OU],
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
