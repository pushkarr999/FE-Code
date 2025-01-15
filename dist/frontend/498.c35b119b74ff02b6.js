"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [498],
  {
    7498: (H, A, d) => {
      d.r(A), d.d(A, { ListViewModule: () => pe });
      var _ = d(6814),
        i = d(1896),
        C = d(8612),
        P = d(5500),
        F = d(2181),
        G = d(5313),
        D = d(4370),
        B = d(6970),
        M = d(268),
        t = d(5879),
        j = d(4658),
        Z = d(7462),
        R = d(7700),
        f = d(2939),
        x = d(617),
        n = d(6223),
        u = d(9206),
        g = d(2434),
        w = d(4214);
      function T(l, L) {
        if (1 & l) {
          const e = t.EpF();
          t.TgZ(0, "app-chips", 12),
            t.NdJ("chipRemoved", function (s) {
              t.CHM(e);
              const a = t.oxw();
              return t.KtG(a.handleChipRemoved(s));
            }),
            t.qZA();
        }
        if (2 & l) {
          const e = t.oxw();
          t.Q6J("chips", e.chips)("element", e.element);
        }
      }
      const I = function (l) {
        return { error: l };
      };
      let W = (() => {
        class l {
          constructor(e, o, s, a, m) {
            (this.router = e),
              (this.commonService = o),
              (this.backendService = s),
              (this.dialogRef = a),
              (this.snackbar = m),
              (this.chips = []),
              (this.inputValue = ""),
              (this.emailValid = !0),
              (this.selectedRole = ""),
              (this.VAL_REPRESENTATION = B.nR),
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
                o = {
                  orgs_id: e.orgId,
                  users_id: e.userId,
                  roles_id: e.roleId,
                  fields: {},
                  collection: "roles",
                  showHidden: !1,
                };
              (o.fields.listTable = {}),
                (o.fields.listTable._id = 1),
                (o.fields.listTable.name = 1),
                this.backendService.readv4(o).subscribe((s) => {
                  (s.result.data.listTable = s.result.data.listTable.map((a) =>
                    a._id && a.name ? { key: a._id, name: a.name } : a,
                  )),
                    (this.element.valueOptions = s.result.data.listTable);
                });
            }
          }
          callDropDownCta(e) {}
          convertToChip(e) {
            const o = e;
            if ("Enter" === o.key) {
              o.preventDefault();
              const s = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                m = o.target.value.trim();
              if (s.test(m)) {
                this.chips.push(m),
                  (this.inputValue = ""),
                  (this.emailValid = !0);
                const v = document.querySelector(".textArea");
                v && (v.scrollTop = v.scrollHeight);
              } else this.emailValid = !1;
            }
          }
          removeChip(e) {
            this.chips = this.chips.filter((o) => o !== e);
          }
          handleChipAdded(e) {
            this.chips.push(e);
          }
          handleChipRemoved(e) {
            this.chips = this.chips.filter((o) => o !== e);
          }
          inviteClicked() {
            this.selectedRole = this.element.fValue;
            const e = this.commonService.getUserCredentials(),
              o = {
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
            this.backendService.sendLink(o).subscribe((s) => {
              for (let a in s.body.data) {
                const m = s.body.data.map((b) => b.status),
                  v = m.every((b) => b === M.wO || b === M.oo),
                  y = m.every(
                    (b) =>
                      b === M.y3 ||
                      b === M.WY ||
                      b === M.xe ||
                      b === M.Hi ||
                      b === M.be,
                  ),
                  c = m.filter((b) => b !== M.wO && b !== M.oo).length,
                  h = s.body.data.length;
                return v
                  ? (this.snackbar.openFromComponent(P.B, {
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
                    ? void this.snackbar.openFromComponent(P.B, {
                        duration: 5e3,
                        horizontalPosition: "start",
                        verticalPosition: "bottom",
                        data: {
                          isError: !0,
                          message: "Failed to send emails",
                          title: "Error!",
                        },
                      })
                    : (this.snackbar.openFromComponent(P.B, {
                        duration: 5e5,
                        horizontalPosition: "start",
                        verticalPosition: "bottom",
                        data: {
                          isSuccess: !0,
                          title: "Success",
                          message: `${h - c} out of the ${h} emails were sent successfully`,
                        },
                      }),
                      void this.close());
              }
            });
          }
          close() {
            this.dialogRef.close();
          }
          static #e = (this.ɵfac = function (o) {
            return new (o || l)(
              t.Y36(i.F0),
              t.Y36(j.v),
              t.Y36(Z.v),
              t.Y36(R.so),
              t.Y36(f.ux),
            );
          });
          static #t = (this.ɵcmp = t.Xpm({
            type: l,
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
            template: function (o, s) {
              1 & o &&
                (t.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                t._uU(3, "Invite Users "),
                t.qZA(),
                t.TgZ(4, "mat-icon", 3),
                t.NdJ("click", function () {
                  return s.close();
                }),
                t.qZA()(),
                t.TgZ(5, "div", 4)(6, "div", 5),
                t.YNc(7, T, 1, 2, "app-chips", 6),
                t.TgZ(8, "textarea", 7),
                t.NdJ("ngModelChange", function (m) {
                  return (s.inputValue = m);
                })("keydown.enter", function (m) {
                  return s.convertToChip(m);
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
                2 & o &&
                  (t.xp6(7),
                  t.Q6J("ngIf", s.chips.length > 0),
                  t.xp6(1),
                  t.Q6J("ngModel", s.inputValue)(
                    "placeholder",
                    s.chips.length > 0 ? "" : "Type Email and Press Enter",
                  )("ngClass", t.VKq(7, I, !s.emailValid)),
                  t.xp6(2),
                  t.Q6J("element", s.element)(
                    "magicModeEnabled",
                    s.magicModeEnabled,
                  ),
                  t.xp6(2),
                  t.Q6J("element", s.inviteBtn));
            },
            dependencies: [_.mk, _.O5, x.Hw, n.Fj, n.JJ, n.On, u.r, g.k, w.J],
            styles: [
              ".inviteModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040}.wholeModal[_ngcontent-%COMP%]{height:264px;width:250px;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529}.inviteModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:end;align-items:center;box-shadow:0 0 4px #00000040}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.textArea[_ngcontent-%COMP%]{width:200px;height:72px;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:flex-start;border:1px solid #adb5bd;border-radius:4px;padding:5px;overflow:auto;position:relative}.textArea[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb{margin-right:14px}.textArea[_ngcontent-%COMP%]:has(.input-span:focus){border:2px solid #326ee9}.chip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;padding:2px 5px;background-color:#fff;border:1px solid #adb5bd;border-radius:25px;margin:2px;height:24px;font-size:12px;padding-inline-start:8px}.input-span.error[_ngcontent-%COMP%]{border:1px solid red;height:26px;overflow:hidden;border-radius:16px;line-height:12px;margin-top:1px}.dropdownElement[_ngcontent-%COMP%]{width:100%}.input-span[_ngcontent-%COMP%]{outline:none;resize:none;font-size:.75rem;flex-grow:1;min-width:10px;border:none;padding:5px;box-sizing:border-box;width:auto;color:#6c757d;height:100%}.input-span[_ngcontent-%COMP%]:hover{background-color:#f8f9fa}.button[_ngcontent-%COMP%]{width:200px;height:24.45px;gap:24px;opacity:0px}.inviteModalBody[_ngcontent-%COMP%]{height:183px;display:grid;align-items:center;justify-content:center}.inviteButton[_ngcontent-%COMP%]{height:32px;width:52px;background:transparent;color:#326ee9;border:1px solid #326ee9;border-radius:4px;margin-right:16px}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.dropDownOpen[_ngcontent-%COMP%]{transform:rotate(180deg)}.dropDownClose[_ngcontent-%COMP%]{transform:rotate(0)}.dropdownIcon[_ngcontent-%COMP%]{stroke:#495057;width:.75rem}.disabled[_ngcontent-%COMP%]   .dropdownIcon[_ngcontent-%COMP%]{stroke:#adb5bd}.labelAndIcon[_ngcontent-%COMP%]{display:flex;width:17.6ch;max-width:23ch}.maxWidth[_ngcontent-%COMP%]{max-width:12.5rem}.dropdownContainer[_ngcontent-%COMP%]{display:flex;width:100%;height:1.5rem;max-width:100%;min-width:100%;justify-content:center}.dropdownContainer[_ngcontent-%COMP%]   .dropdownLabel[_ngcontent-%COMP%]{font-size:.75rem;color:#6c757d;margin-right:4px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.dropdown[_ngcontent-%COMP%]{display:flex;justify-content:space-between;width:100%}.dropDownInputField[_ngcontent-%COMP%]     .mat-mdc-text-field-wrapper.mdc-text-field--outlined .mat-mdc-form-field-infix{padding-top:0!important}.matOptions[_ngcontent-%COMP%]{height:2rem}.matOptions[_ngcontent-%COMP%]     .mdc-list-item__primary-text{width:100%;display:flex;justify-content:center}  .mdc-text-field--outlined{--mdc-outlined-text-field-focus-outline-color: var( --textbox-border-active-color );--mdc-outlined-text-field-outline-color: var(--textbox-border-color);--mdc-outlined-text-field-hover-outline-color: var( --textbox-border-hover-color );--mdc-outlined-text-field-disabled-outline-color: var( --textbox-border-disabled-color )}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.buttonLoader[_ngcontent-%COMP%]{margin:0 auto;width:30px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/7px 7px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 6px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}.input-span[_ngcontent-%COMP%]::placeholder{color:#adb5bd}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}",
            ],
          }));
        }
        return l;
      })();
      var X = d(2915),
        ee = d(796),
        te = d(5013);
      function ie(l, L) {
        if (
          (1 & l &&
            (t.TgZ(0, "div", 8),
            t._UZ(1, "app-breadcrumb")(2, "app-ui-builder", 9),
            t.qZA()),
          2 & l)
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
      const se = function (l) {
        return { "height-unset": l };
      };
      function oe(l, L) {
        if (
          (1 & l &&
            (t.TgZ(0, "div", 4),
            t.YNc(1, ie, 3, 7, "div", 5),
            t.TgZ(2, "div", 6),
            t._UZ(3, "app-ui-builder", 7),
            t.qZA()()),
          2 & l)
        ) {
          const e = t.oxw();
          t.Q6J("ngClass", t.VKq(10, se, e.tableLoading)),
            t.xp6(1),
            t.Q6J("ngIf", !e.isMagicModeEnabled),
            t.xp6(2),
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
      function re(l, L) {
        1 & l && (t.TgZ(0, "div", 10), t._UZ(1, "mat-icon", 11), t.qZA()),
          2 & l && (t.xp6(1), t.Q6J("svgIcon", "buttonLoader"));
      }
      function ne(l, L) {
        1 & l && t._UZ(0, "div", 12);
      }
      function ae(l, L) {
        1 & l && t._UZ(0, "mat-icon", 13),
          2 & l && t.Q6J("svgIcon", "listViewFail");
      }
      const le = [
        {
          path: "",
          component: (() => {
            class l {
              constructor(e, o, s, a, m, v) {
                (this.commonService = e),
                  (this.backendService = o),
                  (this.snackBar = s),
                  (this.activatedRoute = a),
                  (this.route = m),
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
                  (this.dataSource = new G.by([])),
                  (this.columnWidth = 100),
                  (this.groupId = 1),
                  (this.element = this.gridsterPolicy.body.childs),
                  (this.applyAffecteeSubscription = this.commonService
                    .getApplyAffectee()
                    .subscribe((y) => {
                      y &&
                        y.field &&
                        !this.isMagicModeEnabled &&
                        (0, C.E0)(y, this.gridsterPolicy);
                    }));
              }
              ngOnInit() {
                (this.isMagicModeEnabled =
                  !!this.route.url.includes("magic=true")),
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
                    .pipe((0, F.h)((e) => "table" == e))
                    .subscribe((e) => {
                      console.log("This is the element table"),
                        "table" == e &&
                          ((this.tableLoading = !1),
                          clearTimeout(this.timeoutId));
                    })),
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
                          (this.commonService.setTableDataLoader(!0),
                          this.getViewMap(!0));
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
                      const o = this.commonService.getSelectedGroupBy();
                      null != o &&
                        this.commonService.setPreviousSelectedGroupBy(o),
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
                        null == this.timeoutId &&
                          this.loaderFallBackCondition(),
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
                const o = this.commonService.getUserCredentials();
                this.backendService
                  .getViewMap({
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
                    tabId: this.tabId,
                    source: this.collectionId,
                    viewType: 1,
                  })
                  .subscribe(
                    (a) => {
                      console.log("!! response from read"),
                        (this.viewMap = a.result.viewmaps[0].view),
                        (this.viewMapId = a.result.viewmaps[0]._id),
                        (this.sourceCollection = a.result.viewmaps[0].source),
                        (this.limitFromViewMap =
                          a.result.viewmaps[0].lmt || 10),
                        (this.resourcePerPage = this.limitFromViewMap);
                      let m = a.result.viewmaps[0].srt;
                      this.sortInViewMap = m;
                      const v = a.result.fields;
                      let y = a.result.viewmaps[0].saveSearch;
                      this.commonService.setItemsPerPage(this.limitFromViewMap),
                        this.commonService.setCompleteViewMap(
                          a.result.viewmaps[0],
                        ),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId,
                        );
                      const h = {};
                      if (y && !this.isMagicModeEnabled) {
                        const k = v.find((V) => V._id === y);
                        if (
                          (console.log(
                            "List view getViewMap getSaveSearchField ",
                            k,
                          ),
                          k)
                        ) {
                          const V = k.value;
                          console.log(
                            "List view getViewMap saveSearchValue ",
                            V,
                          );
                          const q = V.split(" ");
                          console.log(
                            "List view getViewMap saveSearchSplit ",
                            q,
                          );
                          const $ = [],
                            E = [];
                          for (let J of q)
                            if ("and" === J || "or" === J) E.push(J);
                            else {
                              const K = v.find((me) => me._id === J);
                              K &&
                                (K.fType == B.Pf.FILTER
                                  ? E.push(K.expr?.user)
                                  : $.push(`${K.key}`));
                            }
                          (h.filterAndGroupBy = V),
                            (h.completeQuery = `${0 != E.length ? E.join(" ") + " " : ""}${$.join(" ")}`),
                            (h.saved_section = k.key),
                            0 != E.length && (h.query = E.join(" ")),
                            0 != $.length &&
                              ((h.groupBy = $.join(" ")),
                              (this.sfgData.sfg_type = "group")),
                            0 !== Object.keys(h).length &&
                              ((this.filterObj = { ...this.filterObj, ...h }),
                              this.commonService.setFilter(this.filterObj)),
                            console.log(
                              "List view getViewMap filterbySaveSearch ",
                              h,
                            );
                        }
                      }
                      const [b, r, p, S, O] = (0, C.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let Q = [];
                      h.query && (Q = h.query);
                      let N = b,
                        ue = r || [];
                      (this.tableKeys = p || []),
                        (this.fieldViewIds = r || []),
                        this.commonService.setFieldViewsId(r),
                        this.commonService.setFieldProjection(N),
                        this.commonService.setTableKeys(this.tableKeys),
                        (this.fieldProjection = N);
                      let U = "",
                        Y = "",
                        z = "";
                      if (void 0 !== p && p.length > 0) {
                        let k = p.find((V) => 0 == V.elementType);
                        (Y = `${k.key} skip ${(this.activePage - 1) * this.limitFromViewMap}`),
                          (U =
                            null != this.limitFromViewMap
                              ? `${k.key} limit ${this.limitFromViewMap}`
                              : ""),
                          (z = null != m ? m : "");
                      }
                      this.commonService.setLimitAndSort(
                        this.limitFromViewMap,
                        m,
                      ),
                        e && (this.sfgData.sfg_type = "list"),
                        this.getViewData(Q, N, ue, Y, U, z);
                    },
                    (a) => {
                      console.log("!! error from read"),
                        (this.isListViewLoading = !1),
                        (this.tableLoading = !1),
                        clearTimeout(this.timeoutId),
                        (this.viewApiSuccess = !1);
                    },
                  );
              }
              getViewData(e, o, s, a, m, v) {
                let y = structuredClone(o);
                (this.isListViewLoading = !0),
                  (this.tableLoading = !0),
                  null == this.timeoutId && this.loaderFallBackCondition();
                let c = (0, C.ZN)(y, e, this.tableKeys, "", a, m, v);
                const h = this.commonService.getUserCredentials();
                if (
                  (null != this.filterObj.search &&
                    this.filterObj.search.length > 0 &&
                    this.tableKeys.forEach((r) => {
                      c[r.key].search = this.filterObj.search;
                    }),
                  null != this.filterObj.groupBy &&
                  this.filterObj.groupBy.length > 0 &&
                  "group" === this.sfgData.sfg_type
                    ? ((this.grpArr = this.filterObj.groupBy.split(" ")),
                      this.commonService.setGroupByArr(
                        structuredClone(this.grpArr),
                      ),
                      (this.currGrp = this.grpArr.shift()),
                      this.tableKeys.forEach((r) => {
                        c[r.key].groupBy =
                          r.key + " groupBy '" + this.currGrp + "'";
                      }))
                    : ((this.grpArr = []),
                      this.commonService.setGroupByArr(this.grpArr)),
                  this.tableKeys.forEach((r) => {
                    c[r.key] &&
                      c[r.key].query.length <= 0 &&
                      delete c[r.key].query;
                  }),
                  1 === this.tableKeys.length)
                ) {
                  const r = this.tableKeys[0].key;
                  (this.selectedNavbarField =
                    this.commonService.getClickedNavbarField()),
                    console.log(
                      "input for filter... updatedd ",
                      this.selectedNavbarField,
                    ),
                    c[r] &&
                      (c[r].query &&
                        c[r].search &&
                        c[r].groupBy &&
                        (c.paginator.groupBy = c[r].groupBy),
                      this.selectedNavbarField?.expr?.user &&
                        (c[r].query && c[r].query.length > 0
                          ? (c[r].query += this.selectedNavbarField?.expr?.user)
                          : ((0, C.p)(c[r].query) || 0 == c[r].query.length) &&
                            (c[r].query =
                              this.selectedNavbarField?.expr?.user)));
                }
                const b = {
                  orgs_id: h.orgId,
                  users_id: h.userId,
                  roles_id: h.roleId,
                  fields: c,
                  fieldViews: s,
                  collection: this.collection,
                  showHidden: this.showHiddenElement,
                };
                this.commonService.setDeleteTableItems([]),
                  this.commonService.setTableDataLoader(!0),
                  this.backendService.readv4(b).subscribe(
                    (r) => {
                      if (
                        (console.log("!! response from read"),
                        this.isPageChange || this.isGroupPage)
                      )
                        for (let p in this.gridsterPolicy.header)
                          null != this.gridsterPolicy.header[p][1240] &&
                            24 ==
                              this.gridsterPolicy.header[p][1240]
                                .valRepresentation &&
                            (this.isGroupPage
                              ? (this.groupResourceCount =
                                  r.result.data[
                                    this.gridsterPolicy.header[p].key
                                  ])
                              : ((this.gridsterPolicy.header[
                                  p
                                ][1240].itemCount = this.resourceCount),
                                (this.gridsterPolicy.header[
                                  p
                                ][1240].itemPerPage = this.resourcePerPage),
                                (this.gridsterPolicy.header[
                                  p
                                ][1240].pageNumber = this.activePage),
                                (this.gridsterPolicy.header[p] = {
                                  ...this.gridsterPolicy.header[p],
                                })));
                      else
                        (this.gridsterPolicy.header = structuredClone(
                          this.viewMap.header,
                        )),
                          (0, C.BD)(
                            this.gridsterPolicy.header,
                            r.result.fields,
                            r.result.fieldView,
                            r.result.data,
                            this.resourceCount,
                            this.resourcePerPage,
                            this.activePage,
                          );
                      (this.gridsterPolicy.body =
                        this.gridsterPolicy.body &&
                        0 != Object.keys(this.gridsterPolicy.body).length &&
                        "group" === this.sfgData.sfg_type &&
                        !this.isFilterApply &&
                        Array.isArray(r.result.data.listTable) &&
                        r.result.data.listTable.length > 0
                          ? this.gridsterPolicy.body
                          : structuredClone(this.viewMap.body)),
                        this.commonService.setTempFieldsAndFieldViews({
                          fields: r.result.fields,
                          fieldViews: r.result.fieldView,
                        }),
                        (0, C.BD)(
                          this.gridsterPolicy.body,
                          "list" == this.sfgData.sfg_type
                            ? r.result.fields
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fields,
                          "list" == this.sfgData.sfg_type
                            ? r.result.fieldView
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fieldViews,
                          r.result.data,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj,
                        ),
                        this.tableKeys.forEach((p) => {
                          this.groupByElements = r.result?.data
                            ? r.result?.data[p.key]
                            : [];
                        }),
                        Object.keys(this.gridsterPolicy.body).forEach((p) => {
                          if (this.gridsterPolicy.body[p].groupChild) {
                            const S = (0, C.a$)(
                              this.gridsterPolicy.body[p].fValue,
                              this.commonService,
                              this.gridsterPolicy.body[p].groupChild,
                              this.sfgData.sfg_type,
                              this.filterObj,
                              this.activeGroupbyPage,
                              this.groupResourceCount,
                            );
                            this.gridsterPolicy.body[p].fValue = S;
                          }
                        }),
                        (this.isFilterApply = !1),
                        (this.groupByElements = r.result.data),
                        this.grpArr.length > 0 &&
                          this.createSfgData(this.gridsterPolicy.body),
                        this.commonService.emitGridster(this.gridsterPolicy),
                        (0, C.fV)(this.commonService),
                        this.commonService.setMagicModeLoaderListener(!1),
                        this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1),
                        (this.isGroupPage = !1),
                        (this.activeGroupbyPage = 1);
                    },
                    (r) => {
                      this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1),
                        (this.tableLoading = !1),
                        clearTimeout(this.timeoutId);
                      let p = {};
                      (p[this.tableKeys[0].key] = null),
                        (0, C.BD)(
                          this.gridsterPolicy.body,
                          this.fields,
                          this.fieldViews,
                          p,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj,
                        ),
                        console.log("!! error from read", r);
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
                for (let o in e);
              }
              onPanelOpened(e) {
                this.groupByClicked(e);
              }
              onPanelClosed(e) {}
              groupByClicked(e = "") {
                let o = structuredClone(this.filterObj);
                if (void 0 !== this.currGrp) {
                  let s = o.query;
                  (s = s
                    ? "Others" == e.value
                      ? `(${s}) and ${this.currGrp} exists false`
                      : `(${s}) and ${this.currGrp} eq ${"string" == typeof e.value ? "'" + e.value + "'" : e.value}`
                    : "Others" == e.value
                      ? `${this.currGrp} exists false`
                      : `${this.currGrp} eq ${"string" == typeof e.value ? "'" + e.value + "'" : e.value}`),
                    (o = { ...o, query: s }),
                    this.grpArr && this.grpArr.length > 0
                      ? (o = { ...o, groupBy: this.grpArr.join(" ") })
                      : ((o = { ...o, groupBy: "" }),
                        (this.filterObj.groupBy = ""));
                }
                this.applyFilter(o);
              }
              addResourceModal(e) {
                this.isMagicModeEnabled ||
                  ((e.collection = this.collection),
                  this.dialog.open(D.B, {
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
                    .subscribe((s) => {
                      let a = this.commonService.getDeleteTableItems();
                      if (s && 0 != a.length) {
                        console.log("table items", a);
                        const m = this.commonService.getUserCredentials();
                        if ("removeAction" === s.element.key)
                          this.backendService
                            .delete({
                              orgs_id: m.orgId,
                              users_id: m.userId,
                              roles_id: m.roleId,
                              collection: this.collection,
                              resourceIds: a,
                            })
                            .subscribe(
                              (y) => {
                                let c = 0,
                                  h = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                y.data.forEach((b) => {
                                  B.UP.includes(b.status) || c++;
                                }),
                                  c > 0
                                    ? c === a.length
                                      ? ((h.data.isError = !0),
                                        (h.data.title =
                                          "Failed to delete records"))
                                      : ((h.data.isSuccess = !0),
                                        (h.data.title = `${a.length - c} out of the ${a.length} records deleted successfully`),
                                        this.applyFilter(this.filterObject))
                                    : ((h.data.isSuccess = !0),
                                      (h.data.title = `Record${c > 1 ? "s" : ""} deleted successfully`),
                                      this.applyFilter(this.filterObject)),
                                  this.snackBar.openFromComponent(P.B, h);
                              },
                              (y) => {
                                console.log("Error while deleting");
                                let c = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(P.B, {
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
                            y = a.map((h) => ({ state: 4, _id: h })),
                            c = {
                              orgs_id: m.orgId,
                              action: 1,
                              users_id: m.userId,
                              roles_id: m.roleId,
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
                              (h) => {
                                if ((0, C.wI)(h.data).success) {
                                  let r = 0,
                                    p = {
                                      duration: 5e3,
                                      horizontalPosition: "start",
                                      verticalPosition: "bottom",
                                      data: {},
                                    };
                                  h.data.forEach((S) => {
                                    B.UP.includes(S) || r++;
                                  }),
                                    r > 0
                                      ? ((p.data.isError = !0),
                                        r === a.length
                                          ? (p.data.title =
                                              "Failed to update records")
                                          : ((p.data.title = `${a.length - r} out of the ${a.length} records updated successfully`),
                                            this.applyFilter(
                                              this.filterObject,
                                            )))
                                      : ((p.data.isSuccess = !0),
                                        (p.data.title = `Record${r > 1 ? "s" : ""} updated successfully`),
                                        this.applyFilter(this.filterObject)),
                                    this.snackBar.openFromComponent(P.B, p);
                                } else {
                                  let r = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                  this.snackBar.openFromComponent(P.B, {
                                    ...r,
                                    data: {
                                      ...r.data,
                                      isError: !0,
                                      title:
                                        "Failed to archive records. Please check the status of the records.",
                                    },
                                  });
                                }
                              },
                              (h) => {
                                console.log("Error while updating");
                                let b = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(P.B, {
                                  ...b,
                                  data: {
                                    ...b.data,
                                    isError: !0,
                                    title: h.error.message,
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
                const [o, s, a, m, v] = (0, C.BT)(
                  this.viewMap,
                  {},
                  [],
                  [],
                  [],
                  {},
                );
                let y = [],
                  c = o,
                  h = s || [];
                (this.tableKeys = a || []),
                  (this.fieldViewIds = s || []),
                  this.commonService.setFieldViewsId(s),
                  this.commonService.setFieldProjection(c),
                  (this.fieldProjection = c);
                let b = "",
                  r = "",
                  p = "",
                  S = a.find((O) => 0 == O.elementType);
                (r = `${S.key} limit ${this.resourcePerPage}`),
                  (b = `${S.key} skip ${this.isGroupPage ? (this.activeGroupbyPage > 0 ? this.activeGroupbyPage - 1 : this.activeGroupbyPage) * this.resourcePerPage : (this.activePage > 0 ? this.activePage - 1 : this.activePage) * this.resourcePerPage}`),
                  null != this.sortInViewMap && (p = this.sortInViewMap),
                  void 0 !== a &&
                    a.length > 0 &&
                    (null != e.query && e.query?.length > 0
                      ? ((y = e.query), (this.filterObj.query = e.query))
                      : (this.filterObj.query = ""),
                    (this.filterObj.groupBy =
                      null != e.groupBy && e.groupBy?.length > 0
                        ? e.groupBy
                        : ""),
                    null != e.parameters && e.parameters
                      ? ((this.filterObj.search = ""),
                        e.parameters.forEach((O) => {
                          "value" == O.type
                            ? (this.filterObj.search += `${O.key} regex '${O.editableValue}' `)
                            : "operator" == O.type &&
                              (this.filterObj.search += `${O.key} `);
                        }))
                      : null != e.searchText &&
                        e.searchText.length > 0 &&
                        (this.filterObj.search = `name regex '${e.searchText}'`)),
                  this.getViewData(y, c, h, b, r, p);
              }
              loaderFallBackCondition() {
                this.timeoutId = setTimeout(() => {
                  this.tableLoading &&
                    (this.snackBar.openFromComponent(P.B, {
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
                }, B.Fb);
              }
              static #e = (this.ɵfac = function (o) {
                return new (o || l)(
                  t.Y36(j.v),
                  t.Y36(Z.v),
                  t.Y36(f.ux),
                  t.Y36(i.gz),
                  t.Y36(i.F0),
                  t.Y36(R.uw),
                );
              });
              static #t = (this.ɵcmp = t.Xpm({
                type: l,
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
                template: function (o, s) {
                  1 & o &&
                    (t.YNc(0, oe, 4, 12, "div", 0),
                    t.YNc(1, re, 2, 1, "div", 1),
                    t.YNc(2, ne, 1, 0, "div", 2),
                    t.YNc(3, ae, 1, 1, "mat-icon", 3)),
                    2 & o &&
                      (t.Q6J("ngIf", !s.isListViewLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", s.tableLoading && !s.isListViewLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", s.isListViewLoading && s.tableLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", !s.isListViewLoading && !s.viewApiSuccess));
                },
                dependencies: [_.mk, _.O5, ee.q, te.L, x.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:129.5px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:auto}.listViewFail[_ngcontent-%COMP%]{height:100%;width:100%;top:25%;left:30%;position:relative;height:40%;width:40%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;width:2rem;height:2rem}.loaderContainer[_ngcontent-%COMP%]{display:flex;height:90%;justify-content:center;align-items:center}.height-unset[_ngcontent-%COMP%]{height:unset!important}',
                ],
              }));
            }
            return l;
          })(),
        },
      ];
      let ce = (() => {
        class l {
          static #e = (this.ɵfac = function (o) {
            return new (o || l)();
          });
          static #t = (this.ɵmod = t.oAB({ type: l }));
          static #i = (this.ɵinj = t.cJS({
            imports: [i.Bz.forChild(le), i.Bz],
          }));
        }
        return l;
      })();
      var de = d(5253),
        he = d(3421);
      let pe = (() => {
        class l {
          static #e = (this.ɵfac = function (o) {
            return new (o || l)();
          });
          static #t = (this.ɵmod = t.oAB({ type: l }));
          static #i = (this.ɵinj = t.cJS({
            imports: [_.ez, ce, de.h, he.MainModule, x.Ps],
          }));
        }
        return l;
      })();
    },
    5013: (H, A, d) => {
      d.d(A, { L: () => R });
      var _ = d(8612),
        i = d(5879),
        C = d(4658),
        P = d(1896),
        F = d(6814),
        G = d(617),
        D = d(6311);
      function B(f, x) {
        if ((1 & f && i._UZ(0, "mat-icon", 9), 2 & f)) {
          const n = i.oxw(),
            u = n.$implicit,
            g = n.index,
            w = i.oxw();
          i.Q6J("svgIcon", w.getIcon(u, g));
        }
      }
      function M(f, x) {
        if ((1 & f && i._UZ(0, "mat-icon", 10), 2 & f)) {
          const n = i.oxw().index,
            u = i.oxw();
          i.Q6J(
            "ngClass",
            n === u.visibleCrumbs.length - 2 ? "frontArrowActive" : "",
          );
        }
      }
      function t(f, x) {
        if (1 & f) {
          const n = i.EpF();
          i.TgZ(0, "div", 11),
            i.NdJ("click", function () {
              const g = i.CHM(n),
                w = g.$implicit,
                T = g.index,
                I = i.oxw(2);
              return i.KtG(I.onClick(w, T, "hidden"));
            }),
            i._UZ(1, "mat-icon", 9),
            i.TgZ(2, "a", 12),
            i._uU(3),
            i.ALo(4, "slice"),
            i.qZA()();
        }
        if (2 & f) {
          const n = x.$implicit,
            u = i.oxw(2);
          i.xp6(1),
            i.Q6J("svgIcon", u.getIcon(n, 0)),
            i.xp6(2),
            i.Oqu(
              n.name && n.name.length > 25
                ? i.Dn7(4, 2, n.name, 0, 22) + "..."
                : n.name,
            );
        }
      }
      function j(f, x) {
        if (1 & f) {
          const n = i.EpF();
          i.TgZ(0, "span", 2)(1, "span", 2),
            i.YNc(2, B, 1, 1, "mat-icon", 3),
            i.TgZ(3, "a", 4),
            i.NdJ("click", function () {
              const g = i.CHM(n),
                w = g.$implicit,
                T = g.index,
                I = i.oxw();
              return i.KtG(I.onClick(w, T, "visible"));
            }),
            i._uU(4),
            i.ALo(5, "slice"),
            i.qZA(),
            i.YNc(6, M, 1, 1, "mat-icon", 5),
            i.TgZ(7, "mat-menu", 6, 7),
            i.YNc(9, t, 5, 6, "div", 8),
            i.qZA()()();
        }
        if (2 & f) {
          const n = x.$implicit,
            u = x.index,
            g = i.MAs(8),
            w = i.oxw();
          i.xp6(2),
            i.Q6J("ngIf", "..." != n.name && "" != n.url),
            i.xp6(1),
            i.Q6J(
              "ngClass",
              u === w.visibleCrumbs.length - 1
                ? "leadingCrumb"
                : "" != n.url
                  ? "trailingCrumb"
                  : "accordionCrumb",
            )("matMenuTriggerFor", "..." == n.name ? g : null),
            i.xp6(1),
            i.Oqu(
              n.name && n.name.length > 25
                ? i.Dn7(5, 6, n.name, 0, 22) + "..."
                : n.name,
            ),
            i.xp6(2),
            i.Q6J("ngIf", u != w.visibleCrumbs.length - 1),
            i.xp6(3),
            i.Q6J("ngForOf", w.hiddenCrumbs);
        }
      }
      const Z = function (f) {
        return { "margin-inline": f };
      };
      let R = (() => {
        class f {
          constructor(n, u) {
            (this.commonService = n),
              (this.router = u),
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
                let u = sessionStorage.getItem("poppedItem");
                if (null != u) {
                  let g = JSON.parse(u);
                  this.poppedItems = g;
                }
              }
              if (null != n) {
                let u = JSON.parse(n);
                (this.breadcrumb = u),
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
            (this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1]),
              (this.breadCrumbSubscription = this.commonService
                .getBreadcrumbListener()
                .subscribe((n) => {
                  (this.breadcrumb = this.commonService.breadcrumb),
                    (this.visibleCrumbs = this.commonService.visibleCrumb),
                    (this.hiddenCrumbs = this.commonService.hiddenCrumb),
                    (this.poppedItems = this.commonService.poppedItem),
                    (this.lastCrumb =
                      this.breadcrumb[this.breadcrumb.length - 1]);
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
                ));
          }
          ngOnChanges(n) {}
          getIcon(n, u) {
            let g = "";
            return (
              "list" == n.url && (g = "listBreadcrumb"),
              "list" == n.url &&
                u === this.visibleCrumbs.length - 1 &&
                (g = "listBreadcrumbBlue"),
              "detail" == n.url && (g = "detailBreadcrumb"),
              "detail" == n.url &&
                u === this.visibleCrumbs.length - 1 &&
                (g = "detailBreadcrumbBlue"),
              "graphical" == n.url && (g = "canvasBreadcrumb"),
              "graphical" == n.url &&
                u === this.visibleCrumbs.length - 1 &&
                (g = "canvasBreadcrumbBlue"),
              g
            );
          }
          onClick(n, u, g) {
            if (
              "..." != n.name &&
              (this.lastCrumb.url != n.url ||
                !(0, _.JB)(this.lastCrumb.params, n.params))
            ) {
              const w = n.url,
                T = this.commonService.getMagicMode();
              let I = n.params;
              T && (I = { ...I, magic: !0 }),
                this.router
                  .navigateByUrl("/loader", { skipLocationChange: !0 })
                  .then(() => {
                    this.router.navigate([w], { queryParams: I });
                  }),
                "visible" == g
                  ? (this.breadcrumb = this.breadcrumb.slice(
                      0,
                      this.hiddenCrumbs.length + u + 1,
                    ))
                  : "hidden" == g &&
                    (this.breadcrumb = this.breadcrumb.slice(0, u + 2)),
                this.commonService.setBreadcrumb(this.breadcrumb);
            }
          }
          static #e = (this.ɵfac = function (u) {
            return new (u || f)(i.Y36(C.v), i.Y36(P.F0));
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
            template: function (u, g) {
              1 & u &&
                (i.TgZ(0, "div", 0), i.YNc(1, j, 10, 10, "span", 1), i.qZA()),
                2 & u &&
                  (i.Q6J("ngStyle", i.VKq(2, Z, g.margin + "px")),
                  i.xp6(1),
                  i.Q6J("ngForOf", g.visibleCrumbs));
            },
            dependencies: [F.mk, F.sg, F.O5, F.PC, G.Hw, D.VK, D.p6, F.OU],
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
