"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [498],
  {
    7498: (q, A, u) => {
      u.r(A), u.d(A, { ListViewModule: () => pe });
      var _ = u(6814),
        r = u(1896),
        C = u(8612),
        x = u(5500),
        V = u(2181),
        $ = u(5313),
        E = u(4370),
        D = u(6970),
        I = u(268),
        t = u(5879),
        j = u(4658),
        R = u(7462),
        N = u(7700),
        y = u(2939),
        S = u(617),
        n = u(6223),
        m = u(9206),
        g = u(2434),
        P = u(4214);
      function B(h, L) {
        if (1 & h) {
          const e = t.EpF();
          t.TgZ(0, "app-chips", 12),
            t.NdJ("chipRemoved", function (i) {
              t.CHM(e);
              const o = t.oxw();
              return t.KtG(o.handleChipRemoved(i));
            }),
            t.qZA();
        }
        if (2 & h) {
          const e = t.oxw();
          t.Q6J("chips", e.chips)("element", e.element);
        }
      }
      const O = function (h) {
        return { error: h };
      };
      let W = (() => {
        class h {
          constructor(e, s, i, o, c) {
            (this.router = e),
              (this.commonService = s),
              (this.backendService = i),
              (this.dialogRef = o),
              (this.snackbar = c),
              (this.chips = []),
              (this.inputValue = ""),
              (this.emailValid = !0),
              (this.selectedRole = ""),
              (this.VAL_REPRESENTATION = D.nR),
              (this.magicModeEnabled = !1),
              (this.element = {
                1240: {
                  valRepresentation: 37,
                  layout: { x: 0, y: 0, rows: 3, cols: 3 },
                  theme: { width: "100%" },
                },
                visibility: 3,
                canEdit: !0,
                fValue: "",
                fIcon: "removeUC",
                relation: {
                  source: "roles",
                  projectionKey: "name",
                  queryKey: "_id",
                },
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
                s = {
                  orgs_id: e.orgId,
                  users_id: e.userId,
                  roles_id: e.roleId,
                  fields: {},
                  collection: "roles",
                  showHidden: !1,
                };
              (s.fields.listTable = {}),
                (s.fields.listTable._id = 1),
                (s.fields.listTable.name = 1),
                this.backendService.readv4(s).subscribe((i) => {
                  (i.result.data.listTable = i.result.data.listTable.map((o) =>
                    o._id && o.name ? { key: o._id, name: o.name } : o,
                  )),
                    (this.element.valueOptions = i.result.data.listTable);
                });
            }
          }
          callDropDownCta(e) {}
          convertToChip(e) {
            const s = e;
            if ("Enter" === s.key) {
              s.preventDefault();
              const i = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                c = s.target.value.trim();
              if (i.test(c)) {
                this.chips.push(c),
                  (this.inputValue = ""),
                  (this.emailValid = !0);
                const p = document.querySelector(".textArea");
                p && (p.scrollTop = p.scrollHeight);
              } else this.emailValid = !1;
            }
          }
          removeChip(e) {
            this.chips = this.chips.filter((s) => s !== e);
          }
          handleChipAdded(e) {
            this.chips.push(e);
          }
          handleChipRemoved(e) {
            this.chips = this.chips.filter((s) => s !== e);
          }
          inviteClicked() {
            this.selectedRole = this.element.fValue;
            const e = this.commonService.getUserCredentials(),
              s = {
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
            this.backendService.sendLink(s).subscribe((i) => {
              for (let o in i.body.data) {
                const c = i.body.data.map((f) => f.status),
                  p = c.every((f) => f === I.wO || f === I.oo),
                  v = c.every(
                    (f) =>
                      f === I.y3 ||
                      f === I.WY ||
                      f === I.xe ||
                      f === I.Hi ||
                      f === I.be,
                  ),
                  d = c.filter((f) => f !== I.wO && f !== I.oo).length,
                  l = i.body.data.length;
                return p
                  ? (this.snackbar.openFromComponent(x.B, {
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
                    ? void this.snackbar.openFromComponent(x.B, {
                        duration: 5e3,
                        horizontalPosition: "start",
                        verticalPosition: "bottom",
                        data: {
                          isError: !0,
                          message: "Failed to send emails",
                          title: "Error!",
                        },
                      })
                    : (this.snackbar.openFromComponent(x.B, {
                        duration: 5e5,
                        horizontalPosition: "start",
                        verticalPosition: "bottom",
                        data: {
                          isSuccess: !0,
                          title: "Success",
                          message: `${l - d} out of the ${l} emails were sent successfully`,
                        },
                      }),
                      void this.close());
              }
            });
          }
          close() {
            this.dialogRef.close();
          }
          static #e = (this.ɵfac = function (s) {
            return new (s || h)(
              t.Y36(r.F0),
              t.Y36(j.v),
              t.Y36(R.v),
              t.Y36(N.so),
              t.Y36(y.ux),
            );
          });
          static #t = (this.ɵcmp = t.Xpm({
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
            template: function (s, i) {
              1 & s &&
                (t.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                t._uU(3, "Invite Users "),
                t.qZA(),
                t.TgZ(4, "mat-icon", 3),
                t.NdJ("click", function () {
                  return i.close();
                }),
                t.qZA()(),
                t.TgZ(5, "div", 4)(6, "div", 5),
                t.YNc(7, B, 1, 2, "app-chips", 6),
                t.TgZ(8, "textarea", 7),
                t.NdJ("ngModelChange", function (c) {
                  return (i.inputValue = c);
                })("keydown.enter", function (c) {
                  return i.convertToChip(c);
                }),
                t.qZA()(),
                t.TgZ(9, "div", 8),
                t._UZ(10, "app-dropdown", 9),
                t.qZA()(),
                t.TgZ(11, "div", 10)(12, "app-button", 11),
                t.NdJ("submitEmitter", function () {
                  return i.inviteClicked();
                }),
                t.qZA()()()),
                2 & s &&
                  (t.xp6(7),
                  t.Q6J("ngIf", i.chips.length > 0),
                  t.xp6(1),
                  t.Q6J("ngModel", i.inputValue)(
                    "placeholder",
                    i.chips.length > 0 ? "" : "Type Email and Press Enter",
                  )("ngClass", t.VKq(7, O, !i.emailValid)),
                  t.xp6(2),
                  t.Q6J("element", i.element)(
                    "magicModeEnabled",
                    i.magicModeEnabled,
                  ),
                  t.xp6(2),
                  t.Q6J("element", i.inviteBtn));
            },
            dependencies: [_.mk, _.O5, S.Hw, n.Fj, n.JJ, n.On, m.r, g.k, P.J],
            styles: [
              ".inviteModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040}.wholeModal[_ngcontent-%COMP%]{height:264px;width:250px;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529}.inviteModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:end;align-items:center;box-shadow:0 0 4px #00000040}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.textArea[_ngcontent-%COMP%]{width:200px;height:72px;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:flex-start;border:1px solid #adb5bd;border-radius:4px;padding:5px;overflow:auto;position:relative}.textArea[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb{margin-right:14px}.textArea[_ngcontent-%COMP%]:has(.input-span:focus){border:2px solid #326ee9}.chip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;padding:2px 5px;background-color:#fff;border:1px solid #adb5bd;border-radius:25px;margin:2px;height:24px;font-size:12px;padding-inline-start:8px}.input-span.error[_ngcontent-%COMP%]{border:1px solid red;height:26px;overflow:hidden;border-radius:16px;line-height:12px;margin-top:1px}.dropdownElement[_ngcontent-%COMP%]{width:100%}.input-span[_ngcontent-%COMP%]{outline:none;resize:none;font-size:.75rem;flex-grow:1;min-width:10px;border:none;padding:5px;box-sizing:border-box;width:auto;color:#6c757d;height:100%}.input-span[_ngcontent-%COMP%]:hover{background-color:#f8f9fa}.button[_ngcontent-%COMP%]{width:200px;height:24.45px;gap:24px;opacity:0px}.inviteModalBody[_ngcontent-%COMP%]{height:183px;display:grid;align-items:center;justify-content:center}.inviteButton[_ngcontent-%COMP%]{height:32px;width:52px;background:transparent;color:#326ee9;border:1px solid #326ee9;border-radius:4px;margin-right:16px}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.dropDownOpen[_ngcontent-%COMP%]{transform:rotate(180deg)}.dropDownClose[_ngcontent-%COMP%]{transform:rotate(0)}.dropdownIcon[_ngcontent-%COMP%]{stroke:#495057;width:.75rem}.disabled[_ngcontent-%COMP%]   .dropdownIcon[_ngcontent-%COMP%]{stroke:#adb5bd}.labelAndIcon[_ngcontent-%COMP%]{display:flex;width:17.6ch;max-width:23ch}.maxWidth[_ngcontent-%COMP%]{max-width:12.5rem}.dropdownContainer[_ngcontent-%COMP%]{display:flex;width:100%;height:1.5rem;max-width:100%;min-width:100%;justify-content:center}.dropdownContainer[_ngcontent-%COMP%]   .dropdownLabel[_ngcontent-%COMP%]{font-size:.75rem;color:#6c757d;margin-right:4px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.dropdown[_ngcontent-%COMP%]{display:flex;justify-content:space-between;width:100%}.dropDownInputField[_ngcontent-%COMP%]     .mat-mdc-text-field-wrapper.mdc-text-field--outlined .mat-mdc-form-field-infix{padding-top:0!important}.matOptions[_ngcontent-%COMP%]{height:2rem}.matOptions[_ngcontent-%COMP%]     .mdc-list-item__primary-text{width:100%;display:flex;justify-content:center}  .mdc-text-field--outlined{--mdc-outlined-text-field-focus-outline-color: var( --textbox-border-active-color );--mdc-outlined-text-field-outline-color: var(--textbox-border-color);--mdc-outlined-text-field-hover-outline-color: var( --textbox-border-hover-color );--mdc-outlined-text-field-disabled-outline-color: var( --textbox-border-disabled-color )}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.buttonLoader[_ngcontent-%COMP%]{margin:0 auto;width:30px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/7px 7px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 6px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}.input-span[_ngcontent-%COMP%]::placeholder{color:#adb5bd}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}",
            ],
          }));
        }
        return h;
      })();
      var X = u(2915),
        ee = u(796),
        te = u(5013);
      function ie(h, L) {
        if (
          (1 & h &&
            (t.TgZ(0, "div", 8),
            t._UZ(1, "app-breadcrumb")(2, "app-ui-builder", 9),
            t.qZA()),
          2 & h)
        ) {
          const e = t.oxw(2);
          t.xp6(2),
            t.Q6J("bgColor", "#fff")(
              "gridstackOptions",
              e.gridstackHeaderOptions,
            )("gridsterPolicy", e.gridsterPolicy.header)("gridKey", "header")(
              "viewMap",
              e.viewMap,
            )("viewMapId", e.viewMapId + "header")("totalColumns", 12);
        }
      }
      const se = function (h) {
        return { "height-unset": h };
      };
      function oe(h, L) {
        if (
          (1 & h &&
            (t.TgZ(0, "div", 4),
            t.YNc(1, ie, 3, 7, "div", 5),
            t.TgZ(2, "div", 6),
            t._UZ(3, "app-ui-builder", 7),
            t.qZA()()),
          2 & h)
        ) {
          const e = t.oxw();
          t.Q6J("ngClass", t.VKq(11, se, e.tableLoading)),
            t.xp6(1),
            t.Q6J("ngIf", !e.isMagicModeEnabled),
            t.xp6(2),
            t.Q6J("bgColor", "#FFFFFF")(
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
      function re(h, L) {
        1 & h && (t.TgZ(0, "div", 10), t._UZ(1, "mat-icon", 11), t.qZA()),
          2 & h && (t.xp6(1), t.Q6J("svgIcon", "buttonLoader"));
      }
      function ae(h, L) {
        1 & h && t._UZ(0, "div", 12);
      }
      function ne(h, L) {
        1 & h && t._UZ(0, "mat-icon", 13),
          2 & h && t.Q6J("svgIcon", "listViewFail");
      }
      const le = [
        {
          path: "",
          component: (() => {
            class h {
              constructor(e, s, i, o, c, p, v) {
                (this.commonService = e),
                  (this.backendService = s),
                  (this.snackBar = i),
                  (this.activatedRoute = o),
                  (this.route = c),
                  (this.dialog = p),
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
                  (this.dataSource = new $.by([])),
                  (this.columnWidth = 100),
                  (this.groupId = 1),
                  (this.element = this.gridsterPolicy.body.childs),
                  (this.selectedElement = null),
                  (this.applyAffecteeSubscription = this.commonService
                    .getApplyAffectee()
                    .subscribe((l) => {
                      l &&
                        l.field &&
                        !this.isMagicModeEnabled &&
                        (0, C.E0)(l, this.gridsterPolicy);
                    }));
                const d = this.route.getCurrentNavigation();
                if (null != d && null != d.extras && null != d.extras.state) {
                  this.isNavigateData = !0;
                  const l = d?.extras?.state;
                  console.log(
                    "List view navigated data is here constructor",
                    d,
                    " params ",
                    l,
                  ),
                    l &&
                      (null != l.collection &&
                        ((this.collection = l.collection),
                        (this.tabId = l.tabId),
                        this.commonService.setNavigationKey(this.tabId)),
                      null != l.collectionId &&
                        (this.collectionId = l.collectionId),
                      null == l.tabId &&
                        this.route.navigateByUrl("noPageFound"),
                      null != l.magic && (this.isMagicModeEnabled = l.magic));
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
                        const s = (0, C.xV)(e.data);
                        console.log(
                          "This is the updated data unflattenData ",
                          s,
                        );
                        for (let i of this.fieldData)
                          if (i._id == e.data._id) {
                            let o = Object.keys(s);
                            for (let c of o)
                              if (
                                "object" != typeof s[c] ||
                                Array.isArray(s[c])
                              )
                                i[c] = s[c];
                              else
                                for (let p of Object.keys(s[c]))
                                  console.log("This is updated data field ", i),
                                    (i[c][p] = s[c][p]);
                          }
                        (0, C.BD)(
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
                          for (let s of this.fieldViewData)
                            s._id == e.data._id &&
                              s.view &&
                              (s.view = e.data.view);
                        (0, C.BD)(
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
                        (0, C.BD)(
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
                          for (let s of this.fieldViewData)
                            for (let i of e.data.update)
                              s._id == i.data._id &&
                                s.view &&
                                (s.view = i.data.view);
                        (0, C.BD)(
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
                        (0, C.BD)(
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
                      const s = this.commonService.getSelectedGroupBy();
                      null != s &&
                        this.commonService.setPreviousSelectedGroupBy(s),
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
                const s = this.commonService.getUserCredentials();
                this.backendService
                  .getViewMap({
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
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
                      let c = o.result.viewmaps[0].srt;
                      this.sortInViewMap = c;
                      const p = o.result.fields;
                      let v = o.result.viewmaps[0].saveSearch;
                      this.commonService.setItemsPerPage(this.limitFromViewMap),
                        this.commonService.setCompleteViewMap(
                          o.result.viewmaps[0],
                        ),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId,
                        );
                      const l = {};
                      if (v && !this.isMagicModeEnabled) {
                        const F = p.find((k) => k._id === v);
                        if (
                          (console.log(
                            "List view getViewMap getSaveSearchField ",
                            F,
                          ),
                          F)
                        ) {
                          const k = F.value;
                          console.log(
                            "List view getViewMap saveSearchValue ",
                            k,
                          );
                          const H = k.split(" ");
                          console.log(
                            "List view getViewMap saveSearchSplit ",
                            H,
                          );
                          const U = [],
                            T = [];
                          for (let K of H)
                            if ("and" === K || "or" === K) T.push(K);
                            else {
                              const Z = p.find((me) => me._id === K);
                              Z &&
                                (Z.fType == D.Pf.FILTER
                                  ? T.push(Z.expr?.user)
                                  : U.push(`${Z.key}`));
                            }
                          (l.filterAndGroupBy = k),
                            (l.completeQuery = `${0 != T.length ? T.join(" ") + " " : ""}${U.join(" ")}`),
                            (l.saved_section = F.key),
                            0 != T.length && (l.query = T.join(" ")),
                            0 != U.length &&
                              ((l.groupBy = U.join(" ")),
                              (this.sfgData.sfg_type = "group")),
                            0 !== Object.keys(l).length &&
                              ((this.filterObj = { ...this.filterObj, ...l }),
                              this.commonService.setFilter(this.filterObj)),
                            console.log(
                              "List view getViewMap filterbySaveSearch ",
                              l,
                            );
                        }
                      }
                      const [f, a, w, b, M] = (0, C.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let Q = [];
                      l.query && (Q = l.query);
                      let J = f,
                        ue = a || [];
                      (this.tableKeys = w || []),
                        (this.fieldViewIds = a || []),
                        this.commonService.setFieldViewsId(a),
                        this.commonService.setFieldProjection(J),
                        this.commonService.setTableKeys(this.tableKeys),
                        (this.fieldProjection = J);
                      let G = "",
                        Y = "",
                        z = "";
                      if (void 0 !== w && w.length > 0) {
                        let F = w.find((k) => 0 == k.elementType);
                        (Y = `${F.key} skip ${(this.activePage - 1) * this.limitFromViewMap}`),
                          (G =
                            null != this.limitFromViewMap
                              ? `${F.key} limit ${this.limitFromViewMap}`
                              : ""),
                          (z = null != c ? c : "");
                      }
                      this.commonService.setLimitAndSort(
                        this.limitFromViewMap,
                        c,
                      ),
                        e && (this.sfgData.sfg_type = "list"),
                        this.getViewData(Q, J, ue, Y, G, z);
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
              getViewData(e, s, i, o, c, p) {
                let v = structuredClone(s);
                (this.isListViewLoading = !0),
                  (this.tableLoading = !0),
                  null == this.timeoutId && this.loaderFallBackCondition();
                let d = (0, C.ZN)(v, e, this.tableKeys, "", o, c, p);
                const l = this.commonService.getUserCredentials();
                if (
                  (null != this.filterObj.search &&
                    this.filterObj.search.length > 0 &&
                    this.tableKeys.forEach((a) => {
                      d[a.key].search = this.filterObj.search;
                    }),
                  null != this.filterObj.groupBy &&
                  this.filterObj.groupBy.length > 0 &&
                  "group" === this.sfgData.sfg_type
                    ? ((this.grpArr = this.filterObj.groupBy.split(" ")),
                      this.commonService.setGroupByArr(
                        structuredClone(this.grpArr),
                      ),
                      (this.currGrp = this.grpArr.shift()),
                      this.tableKeys.forEach((a) => {
                        d[a.key].groupBy =
                          a.key + " groupBy '" + this.currGrp + "'";
                      }))
                    : ((this.grpArr = []),
                      this.commonService.setGroupByArr(this.grpArr)),
                  this.tableKeys.forEach((a) => {
                    d[a.key] &&
                      d[a.key].query.length <= 0 &&
                      delete d[a.key].query;
                  }),
                  1 === this.tableKeys.length)
                ) {
                  const a = this.tableKeys[0].key;
                  (this.selectedNavbarField =
                    this.commonService.getClickedNavbarField()),
                    console.log(
                      "input for filter... updatedd ",
                      this.selectedNavbarField,
                    ),
                    d[a] &&
                      (d[a].query &&
                        d[a].search &&
                        d[a].groupBy &&
                        (d.paginator.groupBy = d[a].groupBy),
                      this.selectedNavbarField?.expr?.user &&
                        (d[a].query && d[a].query.length > 0
                          ? (d[a].query += this.selectedNavbarField?.expr?.user)
                          : ((0, C.p)(d[a].query) || 0 == d[a].query.length) &&
                            (d[a].query =
                              this.selectedNavbarField?.expr?.user)));
                }
                const f = {
                  orgs_id: l.orgId,
                  users_id: l.userId,
                  roles_id: l.roleId,
                  fields: d,
                  fieldViews: i,
                  collection: this.collection,
                  showHidden: this.showHiddenElement,
                };
                this.commonService.setDeleteTableItems([]),
                  this.commonService.setTableDataLoader(!0),
                  this.backendService.readv4(f).subscribe(
                    (a) => {
                      console.log("!! response from read"),
                        (this.fieldData = a.result.fields),
                        (this.fieldViewData = a.result.fieldView);
                      for (let b of this.fieldViewData)
                        b?.view[1240]?.valRepresentation == D.HJ.TABLE &&
                          ((b.view[1240].layout.x = 0),
                          (b.view[1240].layout.y = 0));
                      if (
                        ((this.apiData = a.result.data),
                        this.isPageChange || this.isGroupPage)
                      )
                        for (let b in this.gridsterPolicy.header)
                          null != this.gridsterPolicy.header[b][1240] &&
                            24 ==
                              this.gridsterPolicy.header[b][1240]
                                .valRepresentation &&
                            (this.isGroupPage
                              ? (this.groupResourceCount =
                                  a.result.data[
                                    this.gridsterPolicy.header[b].key
                                  ])
                              : ((this.gridsterPolicy.header[
                                  b
                                ][1240].itemCount = this.resourceCount),
                                (this.gridsterPolicy.header[
                                  b
                                ][1240].itemPerPage = this.resourcePerPage),
                                (this.gridsterPolicy.header[
                                  b
                                ][1240].pageNumber = this.activePage),
                                (this.gridsterPolicy.header[b] = {
                                  ...this.gridsterPolicy.header[b],
                                })));
                      else
                        (this.gridsterPolicy.header = structuredClone(
                          this.viewMap.header,
                        )),
                          (0, C.BD)(
                            this.gridsterPolicy.header,
                            a.result.fields,
                            a.result.fieldView,
                            a.result.data,
                            this.resourceCount,
                            this.resourcePerPage,
                            this.activePage,
                          );
                      (this.gridsterPolicy.body =
                        this.gridsterPolicy.body &&
                        0 != Object.keys(this.gridsterPolicy.body).length &&
                        "group" === this.sfgData.sfg_type &&
                        !this.isFilterApply &&
                        Array.isArray(a.result.data.listTable) &&
                        a.result.data.listTable.length > 0
                          ? this.gridsterPolicy.body
                          : structuredClone(this.viewMap.body)),
                        this.commonService.setTempFieldsAndFieldViews({
                          fields: a.result.fields,
                          fieldViews: a.result.fieldView,
                        }),
                        (0, C.BD)(
                          this.gridsterPolicy.body,
                          "list" == this.sfgData.sfg_type
                            ? a.result.fields
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fields,
                          "list" == this.sfgData.sfg_type
                            ? a.result.fieldView
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fieldViews,
                          a.result.data,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj,
                        ),
                        this.tableKeys.forEach((b) => {
                          this.groupByElements = a.result?.data
                            ? a.result?.data[b.key]
                            : [];
                        }),
                        Object.keys(this.gridsterPolicy.body).forEach((b) => {
                          if (this.gridsterPolicy.body[b].groupChild) {
                            const M = (0, C.a$)(
                              this.gridsterPolicy.body[b].fValue,
                              this.commonService,
                              this.gridsterPolicy.body[b].groupChild,
                              this.sfgData.sfg_type,
                              this.filterObj,
                              this.activeGroupbyPage,
                              this.groupResourceCount,
                            );
                            this.gridsterPolicy.body[b].fValue = M;
                          }
                        }),
                        (this.isFilterApply = !1),
                        (this.groupByElements = a.result.data),
                        this.grpArr.length > 0 &&
                          this.createSfgData(this.gridsterPolicy.body),
                        this.commonService.emitGridster(this.gridsterPolicy),
                        (0, C.fV)(this.commonService),
                        this.commonService.setMagicModeLoaderListener(!1),
                        this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1),
                        (this.isGroupPage = !1),
                        (this.activeGroupbyPage = 1);
                      const w = this.commonService.getNavbarPolicy();
                      w &&
                        w.body &&
                        (this.setSelectedModel(
                          w.body,
                          this.tabId,
                          this.collectionId,
                        ),
                        null != this.selectedElement &&
                          this.setBreadCrumb(this.selectedElement, "list", {
                            tabId: this.tabId,
                            collection: this.collection,
                            collectionId: this.collectionId,
                          }));
                    },
                    (a) => {
                      this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1),
                        (this.tableLoading = !1),
                        clearTimeout(this.timeoutId);
                      let w = {};
                      (w[this.tableKeys[0].key] = null),
                        (0, C.BD)(
                          this.gridsterPolicy.body,
                          this.fields,
                          this.fieldViews,
                          w,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj,
                        ),
                        console.log("!! error from read", a);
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
                const s = this.commonService.getUserCredentials(),
                  i = {
                    reportId: e.cta.click.detail.data.params.resourceId,
                    orgs_id: s.orgId,
                    users_id: s.userId,
                    roles_id: s.roleId,
                  };
                console.log("reportData", i),
                  this.backendService.export(i).subscribe(
                    (o) => {
                      console.log("success", o);
                      const c = o.headers.get("Content-Disposition");
                      let p = "default_name.xlsx";
                      if (c) {
                        const l = c.match(/filename="?([^"]+)"?/);
                        console.log("$contentDisposition ", c, l),
                          l && l[1] && (p = l[1]);
                      }
                      const v = window.URL.createObjectURL(o.body),
                        d = document.createElement("a");
                      (d.href = v),
                        (d.download = p),
                        d.click(),
                        window.URL.revokeObjectURL(v);
                    },
                    (o) => {
                      console.log("error", o);
                    },
                  );
              }
              createSfgData(e) {
                for (let s in e);
              }
              onPanelOpened(e) {
                this.groupByClicked(e);
              }
              onPanelClosed(e) {}
              groupByClicked(e = "") {
                let s = structuredClone(this.filterObj);
                if (void 0 !== this.currGrp) {
                  let i = s.query;
                  (i = i
                    ? "Others" == e.value
                      ? `(${i}) and ${this.currGrp} exists false`
                      : `(${i}) and ${this.currGrp} eq ${"string" == typeof e.value ? "'" + e.value + "'" : e.value}`
                    : "Others" == e.value
                      ? `${this.currGrp} exists false`
                      : `${this.currGrp} eq ${"string" == typeof e.value ? "'" + e.value + "'" : e.value}`),
                    (s = { ...s, query: i }),
                    this.grpArr && this.grpArr.length > 0
                      ? (s = { ...s, groupBy: this.grpArr.join(" ") })
                      : ((s = { ...s, groupBy: "" }),
                        (this.filterObj.groupBy = ""));
                }
                this.applyFilter(s);
              }
              addResourceModal(e) {
                this.isMagicModeEnabled ||
                  ((e.collection = this.collection),
                  this.dialog.open(E.B, {
                    height: "75vh",
                    width: "60vw",
                    data: e,
                  }));
              }
              importResourceModal(e) {
                this.isMagicModeEnabled ||
                  ((e.collection = this.collection),
                  (e.useImport = !0),
                  this.dialog.open(E.B, {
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
                        const c = this.commonService.getUserCredentials();
                        if ("removeAction" === i.element.key)
                          this.backendService
                            .delete({
                              orgs_id: c.orgId,
                              users_id: c.userId,
                              roles_id: c.roleId,
                              collection: this.collection,
                              resourceIds: o,
                            })
                            .subscribe(
                              (v) => {
                                let d = 0,
                                  l = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                v.data.forEach((f) => {
                                  D.UP.includes(f.status) || d++;
                                }),
                                  d > 0
                                    ? d === o.length
                                      ? ((l.data.isError = !0),
                                        (l.data.title =
                                          "Failed to delete records"))
                                      : ((l.data.isSuccess = !0),
                                        (l.data.title = `${o.length - d} out of the ${o.length} records deleted successfully`),
                                        this.applyFilter(this.filterObject))
                                    : ((l.data.isSuccess = !0),
                                      (l.data.title = `Record${d > 1 ? "s" : ""} deleted successfully`),
                                      this.applyFilter(this.filterObject)),
                                  this.snackBar.openFromComponent(x.B, l);
                              },
                              (v) => {
                                console.log("Error while deleting");
                                let d = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(x.B, {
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
                          const p = this.commonService.getDbConfig(),
                            v = o.map((l) => ({ state: 4, _id: l })),
                            d = {
                              orgs_id: c.orgId,
                              action: 1,
                              users_id: c.userId,
                              roles_id: c.roleId,
                              data: v,
                              collection: this.collection,
                            };
                          p &&
                            p.collectionType &&
                            null != p.collectionType &&
                            (1 == p.collectionType
                              ? ((d.typeId = "00000001"),
                                (d.viewMapId = this.viewMapId.substring(0, 8)))
                              : 0 == p.collectionType &&
                                (d.viewMapId = this.viewMapId.substring(0, 8))),
                            this.backendService.updateAPI(d).subscribe(
                              (l) => {
                                if ((0, C.wI)(l.data).success) {
                                  let a = 0,
                                    w = {
                                      duration: 5e3,
                                      horizontalPosition: "start",
                                      verticalPosition: "bottom",
                                      data: {},
                                    };
                                  l.data.forEach((b) => {
                                    D.UP.includes(b) || a++;
                                  }),
                                    a > 0
                                      ? ((w.data.isError = !0),
                                        a === o.length
                                          ? (w.data.title =
                                              "Failed to update records")
                                          : ((w.data.title = `${o.length - a} out of the ${o.length} records updated successfully`),
                                            this.applyFilter(
                                              this.filterObject,
                                            )))
                                      : ((w.data.isSuccess = !0),
                                        (w.data.title = `Record${a > 1 ? "s" : ""} updated successfully`),
                                        this.applyFilter(this.filterObject)),
                                    this.snackBar.openFromComponent(x.B, w);
                                } else {
                                  let a = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                  this.snackBar.openFromComponent(x.B, {
                                    ...a,
                                    data: {
                                      ...a.data,
                                      isError: !0,
                                      title:
                                        "Failed to archive records. Please check the status of the records.",
                                    },
                                  });
                                }
                              },
                              (l) => {
                                console.log("Error while updating");
                                let f = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(x.B, {
                                  ...f,
                                  data: {
                                    ...f.data,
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
              getData(e) {
                this.tableData = structuredClone(this.groupByData);
              }
              applyFilter(e) {
                this.applyFilterObj || (this.applyFilterObj = e);
                const [s, i, o, c, p] = (0, C.BT)(
                  this.viewMap,
                  {},
                  [],
                  [],
                  [],
                  {},
                );
                let v = [],
                  d = s,
                  l = i || [];
                (this.tableKeys = o || []),
                  (this.fieldViewIds = i || []),
                  this.commonService.setFieldViewsId(i),
                  this.commonService.setFieldProjection(d),
                  (this.fieldProjection = d);
                let f = "",
                  a = "",
                  w = "",
                  b = o.find((M) => 0 == M.elementType);
                (a = `${b.key} limit ${this.resourcePerPage}`),
                  (f = `${b.key} skip ${this.isGroupPage ? (this.activeGroupbyPage > 0 ? this.activeGroupbyPage - 1 : this.activeGroupbyPage) * this.resourcePerPage : (this.activePage > 0 ? this.activePage - 1 : this.activePage) * this.resourcePerPage}`),
                  null != this.sortInViewMap && (w = this.sortInViewMap),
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
                        e.parameters.forEach((M) => {
                          "value" == M.type
                            ? (this.filterObj.search += `${M.key} regex '${M.editableValue}' `)
                            : "operator" == M.type &&
                              (this.filterObj.search += `${M.key} `);
                        }))
                      : null != e.searchText &&
                        e.searchText.length > 0 &&
                        (this.filterObj.search = `name regex '${e.searchText}'`)),
                  this.getViewData(v, d, l, f, a, w);
              }
              loaderFallBackCondition() {
                this.timeoutId = setTimeout(() => {
                  this.tableLoading &&
                    (this.snackBar.openFromComponent(x.B, {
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
                }, D.Fb);
              }
              setSelectedModel(e, s, i) {
                for (let o in e)
                  12 === e[o].fType || 21 === e[o].fType
                    ? s === e[o]._id && (this.selectedElement = e[o])
                    : e[o].childs && this.setSelectedModel(e[o].childs, s, i);
                return e;
              }
              setBreadCrumb(e, s, i, o) {
                const c = { name: e.name, url: s, params: i };
                if (
                  ((this.breadcrumb = this.commonService.breadcrumb),
                  (0, C.kT)(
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
                  const p = this.breadcrumb[this.breadcrumb.length - 1],
                    v = this.breadcrumb[this.breadcrumb.length - 2];
                  (!this.breadcrumb.length ||
                    (p &&
                      c &&
                      ((c.url != p.url && p.params.tabId == c.params.tabId) ||
                        p.params.tabId != c.params.tabId))) &&
                    (((v && "graphical" == v.url && c.url == p.url) ||
                      (c.url != p.url &&
                        p.params.collectionId == c.params.collectionId &&
                        p.params.tabId == c.params.tabId) ||
                      (p.params.collectionId != c.params.collectionId &&
                        p.params.tabId != c.params.tabId)) &&
                      this.breadcrumb.pop(),
                    this.breadcrumb.push(c));
                }
                this.commonService.setBreadcrumb(this.breadcrumb, o);
              }
              static #e = (this.ɵfac = function (s) {
                return new (s || h)(
                  t.Y36(j.v),
                  t.Y36(R.v),
                  t.Y36(y.ux),
                  t.Y36(r.gz),
                  t.Y36(r.F0),
                  t.Y36(N.uw),
                  t.Y36(_.Ye),
                );
              });
              static #t = (this.ɵcmp = t.Xpm({
                type: h,
                selectors: [["app-list-view-component"]],
                features: [t.TTD],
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
                template: function (s, i) {
                  1 & s &&
                    (t.YNc(0, oe, 4, 13, "div", 0),
                    t.YNc(1, re, 2, 1, "div", 1),
                    t.YNc(2, ae, 1, 0, "div", 2),
                    t.YNc(3, ne, 1, 1, "mat-icon", 3)),
                    2 & s &&
                      (t.Q6J("ngIf", !i.isListViewLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", i.tableLoading && !i.isListViewLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", i.isListViewLoading && i.tableLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", !i.isListViewLoading && !i.viewApiSuccess));
                },
                dependencies: [_.mk, _.O5, ee.q, te.L, S.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:129.5px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:auto}.listViewFail[_ngcontent-%COMP%]{height:100%;width:100%;top:25%;left:30%;position:relative;height:40%;width:40%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;width:2rem;height:2rem}.loaderContainer[_ngcontent-%COMP%]{display:flex;height:90%;justify-content:center;align-items:center}.height-unset[_ngcontent-%COMP%]{height:unset!important}',
                ],
              }));
            }
            return h;
          })(),
        },
      ];
      let ce = (() => {
        class h {
          static #e = (this.ɵfac = function (s) {
            return new (s || h)();
          });
          static #t = (this.ɵmod = t.oAB({ type: h }));
          static #i = (this.ɵinj = t.cJS({
            imports: [r.Bz.forChild(le), r.Bz],
          }));
        }
        return h;
      })();
      var de = u(516),
        he = u(7375);
      let pe = (() => {
        class h {
          static #e = (this.ɵfac = function (s) {
            return new (s || h)();
          });
          static #t = (this.ɵmod = t.oAB({ type: h }));
          static #i = (this.ɵinj = t.cJS({
            imports: [_.ez, ce, de.h, he.MainModule, S.Ps],
          }));
        }
        return h;
      })();
    },
    5013: (q, A, u) => {
      u.d(A, { L: () => N });
      var _ = u(8612),
        r = u(5879),
        C = u(4658),
        x = u(1896),
        V = u(6814),
        $ = u(617),
        E = u(6311);
      function D(y, S) {
        if ((1 & y && r._UZ(0, "mat-icon", 9), 2 & y)) {
          const n = r.oxw(),
            m = n.$implicit,
            g = n.index,
            P = r.oxw();
          r.Q6J("svgIcon", P.getIcon(m, g));
        }
      }
      function I(y, S) {
        if ((1 & y && r._UZ(0, "mat-icon", 10), 2 & y)) {
          const n = r.oxw().index,
            m = r.oxw();
          r.Q6J(
            "ngClass",
            n === m.visibleCrumbs.length - 2 ? "frontArrowActive" : "",
          );
        }
      }
      function t(y, S) {
        if (1 & y) {
          const n = r.EpF();
          r.TgZ(0, "div", 11),
            r.NdJ("click", function () {
              const g = r.CHM(n),
                P = g.$implicit,
                B = g.index,
                O = r.oxw(2);
              return r.KtG(O.onClick(P, B, "hidden"));
            }),
            r._UZ(1, "mat-icon", 9),
            r.TgZ(2, "a", 12),
            r._uU(3),
            r.ALo(4, "slice"),
            r.qZA()();
        }
        if (2 & y) {
          const n = S.$implicit,
            m = r.oxw(2);
          r.xp6(1),
            r.Q6J("svgIcon", m.getIcon(n, 0)),
            r.xp6(2),
            r.Oqu(
              n.name && n.name.length > 25
                ? r.Dn7(4, 2, n.name, 0, 22) + "..."
                : n.name,
            );
        }
      }
      function j(y, S) {
        if (1 & y) {
          const n = r.EpF();
          r.TgZ(0, "span", 2)(1, "span", 2),
            r.YNc(2, D, 1, 1, "mat-icon", 3),
            r.TgZ(3, "a", 4),
            r.NdJ("click", function () {
              const g = r.CHM(n),
                P = g.$implicit,
                B = g.index,
                O = r.oxw();
              return r.KtG(O.onClick(P, B, "visible"));
            }),
            r._uU(4),
            r.ALo(5, "slice"),
            r.qZA(),
            r.YNc(6, I, 1, 1, "mat-icon", 5),
            r.TgZ(7, "mat-menu", 6, 7),
            r.YNc(9, t, 5, 6, "div", 8),
            r.qZA()()();
        }
        if (2 & y) {
          const n = S.$implicit,
            m = S.index,
            g = r.MAs(8),
            P = r.oxw();
          r.xp6(2),
            r.Q6J("ngIf", "..." != n.name && "" != n.url),
            r.xp6(1),
            r.Q6J(
              "ngClass",
              m === P.visibleCrumbs.length - 1
                ? "leadingCrumb"
                : "" != n.url
                  ? "trailingCrumb"
                  : "accordionCrumb",
            )("matMenuTriggerFor", "..." == n.name ? g : null),
            r.xp6(1),
            r.Oqu(
              n.name && n.name.length > 25
                ? r.Dn7(5, 6, n.name, 0, 22) + "..."
                : n.name,
            ),
            r.xp6(2),
            r.Q6J("ngIf", m != P.visibleCrumbs.length - 1),
            r.xp6(3),
            r.Q6J("ngForOf", P.hiddenCrumbs);
        }
      }
      const R = function (y) {
        return { "margin-inline": y };
      };
      let N = (() => {
        class y {
          constructor(n, m) {
            (this.commonService = n),
              (this.router = m),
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
              let n = sessionStorage.getItem("lastBreadcrumb");
              if (this.poppedItems && 0 == this.poppedItems.length) {
                let m = sessionStorage.getItem("poppedItem");
                if (null != m) {
                  let g = JSON.parse(m);
                  this.poppedItems = g;
                }
              }
              if (null != n) {
                let m = JSON.parse(n);
                (this.breadcrumb = m),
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
                .subscribe((n) => {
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
                .subscribe((n) => {
                  setTimeout(() => {
                    this.margin = n;
                  }, 200);
                })),
              (0, _.kT)(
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
                (0, _.kT)(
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
              const n = this.breadcrumb[0],
                m = this.breadcrumb[1];
              n &&
                m &&
                n.params.tabId !== m.params.tabId &&
                ((this.breadcrumb = this.breadcrumb.slice(1)),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems,
                ));
            }
          }
          ngOnChanges(n) {}
          getIcon(n, m) {
            let g = "";
            return (
              "list" == n.url && (g = "listBreadcrumb"),
              "list" == n.url &&
                m === this.visibleCrumbs.length - 1 &&
                (g = "listBreadcrumbBlue"),
              "detail" == n.url && (g = "detailBreadcrumb"),
              "detail" == n.url &&
                m === this.visibleCrumbs.length - 1 &&
                (g = "detailBreadcrumbBlue"),
              "graphical" == n.url && (g = "canvasBreadcrumb"),
              "graphical" == n.url &&
                m === this.visibleCrumbs.length - 1 &&
                (g = "canvasBreadcrumbBlue"),
              g
            );
          }
          onClick(n, m, g) {
            if (
              "..." != n.name &&
              (this.lastCrumb.url != n.url ||
                !(0, _.JB)(this.lastCrumb.params, n.params))
            ) {
              const P = n.url,
                B = this.commonService.getMagicMode();
              let O = n.params;
              B && (O = { ...O, magic: !0 }),
                this.router
                  .navigateByUrl("/loader", { skipLocationChange: !0 })
                  .then(() => {
                    this.router.navigate([P], { queryParams: O });
                  }),
                "visible" == g
                  ? (this.breadcrumb = this.breadcrumb.slice(
                      0,
                      this.hiddenCrumbs.length + m + 1,
                    ))
                  : "hidden" == g &&
                    (this.breadcrumb = this.breadcrumb.slice(0, m + 2)),
                this.commonService.setBreadcrumb(this.breadcrumb);
            }
          }
          static #e = (this.ɵfac = function (m) {
            return new (m || y)(r.Y36(C.v), r.Y36(x.F0));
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
            template: function (m, g) {
              1 & m &&
                (r.TgZ(0, "div", 0), r.YNc(1, j, 10, 10, "span", 1), r.qZA()),
                2 & m &&
                  (r.Q6J("ngStyle", r.VKq(2, R, g.margin + "px")),
                  r.xp6(1),
                  r.Q6J("ngForOf", g.visibleCrumbs));
            },
            dependencies: [V.mk, V.sg, V.O5, V.PC, $.Hw, E.VK, E.p6, V.OU],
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
