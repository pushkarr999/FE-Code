<<<<<<< HEAD:dist/frontend/498.9847bb0177e659f8.js
"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [498],
  {
    7498: (N, E, h) => {
      h.r(E), h.d(E, { ListViewModule: () => se });
      var B = h(6814),
        i = h(1896),
        w = h(8612),
        S = h(5500),
        k = h(5313),
        j = h(4370),
        F = h(6970),
        x = h(268),
        t = h(5879),
        V = h(4658),
        A = h(7462),
        D = h(7700),
        L = h(2939),
        f = h(617),
        I = h(6223),
        o = h(9206),
        d = h(2434),
        p = h(4214);
      function C(a, T) {
        if (1 & a) {
          const e = t.EpF();
          t.TgZ(0, "app-chips", 12),
            t.NdJ("chipRemoved", function (s) {
              t.CHM(e);
              const l = t.oxw();
              return t.KtG(l.handleChipRemoved(s));
            }),
            t.qZA();
        }
        if (2 & a) {
          const e = t.oxw();
          t.Q6J("chips", e.chips)("element", e.element);
        }
      }
      const P = function (a) {
        return { error: a };
      };
      let M = (() => {
        class a {
          constructor(e, r, s, l, g) {
            (this.router = e),
              (this.commonService = r),
              (this.backendService = s),
              (this.dialogRef = l),
              (this.snackbar = g),
              (this.chips = []),
              (this.inputValue = ""),
              (this.emailValid = !0),
              (this.selectedRole = ""),
              (this.VAL_REPRESENTATION = F.nR),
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
                r = {
                  orgs_id: e.orgId,
                  users_id: e.userId,
                  roles_id: e.roleId,
                  fields: {},
                  collection: "roles",
                  showHidden: !1,
                };
              (r.fields.listTable = {}),
                (r.fields.listTable._id = 1),
                (r.fields.listTable.name = 1),
                this.backendService.readv4(r).subscribe((s) => {
                  (s.result.data.listTable = s.result.data.listTable.map((l) =>
                    l._id && l.name ? { key: l._id, name: l.name } : l,
                  )),
                    (this.element.valueOptions = s.result.data.listTable);
                });
            }
          }
          callDropDownCta(e) {}
          convertToChip(e) {
            const r = e;
            if ("Enter" === r.key) {
              r.preventDefault();
              const s = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                g = r.target.value.trim();
              if (s.test(g)) {
                this.chips.push(g),
                  (this.inputValue = ""),
                  (this.emailValid = !0);
                const v = document.querySelector(".textArea");
                v && (v.scrollTop = v.scrollHeight);
              } else this.emailValid = !1;
            }
          }
          removeChip(e) {
            this.chips = this.chips.filter((r) => r !== e);
          }
          handleChipAdded(e) {
            this.chips.push(e);
          }
          handleChipRemoved(e) {
            this.chips = this.chips.filter((r) => r !== e);
          }
          inviteClicked() {
            this.selectedRole = this.element.fValue;
            const e = this.commonService.getUserCredentials(),
              r = {
                orgs_id: e.orgId,
                users_id: e.userId,
                roles_id: e.roleId,
                email: e.emailId,
                type: "invitation",
                invites: this.chips.map((s) => ({
                  email: s,
                  orgs_id: e.orgId,
                  roles_id: this.selectedRole,
                })),
              };
            this.backendService.sendLink(r).subscribe((s) => {
              for (let l in s.body.data) {
                const g = s.body.data.map((u) => u.status),
                  v = g.every((u) => u === x.wO || u === x.oo),
                  y = g.every(
                    (u) =>
                      u === x.y3 ||
                      u === x.WY ||
                      u === x.xe ||
                      u === x.Hi ||
                      u === x.be,
                  ),
                  c = g.filter((u) => u !== x.wO && u !== x.oo).length,
                  b = s.body.data.length;
                return v
                  ? (this.snackbar.openFromComponent(S.B, {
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
                  : y
                    ? void this.snackbar.openFromComponent(S.B, {
                        duration: 5e3,
                        horizontalPosition: "start",
                        verticalPosition: "bottom",
                        data: {
                          isError: !0,
                          message: "Failed to send emails",
                          title: "Error!",
                        },
                      })
                    : (this.snackbar.openFromComponent(S.B, {
                        duration: 5e5,
                        horizontalPosition: "start",
                        verticalPosition: "bottom",
                        data: {
                          isSuccess: !0,
                          title: "Success",
                          message: `${b - c} out of the ${b} emails were sent successfully`,
                        },
                      }),
                      void this.close());
              }
            });
          }
          close() {
            this.dialogRef.close();
          }
          static #e = (this.ɵfac = function (r) {
            return new (r || a)(
              t.Y36(i.F0),
              t.Y36(V.v),
              t.Y36(A.v),
              t.Y36(D.so),
              t.Y36(L.ux),
            );
          });
          static #t = (this.ɵcmp = t.Xpm({
            type: a,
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
            template: function (r, s) {
              1 & r &&
                (t.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                t._uU(3, "Invite Users "),
                t.qZA(),
                t.TgZ(4, "mat-icon", 3),
                t.NdJ("click", function () {
                  return s.close();
                }),
                t.qZA()(),
                t.TgZ(5, "div", 4)(6, "div", 5),
                t.YNc(7, C, 1, 2, "app-chips", 6),
                t.TgZ(8, "textarea", 7),
                t.NdJ("ngModelChange", function (g) {
                  return (s.inputValue = g);
                })("keydown.enter", function (g) {
                  return s.convertToChip(g);
                }),
                t.qZA()(),
                t.TgZ(9, "div", 8),
                t._UZ(10, "app-dropdown", 9),
                t.qZA()(),
                t.TgZ(11, "div", 10)(12, "app-button", 11),
                t.NdJ("submitEmitter", function () {
                  return s.inviteClicked();
                }),
                t.qZA()()()),
                2 & r &&
                  (t.xp6(7),
                  t.Q6J("ngIf", s.chips.length > 0),
                  t.xp6(1),
                  t.Q6J("ngModel", s.inputValue)(
                    "placeholder",
                    s.chips.length > 0 ? "" : "Type Email and Press Enter",
                  )("ngClass", t.VKq(7, P, !s.emailValid)),
                  t.xp6(2),
                  t.Q6J("element", s.element)(
                    "magicModeEnabled",
                    s.magicModeEnabled,
                  ),
                  t.xp6(2),
                  t.Q6J("element", s.inviteBtn));
            },
            dependencies: [B.mk, B.O5, f.Hw, I.Fj, I.JJ, I.On, o.r, d.k, p.J],
            styles: [
              ".inviteModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040}.wholeModal[_ngcontent-%COMP%]{height:264px;width:250px;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529}.inviteModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:end;align-items:center;box-shadow:0 0 4px #00000040}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.textArea[_ngcontent-%COMP%]{width:200px;height:72px;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:flex-start;border:1px solid #adb5bd;border-radius:4px;padding:5px;overflow:auto;position:relative}.textArea[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb{margin-right:14px}.textArea[_ngcontent-%COMP%]:has(.input-span:focus){border:2px solid #326ee9}.chip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;padding:2px 5px;background-color:#fff;border:1px solid #adb5bd;border-radius:25px;margin:2px;height:24px;font-size:12px;padding-inline-start:8px}.input-span.error[_ngcontent-%COMP%]{border:1px solid red;height:26px;overflow:hidden;border-radius:16px;line-height:12px;margin-top:1px}.dropdownElement[_ngcontent-%COMP%]{width:100%}.input-span[_ngcontent-%COMP%]{outline:none;resize:none;font-size:.75rem;flex-grow:1;min-width:10px;border:none;padding:5px;box-sizing:border-box;width:auto;color:#6c757d;height:100%}.input-span[_ngcontent-%COMP%]:hover{background-color:#f8f9fa}.button[_ngcontent-%COMP%]{width:200px;height:24.45px;gap:24px;opacity:0px}.inviteModalBody[_ngcontent-%COMP%]{height:183px;display:grid;align-items:center;justify-content:center}.inviteButton[_ngcontent-%COMP%]{height:32px;width:52px;background:transparent;color:#326ee9;border:1px solid #326ee9;border-radius:4px;margin-right:16px}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.dropDownOpen[_ngcontent-%COMP%]{transform:rotate(180deg)}.dropDownClose[_ngcontent-%COMP%]{transform:rotate(0)}.dropdownIcon[_ngcontent-%COMP%]{stroke:#495057;width:.75rem}.disabled[_ngcontent-%COMP%]   .dropdownIcon[_ngcontent-%COMP%]{stroke:#adb5bd}.labelAndIcon[_ngcontent-%COMP%]{display:flex;width:17.6ch;max-width:23ch}.maxWidth[_ngcontent-%COMP%]{max-width:12.5rem}.dropdownContainer[_ngcontent-%COMP%]{display:flex;width:100%;height:1.5rem;max-width:100%;min-width:100%;justify-content:center}.dropdownContainer[_ngcontent-%COMP%]   .dropdownLabel[_ngcontent-%COMP%]{font-size:.75rem;color:#6c757d;margin-right:4px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.dropdown[_ngcontent-%COMP%]{display:flex;justify-content:space-between;width:100%}.dropDownInputField[_ngcontent-%COMP%]     .mat-mdc-text-field-wrapper.mdc-text-field--outlined .mat-mdc-form-field-infix{padding-top:0!important}.matOptions[_ngcontent-%COMP%]{height:2rem}.matOptions[_ngcontent-%COMP%]     .mdc-list-item__primary-text{width:100%;display:flex;justify-content:center}  .mdc-text-field--outlined{--mdc-outlined-text-field-focus-outline-color: var( --textbox-border-active-color );--mdc-outlined-text-field-outline-color: var(--textbox-border-color);--mdc-outlined-text-field-hover-outline-color: var( --textbox-border-hover-color );--mdc-outlined-text-field-disabled-outline-color: var( --textbox-border-disabled-color )}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.buttonLoader[_ngcontent-%COMP%]{margin:0 auto;width:30px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/7px 7px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 6px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}.input-span[_ngcontent-%COMP%]::placeholder{color:#adb5bd}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}",
            ],
          }));
        }
        return a;
      })();
      var Z = h(2915),
        U = h(796),
        $ = h(5013);
      function G(a, T) {
        if (
          (1 & a &&
            (t.TgZ(0, "div", 7),
            t._UZ(1, "app-breadcrumb")(2, "app-ui-builder", 8),
            t.qZA()),
          2 & a)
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
      function Q(a, T) {
        if (
          (1 & a &&
            (t.TgZ(0, "div", 9), t._UZ(1, "app-ui-builder", 10), t.qZA()),
          2 & a)
        ) {
          const e = t.oxw(2);
          t.xp6(1),
            t.Q6J("bgColor", "#FFFFFF")(
              "gridsterPolicy",
              e.gridsterPolicy.body,
            )("tableData", e.tableData)("gridKey", "body")(
              "viewMap",
              e.viewMap,
            )("viewMapId", e.viewMapId + "body")("totalColumns", 12)(
              "sfgData",
              e.sfgData,
            );
        }
      }
      const Y = function (a) {
        return { "height-unset": a };
      };
      function z(a, T) {
        if (
          (1 & a &&
            (t.TgZ(0, "div", 4),
            t.YNc(1, G, 3, 7, "div", 5),
            t.YNc(2, Q, 2, 8, "div", 6),
            t.qZA()),
          2 & a)
        ) {
          const e = t.oxw();
          t.Q6J("ngClass", t.VKq(3, Y, e.tableLoading)),
            t.xp6(1),
            t.Q6J("ngIf", !e.isMagicModeEnabled),
            t.xp6(1),
            t.Q6J("ngIf", !e.tableLoading);
        }
      }
      function q(a, T) {
        1 & a && (t.TgZ(0, "div", 11), t._UZ(1, "mat-icon", 12), t.qZA()),
          2 & a && (t.xp6(1), t.Q6J("svgIcon", "buttonLoader"));
      }
      function H(a, T) {
        1 & a && t._UZ(0, "div", 13);
      }
      function W(a, T) {
        1 & a && t._UZ(0, "mat-icon", 14),
          2 & a && t.Q6J("svgIcon", "listViewFail");
      }
      const X = [
        {
          path: "",
          component: (() => {
            class a {
              constructor(e, r, s, l, g, v) {
                (this.commonService = e),
                  (this.backendService = r),
                  (this.snackBar = s),
                  (this.activatedRoute = l),
                  (this.route = g),
                  (this.dialog = v),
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
                  (this.viewMapId = ""),
                  (this.limit = ""),
                  (this.fields = []),
                  (this.fieldViews = []),
                  (this.filterObj = { search: "", query: "", groupBy: "" }),
                  (this.groupByApplied = !1),
                  (this.grpArr = []),
                  (this.currGrp = ""),
                  (this.isFilterApply = !1),
                  (this.dataSource = new k.by([])),
                  (this.columnWidth = 100),
                  (this.groupId = 1),
                  (this.element = this.gridsterPolicy.body.childs),
                  (this.applyAffecteeSubscription = this.commonService
                    .getApplyAffectee()
                    .subscribe((y) => {
                      y &&
                        y.field &&
                        !this.isMagicModeEnabled &&
                        (0, w.E0)(y, this.gridsterPolicy);
                    }));
              }
              ngOnInit() {
                (this.isMagicModeEnabled =
                  !!this.route.url.includes("magic=true")),
                  this.commonService.setFilter({
                    filterAndGroupBy: [],
                    completeQuery: "",
                    saved_section: "",
                    searchText: "",
                    query: "",
                    groupBy: "",
                  }),
                  this.commonService.setDeleteTableItems([]),
                  (this.activatedRouteSubscription =
                    this.activatedRoute.queryParams.subscribe((e) => {
                      null != e.collection &&
                        ((this.collection = e.collection),
                        (this.tabId = e.tabId),
                        this.commonService.setNavigationKey(this.tabId)),
                        null != e.collectionId &&
                          (this.collectionId = e.collectionId),
                        null == e.tabId &&
                          this.route.navigateByUrl("noPageFound"),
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
                        (this.isListViewLoading = !0),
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
                  (this.magicModeToggleSubscription = this.commonService
                    .getMagicModeToggle()
                    .subscribe((e) => {
                      "boolean" == typeof e.isMagicEnabled &&
                        (this.isMagicModeEnabled = e.isMagicEnabled),
                        "group" === this.sfgData.sfg_type &&
                          ((this.sfgData.sfg_type = "list"), this.getViewMap());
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
                      const r = this.commonService.getSelectedGroupBy();
                      null != r &&
                        this.commonService.setPreviousSelectedGroupBy(r),
                        (this.gridsterPolicy.body = structuredClone(
                          this.gridsterPolicy.body,
                        )),
                        (this.filterObj = e.groupby);
                      const s = e.groupby.groupBy.split(" ");
                      0 != s.length && (this.currGrp = s[0]),
                        (this.grpArr = s.slice(1)),
                        (this.resourcePerPage = e.paginator.itemPerPage),
                        (this.activePage = e.paginator.pageNumber),
                        this.commonService.setSelectedGroupBy(e),
                        (this.tableLoading = !0),
                        this.groupByClicked(e);
                    })),
                  this.getViewMap();
              }
              ngOnChanges(e) {}
              ngOnDestroy() {
                console.log("$list view Destroyed"),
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
                    this.getCompleteViewMapSubscription.unsubscribe();
              }
              getViewMap() {
                console.log("....getViewMap called");
                const e = this.commonService.getUserCredentials();
                this.backendService
                  .getViewMap({
                    orgs_id: e.orgId,
                    users_id: e.userId,
                    roles_id: e.roleId,
                    tabId: this.tabId,
                    source: this.collectionId,
                    viewType: 1,
                  })
                  .subscribe(
                    (s) => {
                      console.log("!! response from read"),
                        (this.viewMap = s.result.viewmaps[0].view),
                        (this.viewMapId = s.result.viewmaps[0]._id),
                        (this.sourceCollection = s.result.viewmaps[0].source),
                        (this.limitFromViewMap =
                          s.result.viewmaps[0].lmt || 10),
                        (this.resourcePerPage = this.limitFromViewMap);
                      let l = s.result.viewmaps[0].srt;
                      (this.sortInViewMap = l),
                        this.commonService.setItemsPerPage(
                          this.limitFromViewMap,
                        ),
                        this.commonService.setCompleteViewMap(
                          s.result.viewmaps[0],
                        ),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId,
                        );
                      const [v, y, c, b, u] = (0, w.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let m = v,
                        O = y || [];
                      (this.tableKeys = c || []),
                        (this.fieldViewIds = y || []),
                        this.commonService.setFieldViewsId(y),
                        this.commonService.setFieldProjection(m),
                        this.commonService.setTableKeys(this.tableKeys),
                        (this.fieldProjection = m);
                      let _ = "",
                        R = "",
                        J = "";
                      if (void 0 !== c && c.length > 0) {
                        let K = c.find((re) => 0 == re.elementType);
                        (R = `${K.key} skip ${(this.activePage - 1) * this.limitFromViewMap}`),
                          (_ =
                            null != this.limitFromViewMap
                              ? `${K.key} limit ${this.limitFromViewMap}`
                              : ""),
                          (J = null != l ? l : "");
                      }
                      this.commonService.setLimitAndSort(
                        this.limitFromViewMap,
                        l,
                      ),
                        this.getViewData([], m, O, R, _, J);
                    },
                    (s) => {
                      console.log("!! error from read"),
                        (this.isListViewLoading = !1),
                        (this.viewApiSuccess = !1);
                    },
                  );
              }
              getViewData(e, r, s, l, g, v) {
                let y = structuredClone(r),
                  c = (0, w.ZN)(y, e, this.tableKeys, "", l, g, v);
                const b = this.commonService.getUserCredentials();
                if (
                  (null != this.filterObj.search &&
                    this.filterObj.search.length > 0 &&
                    this.tableKeys.forEach((n) => {
                      c[n.key].search = this.filterObj.search;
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
                        c[n.key].groupBy =
                          n.key + " groupBy '" + this.currGrp + "'";
                      }))
                    : ((this.grpArr = []),
                      this.commonService.setGroupByArr(this.grpArr)),
                  this.tableKeys.forEach((n) => {
                    c[n.key] &&
                      c[n.key].query.length <= 0 &&
                      delete c[n.key].query;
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
                    c[n] &&
                      (c[n].query &&
                        c[n].search &&
                        c[n].groupBy &&
                        (c.paginator.groupBy = c[n].groupBy),
                      this.selectedNavbarField?.expr?.user &&
                        (c[n].query && c[n].query.length > 0
                          ? (c[n].query += this.selectedNavbarField?.expr?.user)
                          : ((0, w.p)(c[n].query) || 0 == c[n].query.length) &&
                            (c[n].query =
                              this.selectedNavbarField?.expr?.user)));
                }
                const u = {
                  orgs_id: b.orgId,
                  users_id: b.userId,
                  roles_id: b.roleId,
                  fields: c,
                  fieldViews: s,
                  collection: this.collection,
                  showHidden: this.showHiddenElement,
                };
                this.commonService.setDeleteTableItems([]),
                  this.commonService.setTableDataLoader(!0),
                  this.backendService.readv4(u).subscribe(
                    (n) => {
                      if (
                        (console.log("!! response from read"),
                        this.isPageChange || this.isGroupPage)
                      )
                        for (let m in this.gridsterPolicy.header)
                          null != this.gridsterPolicy.header[m][1240] &&
                            24 ==
                              this.gridsterPolicy.header[m][1240]
                                .valRepresentation &&
                            (this.isGroupPage
                              ? (this.groupResourceCount =
                                  n.result.data[
                                    this.gridsterPolicy.header[m].key
                                  ])
                              : ((this.gridsterPolicy.header[
                                  m
                                ][1240].itemCount = this.resourceCount),
                                (this.gridsterPolicy.header[
                                  m
                                ][1240].itemPerPage = this.resourcePerPage),
                                (this.gridsterPolicy.header[
                                  m
                                ][1240].pageNumber = this.activePage),
                                (this.gridsterPolicy.header[m] = {
                                  ...this.gridsterPolicy.header[m],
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
                      (this.gridsterPolicy.body =
                        this.gridsterPolicy.body &&
                        0 != Object.keys(this.gridsterPolicy.body).length &&
                        "group" === this.sfgData.sfg_type &&
                        !this.isFilterApply &&
                        Array.isArray(n.result.data.listTable) &&
                        n.result.data.listTable.length > 0
                          ? this.gridsterPolicy.body
                          : structuredClone(this.viewMap.body)),
                        "list" === this.sfgData.sfg_type &&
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
                        this.tableKeys.forEach((m) => {
                          this.groupByElements = n.result?.data
                            ? n.result?.data[m.key]
                            : [];
                        }),
                        Object.keys(this.gridsterPolicy.body).forEach((m) => {
                          if (this.gridsterPolicy.body[m].groupChild) {
                            const O = (0, w.a$)(
                              this.gridsterPolicy.body[m].fValue,
                              this.commonService,
                              this.gridsterPolicy.body[m].groupChild,
                              this.sfgData.sfg_type,
                              this.filterObj,
                              this.activeGroupbyPage,
                              this.groupResourceCount,
                            );
                            this.gridsterPolicy.body[m].fValue = O;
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
                        (this.tableLoading = !1),
                        (this.isListViewLoading = !1),
                        (this.isGroupPage = !1),
                        (this.activeGroupbyPage = 1);
                    },
                    (n) => {
                      (this.tableLoading = !1),
                        this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1);
                      let m = {};
                      (m[this.tableKeys[0].key] = null),
                        (0, w.BD)(
                          this.gridsterPolicy.body,
                          this.fields,
                          this.fieldViews,
                          m,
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
                    case "inviteModal":
                      this.inviteModal(e);
                      break;
                    case "remove":
                    case "archive":
                      this.actionClicked(e);
                      break;
                    case "getData":
                      this.getData(e);
                  }
              }
              createSfgData(e) {
                for (let r in e);
              }
              onPanelOpened(e) {
                this.groupByClicked(e);
              }
              onPanelClosed(e) {}
              groupByClicked(e = "") {
                let r = structuredClone(this.filterObj);
                if (void 0 !== this.currGrp) {
                  let s = r.query;
                  (s = s
                    ? "Others" == e.value
                      ? `(${s}) and ${this.currGrp} exists false`
                      : `(${s}) and ${this.currGrp} eq ${"string" == typeof e.value ? "'" + e.value + "'" : e.value}`
                    : "Others" == e.value
                      ? `${this.currGrp} exists false`
                      : `${this.currGrp} eq ${"string" == typeof e.value ? "'" + e.value + "'" : e.value}`),
                    (r = { ...r, query: s }),
                    this.grpArr && this.grpArr.length > 0
                      ? (r = { ...r, groupBy: this.grpArr.join(" ") })
                      : ((r = { ...r, groupBy: "" }),
                        (this.filterObj.groupBy = ""));
                }
                this.applyFilter(r);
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
              inviteModal(e) {
                this.isMagicModeEnabled ||
                  ((e.collection = this.collection),
                  this.dialog.open(M, {
                    height: "265px",
                    width: "250px",
                    data: e,
                  }));
              }
              actionClicked(e) {
                this.isMagicModeEnabled ||
                  this.dialog
                    .open(Z.d, { height: "10rem", width: "25rem", data: e })
                    .afterClosed()
                    .subscribe((s) => {
                      let l = this.commonService.getDeleteTableItems();
                      if (s && 0 != l.length) {
                        console.log("table items", l);
                        const g = this.commonService.getUserCredentials();
                        if ("removeAction" === s.element.key)
                          this.backendService
                            .delete({
                              orgs_id: g.orgId,
                              users_id: g.userId,
                              roles_id: g.roleId,
                              collection: this.collection,
                              resourceIds: l,
                            })
                            .subscribe(
                              (y) => {
                                let c = 0,
                                  b = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                y.data.forEach((u) => {
                                  F.UP.includes(u.status) || c++;
                                }),
                                  c > 0
                                    ? c === l.length
                                      ? ((b.data.isError = !0),
                                        (b.data.title =
                                          "Failed to delete records"))
                                      : ((b.data.isSuccess = !0),
                                        (b.data.title = `${l.length - c} out of the ${l.length} records deleted successfully`),
                                        this.applyFilter(this.filterObject))
                                    : ((b.data.isSuccess = !0),
                                      (b.data.title = `Record${c > 1 ? "s" : ""} deleted successfully`),
                                      this.applyFilter(this.filterObject)),
                                  this.snackBar.openFromComponent(S.B, b);
                              },
                              (y) => {
                                console.log("Error while deleting");
                                let c = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(S.B, {
                                  ...c,
                                  data: {
                                    ...c.data,
                                    isError: !0,
                                    title: y.error.message,
                                  },
                                });
                              },
                            );
                        else if ("archiveAction" === s.element.key) {
                          const v = this.commonService.getDbConfig(),
                            y = l.map((b) => ({ state: 4, _id: b })),
                            c = {
                              orgs_id: g.orgId,
                              action: 1,
                              users_id: g.userId,
                              roles_id: g.roleId,
                              data: y,
                              collection: this.collection,
                            };
                          v &&
                            v.collectionType &&
                            null != v.collectionType &&
                            (1 == v.collectionType
                              ? ((c.typeId = "00000001"),
                                (c.viewMapId = this.viewMapId.substring(0, 8)))
                              : 0 == v.collectionType &&
                                (c.viewMapId = this.viewMapId.substring(0, 8))),
                            this.backendService.updateAPI(c).subscribe(
                              (b) => {
                                let u = 0,
                                  n = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                b.data.forEach((m) => {
                                  F.UP.includes(m) || u++;
                                }),
                                  u > 0
                                    ? ((n.data.isError = !0),
                                      u === l.length
                                        ? (n.data.title =
                                            "Failed to update records")
                                        : ((n.data.title = `${l.length - u} out of the ${l.length} records updated successfully`),
                                          this.applyFilter(this.filterObject)))
                                    : ((n.data.isSuccess = !0),
                                      (n.data.title = `Record${u > 1 ? "s" : ""} updated successfully`),
                                      this.applyFilter(this.filterObject)),
                                  this.snackBar.openFromComponent(S.B, n);
                              },
                              (b) => {
                                console.log("Error while updating");
                                let u = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(S.B, {
                                  ...u,
                                  data: {
                                    ...u.data,
                                    isError: !0,
                                    title: b.error.message,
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
                const [r, s, l, g, v] = (0, w.BT)(
                  this.viewMap,
                  {},
                  [],
                  [],
                  [],
                  {},
                );
                let y = [],
                  c = r,
                  b = s || [];
                (this.tableKeys = l || []),
                  (this.fieldViewIds = s || []),
                  this.commonService.setFieldViewsId(s),
                  this.commonService.setFieldProjection(c),
                  (this.fieldProjection = c);
                let u = "",
                  n = "",
                  m = "",
                  O = l.find((_) => 0 == _.elementType);
                (n = `${O.key} limit ${this.resourcePerPage}`),
                  (u = `${O.key} skip ${this.isGroupPage ? (this.activeGroupbyPage > 0 ? this.activeGroupbyPage - 1 : this.activeGroupbyPage) * this.resourcePerPage : (this.activePage > 0 ? this.activePage - 1 : this.activePage) * this.resourcePerPage}`),
                  null != this.sortInViewMap && (m = this.sortInViewMap),
                  void 0 !== l &&
                    l.length > 0 &&
                    (null != e.query && e.query?.length > 0
                      ? ((y = e.query), (this.filterObj.query = e.query))
                      : (this.filterObj.query = ""),
                    (this.filterObj.groupBy =
                      null != e.groupBy && e.groupBy?.length > 0
                        ? e.groupBy
                        : ""),
                    null != e.parameters && e.parameters
                      ? ((this.filterObj.search = ""),
                        e.parameters.forEach((_) => {
                          "value" == _.type
                            ? (this.filterObj.search += `${_.key} regex '${_.editableValue}' `)
                            : "operator" == _.type &&
                              (this.filterObj.search += `${_.key} `);
                        }))
                      : null != e.searchText &&
                        e.searchText.length > 0 &&
                        (this.filterObj.search = `name regex '${e.searchText}'`)),
                  this.getViewData(y, c, b, u, n, m);
              }
              static #e = (this.ɵfac = function (r) {
                return new (r || a)(
                  t.Y36(V.v),
                  t.Y36(A.v),
                  t.Y36(L.ux),
                  t.Y36(i.gz),
                  t.Y36(i.F0),
                  t.Y36(D.uw),
                );
              });
              static #t = (this.ɵcmp = t.Xpm({
                type: a,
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
                  ["class", "bodyListView", 4, "ngIf"],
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
                  [1, "bodyListView"],
                  [
                    3,
                    "bgColor",
                    "gridsterPolicy",
                    "tableData",
                    "gridKey",
                    "viewMap",
                    "viewMapId",
                    "totalColumns",
                    "sfgData",
                  ],
                  [1, "loaderContainer"],
                  [1, "iconStyle", "buttonLoader", 3, "svgIcon"],
                  [1, "overlayLoader"],
                  [1, "listViewFail", 3, "svgIcon"],
                ],
                template: function (r, s) {
                  1 & r &&
                    (t.YNc(0, z, 3, 5, "div", 0),
                    t.YNc(1, q, 2, 1, "div", 1),
                    t.YNc(2, H, 1, 0, "div", 2),
                    t.YNc(3, W, 1, 1, "mat-icon", 3)),
                    2 & r &&
                      (t.Q6J("ngIf", !s.isListViewLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", s.tableLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", s.isListViewLoading && !s.tableLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", !s.isListViewLoading && !s.viewApiSuccess));
                },
                dependencies: [B.mk, B.O5, U.q, $.L, f.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:129.5px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.listViewFail[_ngcontent-%COMP%]{height:100%;width:100%;top:25%;left:30%;position:relative;height:40%;width:40%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;width:2rem;height:2rem}.loaderContainer[_ngcontent-%COMP%]{display:flex;height:90%;justify-content:center;align-items:center}.height-unset[_ngcontent-%COMP%]{height:unset!important}',
                ],
              }));
            }
            return a;
          })(),
        },
      ];
      let ee = (() => {
        class a {
          static #e = (this.ɵfac = function (r) {
            return new (r || a)();
          });
          static #t = (this.ɵmod = t.oAB({ type: a }));
          static #i = (this.ɵinj = t.cJS({
            imports: [i.Bz.forChild(X), i.Bz],
          }));
        }
        return a;
      })();
      var te = h(5253),
        ie = h(8228);
      let se = (() => {
        class a {
          static #e = (this.ɵfac = function (r) {
            return new (r || a)();
          });
          static #t = (this.ɵmod = t.oAB({ type: a }));
          static #i = (this.ɵinj = t.cJS({
            imports: [B.ez, ee, te.h, ie.MainModule, f.Ps],
          }));
        }
        return a;
      })();
    },
    5013: (N, E, h) => {
      h.d(E, { L: () => L });
      var B = h(8612),
        i = h(5879),
        w = h(4658),
        S = h(1896),
        k = h(6814),
        j = h(617),
        F = h(6311);
      function x(f, I) {
        if ((1 & f && i._UZ(0, "mat-icon", 9), 2 & f)) {
          const o = i.oxw(),
            d = o.$implicit,
            p = o.index,
            C = i.oxw();
          i.Q6J("svgIcon", C.getIcon(d, p));
        }
      }
      function t(f, I) {
        if ((1 & f && i._UZ(0, "mat-icon", 10), 2 & f)) {
          const o = i.oxw().index,
            d = i.oxw();
          i.Q6J(
            "ngClass",
            o === d.visibleCrumbs.length - 2 ? "frontArrowActive" : "",
          );
        }
      }
      function V(f, I) {
        if (1 & f) {
          const o = i.EpF();
          i.TgZ(0, "div", 11),
            i.NdJ("click", function () {
              const p = i.CHM(o),
                C = p.$implicit,
                P = p.index,
                M = i.oxw(2);
              return i.KtG(M.onClick(C, P, "hidden"));
            }),
            i._UZ(1, "mat-icon", 9),
            i.TgZ(2, "a", 12),
            i._uU(3),
            i.ALo(4, "slice"),
            i.qZA()();
        }
        if (2 & f) {
          const o = I.$implicit,
            d = i.oxw(2);
          i.xp6(1),
            i.Q6J("svgIcon", d.getIcon(o, 0)),
            i.xp6(2),
            i.Oqu(
              o.name && o.name.length > 25
                ? i.Dn7(4, 2, o.name, 0, 22) + "..."
                : o.name,
            );
        }
      }
      function A(f, I) {
        if (1 & f) {
          const o = i.EpF();
          i.TgZ(0, "span", 2)(1, "span", 2),
            i.YNc(2, x, 1, 1, "mat-icon", 3),
            i.TgZ(3, "a", 4),
            i.NdJ("click", function () {
              const p = i.CHM(o),
                C = p.$implicit,
                P = p.index,
                M = i.oxw();
              return i.KtG(M.onClick(C, P, "visible"));
            }),
            i._uU(4),
            i.ALo(5, "slice"),
            i.qZA(),
            i.YNc(6, t, 1, 1, "mat-icon", 5),
            i.TgZ(7, "mat-menu", 6, 7),
            i.YNc(9, V, 5, 6, "div", 8),
            i.qZA()()();
        }
        if (2 & f) {
          const o = I.$implicit,
            d = I.index,
            p = i.MAs(8),
            C = i.oxw();
          i.xp6(2),
            i.Q6J("ngIf", "..." != o.name && "" != o.url),
            i.xp6(1),
            i.Q6J(
              "ngClass",
              d === C.visibleCrumbs.length - 1
                ? "leadingCrumb"
                : "" != o.url
                  ? "trailingCrumb"
                  : "accordionCrumb",
            )("matMenuTriggerFor", "..." == o.name ? p : null),
            i.xp6(1),
            i.Oqu(
              o.name && o.name.length > 25
                ? i.Dn7(5, 6, o.name, 0, 22) + "..."
                : o.name,
            ),
            i.xp6(2),
            i.Q6J("ngIf", d != C.visibleCrumbs.length - 1),
            i.xp6(3),
            i.Q6J("ngForOf", C.hiddenCrumbs);
        }
      }
      const D = function (f) {
        return { "margin-inline": f };
      };
      let L = (() => {
        class f {
          constructor(o, d) {
            (this.commonService = o),
              (this.router = d),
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
              const o = localStorage.getItem("lastBreadcrumb");
              if (this.poppedItems && 0 == this.poppedItems.length) {
                const d = localStorage.getItem("poppedItem");
                if (null != d) {
                  let p = JSON.parse(d);
                  this.poppedItems = p;
                }
              }
              if (null != o) {
                let d = JSON.parse(o);
                (this.breadcrumb = d),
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
                .subscribe((o) => {
                  (this.breadcrumb = this.commonService.breadcrumb),
                    (this.visibleCrumbs = this.commonService.visibleCrumb),
                    (this.hiddenCrumbs = this.commonService.hiddenCrumb),
                    (this.poppedItems = this.commonService.poppedItem),
                    (this.lastCrumb =
                      this.breadcrumb[this.breadcrumb.length - 1]);
                })),
              (this.breadCrumbMarginSubscription = this.commonService
                .getBreadCrumbMarginListener()
                .subscribe((o) => {
                  setTimeout(() => {
                    this.margin = o;
                  }, 200);
                })),
              this.compareUrlAndObject(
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
                this.compareUrlAndObject(
                  this.currentUrl,
                  this.poppedItems[this.poppedItems.length - 1],
                ))
            ) {
              let o = this.poppedItems[this.poppedItems.length - 1];
              (this.poppedItems = this.poppedItems.slice(
                0,
                this.poppedItems.length - 1,
              )),
                this.breadcrumb.push(o),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems,
                );
            }
          }
          ngOnChanges(o) {}
          getIcon(o, d) {
            let p = "";
            return (
              "list" == o.url && (p = "listBreadcrumb"),
              "list" == o.url &&
                d === this.visibleCrumbs.length - 1 &&
                (p = "listBreadcrumbBlue"),
              "detail" == o.url && (p = "detailBreadcrumb"),
              "detail" == o.url &&
                d === this.visibleCrumbs.length - 1 &&
                (p = "detailBreadcrumbBlue"),
              "graphical" == o.url && (p = "canvasBreadcrumb"),
              "graphical" == o.url &&
                d === this.visibleCrumbs.length - 1 &&
                (p = "canvasBreadcrumbBlue"),
              p
            );
          }
          onClick(o, d, p) {
            if (
              "..." != o.name &&
              (this.lastCrumb.url != o.url ||
                !(0, B.JB)(this.lastCrumb.params, o.params))
            ) {
              const C = o.url,
                P = this.commonService.getMagicMode();
              let M = o.params;
              P && (M = { ...M, magic: !0 }),
                this.router
                  .navigateByUrl("/loader", { skipLocationChange: !0 })
                  .then(() => {
                    this.router.navigate([C], { queryParams: M });
                  }),
                "visible" == p
                  ? (this.breadcrumb = this.breadcrumb.slice(
                      0,
                      this.hiddenCrumbs.length + d + 1,
                    ))
                  : "hidden" == p &&
                    (this.breadcrumb = this.breadcrumb.slice(0, d + 2)),
                this.commonService.setBreadcrumb(this.breadcrumb);
            }
          }
          compareUrlAndObject(o, d) {
            if (null != d) {
              const p = this.extractParams(o);
              return (
                p.url === d.url &&
                p.key === d.params.key &&
                p.resourceId === d.params.resourceId &&
                p.collection === d.params.collection
              );
            }
            return !1;
          }
          extractParams(o) {
            const d = o.split("?"),
              p = d[0].slice(1),
              C = d[1] ? d[1].split("&") : [],
              P = {};
            return (
              C.forEach((M) => {
                const [Z, U] = M.split("=");
                Z && (P[Z] = decodeURIComponent(U || ""));
              }),
              {
                url: p,
                resourceId: P.resourceId,
                key: P.key || "",
                collection: P.collection || "",
              }
            );
          }
          static #e = (this.ɵfac = function (d) {
            return new (d || f)(i.Y36(w.v), i.Y36(S.F0));
          });
          static #t = (this.ɵcmp = i.Xpm({
            type: f,
            selectors: [["app-breadcrumb"]],
            features: [i.TTD],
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
            template: function (d, p) {
              1 & d &&
                (i.TgZ(0, "div", 0), i.YNc(1, A, 10, 10, "span", 1), i.qZA()),
                2 & d &&
                  (i.Q6J("ngStyle", i.VKq(2, D, p.margin + "px")),
                  i.xp6(1),
                  i.Q6J("ngForOf", p.visibleCrumbs));
            },
            dependencies: [k.mk, k.sg, k.O5, k.PC, j.Hw, F.VK, F.p6, k.OU],
            styles: [
              ".breadcrumb{display:flex;background-color:#fff;padding-left:24px}.breadcrumbIcon{width:14px;padding-bottom:1px;padding-right:4px}.crumbText{display:flex;align-items:center;height:2rem}.leadingCrumb{color:var(--primary-color);font-weight:500;font-size:.75rem;line-height:.975rem;cursor:default}.trailingCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem}.accordionCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem;cursor:default}.leadingCrumbicon{fill:var(--primary-color)}.trailingCrumbicon{fill:var(--text-body-5-color)}.trailingCrumb:hover{text-decoration:underline;cursor:pointer}.frontArrowActive{stroke:var(--primary-color)!important}.frontArrow{stroke:#adb5bd;height:12px;padding-bottom:12px}.hiddenCrumbs{display:block;color:var(--text-body-6-color);font-weight:400;font-size:.75rem;line-height:.975rem}.matMenu{max-height:14rem!important;width:15rem;overflow:scroll;border-radius:.25rem;box-shadow:0 0 4px #00000040}.menuItem{height:2rem;padding-left:.5rem;display:flex;align-items:center}.menuItem:hover{background-color:var(--table-row-hover);cursor:pointer}.menuItem:active{background-color:var(--table-row-active)}::-webkit-scrollbar{width:4px;flex-shrink:0}::-webkit-scrollbar-track{background:white;width:.5rem;border-radius:8px}::-webkit-scrollbar-thumb{border-right:4px white transparent;background-clip:padding-box;background:var(--text-body-5-color);border-radius:12px}\n",
            ],
            encapsulation: 2,
          }));
        }
        return f;
      })();
    },
  },
]);
=======
"use strict";(self.webpackChunkfrontend=self.webpackChunkfrontend||[]).push([[498],{7498:(N,E,h)=>{h.r(E),h.d(E,{ListViewModule:()=>se});var B=h(6814),i=h(1896),w=h(8612),S=h(5500),k=h(5313),j=h(4370),F=h(6970),x=h(268),t=h(5879),V=h(4658),A=h(7462),D=h(7700),L=h(2939),f=h(617),I=h(6223),o=h(9206),d=h(2434),p=h(4214);function C(a,T){if(1&a){const e=t.EpF();t.TgZ(0,"app-chips",12),t.NdJ("chipRemoved",function(s){t.CHM(e);const l=t.oxw();return t.KtG(l.handleChipRemoved(s))}),t.qZA()}if(2&a){const e=t.oxw();t.Q6J("chips",e.chips)("element",e.element)}}const P=function(a){return{error:a}};let M=(()=>{class a{constructor(e,r,s,l,g){this.router=e,this.commonService=r,this.backendService=s,this.dialogRef=l,this.snackbar=g,this.chips=[],this.inputValue="",this.emailValid=!0,this.selectedRole="",this.VAL_REPRESENTATION=F.nR,this.magicModeEnabled=!1,this.element={1240:{valRepresentation:37,layout:{x:0,y:0,rows:3,cols:3},theme:{width:"100%"}},visibility:3,canEdit:!0,fValue:"",fIcon:"removeUC",relation:{source:"roles",projectionKey:"name",queryKey:"_id"},fType:7,placeHolder:"Select a role",valueOptions:[]},this.inviteBtn={name:"Invite",key:"invite",theme:{stroke:"transparent !important",color:"#326EE9","--button-hover-color":"#F8F9FA","--button-click-color":"#E9ECEF","--button-disabled-color":"#000000","font-family":"poppins","font-weight":"400"},canEdit:!0,valRepresentation:2}}ngOnInit(){this.magicModeEnabled=!!this.router.url.includes("magic"),setTimeout(()=>{document.getElementById(".input-span")?.focus()},0)}callAPI(){if(6==this.element.fType||3==this.element.fType||8==this.element.fType||7==this.element.fType){const e=this.commonService.getUserCredentials(),r={orgs_id:e.orgId,users_id:e.userId,roles_id:e.roleId,fields:{},collection:"roles",showHidden:!1};r.fields.listTable={},r.fields.listTable._id=1,r.fields.listTable.name=1,this.backendService.readv4(r).subscribe(s=>{s.result.data.listTable=s.result.data.listTable.map(l=>l._id&&l.name?{key:l._id,name:l.name}:l),this.element.valueOptions=s.result.data.listTable})}}callDropDownCta(e){}convertToChip(e){const r=e;if("Enter"===r.key){r.preventDefault();const s=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,g=r.target.value.trim();if(s.test(g)){this.chips.push(g),this.inputValue="",this.emailValid=!0;const v=document.querySelector(".textArea");v&&(v.scrollTop=v.scrollHeight)}else this.emailValid=!1}}removeChip(e){this.chips=this.chips.filter(r=>r!==e)}handleChipAdded(e){this.chips.push(e)}handleChipRemoved(e){this.chips=this.chips.filter(r=>r!==e)}inviteClicked(){this.selectedRole=this.element.fValue;const e=this.commonService.getUserCredentials(),r={orgs_id:e.orgId,users_id:e.userId,roles_id:e.roleId,email:e.emailId,type:"invitation",invites:this.chips.map(s=>({email:s,orgs_id:e.orgId,roles_id:this.selectedRole}))};this.backendService.sendLink(r).subscribe(s=>{for(let l in s.body.data){const g=s.body.data.map(u=>u.status),v=g.every(u=>u===x.wO||u===x.oo),y=g.every(u=>u===x.y3||u===x.WY||u===x.xe||u===x.Hi||u===x.be),c=g.filter(u=>u!==x.wO&&u!==x.oo).length,b=s.body.data.length;return v?(this.snackbar.openFromComponent(S.B,{duration:5e3,horizontalPosition:"start",verticalPosition:"bottom",data:{isSuccess:!0,message:"E-Mails Sent Successfully",title:"Success!"}}),void this.close()):y?void this.snackbar.openFromComponent(S.B,{duration:5e3,horizontalPosition:"start",verticalPosition:"bottom",data:{isError:!0,message:"Failed to send emails",title:"Error!"}}):(this.snackbar.openFromComponent(S.B,{duration:5e5,horizontalPosition:"start",verticalPosition:"bottom",data:{isSuccess:!0,title:"Success",message:`${b-c} out of the ${b} emails were sent successfully`}}),void this.close())}})}close(){this.dialogRef.close()}static#e=this.\u0275fac=function(r){return new(r||a)(t.Y36(i.F0),t.Y36(V.v),t.Y36(A.v),t.Y36(D.so),t.Y36(L.ux))};static#t=this.\u0275cmp=t.Xpm({type:a,selectors:[["app-invite-modal"]],decls:13,vars:9,consts:[[1,"wholeModal"],[1,"inviteModalHeader"],[1,"headerLabel"],["svgIcon","removeUC",1,"headerCross",3,"click"],[1,"inviteModalBody"],[1,"textArea"],[3,"chips","element","chipRemoved",4,"ngIf"],[1,"input-span",3,"ngModel","placeholder","ngClass","ngModelChange","keydown.enter"],[1,"dropdownContainer"],[1,"dropdownElement",3,"element","magicModeEnabled"],[1,"inviteModalFooter"],[1,"inviteButton",3,"element","submitEmitter"],[3,"chips","element","chipRemoved"]],template:function(r,s){1&r&&(t.TgZ(0,"div",0)(1,"div",1)(2,"label",2),t._uU(3,"Invite Users "),t.qZA(),t.TgZ(4,"mat-icon",3),t.NdJ("click",function(){return s.close()}),t.qZA()(),t.TgZ(5,"div",4)(6,"div",5),t.YNc(7,C,1,2,"app-chips",6),t.TgZ(8,"textarea",7),t.NdJ("ngModelChange",function(g){return s.inputValue=g})("keydown.enter",function(g){return s.convertToChip(g)}),t.qZA()(),t.TgZ(9,"div",8),t._UZ(10,"app-dropdown",9),t.qZA()(),t.TgZ(11,"div",10)(12,"app-button",11),t.NdJ("submitEmitter",function(){return s.inviteClicked()}),t.qZA()()()),2&r&&(t.xp6(7),t.Q6J("ngIf",s.chips.length>0),t.xp6(1),t.Q6J("ngModel",s.inputValue)("placeholder",s.chips.length>0?"":"Type Email and Press Enter")("ngClass",t.VKq(7,P,!s.emailValid)),t.xp6(2),t.Q6J("element",s.element)("magicModeEnabled",s.magicModeEnabled),t.xp6(2),t.Q6J("element",s.inviteBtn))},dependencies:[B.mk,B.O5,f.Hw,I.Fj,I.JJ,I.On,o.r,d.k,p.J],styles:[".inviteModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040}.wholeModal[_ngcontent-%COMP%]{height:264px;width:250px;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529}.inviteModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:end;align-items:center;box-shadow:0 0 4px #00000040}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.textArea[_ngcontent-%COMP%]{width:200px;height:72px;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:flex-start;border:1px solid #adb5bd;border-radius:4px;padding:5px;overflow:auto;position:relative}.textArea[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb{margin-right:14px}.textArea[_ngcontent-%COMP%]:has(.input-span:focus){border:2px solid #326ee9}.chip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;padding:2px 5px;background-color:#fff;border:1px solid #adb5bd;border-radius:25px;margin:2px;height:24px;font-size:12px;padding-inline-start:8px}.input-span.error[_ngcontent-%COMP%]{border:1px solid red;height:26px;overflow:hidden;border-radius:16px;line-height:12px;margin-top:1px}.dropdownElement[_ngcontent-%COMP%]{width:100%}.input-span[_ngcontent-%COMP%]{outline:none;resize:none;font-size:.75rem;flex-grow:1;min-width:10px;border:none;padding:5px;box-sizing:border-box;width:auto;color:#6c757d;height:100%}.input-span[_ngcontent-%COMP%]:hover{background-color:#f8f9fa}.button[_ngcontent-%COMP%]{width:200px;height:24.45px;gap:24px;opacity:0px}.inviteModalBody[_ngcontent-%COMP%]{height:183px;display:grid;align-items:center;justify-content:center}.inviteButton[_ngcontent-%COMP%]{height:32px;width:52px;background:transparent;color:#326ee9;border:1px solid #326ee9;border-radius:4px;margin-right:16px}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.dropDownOpen[_ngcontent-%COMP%]{transform:rotate(180deg)}.dropDownClose[_ngcontent-%COMP%]{transform:rotate(0)}.dropdownIcon[_ngcontent-%COMP%]{stroke:#495057;width:.75rem}.disabled[_ngcontent-%COMP%]   .dropdownIcon[_ngcontent-%COMP%]{stroke:#adb5bd}.labelAndIcon[_ngcontent-%COMP%]{display:flex;width:17.6ch;max-width:23ch}.maxWidth[_ngcontent-%COMP%]{max-width:12.5rem}.dropdownContainer[_ngcontent-%COMP%]{display:flex;width:100%;height:1.5rem;max-width:100%;min-width:100%;justify-content:center}.dropdownContainer[_ngcontent-%COMP%]   .dropdownLabel[_ngcontent-%COMP%]{font-size:.75rem;color:#6c757d;margin-right:4px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.dropdown[_ngcontent-%COMP%]{display:flex;justify-content:space-between;width:100%}.dropDownInputField[_ngcontent-%COMP%]     .mat-mdc-text-field-wrapper.mdc-text-field--outlined .mat-mdc-form-field-infix{padding-top:0!important}.matOptions[_ngcontent-%COMP%]{height:2rem}.matOptions[_ngcontent-%COMP%]     .mdc-list-item__primary-text{width:100%;display:flex;justify-content:center}  .mdc-text-field--outlined{--mdc-outlined-text-field-focus-outline-color: var( --textbox-border-active-color );--mdc-outlined-text-field-outline-color: var(--textbox-border-color);--mdc-outlined-text-field-hover-outline-color: var( --textbox-border-hover-color );--mdc-outlined-text-field-disabled-outline-color: var( --textbox-border-disabled-color )}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.buttonLoader[_ngcontent-%COMP%]{margin:0 auto;width:30px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/7px 7px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 6px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}.input-span[_ngcontent-%COMP%]::placeholder{color:#adb5bd}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}"]})}return a})();var Z=h(2915),U=h(796),$=h(5013);function G(a,T){if(1&a&&(t.TgZ(0,"div",7),t._UZ(1,"app-breadcrumb")(2,"app-ui-builder",8),t.qZA()),2&a){const e=t.oxw(2);t.xp6(2),t.Q6J("bgColor","#fff")("gridstackOptions",e.gridstackHeaderOptions)("gridsterPolicy",e.gridsterPolicy.header)("gridKey","header")("viewMap",e.viewMap)("viewMapId",e.viewMapId+"header")("totalColumns",12)}}function Q(a,T){if(1&a&&(t.TgZ(0,"div",9),t._UZ(1,"app-ui-builder",10),t.qZA()),2&a){const e=t.oxw(2);t.xp6(1),t.Q6J("bgColor","#FFFFFF")("gridsterPolicy",e.gridsterPolicy.body)("tableData",e.tableData)("gridKey","body")("viewMap",e.viewMap)("viewMapId",e.viewMapId+"body")("totalColumns",12)("sfgData",e.sfgData)}}const Y=function(a){return{"height-unset":a}};function z(a,T){if(1&a&&(t.TgZ(0,"div",4),t.YNc(1,G,3,7,"div",5),t.YNc(2,Q,2,8,"div",6),t.qZA()),2&a){const e=t.oxw();t.Q6J("ngClass",t.VKq(3,Y,e.tableLoading)),t.xp6(1),t.Q6J("ngIf",!e.isMagicModeEnabled),t.xp6(1),t.Q6J("ngIf",!e.tableLoading)}}function q(a,T){1&a&&(t.TgZ(0,"div",11),t._UZ(1,"mat-icon",12),t.qZA()),2&a&&(t.xp6(1),t.Q6J("svgIcon","buttonLoader"))}function H(a,T){1&a&&t._UZ(0,"div",13)}function W(a,T){1&a&&t._UZ(0,"mat-icon",14),2&a&&t.Q6J("svgIcon","listViewFail")}const X=[{path:"",component:(()=>{class a{constructor(e,r,s,l,g,v){this.commonService=e,this.backendService=r,this.snackBar=s,this.activatedRoute=l,this.route=g,this.dialog=v,this.tableData={},this.resourceCount=150,this.resourcePerPage=50,this.activePage=1,this.activeGroupbyPage=1,this.isMagicModeEnabled=!1,this.sourceCollection="",this.isLoading=!0,this.limitFromViewMap=10,this.isListViewLoading=!0,this.isGroupPage=!1,this.viewApiSuccess=!0,this.showHiddenElement=!1,this.tableKeys=[],this.fieldViewIds=[],this.fieldProjection={},this.groupByElements=[],this.filterObject={},this.listViewData={type:"list",data:[{sId:"001",name:"DEVICE 1"}]},this.groupByData={},this.sfgData={sfg_type:"list"},this.groupBy=[],this.gridsterPolicy={header:{},body:{}},this.gridstackHeaderOptions={float:!0,cellHeight:16,acceptWidgets:!1},this.isPageChange=!1,this.tableLoading=!1,this.viewMapId="",this.limit="",this.fields=[],this.fieldViews=[],this.filterObj={search:"",query:"",groupBy:""},this.groupByApplied=!1,this.grpArr=[],this.currGrp="",this.isFilterApply=!1,this.dataSource=new k.by([]),this.columnWidth=100,this.groupId=1,this.element=this.gridsterPolicy.body.childs,this.applyAffecteeSubscription=this.commonService.getApplyAffectee().subscribe(y=>{y&&y.field&&!this.isMagicModeEnabled&&(0,w.E0)(y,this.gridsterPolicy)})}ngOnInit(){this.isMagicModeEnabled=!!this.route.url.includes("magic=true"),this.commonService.setFilter({filterAndGroupBy:[],completeQuery:"",saved_section:"",searchText:"",query:"",groupBy:""}),this.commonService.setDeleteTableItems([]),this.activatedRouteSubscription=this.activatedRoute.queryParams.subscribe(e=>{null!=e.collection&&(this.collection=e.collection,this.tabId=e.tabId,this.commonService.setNavigationKey(this.tabId)),null!=e.collectionId&&(this.collectionId=e.collectionId),null==e.tabId&&this.route.navigateByUrl("noPageFound"),null!=e.magic&&(this.isMagicModeEnabled=e.magic)}),this.getCompleteViewMapSubscription=this.commonService.getCompleteViewMap().subscribe(e=>{console.log("This is my complete viewMap",e),this.viewMapId==e._id&&(this.viewMap=e.view),e?.srt&&(this.sortInViewMap=e?.srt,console.log("got viewmapp in list view",e)),e?.lmt&&(this.limitFromViewMap=e?.lmt,this.resourcePerPage=this.limitFromViewMap)}),this.applyFilterSubscription=this.commonService.getApplyFilterListener().subscribe(e=>{this.sfgData.sfg_type=e.groupBy.length>0?"group":"list",this.isListViewLoading=!0,this.commonService.setFilter({...this.filterObj,...e}),this.filterObject=e,this.activePage=1,this.resourcePerPage=this.limitFromViewMap,this.isFilterApply=!0,this.applyFilter(e)}),this.magicModeToggleSubscription=this.commonService.getMagicModeToggle().subscribe(e=>{"boolean"==typeof e.isMagicEnabled&&(this.isMagicModeEnabled=e.isMagicEnabled),"group"===this.sfgData.sfg_type&&(this.sfgData.sfg_type="list",this.getViewMap())}),this.paginatorSubscription=this.commonService.getPageListener().subscribe(e=>{this.activePage=e,this.isGroupPage=!1,this.isPageChange=!0,this.applyFilter(this.filterObject),console.log("applying filter pagelistener")}),this.ctaSubscription=this.commonService.getCtaListener().subscribe(e=>{e.cta&&(0==e.cta.click?.type&&this.ctaFunctionCaller(e),this.selectedNavbarField=this.commonService.getClickedNavbarField(),this.navbarPolicy=this.commonService.getNavbarPolicy(),this.navbarPolicy&&console.log("navbar policy in list view",this.navbarPolicy,this.selectedNavbarField.expr.user))}),this.groupByExpansionSubscription=this.commonService.getExpansionOpenGroupBy().subscribe(e=>{this.isGroupPage=!0;const r=this.commonService.getSelectedGroupBy();null!=r&&this.commonService.setPreviousSelectedGroupBy(r),this.gridsterPolicy.body=structuredClone(this.gridsterPolicy.body),this.filterObj=e.groupby;const s=e.groupby.groupBy.split(" ");0!=s.length&&(this.currGrp=s[0]),this.grpArr=s.slice(1),this.resourcePerPage=e.paginator.itemPerPage,this.activePage=e.paginator.pageNumber,this.commonService.setSelectedGroupBy(e),this.tableLoading=!0,this.groupByClicked(e)}),this.getViewMap()}ngOnChanges(e){}ngOnDestroy(){console.log("$list view Destroyed"),this.commonService.setChipsForFilter([]),this.activatedRouteSubscription&&this.activatedRouteSubscription.unsubscribe(),this.magicModeToggleSubscription&&this.magicModeToggleSubscription.unsubscribe(),this.paginatorSubscription&&this.paginatorSubscription.unsubscribe(),this.ctaSubscription&&this.ctaSubscription.unsubscribe(),this.applyFilterSubscription&&this.applyFilterSubscription.unsubscribe(),this.groupByExpansionSubscription&&this.groupByExpansionSubscription.unsubscribe(),this.groupByPaginationSubscription&&this.groupByPaginationSubscription.unsubscribe(),this.commonService.setItemsPerPage(null),this.applyAffecteeSubscription&&this.applyAffecteeSubscription.unsubscribe(),this.getCompleteViewMapSubscription&&this.getCompleteViewMapSubscription.unsubscribe()}getViewMap(){console.log("....getViewMap called");const e=this.commonService.getUserCredentials();this.backendService.getViewMap({orgs_id:e.orgId,users_id:e.userId,roles_id:e.roleId,tabId:this.tabId,source:this.collectionId,viewType:1}).subscribe(s=>{console.log("!! response from read"),this.viewMap=s.result.viewmaps[0].view,this.viewMapId=s.result.viewmaps[0]._id,this.sourceCollection=s.result.viewmaps[0].source,this.limitFromViewMap=s.result.viewmaps[0].lmt||10,this.resourcePerPage=this.limitFromViewMap;let l=s.result.viewmaps[0].srt;this.sortInViewMap=l,this.commonService.setItemsPerPage(this.limitFromViewMap),this.commonService.setCompleteViewMap(s.result.viewmaps[0]),this.commonService.setViewDetails(this.viewMap,this.viewMapId);const[v,y,c,b,u]=(0,w.BT)(this.viewMap,{},[],[],[],{});let m=v,O=y||[];this.tableKeys=c||[],this.fieldViewIds=y||[],this.commonService.setFieldViewsId(y),this.commonService.setFieldProjection(m),this.commonService.setTableKeys(this.tableKeys),this.fieldProjection=m;let _="",R="",J="";if(void 0!==c&&c.length>0){let K=c.find(re=>0==re.elementType);R=`${K.key} skip ${(this.activePage-1)*this.limitFromViewMap}`,_=null!=this.limitFromViewMap?`${K.key} limit ${this.limitFromViewMap}`:"",J=null!=l?l:""}this.commonService.setLimitAndSort(this.limitFromViewMap,l),this.getViewData([],m,O,R,_,J)},s=>{console.log("!! error from read"),this.isListViewLoading=!1,this.viewApiSuccess=!1})}getViewData(e,r,s,l,g,v){let y=structuredClone(r),c=(0,w.ZN)(y,e,this.tableKeys,"",l,g,v);const b=this.commonService.getUserCredentials();if(null!=this.filterObj.search&&this.filterObj.search.length>0&&this.tableKeys.forEach(n=>{c[n.key].search=this.filterObj.search}),null!=this.filterObj.groupBy&&this.filterObj.groupBy.length>0&&"group"===this.sfgData.sfg_type?(this.grpArr=this.filterObj.groupBy.split(" "),this.commonService.setGroupByArr(structuredClone(this.grpArr)),this.currGrp=this.grpArr.shift(),this.tableKeys.forEach(n=>{c[n.key].groupBy=n.key+" groupBy '"+this.currGrp+"'"})):(this.grpArr=[],this.commonService.setGroupByArr(this.grpArr)),this.tableKeys.forEach(n=>{c[n.key]&&c[n.key].query.length<=0&&delete c[n.key].query}),1===this.tableKeys.length){const n=this.tableKeys[0].key;this.selectedNavbarField=this.commonService.getClickedNavbarField(),console.log("input for filter... updatedd ",this.selectedNavbarField),c[n]&&(c[n].query&&c[n].search&&c[n].groupBy&&(c.paginator.groupBy=c[n].groupBy),this.selectedNavbarField?.expr?.user&&(c[n].query&&c[n].query.length>0?c[n].query+=this.selectedNavbarField?.expr?.user:((0,w.p)(c[n].query)||0==c[n].query.length)&&(c[n].query=this.selectedNavbarField?.expr?.user)))}const u={orgs_id:b.orgId,users_id:b.userId,roles_id:b.roleId,fields:c,fieldViews:s,collection:this.collection,showHidden:this.showHiddenElement};this.commonService.setDeleteTableItems([]),this.commonService.setTableDataLoader(!0),this.backendService.readv4(u).subscribe(n=>{if(console.log("!! response from read"),this.isPageChange||this.isGroupPage)for(let m in this.gridsterPolicy.header)null!=this.gridsterPolicy.header[m][1240]&&24==this.gridsterPolicy.header[m][1240].valRepresentation&&(this.isGroupPage?this.groupResourceCount=n.result.data[this.gridsterPolicy.header[m].key]:(this.gridsterPolicy.header[m][1240].itemCount=this.resourceCount,this.gridsterPolicy.header[m][1240].itemPerPage=this.resourcePerPage,this.gridsterPolicy.header[m][1240].pageNumber=this.activePage,this.gridsterPolicy.header[m]={...this.gridsterPolicy.header[m]}));else this.gridsterPolicy.header=structuredClone(this.viewMap.header),(0,w.BD)(this.gridsterPolicy.header,n.result.fields,n.result.fieldView,n.result.data,this.resourceCount,this.resourcePerPage,this.activePage);this.gridsterPolicy.body=this.gridsterPolicy.body&&0!=Object.keys(this.gridsterPolicy.body).length&&"group"===this.sfgData.sfg_type&&!this.isFilterApply&&Array.isArray(n.result.data.listTable)&&n.result.data.listTable.length>0?this.gridsterPolicy.body:structuredClone(this.viewMap.body),"list"===this.sfgData.sfg_type&&this.commonService.setTempFieldsAndFieldViews({fields:n.result.fields,fieldViews:n.result.fieldView}),(0,w.BD)(this.gridsterPolicy.body,"list"==this.sfgData.sfg_type?n.result.fields:this.commonService.getTempFieldsAndFieldViews().fields,"list"==this.sfgData.sfg_type?n.result.fieldView:this.commonService.getTempFieldsAndFieldViews().fieldViews,n.result.data,this.resourceCount,this.resourcePerPage,this.activePage,this.commonService,this.sfgData.sfg_type,this.filterObj),this.tableKeys.forEach(m=>{this.groupByElements=n.result?.data?n.result?.data[m.key]:[]}),Object.keys(this.gridsterPolicy.body).forEach(m=>{if(this.gridsterPolicy.body[m].groupChild){const O=(0,w.a$)(this.gridsterPolicy.body[m].fValue,this.commonService,this.gridsterPolicy.body[m].groupChild,this.sfgData.sfg_type,this.filterObj,this.activeGroupbyPage,this.groupResourceCount);this.gridsterPolicy.body[m].fValue=O}}),this.isFilterApply=!1,this.groupByElements=n.result.data,this.grpArr.length>0&&this.createSfgData(this.gridsterPolicy.body),this.commonService.emitGridster(this.gridsterPolicy),(0,w.fV)(this.commonService),this.commonService.setMagicModeLoaderListener(!1),this.commonService.setTableDataLoader(!1),this.tableLoading=!1,this.isListViewLoading=!1,this.isGroupPage=!1,this.activeGroupbyPage=1},n=>{this.tableLoading=!1,this.commonService.setTableDataLoader(!1),this.isListViewLoading=!1;let m={};m[this.tableKeys[0].key]=null,(0,w.BD)(this.gridsterPolicy.body,this.fields,this.fieldViews,m,this.resourceCount,this.resourcePerPage,this.activePage,this.commonService,this.sfgData.sfg_type,this.filterObj),console.log("!! error from read",n)})}ctaFunctionCaller(e){if(e.cta&&e.cta.click.detail?.url)switch(e.cta.click.detail?.url){case"addResourceModal":this.addResourceModal(e);break;case"inviteModal":this.inviteModal(e);break;case"remove":case"archive":this.actionClicked(e);break;case"getData":this.getData(e)}}createSfgData(e){for(let r in e);}onPanelOpened(e){this.groupByClicked(e)}onPanelClosed(e){}groupByClicked(e=""){let r=structuredClone(this.filterObj);if(void 0!==this.currGrp){let s=r.query;s=s?"Others"==e.value?`(${s}) and ${this.currGrp} exists false`:`(${s}) and ${this.currGrp} eq ${"string"==typeof e.value?"'"+e.value+"'":e.value}`:"Others"==e.value?`${this.currGrp} exists false`:`${this.currGrp} eq ${"string"==typeof e.value?"'"+e.value+"'":e.value}`,r={...r,query:s},this.grpArr&&this.grpArr.length>0?r={...r,groupBy:this.grpArr.join(" ")}:(r={...r,groupBy:""},this.filterObj.groupBy="")}this.applyFilter(r)}addResourceModal(e){this.isMagicModeEnabled||(e.collection=this.collection,this.dialog.open(j.B,{height:"75vh",width:"60vw",data:e}))}inviteModal(e){this.isMagicModeEnabled||(e.collection=this.collection,this.dialog.open(M,{height:"265px",width:"250px",data:e}))}actionClicked(e){this.isMagicModeEnabled||this.dialog.open(Z.d,{height:"10rem",width:"25rem",data:e}).afterClosed().subscribe(s=>{let l=this.commonService.getDeleteTableItems();if(s&&0!=l.length){console.log("table items",l);const g=this.commonService.getUserCredentials();if("removeAction"===s.element.key)this.backendService.delete({orgs_id:g.orgId,users_id:g.userId,roles_id:g.roleId,collection:this.collection,resourceIds:l}).subscribe(y=>{let c=0,b={duration:5e3,horizontalPosition:"start",verticalPosition:"bottom",data:{}};y.data.forEach(u=>{F.UP.includes(u.status)||c++}),c>0?c===l.length?(b.data.isError=!0,b.data.title="Failed to delete records"):(b.data.isSuccess=!0,b.data.title=`${l.length-c} out of the ${l.length} records deleted successfully`,this.applyFilter(this.filterObject)):(b.data.isSuccess=!0,b.data.title=`Record${c>1?"s":""} deleted successfully`,this.applyFilter(this.filterObject)),this.snackBar.openFromComponent(S.B,b)},y=>{console.log("Error while deleting");let c={duration:5e3,horizontalPosition:"start",verticalPosition:"bottom",data:{}};this.snackBar.openFromComponent(S.B,{...c,data:{...c.data,isError:!0,title:y.error.message}})});else if("archiveAction"===s.element.key){const v=this.commonService.getDbConfig(),y=l.map(b=>({state:4,_id:b})),c={orgs_id:g.orgId,action:1,users_id:g.userId,roles_id:g.roleId,data:y,collection:this.collection};v&&v.collectionType&&null!=v.collectionType&&(1==v.collectionType?(c.typeId="00000001",c.viewMapId=this.viewMapId.substring(0,8)):0==v.collectionType&&(c.viewMapId=this.viewMapId.substring(0,8))),this.backendService.updateAPI(c).subscribe(b=>{let u=0,n={duration:5e3,horizontalPosition:"start",verticalPosition:"bottom",data:{}};b.data.forEach(m=>{F.UP.includes(m)||u++}),u>0?(n.data.isError=!0,u===l.length?n.data.title="Failed to update records":(n.data.title=`${l.length-u} out of the ${l.length} records updated successfully`,this.applyFilter(this.filterObject))):(n.data.isSuccess=!0,n.data.title=`Record${u>1?"s":""} updated successfully`,this.applyFilter(this.filterObject)),this.snackBar.openFromComponent(S.B,n)},b=>{console.log("Error while updating");let u={duration:5e3,horizontalPosition:"start",verticalPosition:"bottom",data:{}};this.snackBar.openFromComponent(S.B,{...u,data:{...u.data,isError:!0,title:b.error.message}})})}}})}getData(e){this.tableData=structuredClone(this.groupByData)}applyFilter(e){this.applyFilterObj||(this.applyFilterObj=e);const[r,s,l,g,v]=(0,w.BT)(this.viewMap,{},[],[],[],{});let y=[],c=r,b=s||[];this.tableKeys=l||[],this.fieldViewIds=s||[],this.commonService.setFieldViewsId(s),this.commonService.setFieldProjection(c),this.fieldProjection=c;let u="",n="",m="",O=l.find(_=>0==_.elementType);n=`${O.key} limit ${this.resourcePerPage}`,u=`${O.key} skip ${this.isGroupPage?(this.activeGroupbyPage>0?this.activeGroupbyPage-1:this.activeGroupbyPage)*this.resourcePerPage:(this.activePage>0?this.activePage-1:this.activePage)*this.resourcePerPage}`,null!=this.sortInViewMap&&(m=this.sortInViewMap),void 0!==l&&l.length>0&&(null!=e.query&&e.query?.length>0?(y=e.query,this.filterObj.query=e.query):this.filterObj.query="",this.filterObj.groupBy=null!=e.groupBy&&e.groupBy?.length>0?e.groupBy:"",null!=e.parameters&&e.parameters?(this.filterObj.search="",e.parameters.forEach(_=>{"value"==_.type?this.filterObj.search+=`${_.key} regex '${_.editableValue}' `:"operator"==_.type&&(this.filterObj.search+=`${_.key} `)})):null!=e.searchText&&e.searchText.length>0&&(this.filterObj.search=`name regex '${e.searchText}'`)),this.getViewData(y,c,b,u,n,m)}static#e=this.\u0275fac=function(r){return new(r||a)(t.Y36(V.v),t.Y36(A.v),t.Y36(L.ux),t.Y36(i.gz),t.Y36(i.F0),t.Y36(D.uw))};static#t=this.\u0275cmp=t.Xpm({type:a,selectors:[["app-list-view-component"]],features:[t.TTD],decls:4,vars:4,consts:[["class","listViewComponent",3,"ngClass",4,"ngIf"],["class","loaderContainer",4,"ngIf"],["class","overlayLoader",4,"ngIf"],["class","listViewFail",3,"svgIcon",4,"ngIf"],[1,"listViewComponent",3,"ngClass"],["class","headerListView",4,"ngIf"],["class","bodyListView",4,"ngIf"],[1,"headerListView"],[2,"height","97px","display","block",3,"bgColor","gridstackOptions","gridsterPolicy","gridKey","viewMap","viewMapId","totalColumns"],[1,"bodyListView"],[3,"bgColor","gridsterPolicy","tableData","gridKey","viewMap","viewMapId","totalColumns","sfgData"],[1,"loaderContainer"],[1,"iconStyle","buttonLoader",3,"svgIcon"],[1,"overlayLoader"],[1,"listViewFail",3,"svgIcon"]],template:function(r,s){1&r&&(t.YNc(0,z,3,5,"div",0),t.YNc(1,q,2,1,"div",1),t.YNc(2,H,1,0,"div",2),t.YNc(3,W,1,1,"mat-icon",3)),2&r&&(t.Q6J("ngIf",!s.isListViewLoading),t.xp6(1),t.Q6J("ngIf",s.tableLoading),t.xp6(1),t.Q6J("ngIf",s.isListViewLoading&&!s.tableLoading),t.xp6(1),t.Q6J("ngIf",!s.isListViewLoading&&!s.viewApiSuccess))},dependencies:[B.mk,B.O5,U.q,$.L,f.Hw],styles:['.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:129.5px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.listViewFail[_ngcontent-%COMP%]{height:100%;width:100%;top:25%;left:30%;position:relative;height:40%;width:40%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;width:2rem;height:2rem}.loaderContainer[_ngcontent-%COMP%]{display:flex;height:90%;justify-content:center;align-items:center}.height-unset[_ngcontent-%COMP%]{height:unset!important}']})}return a})()}];let ee=(()=>{class a{static#e=this.\u0275fac=function(r){return new(r||a)};static#t=this.\u0275mod=t.oAB({type:a});static#i=this.\u0275inj=t.cJS({imports:[i.Bz.forChild(X),i.Bz]})}return a})();var te=h(5253),ie=h(3421);let se=(()=>{class a{static#e=this.\u0275fac=function(r){return new(r||a)};static#t=this.\u0275mod=t.oAB({type:a});static#i=this.\u0275inj=t.cJS({imports:[B.ez,ee,te.h,ie.MainModule,f.Ps]})}return a})()},5013:(N,E,h)=>{h.d(E,{L:()=>L});var B=h(8612),i=h(5879),w=h(4658),S=h(1896),k=h(6814),j=h(617),F=h(6311);function x(f,I){if(1&f&&i._UZ(0,"mat-icon",9),2&f){const o=i.oxw(),d=o.$implicit,p=o.index,C=i.oxw();i.Q6J("svgIcon",C.getIcon(d,p))}}function t(f,I){if(1&f&&i._UZ(0,"mat-icon",10),2&f){const o=i.oxw().index,d=i.oxw();i.Q6J("ngClass",o===d.visibleCrumbs.length-2?"frontArrowActive":"")}}function V(f,I){if(1&f){const o=i.EpF();i.TgZ(0,"div",11),i.NdJ("click",function(){const p=i.CHM(o),C=p.$implicit,P=p.index,M=i.oxw(2);return i.KtG(M.onClick(C,P,"hidden"))}),i._UZ(1,"mat-icon",9),i.TgZ(2,"a",12),i._uU(3),i.ALo(4,"slice"),i.qZA()()}if(2&f){const o=I.$implicit,d=i.oxw(2);i.xp6(1),i.Q6J("svgIcon",d.getIcon(o,0)),i.xp6(2),i.Oqu(o.name&&o.name.length>25?i.Dn7(4,2,o.name,0,22)+"...":o.name)}}function A(f,I){if(1&f){const o=i.EpF();i.TgZ(0,"span",2)(1,"span",2),i.YNc(2,x,1,1,"mat-icon",3),i.TgZ(3,"a",4),i.NdJ("click",function(){const p=i.CHM(o),C=p.$implicit,P=p.index,M=i.oxw();return i.KtG(M.onClick(C,P,"visible"))}),i._uU(4),i.ALo(5,"slice"),i.qZA(),i.YNc(6,t,1,1,"mat-icon",5),i.TgZ(7,"mat-menu",6,7),i.YNc(9,V,5,6,"div",8),i.qZA()()()}if(2&f){const o=I.$implicit,d=I.index,p=i.MAs(8),C=i.oxw();i.xp6(2),i.Q6J("ngIf","..."!=o.name&&""!=o.url),i.xp6(1),i.Q6J("ngClass",d===C.visibleCrumbs.length-1?"leadingCrumb":""!=o.url?"trailingCrumb":"accordionCrumb")("matMenuTriggerFor","..."==o.name?p:null),i.xp6(1),i.Oqu(o.name&&o.name.length>25?i.Dn7(5,6,o.name,0,22)+"...":o.name),i.xp6(2),i.Q6J("ngIf",d!=C.visibleCrumbs.length-1),i.xp6(3),i.Q6J("ngForOf",C.hiddenCrumbs)}}const D=function(f){return{"margin-inline":f}};let L=(()=>{class f{constructor(o,d){this.commonService=o,this.router=d,this.currentUrl=this.router.url,this.margin=0}ngOnDestroy(){this.breadCrumbSubscription&&this.breadCrumbSubscription.unsubscribe(),this.breadCrumbMarginSubscription&&this.breadCrumbMarginSubscription.unsubscribe()}ngOnInit(){if(this.breadcrumb=this.commonService.breadcrumb,this.visibleCrumbs=this.commonService.visibleCrumb,this.hiddenCrumbs=this.commonService.hiddenCrumb,this.poppedItems=this.commonService.poppedItem,this.breadcrumb&&0==this.breadcrumb.length){const o=localStorage.getItem("lastBreadcrumb");if(this.poppedItems&&0==this.poppedItems.length){const d=localStorage.getItem("poppedItem");if(null!=d){let p=JSON.parse(d);this.poppedItems=p}}if(null!=o){let d=JSON.parse(o);this.breadcrumb=d,this.commonService.setBreadcrumb(this.breadcrumb,this.poppedItems),this.breadcrumb=this.commonService.breadcrumb,this.visibleCrumbs=this.commonService.visibleCrumb,this.hiddenCrumbs=this.commonService.hiddenCrumb,this.poppedItems=this.commonService.poppedItem,this.lastCrumb=this.breadcrumb[this.breadcrumb.length-1]}}if(this.lastCrumb=this.breadcrumb[this.breadcrumb.length-1],this.breadCrumbSubscription=this.commonService.getBreadcrumbListener().subscribe(o=>{this.breadcrumb=this.commonService.breadcrumb,this.visibleCrumbs=this.commonService.visibleCrumb,this.hiddenCrumbs=this.commonService.hiddenCrumb,this.poppedItems=this.commonService.poppedItem,this.lastCrumb=this.breadcrumb[this.breadcrumb.length-1]}),this.breadCrumbMarginSubscription=this.commonService.getBreadCrumbMarginListener().subscribe(o=>{setTimeout(()=>{this.margin=o},200)}),this.compareUrlAndObject(this.currentUrl,this.breadcrumb[this.breadcrumb.length-2])&&structuredClone(this.poppedItems)&&(this.poppedItems.push(this.breadcrumb[this.breadcrumb.length-1]),this.breadcrumb=this.breadcrumb.slice(0,this.breadcrumb.length-1),this.commonService.setBreadcrumb(this.breadcrumb,this.poppedItems)),this.poppedItems&&this.poppedItems.length>0&&this.compareUrlAndObject(this.currentUrl,this.poppedItems[this.poppedItems.length-1])){let o=this.poppedItems[this.poppedItems.length-1];this.poppedItems=this.poppedItems.slice(0,this.poppedItems.length-1),this.breadcrumb.push(o),this.commonService.setBreadcrumb(this.breadcrumb,this.poppedItems)}}ngOnChanges(o){}getIcon(o,d){let p="";return"list"==o.url&&(p="listBreadcrumb"),"list"==o.url&&d===this.visibleCrumbs.length-1&&(p="listBreadcrumbBlue"),"detail"==o.url&&(p="detailBreadcrumb"),"detail"==o.url&&d===this.visibleCrumbs.length-1&&(p="detailBreadcrumbBlue"),"graphical"==o.url&&(p="canvasBreadcrumb"),"graphical"==o.url&&d===this.visibleCrumbs.length-1&&(p="canvasBreadcrumbBlue"),p}onClick(o,d,p){if("..."!=o.name&&(this.lastCrumb.url!=o.url||!(0,B.JB)(this.lastCrumb.params,o.params))){const C=o.url,P=this.commonService.getMagicMode();let M=o.params;P&&(M={...M,magic:!0}),this.router.navigateByUrl("/loader",{skipLocationChange:!0}).then(()=>{this.router.navigate([C],{queryParams:M})}),"visible"==p?this.breadcrumb=this.breadcrumb.slice(0,this.hiddenCrumbs.length+d+1):"hidden"==p&&(this.breadcrumb=this.breadcrumb.slice(0,d+2)),this.commonService.setBreadcrumb(this.breadcrumb)}}compareUrlAndObject(o,d){if(null!=d){const p=this.extractParams(o);return p.url===d.url&&p.key===d.params.key&&p.resourceId===d.params.resourceId&&p.collection===d.params.collection}return!1}extractParams(o){const d=o.split("?"),p=d[0].slice(1),C=d[1]?d[1].split("&"):[],P={};return C.forEach(M=>{const[Z,U]=M.split("=");Z&&(P[Z]=decodeURIComponent(U||""))}),{url:p,resourceId:P.resourceId,key:P.key||"",collection:P.collection||""}}static#e=this.\u0275fac=function(d){return new(d||f)(i.Y36(w.v),i.Y36(S.F0))};static#t=this.\u0275cmp=i.Xpm({type:f,selectors:[["app-breadcrumb"]],features:[i.TTD],decls:2,vars:4,consts:[[1,"breadcrumb",3,"ngStyle"],["class","crumbText",4,"ngFor","ngForOf"],[1,"crumbText"],["class","breadcrumbIcon",3,"svgIcon",4,"ngIf"],[3,"ngClass","matMenuTriggerFor","click"],["class","frontArrow","svgIcon","frontArrowB",3,"ngClass",4,"ngIf"],[1,"matMenu"],["menu","matMenu"],["class","menuItem",3,"click",4,"ngFor","ngForOf"],[1,"breadcrumbIcon",3,"svgIcon"],["svgIcon","frontArrowB",1,"frontArrow",3,"ngClass"],[1,"menuItem",3,"click"],[1,"hiddenCrumbs"]],template:function(d,p){1&d&&(i.TgZ(0,"div",0),i.YNc(1,A,10,10,"span",1),i.qZA()),2&d&&(i.Q6J("ngStyle",i.VKq(2,D,p.margin+"px")),i.xp6(1),i.Q6J("ngForOf",p.visibleCrumbs))},dependencies:[k.mk,k.sg,k.O5,k.PC,j.Hw,F.VK,F.p6,k.OU],styles:[".breadcrumb{display:flex;background-color:#fff;padding-left:24px}.breadcrumbIcon{width:14px;padding-bottom:1px;padding-right:4px}.crumbText{display:flex;align-items:center;height:2rem}.leadingCrumb{color:var(--primary-color);font-weight:500;font-size:.75rem;line-height:.975rem;cursor:default}.trailingCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem}.accordionCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem;cursor:default}.leadingCrumbicon{fill:var(--primary-color)}.trailingCrumbicon{fill:var(--text-body-5-color)}.trailingCrumb:hover{text-decoration:underline;cursor:pointer}.frontArrowActive{stroke:var(--primary-color)!important}.frontArrow{stroke:#adb5bd;height:12px;padding-bottom:12px}.hiddenCrumbs{display:block;color:var(--text-body-6-color);font-weight:400;font-size:.75rem;line-height:.975rem}.matMenu{max-height:14rem!important;width:15rem;overflow:scroll;border-radius:.25rem;box-shadow:0 0 4px #00000040}.menuItem{height:2rem;padding-left:.5rem;display:flex;align-items:center}.menuItem:hover{background-color:var(--table-row-hover);cursor:pointer}.menuItem:active{background-color:var(--table-row-active)}::-webkit-scrollbar{width:4px;flex-shrink:0}::-webkit-scrollbar-track{background:white;width:.5rem;border-radius:8px}::-webkit-scrollbar-thumb{border-right:4px white transparent;background-clip:padding-box;background:var(--text-body-5-color);border-radius:12px}\n"],encapsulation:2})}return f})()}}]);
>>>>>>> e10252236b779c4ab37e4d7bbbcc7069ff1644b8:dist/frontend/498.03d73aede346ab41.js
