"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [498],
  {
    7498: ($, A, u) => {
      u.r(A), u.d(A, { ListViewModule: () => se });
      var S = u(6814),
        o = u(1896),
        w = u(8612),
        P = u(5500),
        k = u(5313),
        G = u(1811),
        B = u(6970),
        M = u(268),
        t = u(5879),
        V = u(4658),
        F = u(7462),
        D = u(7700),
        L = u(2939),
        f = u(617),
        O = u(6223),
        r = u(9206),
        n = u(2434),
        p = u(4898);
      function C(d, T) {
        if (1 & d) {
          const e = t.EpF();
          t.TgZ(0, "app-chips", 12),
            t.NdJ("chipRemoved", function (i) {
              t.CHM(e);
              const a = t.oxw();
              return t.KtG(a.handleChipRemoved(i));
            }),
            t.qZA();
        }
        if (2 & d) {
          const e = t.oxw();
          t.Q6J("chips", e.chips)("element", e.element);
        }
      }
      const x = function (d) {
        return { error: d };
      };
      let I = (() => {
        class d {
          constructor(e, s, i, a, h) {
            (this.router = e),
              (this.commonService = s),
              (this.backendService = i),
              (this.dialogRef = a),
              (this.snackbar = h),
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
              (console.log("called callAPI in inviteModal"),
              6 == this.element.fType ||
                3 == this.element.fType ||
                8 == this.element.fType ||
                7 == this.element.fType)
            ) {
              console.log("element in dropdown callAPI", this.element);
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
                  console.log(
                    "result from dropdown API",
                    i.result.data.listTable,
                  ),
                    (i.result.data.listTable = i.result.data.listTable.map(
                      (a) =>
                        a._id && a.name ? { key: a._id, name: a.name } : a,
                    )),
                    (this.element.valueOptions = i.result.data.listTable),
                    console.log(
                      "valueOptions from dropdown API",
                      i.result.data.listTable,
                    );
                });
            }
          }
          callDropDownCta(e) {
            console.log("call dropdown cta called", e);
          }
          convertToChip(e) {
            const s = e;
            if ("Enter" === s.key) {
              s.preventDefault();
              const i = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                h = s.target.value.trim();
              if (i.test(h)) {
                this.chips.push(h),
                  (this.inputValue = ""),
                  (this.emailValid = !0);
                const v = document.querySelector(".textArea");
                v && (v.scrollTop = v.scrollHeight);
              } else
                (this.emailValid = !1), console.log("Invalid email address");
            }
          }
          removeChip(e) {
            (this.chips = this.chips.filter((s) => s !== e)),
              console.log("Chipsss", this.chips);
          }
          handleChipAdded(e) {
            this.chips.push(e), console.log("chipssss", this.chips);
          }
          handleChipRemoved(e) {
            this.chips = this.chips.filter((s) => s !== e);
          }
          inviteClicked() {
            (this.selectedRole = this.element.fValue),
              console.log("Invite clicked", this.element.fValue);
            const e = this.commonService.getUserCredentials();
            console.log("userCredentials", e, this.chips);
            const s = {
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
            console.log("Api input for sendlink", s),
              this.backendService.sendLink(s).subscribe((i) => {
                console.log("Send link called", i);
                for (let a in i.body.data) {
                  console.log("data from array", i.body.data[a]);
                  const h = i.body.data.map((g) => g.status),
                    v = h.every((g) => g === M.wO || g === M.oo),
                    y = h.every(
                      (g) =>
                        g === M.y3 ||
                        g === M.WY ||
                        g === M.xe ||
                        g === M.Hi ||
                        g === M.be,
                    ),
                    c = h.filter((g) => g !== M.wO && g !== M.oo).length,
                    m = i.body.data.length;
                  return v
                    ? (console.log("Sendlink api status: Total success", m),
                      this.snackbar.openFromComponent(P.B, {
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
                      ? (console.log("Sendlink api status: Total failure", m),
                        void this.snackbar.openFromComponent(P.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isError: !0,
                            message: "Failed to send emails",
                            title: "Error!",
                          },
                        }))
                      : (console.log(
                          `Sendlink api status: Number of failed statuses: ${c} ${m}`,
                        ),
                        this.snackbar.openFromComponent(P.B, {
                          duration: 5e5,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Success",
                            message: `${m - c} out of the ${m} emails were sent successfully`,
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
            return new (s || d)(
              t.Y36(o.F0),
              t.Y36(V.v),
              t.Y36(F.v),
              t.Y36(D.so),
              t.Y36(L.ux),
            );
          });
          static #t = (this.ɵcmp = t.Xpm({
            type: d,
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
                t.YNc(7, C, 1, 2, "app-chips", 6),
                t.TgZ(8, "textarea", 7),
                t.NdJ("ngModelChange", function (h) {
                  return (i.inputValue = h);
                })("keydown.enter", function (h) {
                  return i.convertToChip(h);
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
                  )("ngClass", t.VKq(7, x, !i.emailValid)),
                  t.xp6(2),
                  t.Q6J("element", i.element)(
                    "magicModeEnabled",
                    i.magicModeEnabled,
                  ),
                  t.xp6(2),
                  t.Q6J("element", i.inviteBtn));
            },
            dependencies: [S.mk, S.O5, f.Hw, O.Fj, O.JJ, O.On, r.r, n.k, p.J],
            styles: [
              ".inviteModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040}.wholeModal[_ngcontent-%COMP%]{height:264px;width:250px;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529}.inviteModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:end;align-items:center;box-shadow:0 0 4px #00000040}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.textArea[_ngcontent-%COMP%]{width:200px;height:72px;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:flex-start;border:1px solid #adb5bd;border-radius:4px;padding:5px;overflow:auto;position:relative}.textArea[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb{margin-right:14px}.textArea[_ngcontent-%COMP%]:has(.input-span:focus){border:2px solid #326ee9}.chip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;padding:2px 5px;background-color:#fff;border:1px solid #adb5bd;border-radius:25px;margin:2px;height:24px;font-size:12px;padding-inline-start:8px}.input-span.error[_ngcontent-%COMP%]{border:1px solid red;height:26px;overflow:hidden;border-radius:16px;line-height:12px;margin-top:1px}.dropdownElement[_ngcontent-%COMP%]{width:100%}.input-span[_ngcontent-%COMP%]{outline:none;resize:none;font-size:.75rem;flex-grow:1;min-width:10px;border:none;padding:5px;box-sizing:border-box;width:auto;color:#6c757d;height:100%}.input-span[_ngcontent-%COMP%]:hover{background-color:#f8f9fa}.button[_ngcontent-%COMP%]{width:200px;height:24.45px;gap:24px;opacity:0px}.inviteModalBody[_ngcontent-%COMP%]{height:183px;display:grid;align-items:center;justify-content:center}.inviteButton[_ngcontent-%COMP%]{height:32px;width:52px;background:transparent;color:#326ee9;border:1px solid #326ee9;border-radius:4px;margin-right:16px}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.dropDownOpen[_ngcontent-%COMP%]{transform:rotate(180deg)}.dropDownClose[_ngcontent-%COMP%]{transform:rotate(0)}.dropdownIcon[_ngcontent-%COMP%]{stroke:#495057;width:.75rem}.disabled[_ngcontent-%COMP%]   .dropdownIcon[_ngcontent-%COMP%]{stroke:#adb5bd}.labelAndIcon[_ngcontent-%COMP%]{display:flex;width:17.6ch;max-width:23ch}.maxWidth[_ngcontent-%COMP%]{max-width:12.5rem}.dropdownContainer[_ngcontent-%COMP%]{display:flex;width:100%;height:1.5rem;max-width:100%;min-width:100%;justify-content:center}.dropdownContainer[_ngcontent-%COMP%]   .dropdownLabel[_ngcontent-%COMP%]{font-size:.75rem;color:#6c757d;margin-right:4px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.dropdown[_ngcontent-%COMP%]{display:flex;justify-content:space-between;width:100%}.dropDownInputField[_ngcontent-%COMP%]     .mat-mdc-text-field-wrapper.mdc-text-field--outlined .mat-mdc-form-field-infix{padding-top:0!important}.matOptions[_ngcontent-%COMP%]{height:2rem}.matOptions[_ngcontent-%COMP%]     .mdc-list-item__primary-text{width:100%;display:flex;justify-content:center}  .mdc-text-field--outlined{--mdc-outlined-text-field-focus-outline-color: var( --textbox-border-active-color );--mdc-outlined-text-field-outline-color: var(--textbox-border-color);--mdc-outlined-text-field-hover-outline-color: var( --textbox-border-hover-color );--mdc-outlined-text-field-disabled-outline-color: var( --textbox-border-disabled-color )}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.buttonLoader[_ngcontent-%COMP%]{margin:0 auto;width:30px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/7px 7px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 6px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}.input-span[_ngcontent-%COMP%]::placeholder{color:#adb5bd}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}",
            ],
          }));
        }
        return d;
      })();
      var U = u(2915),
        j = u(796),
        N = u(5013);
      function Q(d, T) {
        if (
          (1 & d &&
            (t.TgZ(0, "div", 7),
            t._UZ(1, "app-breadcrumb")(2, "app-ui-builder", 8),
            t.qZA()),
          2 & d)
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
      function Y(d, T) {
        if (
          (1 & d &&
            (t.TgZ(0, "div", 9), t._UZ(1, "app-ui-builder", 10), t.qZA()),
          2 & d)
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
      const z = function (d) {
        return { "height-unset": d };
      };
      function H(d, T) {
        if (
          (1 & d &&
            (t.TgZ(0, "div", 4),
            t.YNc(1, Q, 3, 7, "div", 5),
            t.YNc(2, Y, 2, 8, "div", 6),
            t.qZA()),
          2 & d)
        ) {
          const e = t.oxw();
          t.Q6J("ngClass", t.VKq(3, z, e.tableLoading)),
            t.xp6(1),
            t.Q6J("ngIf", !e.isMagicModeEnabled),
            t.xp6(1),
            t.Q6J("ngIf", !e.tableLoading);
        }
      }
      function q(d, T) {
        1 & d && (t.TgZ(0, "div", 11), t._UZ(1, "mat-icon", 12), t.qZA()),
          2 & d && (t.xp6(1), t.Q6J("svgIcon", "buttonLoader"));
      }
      function W(d, T) {
        1 & d && t._UZ(0, "div", 13);
      }
      function X(d, T) {
        1 & d && t._UZ(0, "mat-icon", 14),
          2 & d && t.Q6J("svgIcon", "listViewFail");
      }
      const ee = [
        {
          path: "",
          component: (() => {
            class d {
              constructor(e, s, i, a, h, v) {
                (this.commonService = e),
                  (this.backendService = s),
                  (this.snackBar = i),
                  (this.activatedRoute = a),
                  (this.route = h),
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
                  (this.element = this.gridsterPolicy.body.childs);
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
                  (this.applyFilterSubscription = this.commonService
                    .getApplyFilterListener()
                    .subscribe((e) => {
                      (this.sfgData.sfg_type =
                        e.groupBy.length > 0 ? "group" : "list"),
                        (this.isListViewLoading = !0),
                        console.log("groupby check....", structuredClone(e)),
                        this.commonService.setFilter(e),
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
                        (this.isMagicModeEnabled = e.isMagicEnabled);
                    })),
                  (this.groupByPaginationSubscription = this.commonService
                    .getGroupbyPagination()
                    .subscribe((e) => {
                      if (null != e.group) {
                        console.log("asdasd", e),
                          (this.groupResourceCount = e.group.fValue),
                          console.log(
                            "updated fvalue",
                            this.groupResourceCount,
                          ),
                          (this.activeGroupbyPage = e.page),
                          (this.isGroupPage = !0);
                        let s = {
                          count: e.group.count,
                          value: e.group.value,
                          name: e.group.name,
                          groupby: e.group.groupby,
                          check: e.group.check,
                          paginator: e.group.paginator,
                        };
                        e.group.parent && (s.parent = e.group.parent),
                          console.log(
                            this.activeGroupbyPage,
                            "fvalueee asdasd from getgroupby",
                            s,
                          ),
                          this.commonService.setSelectedGroupBy(s),
                          this.commonService.setExpansionOpenGroupBy(s),
                          console.log(
                            "applying filter ffilterobj",
                            this.filterObject,
                          );
                      }
                    })),
                  (this.paginatorSubscription = this.commonService
                    .getPageListener()
                    .subscribe((e) => {
                      console.log(
                        "....inside page listener",
                        this.filterObject,
                      ),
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
                        0 == e.cta.click?.type &&
                        this.ctaFunctionCaller(e);
                    })),
                  (this.groupByExpansionSubscription = this.commonService
                    .getExpansionOpenGroupBy()
                    .subscribe((e) => {
                      (this.isGroupPage = !0),
                        console.log(
                          "Value in get Expansion open groupby ",
                          structuredClone(e),
                          " curr group ",
                          this.currGrp,
                        );
                      const s = this.commonService.getSelectedGroupBy();
                      console.log("Previous selected groupby ", s),
                        null != s &&
                          this.commonService.setPreviousSelectedGroupBy(s),
                        (this.gridsterPolicy.body = structuredClone(
                          this.gridsterPolicy.body,
                        )),
                        (this.filterObj = e.groupby);
                      const i = e.groupby.groupBy.split(" ");
                      0 != i.length && (this.currGrp = i[0]),
                        (this.grpArr = i.slice(1)),
                        console.log("Group array in expansion ", this.grpArr),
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
                  this.commonService.setItemsPerPage(null);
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
                    (i) => {
                      console.log("!! response from read", i),
                        (this.viewMap = i.result.viewmaps[0].view),
                        (this.viewMapId = i.result.viewmaps[0]._id),
                        (this.sourceCollection = i.result.viewmaps[0].source),
                        (this.limitFromViewMap =
                          i.result.viewmaps[0].lmt || 10),
                        (this.resourcePerPage = this.limitFromViewMap);
                      let a = i.result.viewmaps[0].srt;
                      (this.sortInViewMap = a),
                        this.commonService.setItemsPerPage(
                          this.limitFromViewMap,
                        ),
                        this.commonService.setCompleteViewMap(
                          i.result.viewmaps[0],
                        ),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId,
                        );
                      const [v, y, c, m, g] = (0, w.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let b = v,
                        _ = y || [];
                      (this.tableKeys = c || []),
                        (this.fieldViewIds = y || []),
                        this.commonService.setFieldViewsId(y),
                        this.commonService.setFieldProjection(b),
                        (this.fieldProjection = b);
                      let E = "",
                        R = "",
                        K = "";
                      if (void 0 !== c && c.length > 0) {
                        console.log("tableKeystableKeystableKeys ", c);
                        let Z = c.find(
                          (J) => (
                            console.log("tableKeystableKeystableKeys  ", J),
                            0 == J.elementType
                          ),
                        );
                        console.log("tableKeystableKeystableKeys  ", Z),
                          (R = `${Z.key} skip ${(this.activePage - 1) * this.limitFromViewMap}`),
                          (E =
                            null != this.limitFromViewMap
                              ? `${Z.key} limit ${this.limitFromViewMap}`
                              : ""),
                          (K = null != a ? a : "");
                      }
                      this.getViewData([], b, _, R, E, K);
                    },
                    (i) => {
                      console.log("!! error from read", i),
                        (this.isListViewLoading = !1),
                        (this.viewApiSuccess = !1);
                    },
                  );
              }
              getViewData(e, s, i, a, h, v) {
                console.log(
                  "input in get view data....",
                  structuredClone(a),
                  structuredClone(h),
                  this.tableKeys,
                  e,
                );
                let c = (0, w.ZN)(s, e, this.tableKeys, "", a, h, v);
                console.log("newFIELDDATA IN GETVIEWDATA", c);
                const m = this.commonService.getUserCredentials();
                if (
                  (null != this.filterObj.search &&
                    this.filterObj.search.length > 0 &&
                    this.tableKeys.forEach((l) => {
                      c[l.key].search = this.filterObj.search;
                    }),
                  null != this.filterObj.groupBy &&
                  this.filterObj.groupBy.length > 0
                    ? ((this.grpArr = this.filterObj.groupBy.split(" ")),
                      console.log(
                        "GrpArr view data",
                        structuredClone(this.grpArr),
                      ),
                      this.commonService.setGroupByArr(
                        structuredClone(this.grpArr),
                      ),
                      (this.currGrp = this.grpArr.shift()),
                      this.tableKeys.forEach((l) => {
                        c[l.key].groupBy =
                          l.key + " groupBy '" + this.currGrp + "'";
                      }),
                      console.log("group......", structuredClone(this.grpArr)))
                    : ((this.grpArr = []),
                      this.commonService.setGroupByArr(this.grpArr)),
                  this.tableKeys.forEach((l) => {
                    c[l.key] &&
                      c[l.key].query.length <= 0 &&
                      delete c[l.key].query;
                  }),
                  1 === this.tableKeys.length)
                ) {
                  const l = this.tableKeys[0].key;
                  c.paginator &&
                    c[l] &&
                    (console.log("input for filter... updatedd"),
                    (c.paginator = { _id: 1 }),
                    c[l].query && (c.paginator.query = c[l].query),
                    c[l].search && (c.paginator.search = c[l].search),
                    c[l].groupBy && (c.paginator.groupBy = c[l].groupBy));
                }
                const g = {
                  orgs_id: m.orgId,
                  users_id: m.userId,
                  roles_id: m.roleId,
                  fields: c,
                  fieldViews: i,
                  collection: this.collection,
                  showHidden: this.showHiddenElement,
                };
                console.log("input in read...", structuredClone(g)),
                  this.commonService.setDeleteTableItems([]),
                  this.commonService.setTableDataLoader(!0),
                  this.backendService.readv4(g).subscribe(
                    (l) => {
                      if (
                        (console.log("!! response from read", l),
                        l.result.data &&
                          console.log(
                            "$DATA ",
                            l.result.data,
                            this.isGroupPage,
                            this.isPageChange,
                            this.resourceCount,
                            this.activePage,
                          ),
                        this.isPageChange || this.isGroupPage)
                      ) {
                        for (let b in this.gridsterPolicy.header)
                          if (
                            (console.log(
                              "CHANGE PAGE ",
                              b,
                              this.gridsterPolicy.header[b],
                            ),
                            null != this.gridsterPolicy.header[b][1240] &&
                              24 ==
                                this.gridsterPolicy.header[b][1240]
                                  .valRepresentation)
                          )
                            if (this.isGroupPage) {
                              let _ = this.gridsterPolicy.header[b].key;
                              console.log("updated fvalue key", _),
                                console.log("keey", _),
                                (this.groupResourceCount = l.result.data[_]);
                            } else
                              console.log("heaer", b),
                                (this.gridsterPolicy.header[b][1240].itemCount =
                                  this.resourceCount),
                                (this.gridsterPolicy.header[
                                  b
                                ][1240].itemPerPage = this.resourcePerPage),
                                (this.gridsterPolicy.header[
                                  b
                                ][1240].pageNumber = this.activePage),
                                (this.gridsterPolicy.header[b] = {
                                  ...this.gridsterPolicy.header[b],
                                });
                      } else
                        (this.gridsterPolicy.header = structuredClone(
                          this.viewMap.header,
                        )),
                          (0, w.BD)(
                            this.gridsterPolicy.header,
                            l.result.fields,
                            l.result.fieldView,
                            l.result.data,
                            this.resourceCount,
                            this.resourcePerPage,
                            this.activePage,
                          );
                      (this.gridsterPolicy.body =
                        this.gridsterPolicy.body &&
                        0 != Object.keys(this.gridsterPolicy.body).length &&
                        "group" === this.sfgData.sfg_type &&
                        !this.isFilterApply &&
                        Array.isArray(l.result.data.listTable) &&
                        l.result.data.listTable.length > 0
                          ? this.gridsterPolicy.body
                          : structuredClone(this.viewMap.body)),
                        console.log(
                          "list view data...",
                          structuredClone(this.viewMap.body),
                        ),
                        "list" === this.sfgData.sfg_type &&
                          this.commonService.setTempFieldsAndFieldViews({
                            fields: l.result.fields,
                            fieldViews: l.result.fieldView,
                          }),
                        (0, w.BD)(
                          this.gridsterPolicy.body,
                          "list" == this.sfgData.sfg_type
                            ? l.result.fields
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fields,
                          "list" == this.sfgData.sfg_type
                            ? l.result.fieldView
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fieldViews,
                          l.result.data,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.sfg_type,
                          this.filterObj,
                        ),
                        this.tableKeys.forEach((b) => {
                          this.groupByElements = l.result?.data
                            ? l.result?.data[b.key]
                            : [];
                        }),
                        Object.keys(this.gridsterPolicy.body).forEach((b) => {
                          if (this.gridsterPolicy.body[b].groupChild) {
                            const _ = (0, w.a$)(
                              this.gridsterPolicy.body[b].fValue,
                              this.commonService,
                              this.gridsterPolicy.body[b].groupChild,
                              this.sfgData.sfg_type,
                              this.filterObj,
                              this.activeGroupbyPage,
                              this.groupResourceCount,
                            );
                            console.log(
                              "Updated fValue in getViewData ",
                              _,
                              this.activeGroupbyPage,
                              this.groupResourceCount,
                            ),
                              (this.gridsterPolicy.body[b].fValue = _);
                          }
                        }),
                        (this.isFilterApply = !1),
                        (this.groupByElements = l.result.data),
                        this.grpArr.length > 0 &&
                          this.createSfgData(this.gridsterPolicy.body),
                        this.commonService.emitGridster(this.gridsterPolicy),
                        (0, w.fV)(this.commonService),
                        console.log(
                          "LIST VIEW GRIDster Policy ",
                          structuredClone(this.gridsterPolicy),
                          structuredClone(this.groupByElements),
                        ),
                        this.commonService.setMagicModeLoaderListener(!1),
                        this.commonService.setTableDataLoader(!1),
                        (this.tableLoading = !1),
                        (this.isListViewLoading = !1),
                        (this.isGroupPage = !1),
                        (this.activeGroupbyPage = 1);
                    },
                    (l) => {
                      (this.tableLoading = !1),
                        this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1),
                        console.log("!! error from read", l);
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
                for (let s in e) console.log("inside createSfgData", e[s]);
              }
              onPanelOpened(e) {
                console.log("Panel opened:", e), this.groupByClicked(e);
              }
              onPanelClosed(e) {
                console.log("Panel closed:", e);
              }
              groupByClicked(e = "") {
                let s = structuredClone(this.filterObj);
                if (
                  (console.log(
                    "Apply filter in groupby clicked ",
                    this.applyFilterObj,
                    this.currGrp,
                    structuredClone(this.grpArr),
                  ),
                  void 0 !== this.currGrp)
                ) {
                  let i = s.query;
                  console.log("Query to be extended ", i, this.currGrp),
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
                console.log("second level groupby...", structuredClone(s)),
                  this.applyFilter(s);
              }
              addResourceModal(e) {
                this.isMagicModeEnabled ||
                  ((e.collection = this.collection),
                  this.dialog.open(G.B, {
                    height: "75vh",
                    width: "60vw",
                    data: e,
                  }));
              }
              inviteModal(e) {
                this.isMagicModeEnabled ||
                  ((e.collection = this.collection),
                  console.log("element for invite popup", e),
                  this.dialog.open(I, {
                    height: "265px",
                    width: "250px",
                    data: e,
                  }));
              }
              actionClicked(e) {
                this.isMagicModeEnabled ||
                  this.dialog
                    .open(U.d, { height: "10rem", width: "25rem", data: e })
                    .afterClosed()
                    .subscribe((i) => {
                      let a = this.commonService.getDeleteTableItems();
                      if (i && 0 != a.length) {
                        console.log("table items", a, " result ", i);
                        const h = this.commonService.getUserCredentials();
                        if ("removeAction" === i.element.key)
                          this.backendService
                            .delete({
                              orgs_id: h.orgId,
                              users_id: h.userId,
                              roles_id: h.roleId,
                              collection: this.collection,
                              resourceIds: a,
                            })
                            .subscribe(
                              (y) => {
                                let c = 0,
                                  m = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                y.data.forEach((g) => {
                                  B.UP.includes(g.status) || c++;
                                }),
                                  c > 0
                                    ? c === a.length
                                      ? ((m.data.isError = !0),
                                        (m.data.title =
                                          "Failed to delete records"))
                                      : ((m.data.isSuccess = !0),
                                        (m.data.title = `${a.length - c} out of the ${a.length} records deleted successfully`),
                                        this.applyFilter(this.filterObject))
                                    : ((m.data.isSuccess = !0),
                                      (m.data.title = `Record${c > 1 ? "s" : ""} deleted successfully`),
                                      this.applyFilter(this.filterObject)),
                                  this.snackBar.openFromComponent(P.B, m);
                              },
                              (y) => {
                                console.log("Error while deleting"),
                                  console.log(y);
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
                        else if ("archiveAction" === i.element.key) {
                          console.log(
                            "table items archive...",
                            structuredClone(i),
                          );
                          const v = this.commonService.getDbConfig(),
                            y = a.map((m) => ({ state: 4, _id: m }));
                          console.log("archivedata", y);
                          const c = {
                            orgs_id: h.orgId,
                            action: 1,
                            users_id: h.userId,
                            roles_id: h.roleId,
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
                              (m) => {
                                let g = 0,
                                  l = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                m.data.forEach((b) => {
                                  B.UP.includes(b) || g++;
                                }),
                                  g > 0
                                    ? ((l.data.isError = !0),
                                      g === a.length
                                        ? (l.data.title =
                                            "Failed to update records")
                                        : ((l.data.title = `${a.length - g} out of the ${a.length} records updated successfully`),
                                          this.applyFilter(this.filterObject)))
                                    : ((l.data.isSuccess = !0),
                                      (l.data.title = `Record${g > 1 ? "s" : ""} updated successfully`),
                                      this.applyFilter(this.filterObject)),
                                  this.snackBar.openFromComponent(P.B, l);
                              },
                              (m) => {
                                console.log("Error while updating"),
                                  console.log(m);
                                let g = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(P.B, {
                                  ...g,
                                  data: {
                                    ...g.data,
                                    isError: !0,
                                    title: m.error.message,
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
                console.log(
                  "apply filter in list view",
                  structuredClone(e),
                  structuredClone(this.filterObj),
                ),
                  this.applyFilterObj || (this.applyFilterObj = e);
                const [s, i, a, h, v] = (0, w.BT)(
                  this.viewMap,
                  {},
                  [],
                  [],
                  [],
                  {},
                );
                let y = [],
                  c = s,
                  m = i || [];
                (this.tableKeys = a || []),
                  (this.fieldViewIds = i || []),
                  this.commonService.setFieldViewsId(i),
                  this.commonService.setFieldProjection(c),
                  (this.fieldProjection = c);
                let g = "",
                  l = "",
                  b = "",
                  _ = a.find((E) => 0 == E.elementType);
                (l = `${_.key} limit ${this.resourcePerPage}`),
                  console.log("aaactivegroupage", this.activeGroupbyPage),
                  (g = `${_.key} skip ${this.isGroupPage ? (this.activeGroupbyPage > 0 ? this.activeGroupbyPage - 1 : this.activeGroupbyPage) * this.resourcePerPage : (this.activePage > 0 ? this.activePage - 1 : this.activePage) * this.resourcePerPage}`),
                  null != this.sortInViewMap && (b = this.sortInViewMap),
                  void 0 !== a &&
                    a.length > 0 &&
                    (null != e.query && e.query?.length > 0
                      ? ((y = e.query), (this.filterObj.query = e.query))
                      : (this.filterObj.query = ""),
                    (this.filterObj.groupBy =
                      null != e.groupBy && e.groupBy?.length > 0
                        ? e.groupBy
                        : ""),
                    (this.filterObj.search =
                      null != e.searchText && e.searchText.length > 0
                        ? `${"fields" == this.collection ? "label" : "name"} regex '${e.searchText}'`
                        : null != e.search && e.search.length > 0
                          ? e.search
                          : "")),
                  this.getViewData(y, c, m, g, l, b);
              }
              createFields(e, s) {
                const i = this.commonService.getUserCredentials();
                this.backendService
                  .write({
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    data: e,
                    viewMapId: "00000001",
                    source: "fields",
                  })
                  .subscribe(
                    (h) => {
                      console.log("!! response from write", h),
                        this.snackBar.openFromComponent(
                          P.B,
                          (0, w.Wq)(
                            h.data || [{ isSuccess: !0 }],
                            h.message || h.body.message,
                            "create",
                          ),
                        ),
                        this.createFieldViews(s, h.savedData);
                    },
                    (h) => {
                      console.log("!! error from write", h),
                        this.snackBar.openFromComponent(
                          P.B,
                          (0, w.Wq)([], h.error.message, "create"),
                        );
                    },
                  );
              }
              createFieldViews(e, s) {
                const i = this.commonService.getUserCredentials();
                this.backendService
                  .write({
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    data: { name: s._id, fields_id: s._id, view: e },
                    source: "fieldviews",
                  })
                  .subscribe(
                    (h) => {
                      console.log("!! response from write", h),
                        this.snackBar.openFromComponent(
                          P.B,
                          (0, w.Wq)(
                            h.data || [{ isSuccess: !0 }],
                            h.message || h.body.message,
                            "create",
                          ),
                        );
                    },
                    (h) => {
                      console.log("!! error from write", h),
                        this.snackBar.openFromComponent(
                          P.B,
                          (0, w.Wq)([], h.error.message, "create"),
                        );
                    },
                  );
              }
              static #e = (this.ɵfac = function (s) {
                return new (s || d)(
                  t.Y36(V.v),
                  t.Y36(F.v),
                  t.Y36(L.ux),
                  t.Y36(o.gz),
                  t.Y36(o.F0),
                  t.Y36(D.uw),
                );
              });
              static #t = (this.ɵcmp = t.Xpm({
                type: d,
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
                template: function (s, i) {
                  1 & s &&
                    (t.YNc(0, H, 3, 5, "div", 0),
                    t.YNc(1, q, 2, 1, "div", 1),
                    t.YNc(2, W, 1, 0, "div", 2),
                    t.YNc(3, X, 1, 1, "mat-icon", 3)),
                    2 & s &&
                      (t.Q6J("ngIf", !i.isListViewLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", i.tableLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", i.isListViewLoading && !i.tableLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", !i.isListViewLoading && !i.viewApiSuccess));
                },
                dependencies: [S.mk, S.O5, j.q, N.L, f.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:129.5px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.listViewFail[_ngcontent-%COMP%]{height:100%;width:100%;top:25%;left:30%;position:relative;height:40%;width:40%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;width:2rem;height:2rem}.loaderContainer[_ngcontent-%COMP%]{display:flex;height:90%;justify-content:center;align-items:center}.height-unset[_ngcontent-%COMP%]{height:unset!important}',
                ],
              }));
            }
            return d;
          })(),
        },
      ];
      let te = (() => {
        class d {
          static #e = (this.ɵfac = function (s) {
            return new (s || d)();
          });
          static #t = (this.ɵmod = t.oAB({ type: d }));
          static #i = (this.ɵinj = t.cJS({
            imports: [o.Bz.forChild(ee), o.Bz],
          }));
        }
        return d;
      })();
      var ie = u(512),
        oe = u(6372);
      let se = (() => {
        class d {
          static #e = (this.ɵfac = function (s) {
            return new (s || d)();
          });
          static #t = (this.ɵmod = t.oAB({ type: d }));
          static #i = (this.ɵinj = t.cJS({
            imports: [S.ez, te, ie.h, oe.MainModule, f.Ps],
          }));
        }
        return d;
      })();
    },
    5013: ($, A, u) => {
      u.d(A, { L: () => L });
      var S = u(8612),
        o = u(5879),
        w = u(4658),
        P = u(1896),
        k = u(6814),
        G = u(617),
        B = u(6311);
      function M(f, O) {
        if ((1 & f && o._UZ(0, "mat-icon", 9), 2 & f)) {
          const r = o.oxw(),
            n = r.$implicit,
            p = r.index,
            C = o.oxw();
          o.Q6J("svgIcon", C.getIcon(n, p));
        }
      }
      function t(f, O) {
        if ((1 & f && o._UZ(0, "mat-icon", 10), 2 & f)) {
          const r = o.oxw().index,
            n = o.oxw();
          o.Q6J(
            "ngClass",
            r === n.visibleCrumbs.length - 2 ? "frontArrowActive" : "",
          );
        }
      }
      function V(f, O) {
        if (1 & f) {
          const r = o.EpF();
          o.TgZ(0, "div", 11),
            o.NdJ("click", function () {
              const p = o.CHM(r),
                C = p.$implicit,
                x = p.index,
                I = o.oxw(2);
              return o.KtG(I.onClick(C, x, "hidden"));
            }),
            o._UZ(1, "mat-icon", 9),
            o.TgZ(2, "a", 12),
            o._uU(3),
            o.ALo(4, "slice"),
            o.qZA()();
        }
        if (2 & f) {
          const r = O.$implicit,
            n = o.oxw(2);
          o.xp6(1),
            o.Q6J("svgIcon", n.getIcon(r, 0)),
            o.xp6(2),
            o.Oqu(
              r.name && r.name.length > 25
                ? o.Dn7(4, 2, r.name, 0, 22) + "..."
                : r.name,
            );
        }
      }
      function F(f, O) {
        if (1 & f) {
          const r = o.EpF();
          o.TgZ(0, "span", 2)(1, "span", 2),
            o.YNc(2, M, 1, 1, "mat-icon", 3),
            o.TgZ(3, "a", 4),
            o.NdJ("click", function () {
              const p = o.CHM(r),
                C = p.$implicit,
                x = p.index,
                I = o.oxw();
              return o.KtG(I.onClick(C, x, "visible"));
            }),
            o._uU(4),
            o.ALo(5, "slice"),
            o.qZA(),
            o.YNc(6, t, 1, 1, "mat-icon", 5),
            o.TgZ(7, "mat-menu", 6, 7),
            o.YNc(9, V, 5, 6, "div", 8),
            o.qZA()()();
        }
        if (2 & f) {
          const r = O.$implicit,
            n = O.index,
            p = o.MAs(8),
            C = o.oxw();
          o.xp6(2),
            o.Q6J("ngIf", "..." != r.name && "" != r.url),
            o.xp6(1),
            o.Q6J(
              "ngClass",
              n === C.visibleCrumbs.length - 1
                ? "leadingCrumb"
                : "" != r.url
                  ? "trailingCrumb"
                  : "accordionCrumb",
            )("matMenuTriggerFor", "..." == r.name ? p : null),
            o.xp6(1),
            o.Oqu(
              r.name && r.name.length > 25
                ? o.Dn7(5, 6, r.name, 0, 22) + "..."
                : r.name,
            ),
            o.xp6(2),
            o.Q6J("ngIf", n != C.visibleCrumbs.length - 1),
            o.xp6(3),
            o.Q6J("ngForOf", C.hiddenCrumbs);
        }
      }
      const D = function (f) {
        return { "margin-inline": f };
      };
      let L = (() => {
        class f {
          constructor(r, n) {
            (this.commonService = r),
              (this.router = n),
              (this.currentUrl = this.router.url),
              (this.margin = 0),
              console.log("breadcrumb constructor");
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
              console.log(
                "breadcrumb init",
                this.breadcrumb,
                this.visibleCrumbs,
                this.hiddenCrumbs,
                this.router.url,
              ),
              this.breadcrumb && 0 == this.breadcrumb.length)
            ) {
              const r = localStorage.getItem("lastBreadcrumb");
              if (this.poppedItems && 0 == this.poppedItems.length) {
                const n = localStorage.getItem("poppedItem");
                if (null != n) {
                  let p = JSON.parse(n);
                  this.poppedItems = p;
                }
              }
              if (null != r) {
                console.log("localstorage", r, this.visibleCrumbs);
                let n = JSON.parse(r);
                (this.breadcrumb = n),
                  console.log(
                    "local calling from breadcrumb",
                    this.breadcrumb,
                    n,
                  ),
                  this.commonService.setBreadcrumb(
                    this.breadcrumb,
                    this.poppedItems,
                  ),
                  (this.breadcrumb = this.commonService.breadcrumb),
                  (this.visibleCrumbs = this.commonService.visibleCrumb),
                  (this.hiddenCrumbs = this.commonService.hiddenCrumb),
                  (this.poppedItems = this.commonService.poppedItem),
                  (this.lastCrumb =
                    this.breadcrumb[this.breadcrumb.length - 1]),
                  console.log(
                    "localstorage",
                    r,
                    this.poppedItems,
                    n,
                    this.visibleCrumbs,
                    this.breadcrumb,
                  );
              }
            }
            if (
              ((this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1]),
              (this.breadCrumbSubscription = this.commonService
                .getBreadcrumbListener()
                .subscribe((r) => {
                  console.log(
                    "local from listener",
                    this.breadcrumb,
                    this.visibleCrumbs,
                  ),
                    (this.breadcrumb = this.commonService.breadcrumb),
                    (this.visibleCrumbs = this.commonService.visibleCrumb),
                    (this.hiddenCrumbs = this.commonService.hiddenCrumb),
                    (this.poppedItems = this.commonService.poppedItem),
                    (this.lastCrumb =
                      this.breadcrumb[this.breadcrumb.length - 1]);
                })),
              (this.breadCrumbMarginSubscription = this.commonService
                .getBreadCrumbMarginListener()
                .subscribe((r) => {
                  console.log("Margin Loaded", r),
                    setTimeout(() => {
                      this.margin = r;
                    }, 200);
                })),
              console.log(
                "curl",
                this.currentUrl,
                this.breadcrumb[this.breadcrumb.length - 1],
              ),
              console.log(
                "curl",
                this.compareUrlAndObject(
                  this.currentUrl,
                  this.breadcrumb[this.breadcrumb.length - 2],
                ),
              ),
              this.compareUrlAndObject(
                this.currentUrl,
                this.breadcrumb[this.breadcrumb.length - 2],
              ) &&
                structuredClone(this.poppedItems) &&
                (console.log(
                  "curl back",
                  structuredClone(this.poppedItems),
                  this.compareUrlAndObject(
                    this.currentUrl,
                    this.breadcrumb[this.breadcrumb.length - 2],
                  ),
                ),
                this.poppedItems.push(
                  this.breadcrumb[this.breadcrumb.length - 1],
                ),
                console.log("curl compar back item", this.poppedItems),
                (this.breadcrumb = this.breadcrumb.slice(
                  0,
                  this.breadcrumb.length - 1,
                )),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems,
                ),
                console.log("curl back ites", this.breadcrumb)),
              console.log(
                "curl comparing up",
                this.currentUrl,
                this.poppedItems[0],
                this.poppedItems.length,
              ),
              this.poppedItems &&
                this.poppedItems.length > 0 &&
                (console.log(
                  "curl comparing",
                  this.currentUrl,
                  this.poppedItems,
                  this.poppedItems.length,
                  this.compareUrlAndObject(
                    this.currentUrl,
                    this.poppedItems[0],
                  ),
                ),
                this.compareUrlAndObject(
                  this.currentUrl,
                  this.poppedItems[this.poppedItems.length - 1],
                )))
            ) {
              console.log("curl forward");
              let r = this.poppedItems[this.poppedItems.length - 1];
              (this.poppedItems = this.poppedItems.slice(
                0,
                this.poppedItems.length - 1,
              )),
                console.log("curl forward item", this.poppedItems, r),
                this.breadcrumb.push(r),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems,
                );
            }
          }
          ngOnChanges(r) {
            console.log("changed...");
          }
          getIcon(r, n) {
            let p = "";
            return (
              "list" == r.url && (p = "listBreadcrumb"),
              "list" == r.url &&
                n === this.visibleCrumbs.length - 1 &&
                (p = "listBreadcrumbBlue"),
              "detail" == r.url && (p = "detailBreadcrumb"),
              "detail" == r.url &&
                n === this.visibleCrumbs.length - 1 &&
                (p = "detailBreadcrumbBlue"),
              "graphical" == r.url && (p = "canvasBreadcrumb"),
              "graphical" == r.url &&
                n === this.visibleCrumbs.length - 1 &&
                (p = "canvasBreadcrumbBlue"),
              p
            );
          }
          onClick(r, n, p) {
            if (
              (console.log("onclick...", this.lastCrumb, ">>>>", r),
              console.log(
                "current url:",
                r,
                n,
                p,
                this.breadcrumb,
                this.visibleCrumbs,
                this.hiddenCrumbs,
                !(0, S.JB)(this.lastCrumb.params, r.params),
              ),
              "..." != r.name &&
                (this.lastCrumb.url != r.url ||
                  !(0, S.JB)(this.lastCrumb.params, r.params)))
            ) {
              const C = r.url,
                x = this.commonService.getMagicMode();
              let I = r.params;
              x && (I = { ...I, magic: !0 }),
                this.router
                  .navigateByUrl("/loader", { skipLocationChange: !0 })
                  .then(() => {
                    this.router.navigate([C], { queryParams: I });
                  }),
                "visible" == p
                  ? (this.breadcrumb = this.breadcrumb.slice(
                      0,
                      this.hiddenCrumbs.length + n + 1,
                    ))
                  : "hidden" == p &&
                    (this.breadcrumb = this.breadcrumb.slice(0, n + 2)),
                console.log("slicing by:", this.hiddenCrumbs, n, n + 2),
                this.commonService.setBreadcrumb(this.breadcrumb);
            }
          }
          compareUrlAndObject(r, n) {
            if (null != n) {
              const p = this.extractParams(r);
              return (
                console.log("curl params", p),
                console.log("Object CURL Params:", n.params, n[0]?.params),
                p.url === n.url &&
                  p.key === n.params.key &&
                  p.resourceId === n.params.resourceId &&
                  p.collection === n.params.collection
              );
            }
            return !1;
          }
          extractParams(r) {
            const n = r.split("?"),
              p = n[0].slice(1),
              C = n[1] ? n[1].split("&") : [],
              x = {};
            return (
              C.forEach((I) => {
                const [U, j] = I.split("=");
                U && (x[U] = decodeURIComponent(j || ""));
              }),
              {
                url: p,
                resourceId: x.resourceId,
                key: x.key || "",
                collection: x.collection || "",
              }
            );
          }
          static #e = (this.ɵfac = function (n) {
            return new (n || f)(o.Y36(w.v), o.Y36(P.F0));
          });
          static #t = (this.ɵcmp = o.Xpm({
            type: f,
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
            template: function (n, p) {
              1 & n &&
                (o.TgZ(0, "div", 0), o.YNc(1, F, 10, 10, "span", 1), o.qZA()),
                2 & n &&
                  (o.Q6J("ngStyle", o.VKq(2, D, p.margin + "px")),
                  o.xp6(1),
                  o.Q6J("ngForOf", p.visibleCrumbs));
            },
            dependencies: [k.mk, k.sg, k.O5, k.PC, G.Hw, B.VK, B.p6, k.OU],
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
