"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [498],
  {
    7498: ($, F, u) => {
      u.r(F), u.d(F, { ListViewModule: () => ne });
      var S = u(6814),
        s = u(1896),
        B = u(5024),
        M = u(8612),
        y = u(5500),
        R = u(5313),
        A = u(1811),
        L = u(6970),
        I = u(268),
        t = u(5879),
        T = u(4658),
        E = u(7462),
        V = u(7700),
        f = u(2939),
        O = u(617),
        r = u(6223),
        l = u(9206),
        p = u(2434),
        w = u(4898);
      function x(h, k) {
        if (1 & h) {
          const e = t.EpF();
          t.TgZ(0, "app-chips", 12),
            t.NdJ("chipRemoved", function (i) {
              t.CHM(e);
              const n = t.oxw();
              return t.KtG(n.handleChipRemoved(i));
            }),
            t.qZA();
        }
        if (2 & h) {
          const e = t.oxw();
          t.Q6J("chips", e.chips)("element", e.element);
        }
      }
      const _ = function (h) {
        return { error: h };
      };
      let D = (() => {
        class h {
          constructor(e, o, i, n, d) {
            (this.router = e),
              (this.commonService = o),
              (this.backendService = i),
              (this.dialogRef = n),
              (this.snackbar = d),
              (this.chips = []),
              (this.inputValue = ""),
              (this.emailValid = !0),
              (this.selectedRole = ""),
              (this.VAL_REPRESENTATION = L.nR),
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
                type: 7,
                placeHolder: "Select a role",
                valueOptions: [],
              }),
              (this.inviteBtn = {
                label: "Invite",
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
              6 == this.element.type ||
                3 == this.element.type ||
                8 == this.element.type ||
                7 == this.element.type)
            ) {
              console.log("element in dropdown callAPI", this.element);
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
                this.backendService.readv4(o).subscribe((i) => {
                  console.log(
                    "result from dropdown API",
                    i.result.data.listTable,
                  ),
                    (i.result.data.listTable = i.result.data.listTable.map(
                      (n) =>
                        n._id && n.name ? { key: n._id, label: n.name } : n,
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
            const o = e;
            if ("Enter" === o.key) {
              o.preventDefault();
              const i = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                d = o.target.value.trim();
              if (i.test(d)) {
                this.chips.push(d),
                  (this.inputValue = ""),
                  (this.emailValid = !0);
                const v = document.querySelector(".textArea");
                v && (v.scrollTop = v.scrollHeight);
              } else
                (this.emailValid = !1), console.log("Invalid email address");
            }
          }
          removeChip(e) {
            (this.chips = this.chips.filter((o) => o !== e)),
              console.log("Chipsss", this.chips);
          }
          handleChipAdded(e) {
            this.chips.push(e), console.log("chipssss", this.chips);
          }
          handleChipRemoved(e) {
            this.chips = this.chips.filter((o) => o !== e);
          }
          inviteClicked() {
            (this.selectedRole = this.element.fValue),
              console.log("Invite clicked", this.element.fValue);
            const e = this.commonService.getUserCredentials();
            console.log("userCredentials", e, this.chips);
            const o = {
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
            console.log("Api input for sendlink", o),
              this.backendService.sendLink(o).subscribe((i) => {
                console.log("Send link called", i);
                for (let n in i.body.data) {
                  console.log("data from array", i.body.data[n]);
                  const d = i.body.data.map((m) => m.status),
                    v = d.every((m) => m === I.wO || m === I.oo),
                    C = d.every(
                      (m) =>
                        m === I.y3 ||
                        m === I.WY ||
                        m === I.xe ||
                        m === I.Hi ||
                        m === I.be,
                    ),
                    c = d.filter((m) => m !== I.wO && m !== I.oo).length,
                    g = i.body.data.length;
                  return v
                    ? (console.log("Sendlink api status: Total success", g),
                      this.snackbar.openFromComponent(y.B, {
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
                    : C
                      ? (console.log("Sendlink api status: Total failure", g),
                        void this.snackbar.openFromComponent(y.B, {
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
                          `Sendlink api status: Number of failed statuses: ${c} ${g}`,
                        ),
                        this.snackbar.openFromComponent(y.B, {
                          duration: 5e5,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Success",
                            message: `${g - c} out of the ${g} emails were sent successfully`,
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
            return new (o || h)(
              t.Y36(s.F0),
              t.Y36(T.v),
              t.Y36(E.v),
              t.Y36(V.so),
              t.Y36(f.ux),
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
            template: function (o, i) {
              1 & o &&
                (t.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                t._uU(3, "Invite Users "),
                t.qZA(),
                t.TgZ(4, "mat-icon", 3),
                t.NdJ("click", function () {
                  return i.close();
                }),
                t.qZA()(),
                t.TgZ(5, "div", 4)(6, "div", 5),
                t.YNc(7, x, 1, 2, "app-chips", 6),
                t.TgZ(8, "textarea", 7),
                t.NdJ("ngModelChange", function (d) {
                  return (i.inputValue = d);
                })("keydown.enter", function (d) {
                  return i.convertToChip(d);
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
                2 & o &&
                  (t.xp6(7),
                  t.Q6J("ngIf", i.chips.length > 0),
                  t.xp6(1),
                  t.Q6J("ngModel", i.inputValue)(
                    "placeholder",
                    i.chips.length > 0 ? "" : "Type Email and Press Enter",
                  )("ngClass", t.VKq(7, _, !i.emailValid)),
                  t.xp6(2),
                  t.Q6J("element", i.element)(
                    "magicModeEnabled",
                    i.magicModeEnabled,
                  ),
                  t.xp6(2),
                  t.Q6J("element", i.inviteBtn));
            },
            dependencies: [S.mk, S.O5, O.Hw, r.Fj, r.JJ, r.On, l.r, p.k, w.J],
            styles: [
              ".inviteModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040}.wholeModal[_ngcontent-%COMP%]{height:264px;width:250px;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529}.inviteModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:end;align-items:center;box-shadow:0 0 4px #00000040}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.textArea[_ngcontent-%COMP%]{width:200px;height:72px;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:flex-start;border:1px solid #adb5bd;border-radius:4px;padding:5px;overflow:auto;position:relative}.textArea[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb{margin-right:14px}.textArea[_ngcontent-%COMP%]:has(.input-span:focus){border:2px solid #326ee9}.chip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;padding:2px 5px;background-color:#fff;border:1px solid #adb5bd;border-radius:25px;margin:2px;height:24px;font-size:12px;padding-inline-start:8px}.input-span.error[_ngcontent-%COMP%]{border:1px solid red;height:26px;overflow:hidden;border-radius:16px}.dropdownElement[_ngcontent-%COMP%]{width:100%}.input-span[_ngcontent-%COMP%]{outline:none;resize:none;font-size:.75rem;flex-grow:1;min-width:10px;border:none;padding:5px;box-sizing:border-box;width:auto;color:#6c757d;height:100%}.input-span[_ngcontent-%COMP%]:hover{background-color:#f8f9fa}.button[_ngcontent-%COMP%]{width:200px;height:24.45px;gap:24px;opacity:0px}.inviteModalBody[_ngcontent-%COMP%]{height:183px;display:grid;align-items:center;justify-content:center}.inviteButton[_ngcontent-%COMP%]{height:32px;width:52px;background:transparent;color:#326ee9;border:1px solid #326ee9;border-radius:4px;margin-right:16px}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.dropDownOpen[_ngcontent-%COMP%]{transform:rotate(180deg)}.dropDownClose[_ngcontent-%COMP%]{transform:rotate(0)}.dropdownIcon[_ngcontent-%COMP%]{stroke:#495057;width:.75rem}.disabled[_ngcontent-%COMP%]   .dropdownIcon[_ngcontent-%COMP%]{stroke:#adb5bd}.labelAndIcon[_ngcontent-%COMP%]{display:flex;width:17.6ch;max-width:23ch}.maxWidth[_ngcontent-%COMP%]{max-width:12.5rem}.dropdownContainer[_ngcontent-%COMP%]{display:flex;width:100%;height:1.5rem;max-width:100%;min-width:100%;justify-content:center}.dropdownContainer[_ngcontent-%COMP%]   .dropdownLabel[_ngcontent-%COMP%]{font-size:.75rem;color:#6c757d;margin-right:4px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.dropdown[_ngcontent-%COMP%]{display:flex;justify-content:space-between;width:100%}.dropDownInputField[_ngcontent-%COMP%]     .mat-mdc-text-field-wrapper.mdc-text-field--outlined .mat-mdc-form-field-infix{padding-top:0!important}.matOptions[_ngcontent-%COMP%]{height:2rem}.matOptions[_ngcontent-%COMP%]     .mdc-list-item__primary-text{width:100%;display:flex;justify-content:center}  .mdc-text-field--outlined{--mdc-outlined-text-field-focus-outline-color: var( --textbox-border-active-color );--mdc-outlined-text-field-outline-color: var(--textbox-border-color);--mdc-outlined-text-field-hover-outline-color: var( --textbox-border-hover-color );--mdc-outlined-text-field-disabled-outline-color: var( --textbox-border-disabled-color )}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.buttonLoader[_ngcontent-%COMP%]{margin:0 auto;width:30px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/7px 7px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 6px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}.input-span[_ngcontent-%COMP%]::placeholder{color:#adb5bd}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}",
            ],
          }));
        }
        return h;
      })();
      var U = u(2915),
        z = u(796),
        Q = u(5013);
      function Y(h, k) {
        if (
          (1 & h &&
            (t.TgZ(0, "div", 7),
            t._UZ(1, "app-breadcrumb")(2, "app-ui-builder", 8),
            t.qZA()),
          2 & h)
        ) {
          const e = t.oxw(2);
          t.xp6(2),
            t.Q6J("bgColor", "#fff")(
              "gridstackOptions",
              e.gridstackHeaderOptions,
            )("gridsterOptions", e.gridsterOptions)(
              "gridsterPolicy",
              e.gridsterPolicy.header,
            )("gridKey", "header")("viewMap", e.viewMap)(
              "viewMapId",
              e.viewMapId + "header",
            )("totalColumns", 12);
        }
      }
      function H(h, k) {
        if (
          (1 & h &&
            (t.TgZ(0, "div", 9), t._UZ(1, "app-ui-builder", 10), t.qZA()),
          2 & h)
        ) {
          const e = t.oxw(2);
          t.xp6(1),
            t.Q6J("bgColor", "#FFFFFF")("gridsterOptions", e.gridsterOptions)(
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
      const W = function (h) {
        return { "height-unset": h };
      };
      function q(h, k) {
        if (
          (1 & h &&
            (t.TgZ(0, "div", 4),
            t.YNc(1, Y, 3, 8, "div", 5),
            t.YNc(2, H, 2, 9, "div", 6),
            t.qZA()),
          2 & h)
        ) {
          const e = t.oxw();
          t.Q6J("ngClass", t.VKq(3, W, e.tableLoading)),
            t.xp6(1),
            t.Q6J("ngIf", !e.isMagicModeEnabled),
            t.xp6(1),
            t.Q6J("ngIf", !e.tableLoading);
        }
      }
      function X(h, k) {
        1 & h && (t.TgZ(0, "div", 11), t._UZ(1, "mat-icon", 12), t.qZA()),
          2 & h && (t.xp6(1), t.Q6J("svgIcon", "buttonLoader"));
      }
      function ee(h, k) {
        1 & h && t._UZ(0, "div", 13);
      }
      function te(h, k) {
        1 & h && t._UZ(0, "mat-icon", 14),
          2 & h && t.Q6J("svgIcon", "listViewFail");
      }
      const ie = [
        {
          path: "",
          component: (() => {
            class h {
              constructor(e, o, i, n, d, v) {
                (this.commonService = e),
                  (this.backendService = o),
                  (this.snackBar = i),
                  (this.activatedRoute = n),
                  (this.route = d),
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
                  (this.groupByData = {
                    type: "group",
                    groupId: 0,
                    data: [
                      {
                        key: "Fruit",
                        value: "Apple",
                        label: "Apple",
                        childs: {
                          type: "group",
                          groupId: 1,
                          data: [
                            {
                              key: "Location",
                              value: "Mumbai",
                              label: "Mumbai",
                              childs: {
                                type: "list",
                                data: [
                                  {
                                    Fruit: "Apple",
                                    Location: "Mumbai",
                                    COLUMN3: "R1C3",
                                    COLUMN4: "R1C4",
                                  },
                                  {
                                    Fruit: "Apple",
                                    Location: "Mumbai",
                                    COLUMN3: "R2C3",
                                    COLUMN4: "R2C4",
                                  },
                                ],
                              },
                            },
                            {
                              key: "Location",
                              value: "Delhi",
                              label: "Delhi",
                              childs: {
                                type: "list",
                                data: [
                                  {
                                    Fruit: "Apple",
                                    Location: "Delhi",
                                    COLUMN3: "R3C3",
                                    COLUMN4: "R3C4",
                                  },
                                  {
                                    Fruit: "Apple",
                                    Location: "Delhi",
                                    COLUMN3: "R4C3",
                                    COLUMN4: "R4C4",
                                  },
                                ],
                              },
                            },
                            {
                              key: "Others",
                              value: "Others",
                              label: "Others",
                              childs: {
                                type: "list",
                                data: [
                                  {
                                    Fruit: "Apple",
                                    Location: "",
                                    COLUMN3: "R5C3",
                                    COLUMN4: "R5C4",
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                      {
                        key: "Fruit",
                        value: "Mango",
                        label: "Mango",
                        childs: {
                          type: "group",
                          groupId: 1,
                          data: [
                            {
                              key: "Location",
                              value: "Mumbai",
                              label: "Mumbai",
                              childs: {
                                type: "list",
                                data: [
                                  {
                                    Fruit: "Mango",
                                    Location: "Mumbai",
                                    COLUMN3: "R6C3",
                                    COLUMN4: "R6C4",
                                  },
                                ],
                              },
                            },
                            {
                              key: "Location",
                              value: "Delhi",
                              label: "Delhi",
                              childs: {
                                type: "list",
                                data: [
                                  {
                                    Fruit: "Mango",
                                    Location: "Delhi",
                                    COLUMN3: "R7C3",
                                    COLUMN4: "R7C4",
                                  },
                                  {
                                    Fruit: "Mango",
                                    Location: "Delhi",
                                    COLUMN3: "R8C3",
                                    COLUMN4: "R8C4",
                                  },
                                ],
                              },
                            },
                            {
                              key: "Others",
                              value: "Others",
                              label: "Others",
                              childs: {
                                type: "list",
                                data: [
                                  {
                                    Fruit: "Mango",
                                    Location: "",
                                    COLUMN3: "R9C3",
                                    COLUMN4: "R9C4",
                                  },
                                  {
                                    Fruit: "Mango",
                                    Location: "",
                                    COLUMN3: "R10C3",
                                    COLUMN4: "R10C4",
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  }),
                  (this.sfgData = { sfg_type: "list" }),
                  (this.groupBy = []),
                  (this.gridsterPolicy = { header: {}, body: {} }),
                  (this.gridstackHeaderOptions = {
                    float: !0,
                    cellHeight: 16,
                    acceptWidgets: !1,
                  }),
                  (this.gridsterOptions = {
                    gridType: B.tQ.VerticalFixed,
                    compactType: B.RU.None,
                    margin: 0,
                    outerMargin: !0,
                    outerMarginTop: null,
                    outerMarginRight: null,
                    outerMarginBottom: null,
                    outerMarginLeft: null,
                    useTransformPositioning: !0,
                    mobileBreakpoint: 2,
                    minCols: 60,
                    maxCols: 60,
                    minRows: 1,
                    maxRows: 100,
                    maxItemCols: 60,
                    minItemCols: 1,
                    maxItemRows: 100,
                    minItemRows: 1,
                    maxItemArea: 5e4,
                    minItemArea: 1,
                    defaultItemCols: 1,
                    defaultItemRows: 1,
                    fixedRowHeight: 16,
                    keepFixedHeightInMobile: !1,
                    keepFixedWidthInMobile: !1,
                    scrollSensitivity: 10,
                    scrollSpeed: 20,
                    enableEmptyCellClick: !1,
                    enableOccupiedCellDrop: !1,
                    enableEmptyCellContextMenu: !0,
                    enableEmptyCellDrop: !1,
                    enableEmptyCellDrag: !1,
                    emptyCellDragMaxCols: 50,
                    emptyCellDragMaxRows: 50,
                    ignoreMarginInRow: !1,
                    draggable: { enabled: !1 },
                    resizable: { enabled: !1 },
                    swap: !0,
                    pushItems: !0,
                    disablePushOnDrag: !1,
                    disablePushOnResize: !1,
                    pushDirections: {
                      north: !0,
                      east: !0,
                      south: !0,
                      west: !0,
                    },
                    pushResizeItems: !1,
                    displayGrid: B.KY.OnDragAndResize,
                    disableWindowResize: !1,
                    disableWarnings: !1,
                    scrollToNewItems: !1,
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
                  (this.dataSource = new R.by([
                    {
                      label: "Group 1",
                      childs: {
                        type: "list",
                        data: [
                          { name: "Item 1.1", value: "Value 1.1" },
                          { name: "Item 1.2", value: "Value 1.2" },
                        ],
                      },
                    },
                    {
                      label: "Group 2",
                      childs: {
                        type: "list",
                        data: [
                          { name: "Item 2.1", value: "Value 2.1" },
                          { name: "Item 2.2", value: "Value 2.2" },
                        ],
                      },
                    },
                  ])),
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
                        (this.viewMapKey = e.key),
                        this.commonService.setNavigationKey(this.viewMapKey)),
                        null == e.key &&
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
                        let o = {
                          count: e.group.count,
                          value: e.group.value,
                          label: e.group.label,
                          groupby: e.group.groupby,
                          check: e.group.check,
                          paginator: e.group.paginator,
                        };
                        e.group.parent && (o.parent = e.group.parent),
                          console.log(
                            this.activeGroupbyPage,
                            "fvalueee asdasd from getgroupby",
                            o,
                          ),
                          this.commonService.setSelectedGroupBy(o),
                          this.commonService.setExpansionOpenGroupBy(o),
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
                      const o = this.commonService.getSelectedGroupBy();
                      console.log("Previous selected groupby ", o),
                        null != o &&
                          this.commonService.setPreviousSelectedGroupBy(o),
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
                  this.getViewMap("00000005");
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
              getViewMap(e) {
                console.log("....getViewMap called", e);
                const o = this.commonService.getUserCredentials();
                this.backendService
                  .getViewMap({
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
                    key: this.viewMapKey,
                    source: this.collection,
                    viewType: 1,
                  })
                  .subscribe(
                    (n) => {
                      console.log("!! response from read", n),
                        (this.viewMap = n.result.viewmaps[0].view),
                        (this.viewMapId = n.result.viewmaps[0]._id),
                        (this.sourceCollection = n.result.viewmaps[0].source),
                        (this.limitFromViewMap =
                          n.result.viewmaps[0].limit || 10),
                        (this.resourcePerPage = this.limitFromViewMap);
                      let d = n.result.viewmaps[0].sort;
                      (this.sortInViewMap = d),
                        this.commonService.setItemsPerPage(
                          this.limitFromViewMap,
                        ),
                        this.commonService.setCompleteViewMap(
                          n.result.viewmaps[0],
                        ),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId,
                        );
                      const [C, c, g, m, a] = (0, M.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let P = C,
                        G = c || [];
                      (this.tableKeys = g || []),
                        (this.fieldViewIds = c || []),
                        this.commonService.setFieldViewsId(c),
                        this.commonService.setFieldProjection(P),
                        (this.fieldProjection = P);
                      let j = "",
                        Z = "",
                        N = "";
                      if (void 0 !== g && g.length > 0) {
                        console.log("tableKeystableKeystableKeys ", g);
                        let K = g.find(
                          (J) => (
                            console.log("tableKeystableKeystableKeys  ", J),
                            0 == J.elementType
                          ),
                        );
                        console.log("tableKeystableKeystableKeys  ", K),
                          (Z = `${K.key} skip ${(this.activePage - 1) * this.limitFromViewMap}`),
                          (j =
                            null != this.limitFromViewMap
                              ? `${K.key} limit ${this.limitFromViewMap}`
                              : ""),
                          (N = null != d ? d : "");
                      }
                      this.getViewData([], P, G, Z, j, N);
                    },
                    (n) => {
                      console.log("!! error from read", n),
                        (this.isListViewLoading = !1),
                        (this.viewApiSuccess = !1);
                    },
                  );
              }
              getViewData(e, o, i, n, d, v) {
                console.log(
                  "input in get view data....",
                  structuredClone(n),
                  structuredClone(d),
                  this.tableKeys,
                  e,
                );
                let c = (0, M.ZN)(o, e, this.tableKeys, "", n, d, v);
                console.log(
                  "newFIELDDATA IN GETVIEWDATA",
                  c,
                  structuredClone(this.filterObj),
                );
                const g = this.commonService.getUserCredentials();
                if (
                  (null != this.filterObj.search &&
                    this.filterObj.search.length > 0 &&
                    this.tableKeys.forEach((a) => {
                      c[a.key].search = this.filterObj.search;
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
                      this.tableKeys.forEach((a) => {
                        c[a.key].groupBy =
                          a.key + " groupBy '" + this.currGrp + "'";
                      }),
                      console.log("group......", structuredClone(this.grpArr)))
                    : ((this.grpArr = []),
                      this.commonService.setGroupByArr(this.grpArr)),
                  this.tableKeys.forEach((a) => {
                    c[a.key] &&
                      c[a.key].query.length <= 0 &&
                      delete c[a.key].query;
                  }),
                  console.log(
                    "input for filter...",
                    structuredClone(c),
                    structuredClone(this.tableKeys),
                    "filterObj>>",
                    structuredClone(this.filterObj),
                  ),
                  1 === this.tableKeys.length)
                ) {
                  const a = this.tableKeys[0].key;
                  console.log(
                    "input for filter... ",
                    a,
                    " paginator ",
                    !!c.paginator,
                    " table key ",
                    !!c[a],
                  ),
                    c.paginator &&
                      c[a] &&
                      (console.log("input for filter... updatedd"),
                      (c.paginator = { _id: 1 }),
                      c[a].query && (c.paginator.query = c[a].query),
                      c[a].search && (c.paginator.search = c[a].search),
                      c[a].groupBy && (c.paginator.groupBy = c[a].groupBy));
                }
                const m = {
                  orgs_id: g.orgId,
                  users_id: g.userId,
                  roles_id: g.roleId,
                  fields: c,
                  fieldViews: i,
                  collection: this.collection,
                  showHidden: this.showHiddenElement,
                };
                console.log("input in read...", structuredClone(m)),
                  this.commonService.setDeleteTableItems([]),
                  this.commonService.setTableDataLoader(!0),
                  this.backendService.readv4(m).subscribe(
                    (a) => {
                      if (
                        (console.log("!! response from read", a),
                        a.result.data &&
                          console.log(
                            "$DATA ",
                            a.result.data,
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
                              let P = this.gridsterPolicy.header[b].key;
                              console.log("updated fvalue key", P),
                                console.log("keey", P),
                                (this.groupResourceCount = a.result.data[P]);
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
                          (0, M.BD)(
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
                        console.log(
                          "list view data...",
                          structuredClone(this.viewMap.body),
                        ),
                        "list" === this.sfgData.sfg_type &&
                          this.commonService.setTempFieldsAndFieldViews({
                            fields: a.result.fields,
                            fieldViews: a.result.fieldView,
                          }),
                        (0, M.BD)(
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
                            const P = (0, M.a$)(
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
                              P,
                              this.activeGroupbyPage,
                              this.groupResourceCount,
                            ),
                              (this.gridsterPolicy.body[b].fValue = P);
                          }
                        }),
                        (this.isFilterApply = !1),
                        (this.groupByElements = a.result.data),
                        this.grpArr.length > 0 &&
                          this.createSfgData(this.gridsterPolicy.body),
                        this.commonService.emitGridster(this.gridsterPolicy),
                        (0, M.fV)(this.commonService),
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
                    (a) => {
                      (this.tableLoading = !1),
                        this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1),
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
                for (let o in e) console.log("inside createSfgData", e[o]);
              }
              onPanelOpened(e) {
                console.log("Panel opened:", e), this.groupByClicked(e);
              }
              onPanelClosed(e) {
                console.log("Panel closed:", e);
              }
              groupByClicked(e = "") {
                let o = structuredClone(this.filterObj);
                if (
                  (console.log(
                    "Apply filter in groupby clicked ",
                    this.applyFilterObj,
                    this.currGrp,
                    structuredClone(this.grpArr),
                  ),
                  void 0 !== this.currGrp)
                ) {
                  let i = o.query;
                  console.log("Query to be extended ", i, this.currGrp),
                    (i = i
                      ? "Others" == e.value
                        ? `(${i}) and ${this.currGrp} exists false`
                        : `(${i}) and ${this.currGrp} eq ${"string" == typeof e.value ? "'" + e.value + "'" : e.value}`
                      : "Others" == e.value
                        ? `${this.currGrp} exists false`
                        : `${this.currGrp} eq ${"string" == typeof e.value ? "'" + e.value + "'" : e.value}`),
                    (o = { ...o, query: i }),
                    this.grpArr && this.grpArr.length > 0
                      ? (o = { ...o, groupBy: this.grpArr.join(" ") })
                      : ((o = { ...o, groupBy: "" }),
                        (this.filterObj.groupBy = ""));
                }
                console.log("second level groupby...", structuredClone(o)),
                  this.applyFilter(o);
              }
              addResourceModal(e) {
                this.isMagicModeEnabled ||
                  ((e.collection = this.collection),
                  this.dialog.open(A.B, {
                    height: "75vh",
                    width: "60vw",
                    data: e,
                  }));
              }
              inviteModal(e) {
                this.isMagicModeEnabled ||
                  ((e.collection = this.collection),
                  console.log("element for invite popup", e),
                  this.dialog.open(D, {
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
                      let n = this.commonService.getDeleteTableItems();
                      if (i && 0 != n.length) {
                        console.log("table items", n, " result ", i);
                        const d = this.commonService.getUserCredentials();
                        if ("removeAction" === i.element.key)
                          this.backendService
                            .delete({
                              orgs_id: d.orgId,
                              users_id: d.userId,
                              roles_id: d.roleId,
                              collection: this.collection,
                              resourceIds: n,
                            })
                            .subscribe(
                              (C) => {
                                let c = 0,
                                  g = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                C.data.forEach((m) => {
                                  L.UP.includes(m.status) || c++;
                                }),
                                  c > 0
                                    ? c === n.length
                                      ? ((g.data.isError = !0),
                                        (g.data.title =
                                          "Failed to delete records"))
                                      : ((g.data.isSuccess = !0),
                                        (g.data.title = `${n.length - c} out of the ${n.length} records deleted successfully`),
                                        this.applyFilter(this.filterObject))
                                    : ((g.data.isSuccess = !0),
                                      (g.data.title = `Record${c > 1 ? "s" : ""} deleted successfully`),
                                      this.applyFilter(this.filterObject)),
                                  this.snackBar.openFromComponent(y.B, g);
                              },
                              (C) => {
                                console.log("Error while deleting"),
                                  console.log(C);
                                let c = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(y.B, {
                                  ...c,
                                  data: {
                                    ...c.data,
                                    isError: !0,
                                    title: C.error.message,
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
                            C = n.map((g) => ({ state: 4, _id: g }));
                          console.log("archivedata", C);
                          const c = {
                            orgs_id: d.orgId,
                            action: 1,
                            users_id: d.userId,
                            roles_id: d.roleId,
                            data: C,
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
                              (g) => {
                                let m = 0,
                                  a = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                g.data.forEach((b) => {
                                  L.UP.includes(b) || m++;
                                }),
                                  m > 0
                                    ? ((a.data.isError = !0),
                                      m === n.length
                                        ? (a.data.title =
                                            "Failed to update records")
                                        : ((a.data.title = `${n.length - m} out of the ${n.length} records updated successfully`),
                                          this.applyFilter(this.filterObject)))
                                    : ((a.data.isSuccess = !0),
                                      (a.data.title = `Record${m > 1 ? "s" : ""} updated successfully`),
                                      this.applyFilter(this.filterObject)),
                                  this.snackBar.openFromComponent(y.B, a);
                              },
                              (g) => {
                                console.log("Error while updating"),
                                  console.log(g);
                                let m = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(y.B, {
                                  ...m,
                                  data: {
                                    ...m.data,
                                    isError: !0,
                                    title: g.error.message,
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
                const [o, i, n, d, v] = (0, M.BT)(
                  this.viewMap,
                  {},
                  [],
                  [],
                  [],
                  {},
                );
                let C = [],
                  c = o,
                  g = i || [];
                (this.tableKeys = n || []),
                  (this.fieldViewIds = i || []),
                  this.commonService.setFieldViewsId(i),
                  this.commonService.setFieldProjection(c),
                  (this.fieldProjection = c);
                let m = "",
                  a = "",
                  b = "",
                  P = n.find((G) => 0 == G.elementType);
                (a = `${P.key} limit ${this.resourcePerPage}`),
                  console.log("aaactivegroupage", this.activeGroupbyPage),
                  (m = `${P.key} skip ${this.isGroupPage ? (this.activeGroupbyPage > 0 ? this.activeGroupbyPage - 1 : this.activeGroupbyPage) * this.resourcePerPage : (this.activePage > 0 ? this.activePage - 1 : this.activePage) * this.resourcePerPage}`),
                  null != this.sortInViewMap && (b = this.sortInViewMap),
                  void 0 !== n &&
                    n.length > 0 &&
                    (null != e.query && e.query?.length > 0
                      ? ((C = e.query), (this.filterObj.query = e.query))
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
                  this.getViewData(C, c, g, m, a, b);
              }
              createFields(e, o) {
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
                    (d) => {
                      console.log("!! response from write", d),
                        this.snackBar.openFromComponent(
                          y.B,
                          (0, M.Wq)(
                            d.data || [{ isSuccess: !0 }],
                            d.message || d.body.message,
                            "create",
                          ),
                        ),
                        this.createFieldViews(o, d.savedData);
                    },
                    (d) => {
                      console.log("!! error from write", d),
                        this.snackBar.openFromComponent(
                          y.B,
                          (0, M.Wq)([], d.error.message, "create"),
                        );
                    },
                  );
              }
              createFieldViews(e, o) {
                const i = this.commonService.getUserCredentials();
                this.backendService
                  .write({
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    data: { name: o._id, fields_id: o._id, view: e },
                    source: "fieldviews",
                  })
                  .subscribe(
                    (d) => {
                      console.log("!! response from write", d),
                        this.snackBar.openFromComponent(
                          y.B,
                          (0, M.Wq)(
                            d.data || [{ isSuccess: !0 }],
                            d.message || d.body.message,
                            "create",
                          ),
                        );
                    },
                    (d) => {
                      console.log("!! error from write", d),
                        this.snackBar.openFromComponent(
                          y.B,
                          (0, M.Wq)([], d.error.message, "create"),
                        );
                    },
                  );
              }
              static #e = (this.ɵfac = function (o) {
                return new (o || h)(
                  t.Y36(T.v),
                  t.Y36(E.v),
                  t.Y36(f.ux),
                  t.Y36(s.gz),
                  t.Y36(s.F0),
                  t.Y36(V.uw),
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
                    "gridsterOptions",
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
                    "gridsterOptions",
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
                template: function (o, i) {
                  1 & o &&
                    (t.YNc(0, q, 3, 5, "div", 0),
                    t.YNc(1, X, 2, 1, "div", 1),
                    t.YNc(2, ee, 1, 0, "div", 2),
                    t.YNc(3, te, 1, 1, "mat-icon", 3)),
                    2 & o &&
                      (t.Q6J("ngIf", !i.isListViewLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", i.tableLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", i.isListViewLoading && !i.tableLoading),
                      t.xp6(1),
                      t.Q6J("ngIf", !i.isListViewLoading && !i.viewApiSuccess));
                },
                dependencies: [S.mk, S.O5, z.q, Q.L, O.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:129.5px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.listViewFail[_ngcontent-%COMP%]{height:100%;width:100%;top:25%;left:30%;position:relative;height:40%;width:40%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;width:2rem;height:2rem}.loaderContainer[_ngcontent-%COMP%]{display:flex;height:90%;justify-content:center;align-items:center}.height-unset[_ngcontent-%COMP%]{height:unset!important}',
                ],
              }));
            }
            return h;
          })(),
        },
      ];
      let oe = (() => {
        class h {
          static #e = (this.ɵfac = function (o) {
            return new (o || h)();
          });
          static #t = (this.ɵmod = t.oAB({ type: h }));
          static #i = (this.ɵinj = t.cJS({
            imports: [s.Bz.forChild(ie), s.Bz],
          }));
        }
        return h;
      })();
      var se = u(512),
        re = u(6372);
      let ne = (() => {
        class h {
          static #e = (this.ɵfac = function (o) {
            return new (o || h)();
          });
          static #t = (this.ɵmod = t.oAB({ type: h }));
          static #i = (this.ɵinj = t.cJS({
            imports: [S.ez, oe, se.h, re.MainModule, O.Ps],
          }));
        }
        return h;
      })();
    },
    5013: ($, F, u) => {
      u.d(F, { L: () => V });
      var S = u(8612),
        s = u(5879),
        B = u(4658),
        M = u(1896),
        y = u(6814),
        R = u(617),
        A = u(6311);
      function L(f, O) {
        if ((1 & f && s._UZ(0, "mat-icon", 9), 2 & f)) {
          const r = s.oxw(),
            l = r.$implicit,
            p = r.index,
            w = s.oxw();
          s.Q6J("svgIcon", w.getIcon(l, p));
        }
      }
      function I(f, O) {
        if ((1 & f && s._UZ(0, "mat-icon", 10), 2 & f)) {
          const r = s.oxw().index,
            l = s.oxw();
          s.Q6J(
            "ngClass",
            r === l.visibleCrumbs.length - 2 ? "frontArrowActive" : "",
          );
        }
      }
      function t(f, O) {
        if (1 & f) {
          const r = s.EpF();
          s.TgZ(0, "div", 11),
            s.NdJ("click", function () {
              const p = s.CHM(r),
                w = p.$implicit,
                x = p.index,
                _ = s.oxw(2);
              return s.KtG(_.onClick(w, x, "hidden"));
            }),
            s._UZ(1, "mat-icon", 9),
            s.TgZ(2, "a", 12),
            s._uU(3),
            s.ALo(4, "slice"),
            s.qZA()();
        }
        if (2 & f) {
          const r = O.$implicit,
            l = s.oxw(2);
          s.xp6(1),
            s.Q6J("svgIcon", l.getIcon(r, 0)),
            s.xp6(2),
            s.Oqu(
              r.label && r.label.length > 25
                ? s.Dn7(4, 2, r.label, 0, 22) + "..."
                : r.label,
            );
        }
      }
      function T(f, O) {
        if (1 & f) {
          const r = s.EpF();
          s.TgZ(0, "span", 2)(1, "span", 2),
            s.YNc(2, L, 1, 1, "mat-icon", 3),
            s.TgZ(3, "a", 4),
            s.NdJ("click", function () {
              const p = s.CHM(r),
                w = p.$implicit,
                x = p.index,
                _ = s.oxw();
              return s.KtG(_.onClick(w, x, "visible"));
            }),
            s._uU(4),
            s.ALo(5, "slice"),
            s.qZA(),
            s.YNc(6, I, 1, 1, "mat-icon", 5),
            s.TgZ(7, "mat-menu", 6, 7),
            s.YNc(9, t, 5, 6, "div", 8),
            s.qZA()()();
        }
        if (2 & f) {
          const r = O.$implicit,
            l = O.index,
            p = s.MAs(8),
            w = s.oxw();
          s.xp6(2),
            s.Q6J("ngIf", "..." != r.label && "" != r.url),
            s.xp6(1),
            s.Q6J(
              "ngClass",
              l === w.visibleCrumbs.length - 1
                ? "leadingCrumb"
                : "" != r.url
                  ? "trailingCrumb"
                  : "accordionCrumb",
            )("matMenuTriggerFor", "..." == r.label ? p : null),
            s.xp6(1),
            s.Oqu(
              r.label && r.label.length > 25
                ? s.Dn7(5, 6, r.label, 0, 22) + "..."
                : r.label,
            ),
            s.xp6(2),
            s.Q6J("ngIf", l != w.visibleCrumbs.length - 1),
            s.xp6(3),
            s.Q6J("ngForOf", w.hiddenCrumbs);
        }
      }
      const E = function (f) {
        return { "margin-inline": f };
      };
      let V = (() => {
        class f {
          constructor(r, l) {
            (this.commonService = r),
              (this.router = l),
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
                const l = localStorage.getItem("poppedItem");
                if (null != l) {
                  let p = JSON.parse(l);
                  this.poppedItems = p;
                }
              }
              if (null != r) {
                console.log("localstorage", r, this.visibleCrumbs);
                let l = JSON.parse(r);
                (this.breadcrumb = l),
                  console.log("local calling from breadcrumb", this.breadcrumb),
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
                    l,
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
                (console.log("curl back", structuredClone(this.poppedItems)),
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
                )),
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
          getIcon(r, l) {
            let p = "";
            return (
              "list" == r.url && (p = "listBreadcrumb"),
              "list" == r.url &&
                l === this.visibleCrumbs.length - 1 &&
                (p = "listBreadcrumbBlue"),
              "detail" == r.url && (p = "detailBreadcrumb"),
              "detail" == r.url &&
                l === this.visibleCrumbs.length - 1 &&
                (p = "detailBreadcrumbBlue"),
              "graphical" == r.url && (p = "canvasBreadcrumb"),
              "graphical" == r.url &&
                l === this.visibleCrumbs.length - 1 &&
                (p = "canvasBreadcrumbBlue"),
              p
            );
          }
          onClick(r, l, p) {
            if (
              (console.log("onclick...", this.lastCrumb, ">>>>", r),
              console.log(
                "current url:",
                r,
                l,
                p,
                this.breadcrumb,
                this.visibleCrumbs,
                this.hiddenCrumbs,
                !(0, S.JB)(this.lastCrumb.params, r.params),
              ),
              "..." != r.label &&
                (this.lastCrumb.url != r.url ||
                  !(0, S.JB)(this.lastCrumb.params, r.params)))
            ) {
              const w = r.url,
                x = this.commonService.getMagicMode();
              let _ = r.params;
              x && (_ = { ..._, magic: !0 }),
                this.router
                  .navigateByUrl("/loader", { skipLocationChange: !0 })
                  .then(() => {
                    this.router.navigate([w], { queryParams: _ });
                  }),
                "visible" == p
                  ? (this.breadcrumb = this.breadcrumb.slice(
                      0,
                      this.hiddenCrumbs.length + l + 1,
                    ))
                  : "hidden" == p &&
                    (this.breadcrumb = this.breadcrumb.slice(0, l + 2)),
                console.log("slicing by:", this.hiddenCrumbs, l, l + 2),
                this.commonService.setBreadcrumb(this.breadcrumb);
            }
          }
          compareUrlAndObject(r, l) {
            if (null != l) {
              const p = this.extractParams(r);
              return (
                console.log("curl params", p),
                console.log("Object CURL Params:", l.params, l[0]?.params),
                p.url === l.url &&
                  p.key === l.params.key &&
                  p.resourceId === l.params.resourceId &&
                  p.collection === l.params.collection
              );
            }
            return !1;
          }
          extractParams(r) {
            const l = r.split("?"),
              p = l[0].slice(1),
              w = l[1] ? l[1].split("&") : [],
              x = {};
            return (
              w.forEach((_) => {
                const [D, U] = _.split("=");
                D && (x[D] = decodeURIComponent(U || ""));
              }),
              {
                url: p,
                resourceId: x.resourceId,
                key: x.key || "",
                collection: x.collection || "",
              }
            );
          }
          static #e = (this.ɵfac = function (l) {
            return new (l || f)(s.Y36(B.v), s.Y36(M.F0));
          });
          static #t = (this.ɵcmp = s.Xpm({
            type: f,
            selectors: [["app-breadcrumb"]],
            features: [s.TTD],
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
            template: function (l, p) {
              1 & l &&
                (s.TgZ(0, "div", 0), s.YNc(1, T, 10, 10, "span", 1), s.qZA()),
                2 & l &&
                  (s.Q6J("ngStyle", s.VKq(2, E, p.margin + "px")),
                  s.xp6(1),
                  s.Q6J("ngForOf", p.visibleCrumbs));
            },
            dependencies: [y.mk, y.sg, y.O5, y.PC, R.Hw, A.VK, A.p6, y.OU],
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
