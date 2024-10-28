"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [79],
  {
    8079: (Y, F, h) => {
      h.r(F), h.d(F, { ListViewModule: () => we });
      var S = h(6814),
        n = h(1896),
        D = h(5024),
        x = h(8612),
        C = h(5500),
        M = h(5313),
        A = h(7700),
        e = h(5879),
        E = h(7462),
        L = h(4658),
        B = h(617),
        k = h(6223),
        R = h(3001),
        v = h(9206),
        T = h(4894),
        a = h(4669);
      function d(s, f) {
        1 & s && e._UZ(0, "mat-icon", 17),
          2 & s && e.Q6J("svgIcon", "buttonLoader");
      }
      function u(s, f) {
        if (
          (1 & s &&
            (e.TgZ(0, "div", 15), e.YNc(1, d, 1, 1, "mat-icon", 16), e.qZA()),
          2 & s)
        ) {
          const t = e.oxw();
          e.xp6(1), e.Q6J("ngIf", t.isLoading);
        }
      }
      function w(s, f) {
        if ((1 & s && e._UZ(0, "app-paginator", 8), 2 & s)) {
          const t = e.oxw();
          e.Q6J("element", t.page_element);
        }
      }
      function I(s, f) {
        1 & s && (e.TgZ(0, "th", 30), e._UZ(1, "input", 31), e.qZA()),
          2 & s && (e.xp6(1), e.Q6J("disabled", !0));
      }
      function O(s, f) {
        if (1 & s) {
          const t = e.EpF();
          e.TgZ(0, "td", 32)(1, "input", 33),
            e.NdJ("ngModelChange", function (i) {
              const l = e.CHM(t).$implicit;
              return e.KtG((l.check = i));
            })("click", function () {
              const r = e.CHM(t).$implicit,
                l = e.oxw(3);
              return e.KtG(l.onChecked(r));
            }),
            e.qZA()();
        }
        if (2 & s) {
          const t = f.$implicit,
            o = e.oxw(3);
          e.xp6(1),
            e.Q6J(
              "disabled",
              !(!o.singleSelected || o.singleSelectedID == t._id),
            )("ngModel", t.check);
        }
      }
      function V(s, f) {
        1 & s && (e.TgZ(0, "th", 34), e._uU(1, "Name"), e.qZA());
      }
      function U(s, f) {
        if ((1 & s && (e.TgZ(0, "td", 35), e._uU(1), e.qZA()), 2 & s)) {
          const t = f.$implicit;
          e.xp6(1), e.hij(" ", t.name, " ");
        }
      }
      function z(s, f) {
        1 & s && e._UZ(0, "tr", 36);
      }
      function q(s, f) {
        1 & s && e._UZ(0, "tr", 37);
      }
      function H(s, f) {
        if (
          (1 & s &&
            (e.TgZ(0, "table", 21),
            e.ynx(1, 22),
            e.YNc(2, I, 2, 1, "th", 23),
            e.YNc(3, O, 2, 2, "td", 24),
            e.BQk(),
            e.ynx(4, 25),
            e.YNc(5, V, 2, 0, "th", 26),
            e.YNc(6, U, 2, 1, "td", 27),
            e.BQk(),
            e.YNc(7, z, 1, 0, "tr", 28),
            e.YNc(8, q, 1, 0, "tr", 29),
            e.qZA()),
          2 & s)
        ) {
          const t = e.oxw(2);
          e.Q6J("dataSource", t.dataSource),
            e.xp6(7),
            e.Q6J("matHeaderRowDef", t.displayedColumns),
            e.xp6(1),
            e.Q6J("matRowDefColumns", t.displayedColumns);
        }
      }
      function W(s, f) {
        if ((1 & s && (e.TgZ(0, "div", 38), e._uU(1), e.qZA()), 2 & s)) {
          const t = e.oxw(2);
          e.xp6(1), e.hij(" No Data in ", t.collectionTitle, " List ");
        }
      }
      function X(s, f) {
        if (
          (1 & s &&
            (e.TgZ(0, "div", 18),
            e.YNc(1, H, 9, 3, "table", 19),
            e.YNc(2, W, 2, 1, "div", 20),
            e.qZA()),
          2 & s)
        ) {
          const t = e.oxw();
          e.xp6(1),
            e.Q6J("ngIf", !t.isLoading),
            e.xp6(1),
            e.Q6J("ngIf", t.dataSource && 0 == t.dataSource.length);
        }
      }
      function ee(s, f) {
        if ((1 & s && e._UZ(0, "mat-icon", 39), 2 & s)) {
          const t = e.oxw();
          e.Q6J("svgIcon", t.addBtn.fIcon);
        }
      }
      function te(s, f) {
        if ((1 & s && (e.TgZ(0, "p", 40), e._uU(1), e.qZA()), 2 & s)) {
          const t = e.oxw();
          e.xp6(1), e.hij(" ", t.addBtn.label, " ");
        }
      }
      let ie = (() => {
        class s {
          constructor(t, o, i, r) {
            (this.backendService = t),
              (this.commonService = o),
              (this.dialogRef = i),
              (this.data = r),
              (this.displayedColumns = ["check", "name"]),
              (this.activepage = 1),
              (this.searchText = ""),
              (this.itemsPerpage = 20),
              (this.isLoading = !0),
              (this.singleSelected = !1),
              (this.singleSelectedID = ""),
              (this.typeCollection = ""),
              (this.filterElement = {
                valRepresentation: 10,
                placeHolder: "Fields",
                page_type: "modal",
                fValue: "",
              }),
              (this.ffilterElement = {
                canEdit: !0,
                fIcon: "search",
                placeholder: "Search",
                page_type: "modal",
              }),
              (this.closeButtonPolicy = {
                theme: {
                  color: "#6C757D",
                  "--button-background-color": "#EAF1F8",
                  "--button-hover-color": "#DEE2E6",
                  "--button-click-color": "#CED4DA",
                },
                valRepresentation: 2,
                fIcon: "modalcross",
                label: "",
                visibility: 1,
                canEdit: !1,
                stroke: !1,
                white: !0,
                elementType: 11,
              }),
              (this.sample = {
                defaultView: 1,
                visible: {
                  isVisible: !0,
                  condition: { dependentField: [], expr: "" },
                },
                valRepresentation: 24,
                visibility: 1,
                layout: { x: 10, y: 3, rows: 2, cols: 2 },
                label: "Devices",
                itemCount: 150,
                itemPerPage: 20,
                pageNumber: 1,
                fValue: 39,
                canEdit: !1,
                key: "paginator",
                _id: "00002106",
                fieldviews_id: "00002230",
              }),
              (this.addBtn = {
                valRepresentation: 2,
                fIcon: "addIcon",
                theme: {
                  border: "#326EE9 1px solid !important",
                  "margin-left": "24px",
                  width: "61px !important",
                  height: "32px !important",
                  "border-radius": "4px !important",
                  color: "#326EE9",
                  "font-family": "Poppins",
                  stroke: "#326EE9 !important",
                },
                label: "Add",
                cta: {
                  click: {
                    type: 1,
                    detail: {
                      url: "addResource",
                      view: "detail",
                      data: {
                        params: {
                          resourceId: "addResource",
                          collection: "devices",
                        },
                      },
                    },
                  },
                },
                canEdit: !0,
                key: "fields.addResource",
                _id: "00000000",
                fieldviews_id: "00000000",
              }),
              (this.dataSource = []);
          }
          ngOnInit() {
            console.log("This is the data", this.data),
              (this.getSearchTextSubscription = this.commonService
                .getResourceModalSearchListener()
                .subscribe((t) => {
                  (this.searchText = t),
                    (this.filterElement.fValue = this.searchText),
                    this.getTableData(),
                    console.log("searchtext", this.searchText);
                })),
              this.getTableData(),
              (this.groupByPaginationSubscription = this.commonService
                .getGroupbyPagination()
                .subscribe((t) => {
                  console.log("Pagination data in add resource modal ", t),
                    (this.activepage = t.page),
                    this.getTableData();
                }));
          }
          ngAfterViewInit() {
            console.log("$ pag");
          }
          ngOnChanges(t) {
            console.log("$ pag");
          }
          getTableData() {
            (this.collectionTitle = this.data.collection),
              (this.collectionTitle =
                this.collectionTitle.charAt(0).toUpperCase() +
                this.collectionTitle.slice(1)),
              (this.filterElement.placeHolder = this.collectionTitle),
              this.collectionTitle.endsWith("s") &&
                (this.collectionTitle = this.collectionTitle.slice(
                  0,
                  this.collectionTitle.length - 1,
                )),
              (this.filterElement.label = this.collectionTitle);
            let t = this.data.collection;
            this.typeCollection = t.substring(0, t.length - 1) + "types";
            const o = this.commonService.getUserCredentials();
            let i = {
              orgs_id: o.orgId,
              users_id: o.userId,
              roles_id: o.roleId,
              fields: {
                listTable: {
                  _id: 1,
                  name: 1,
                  check: 1,
                  query: `orgs_id in ['${o.orgId}'] and _id ne '00000000'`,
                  sort: "",
                  limit: `listTable limit ${this.itemsPerpage}`,
                  skip:
                    "listTable skip " +
                    (this.activepage > 0
                      ? this.activepage - 1
                      : this.activepage) *
                      this.itemsPerpage,
                },
                paginator: {
                  sort: "state sort -1",
                  query: `orgs_id in ['${o.orgId}'] and _id ne '00000000'`,
                },
                query: "",
              },
              fieldViews: [],
              collection: this.typeCollection,
              showHidden: !1,
            };
            this.searchText &&
              this.searchText.length > 0 &&
              (i.fields.listTable.search = `name regex '${this.searchText}'`),
              (this.isLoading = !0),
              this.backendService.readv4(i).subscribe(
                (r) => {
                  if (
                    (console.log("!! response from read", r),
                    null == r.result.data.listTable ||
                      null == r.result.data.listTable)
                  )
                    this.dataSource = [];
                  else {
                    let l = r.result.data.listTable;
                    l.forEach((y) => {
                      y.check = !1;
                    }),
                      (this.dataSource = l);
                  }
                  (this.page_element = {
                    fValue: r.result.data.paginator,
                    itemPerPage: this.itemsPerpage,
                    pageNumber: this.activepage,
                    page_type: "modal",
                  }),
                    console.log(
                      "response from readd:",
                      this.page_element,
                      this.filterElement,
                    ),
                    (this.isLoading = !1);
                },
                (r) => {
                  console.log("!! error from read", r);
                },
              );
          }
          onChecked(t) {
            t.check
              ? ((this.singleSelected = !1),
                (this.singleSelectedID = ""),
                (t.check = !1))
              : ((this.singleSelected = !0),
                (this.singleSelectedID = t._id),
                (t.check = !0)),
              console.log("This is clicked", t);
          }
          addBtnClicked(t) {
            console.log("This is the button", t),
              this.singleSelectedID.length > 0 &&
                ((t.cta = {
                  click: {
                    type: 1,
                    detail: {
                      url: "addResource",
                      view: "detail",
                      data: {
                        params: {
                          resourceType: this.singleSelectedID,
                          resourceId: "addResource",
                          collection: this.data.collection,
                        },
                      },
                    },
                  },
                }),
                this.commonService.callCta(t),
                this.dialogRef.close());
          }
          close() {
            this.dialogRef.close();
          }
          ngOnDestroy() {
            this.groupByPaginationSubscription &&
              this.groupByPaginationSubscription.unsubscribe(),
              this.getSearchTextSubscription &&
                this.getSearchTextSubscription.unsubscribe();
          }
          static #e = (this.ɵfac = function (o) {
            return new (o || s)(
              e.Y36(E.v),
              e.Y36(L.v),
              e.Y36(A.so),
              e.Y36(A.WI),
            );
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: s,
            selectors: [["app-add-recource-modal"]],
            features: [e.TTD],
            decls: 16,
            vars: 9,
            consts: [
              ["Class", "listViewListNormal"],
              [1, "header"],
              [1, "headingText"],
              [1, "cross"],
              [2, "padding-right", "1rem", 3, "element", "click"],
              [1, "body"],
              ["class", "loaderContainer", 4, "ngIf"],
              [1, "pageSearchDiv"],
              [3, "element"],
              [3, "element", 4, "ngIf"],
              ["class", "fullTable", 4, "ngIf"],
              [1, "footer"],
              [
                "mat-flat-button",
                "",
                "color",
                "primary",
                1,
                "buttonStyle",
                3,
                "customStyle",
                "click",
              ],
              [
                "class",
                "iconStyle",
                "mat-icon-button",
                "",
                3,
                "svgIcon",
                4,
                "ngIf",
              ],
              ["class", "labelButton", 4, "ngIf"],
              [1, "loaderContainer"],
              ["class", "iconStyle buttonLoader", 3, "svgIcon", 4, "ngIf"],
              [1, "iconStyle", "buttonLoader", 3, "svgIcon"],
              [1, "fullTable"],
              [
                "mat-table",
                "",
                "class",
                "custom-table",
                "style",
                "overflow: auto",
                3,
                "dataSource",
                4,
                "ngIf",
              ],
              ["class", "emptyState", 4, "ngIf"],
              [
                "mat-table",
                "",
                1,
                "custom-table",
                2,
                "overflow",
                "auto",
                3,
                "dataSource",
              ],
              ["matColumnDef", "check"],
              [
                "mat-header-cell",
                "",
                "class",
                "check-column",
                4,
                "matHeaderCellDef",
              ],
              ["mat-cell", "", "class", "check-column", 4, "matCellDef"],
              ["matColumnDef", "name"],
              [
                "mat-header-cell",
                "",
                "class",
                "name-column",
                4,
                "matHeaderCellDef",
              ],
              ["mat-cell", "", "class", "name-column", 4, "matCellDef"],
              [
                "mat-header-row",
                "",
                "class",
                "custom-header-row",
                4,
                "matHeaderRowDef",
              ],
              [
                "mat-row",
                "",
                "class",
                "custom-data-row",
                4,
                "matRowDef",
                "matRowDefColumns",
              ],
              ["mat-header-cell", "", 1, "check-column"],
              ["type", "checkbox", 3, "disabled"],
              ["mat-cell", "", 1, "check-column"],
              [
                "type",
                "checkbox",
                3,
                "disabled",
                "ngModel",
                "ngModelChange",
                "click",
              ],
              ["mat-header-cell", "", 1, "name-column"],
              ["mat-cell", "", 1, "name-column"],
              ["mat-header-row", "", 1, "custom-header-row"],
              ["mat-row", "", 1, "custom-data-row"],
              [1, "emptyState"],
              ["mat-icon-button", "", 1, "iconStyle", 3, "svgIcon"],
              [1, "labelButton"],
            ],
            template: function (o, i) {
              1 & o &&
                (e.TgZ(0, "div", 0)(1, "div", 1)(2, "span", 2),
                e._uU(3),
                e.qZA(),
                e._UZ(4, "div", 3),
                e.TgZ(5, "app-button", 4),
                e.NdJ("click", function () {
                  return i.close();
                }),
                e.qZA()(),
                e.TgZ(6, "div", 5),
                e.YNc(7, u, 2, 1, "div", 6),
                e.TgZ(8, "div", 7),
                e._UZ(9, "app-filter", 8),
                e.YNc(10, w, 1, 1, "app-paginator", 9),
                e.qZA(),
                e.YNc(11, X, 3, 2, "div", 10),
                e.qZA(),
                e.TgZ(12, "div", 11)(13, "button", 12),
                e.NdJ("click", function () {
                  return i.addBtnClicked(i.addBtn);
                }),
                e.YNc(14, ee, 1, 1, "mat-icon", 13),
                e.YNc(15, te, 2, 1, "p", 14),
                e.qZA()()()),
                2 & o &&
                  (e.xp6(3),
                  e.hij(" Select ", i.collectionTitle, ""),
                  e.xp6(2),
                  e.Q6J("element", i.closeButtonPolicy),
                  e.xp6(2),
                  e.Q6J("ngIf", i.isLoading),
                  e.xp6(2),
                  e.Q6J("element", i.filterElement),
                  e.xp6(1),
                  e.Q6J("ngIf", !i.isLoading),
                  e.xp6(1),
                  e.Q6J("ngIf", !i.isLoading),
                  e.xp6(2),
                  e.Q6J("customStyle", i.addBtn),
                  e.xp6(1),
                  e.Q6J("ngIf", i.addBtn.fIcon),
                  e.xp6(1),
                  e.Q6J("ngIf", void 0 !== i.addBtn.label));
            },
            dependencies: [
              S.O5,
              B.Hw,
              M.BZ,
              M.fO,
              M.as,
              M.w1,
              M.Dz,
              M.nj,
              M.ge,
              M.ev,
              M.XQ,
              M.Gk,
              k.Wl,
              k.JJ,
              k.On,
              R.F,
              v.r,
              T.J,
              a.z,
            ],
            styles: [
              ".listViewListNormal[_ngcontent-%COMP%]{align-items:center;height:100%}.header[_ngcontent-%COMP%]{display:flex;align-items:center;height:2.5rem;background:#eaf1f8;font-family:Poppins;font-size:12px;font-weight:500;line-height:15.6px;text-align:left;box-shadow:0 0 4px #00000040;justify-content:space-between}.headingText[_ngcontent-%COMP%]{padding-left:1.5rem}.loaderContainer[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center}.body[_ngcontent-%COMP%]{height:calc(100% - 93px + .75rem);overflow-y:hidden}.pageSearchDiv[_ngcontent-%COMP%]{display:flex;flex-direction:row;padding-left:1.25rem;height:1.25rem;justify-content:space-between;padding-bottom:1.25rem;align-items:center;margin-top:1.5rem}.searchbar[_ngcontent-%COMP%]{width:12.5rem;height:1.5rem}.fullTable[_ngcontent-%COMP%]{margin:0 1rem;border:1px solid var(--Colors-Components-component-outline, #adb5bd);border-radius:4px;height:inherit;overflow:auto}.custom-table[_ngcontent-%COMP%]{width:100%}.custom-table[_ngcontent-%COMP%]   .mat-mdc-header-cell[_ngcontent-%COMP%]{border:none!important;font-size:12px!important;font-family:Poppins!important;font-weight:500!important}.custom-table[_ngcontent-%COMP%]   .mat-mdc-cell[_ngcontent-%COMP%]{border:none!important;font-size:12px!important;color:#6c757d;font-family:Poppins!important}.custom-header-row[_ngcontent-%COMP%], .custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{background-color:var(--table-header-color);height:32px;color:#fff;font-size:12px!important;font-weight:700;border:none!important;position:sticky;top:0;z-index:10000}.custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{font-size:12px!important;border:none!important;text-align:center;padding:16px}.custom-data-row[_ngcontent-%COMP%]{height:32px}.custom-data-row[_ngcontent-%COMP%]   .mat-cell[_ngcontent-%COMP%]{text-align:left;padding:16px;font-size:12px!important}th.mat-header-cell[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center}.check-column[_ngcontent-%COMP%]{width:10%;text-align:center}.name-column[_ngcontent-%COMP%]{width:90%;text-align:left}.buttonStyle[_ngcontent-%COMP%]{width:100%;height:2rem;display:flex;align-items:center;justify-content:center;background-color:var(--button-background-color);border:0;cursor:pointer;border-radius:4px;font-family:poppins}.buttonStyle[_ngcontent-%COMP%]:hover{background-color:var(--button-hover-color)}.buttonStyle[_ngcontent-%COMP%]:active{background-color:var(--button-click-color)}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.downArrow[_ngcontent-%COMP%]{stroke:red}.heightClass[_ngcontent-%COMP%]{height:200px;display:block}.labelButton[_ngcontent-%COMP%]{margin:.25rem;font-family:Poppins;color:inherit;font-size:var(--button-font-size);font-weight:var(--button-font-weight);line-height:var(--button-line-height)}.strokeClass[_ngcontent-%COMP%]{stroke:var(--primary-color);color:var(--primary-color)}.iconRegular[_ngcontent-%COMP%]{stroke:var(--body-regular)}.buttonLoader[_ngcontent-%COMP%]{width:24px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/4px 4px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 4px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}.button-text-color[_ngcontent-%COMP%]{color:#326ee9}.footer[_ngcontent-%COMP%]{height:2.5rem;width:407px;border-top:1px solid var(--Colors-Outlines-divider, #eaf1f8);box-shadow:0 4px 4px #00000040;display:flex!important;align-items:center;justify-content:flex-end;position:sticky;bottom:0;right:0;width:-webkit-fill-available;background:#ffffff;padding-right:2rem}.emptyState[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;height:inherit;font-family:Poppins;font-size:12px;font-weight:400;line-height:12px;text-align:left;color:#adb5bd}",
            ],
          }));
        }
        return s;
      })();
      var Z = h(6970),
        K = h(2939),
        oe = h(2434),
        se = h(4898);
      function ne(s, f) {
        if (1 & s) {
          const t = e.EpF();
          e.TgZ(0, "app-chips", 12),
            e.NdJ("chipRemoved", function (i) {
              e.CHM(t);
              const r = e.oxw();
              return e.KtG(r.handleChipRemoved(i));
            }),
            e.qZA();
        }
        if (2 & s) {
          const t = e.oxw();
          e.Q6J("chips", t.chips)("element", t.element);
        }
      }
      const re = function (s) {
        return { error: s };
      };
      let ae = (() => {
        class s {
          constructor(t, o, i, r, l) {
            (this.router = t),
              (this.commonService = o),
              (this.backendService = i),
              (this.dialogRef = r),
              (this.snackbar = l),
              (this.chips = []),
              (this.inputValue = ""),
              (this.emailValid = !0),
              (this.selectedRole = ""),
              (this.VAL_REPRESENTATION = Z.nR),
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
              const t = this.commonService.getUserCredentials(),
                o = {
                  orgs_id: t.orgId,
                  users_id: t.userId,
                  roles_id: t.roleId,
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
                      (r) =>
                        r._id && r.name ? { key: r._id, label: r.name } : r,
                    )),
                    (this.element.valueOptions = i.result.data.listTable),
                    console.log(
                      "valueOptions from dropdown API",
                      i.result.data.listTable,
                    );
                });
            }
          }
          callDropDownCta(t) {
            console.log("call dropdown cta called", t);
          }
          convertToChip(t) {
            const o = t;
            if ("Enter" === o.key) {
              o.preventDefault();
              const i = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                l = o.target.value.trim();
              if (i.test(l)) {
                this.chips.push(l),
                  (this.inputValue = ""),
                  (this.emailValid = !0);
                const y = document.querySelector(".textArea");
                y && (y.scrollTop = y.scrollHeight);
              } else
                (this.emailValid = !1), console.log("Invalid email address");
            }
          }
          removeChip(t) {
            (this.chips = this.chips.filter((o) => o !== t)),
              console.log("Chipsss", this.chips);
          }
          handleChipAdded(t) {
            this.chips.push(t), console.log("chipssss", this.chips);
          }
          handleChipRemoved(t) {
            this.chips = this.chips.filter((o) => o !== t);
          }
          inviteClicked() {
            (this.selectedRole = this.element.fValue),
              console.log("Invite clicked", this.element.fValue);
            const t = this.commonService.getUserCredentials();
            console.log("userCredentials", t, this.chips);
            const o = {
              orgs_id: t.orgId,
              users_id: t.userId,
              roles_id: t.roleId,
              email: t.emailId,
              type: "invitation",
              invites: this.chips.map((i) => ({
                email: i,
                orgs_id: t.orgId,
                roles_id: this.selectedRole,
              })),
            };
            console.log("Api input for sendlink", o),
              this.backendService.sendLink(o).subscribe((i) => {
                console.log("Send link called", i);
                for (let r in i.body.data) {
                  console.log("data from array", i.body.data[r]);
                  const l = i.body.data.map((m) => m.status),
                    y = l.every((m) => 200 === m || 201 === m),
                    _ = l.every(
                      (m) =>
                        400 === m ||
                        401 === m ||
                        403 === m ||
                        404 === m ||
                        500 === m,
                    ),
                    p = l.filter((m) => 200 !== m && 201 !== m).length,
                    g = i.body.data.length;
                  return y
                    ? (console.log("Sendlink api status: Total success", g),
                      this.snackbar.openFromComponent(C.B, {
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
                    : _
                      ? (console.log("Sendlink api status: Total failure", g),
                        void this.snackbar.openFromComponent(C.B, {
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
                          `Sendlink api status: Number of failed statuses: ${p} ${g}`,
                        ),
                        this.snackbar.openFromComponent(C.B, {
                          duration: 5e5,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: {
                            isSuccess: !0,
                            title: "Success",
                            message: `${g - p} out of the ${g} emails were sent successfully`,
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
            return new (o || s)(
              e.Y36(n.F0),
              e.Y36(L.v),
              e.Y36(E.v),
              e.Y36(A.so),
              e.Y36(K.ux),
            );
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: s,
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
                (e.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                e._uU(3, "Invite Users "),
                e.qZA(),
                e.TgZ(4, "mat-icon", 3),
                e.NdJ("click", function () {
                  return i.close();
                }),
                e.qZA()(),
                e.TgZ(5, "div", 4)(6, "div", 5),
                e.YNc(7, ne, 1, 2, "app-chips", 6),
                e.TgZ(8, "textarea", 7),
                e.NdJ("ngModelChange", function (l) {
                  return (i.inputValue = l);
                })("keydown.enter", function (l) {
                  return i.convertToChip(l);
                }),
                e.qZA()(),
                e.TgZ(9, "div", 8),
                e._UZ(10, "app-dropdown", 9),
                e.qZA()(),
                e.TgZ(11, "div", 10)(12, "app-button", 11),
                e.NdJ("submitEmitter", function () {
                  return i.inviteClicked();
                }),
                e.qZA()()()),
                2 & o &&
                  (e.xp6(7),
                  e.Q6J("ngIf", i.chips.length > 0),
                  e.xp6(1),
                  e.Q6J("ngModel", i.inputValue)(
                    "placeholder",
                    i.chips.length > 0 ? "" : "Type Email and Press Enter",
                  )("ngClass", e.VKq(7, re, !i.emailValid)),
                  e.xp6(2),
                  e.Q6J("element", i.element)(
                    "magicModeEnabled",
                    i.magicModeEnabled,
                  ),
                  e.xp6(2),
                  e.Q6J("element", i.inviteBtn));
            },
            dependencies: [S.mk, S.O5, B.Hw, k.Fj, k.JJ, k.On, v.r, oe.k, se.J],
            styles: [
              ".inviteModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040}.wholeModal[_ngcontent-%COMP%]{height:264px;width:250px;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500;color:#212529}.inviteModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:end;align-items:center;box-shadow:0 0 4px #00000040}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.textArea[_ngcontent-%COMP%]{width:200px;height:72px;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:flex-start;border:1px solid #adb5bd;border-radius:4px;padding:5px;overflow:auto;position:relative}.textArea[_ngcontent-%COMP%]   [_ngcontent-%COMP%]::-webkit-scrollbar-thumb{margin-right:14px}.textArea[_ngcontent-%COMP%]:has(.input-span:focus){border:2px solid #326ee9}.chip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;padding:2px 5px;background-color:#fff;border:1px solid #adb5bd;border-radius:25px;margin:2px;height:24px;font-size:12px;padding-inline-start:8px}.input-span.error[_ngcontent-%COMP%]{border:1px solid red;height:26px;overflow:hidden;border-radius:16px}.dropdownElement[_ngcontent-%COMP%]{width:100%}.input-span[_ngcontent-%COMP%]{outline:none;resize:none;font-size:.75rem;flex-grow:1;min-width:10px;border:none;padding:5px;box-sizing:border-box;width:auto;color:#6c757d;height:100%}.input-span[_ngcontent-%COMP%]:hover{background-color:#f8f9fa}.button[_ngcontent-%COMP%]{width:200px;height:24.45px;gap:24px;opacity:0px}.inviteModalBody[_ngcontent-%COMP%]{height:183px;display:grid;align-items:center;justify-content:center}.inviteButton[_ngcontent-%COMP%]{height:32px;width:52px;background:transparent;color:#326ee9;border:1px solid #326ee9;border-radius:4px;margin-right:16px}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:16px;border-radius:4px;display:flex}.headerCross[_ngcontent-%COMP%]:hover{background-color:#dee2e6}.headerCross[_ngcontent-%COMP%]:active{background-color:#ced4da}.dropDownOpen[_ngcontent-%COMP%]{transform:rotate(180deg)}.dropDownClose[_ngcontent-%COMP%]{transform:rotate(0)}.dropdownIcon[_ngcontent-%COMP%]{stroke:#495057;width:.75rem}.disabled[_ngcontent-%COMP%]   .dropdownIcon[_ngcontent-%COMP%]{stroke:#adb5bd}.labelAndIcon[_ngcontent-%COMP%]{display:flex;width:17.6ch;max-width:23ch}.maxWidth[_ngcontent-%COMP%]{max-width:12.5rem}.dropdownContainer[_ngcontent-%COMP%]{display:flex;width:100%;height:1.5rem;max-width:100%;min-width:100%;justify-content:center}.dropdownContainer[_ngcontent-%COMP%]   .dropdownLabel[_ngcontent-%COMP%]{font-size:.75rem;color:#6c757d;margin-right:4px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.dropdown[_ngcontent-%COMP%]{display:flex;justify-content:space-between;width:100%}.dropDownInputField[_ngcontent-%COMP%]     .mat-mdc-text-field-wrapper.mdc-text-field--outlined .mat-mdc-form-field-infix{padding-top:0!important}.matOptions[_ngcontent-%COMP%]{height:2rem}.matOptions[_ngcontent-%COMP%]     .mdc-list-item__primary-text{width:100%;display:flex;justify-content:center}  .mdc-text-field--outlined{--mdc-outlined-text-field-focus-outline-color: var( --textbox-border-active-color );--mdc-outlined-text-field-outline-color: var(--textbox-border-color);--mdc-outlined-text-field-hover-outline-color: var( --textbox-border-hover-color );--mdc-outlined-text-field-disabled-outline-color: var( --textbox-border-disabled-color )}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.buttonLoader[_ngcontent-%COMP%]{margin:0 auto;width:30px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/7px 7px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 6px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}.input-span[_ngcontent-%COMP%]::placeholder{color:#adb5bd}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}",
            ],
          }));
        }
        return s;
      })();
      var le = h(2915),
        ce = h(796),
        de = h(5013);
      function pe(s, f) {
        if (
          (1 & s &&
            (e.TgZ(0, "div", 7),
            e._UZ(1, "app-breadcrumb")(2, "app-ui-builder", 8),
            e.qZA()),
          2 & s)
        ) {
          const t = e.oxw(2);
          e.xp6(2),
            e.Q6J("bgColor", "#fff")(
              "gridstackOptions",
              t.gridstackHeaderOptions,
            )("gridsterOptions", t.gridsterOptions)(
              "gridsterPolicy",
              t.gridsterPolicy.header,
            )("gridKey", "header")("viewMap", t.viewMap)(
              "viewMapId",
              t.viewMapId + "header",
            )("totalColumns", 12);
        }
      }
      function he(s, f) {
        if (
          (1 & s &&
            (e.TgZ(0, "div", 9), e._UZ(1, "app-ui-builder", 10), e.qZA()),
          2 & s)
        ) {
          const t = e.oxw(2);
          e.xp6(1),
            e.Q6J("bgColor", "#FFFFFF")("gridsterOptions", t.gridsterOptions)(
              "gridsterPolicy",
              t.gridsterPolicy.body,
            )("tableData", t.tableData)("gridKey", "body")(
              "viewMap",
              t.viewMap,
            )("viewMapId", t.viewMapId + "body")("totalColumns", 12)(
              "sfgData",
              t.sfgData,
            );
        }
      }
      const ue = function (s) {
        return { "height-unset": s };
      };
      function ge(s, f) {
        if (
          (1 & s &&
            (e.TgZ(0, "div", 4),
            e.YNc(1, pe, 3, 8, "div", 5),
            e.YNc(2, he, 2, 9, "div", 6),
            e.qZA()),
          2 & s)
        ) {
          const t = e.oxw();
          e.Q6J("ngClass", e.VKq(3, ue, t.tableLoading)),
            e.xp6(1),
            e.Q6J("ngIf", !t.isMagicModeEnabled),
            e.xp6(1),
            e.Q6J("ngIf", !t.tableLoading);
        }
      }
      function me(s, f) {
        1 & s && (e.TgZ(0, "div", 11), e._UZ(1, "mat-icon", 12), e.qZA()),
          2 & s && (e.xp6(1), e.Q6J("svgIcon", "buttonLoader"));
      }
      function be(s, f) {
        1 & s && e._UZ(0, "div", 13);
      }
      function fe(s, f) {
        1 & s && e._UZ(0, "mat-icon", 14),
          2 & s && e.Q6J("svgIcon", "listViewFail");
      }
      const ve = [
        {
          path: "",
          component: (() => {
            class s {
              constructor(t, o, i, r, l, y) {
                (this.commonService = t),
                  (this.backendService = o),
                  (this.snackBar = i),
                  (this.activatedRoute = r),
                  (this.route = l),
                  (this.dialog = y),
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
                    gridType: D.tQ.VerticalFixed,
                    compactType: D.RU.None,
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
                    displayGrid: D.KY.OnDragAndResize,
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
                  (this.dataSource = new M.by([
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
                    this.activatedRoute.queryParams.subscribe((t) => {
                      null != t.collection &&
                        ((this.collection = t.collection),
                        (this.viewMapKey = t.key),
                        this.commonService.setNavigationKey(this.viewMapKey)),
                        null == t.key &&
                          this.route.navigateByUrl("noPageFound"),
                        null != t.magic && (this.isMagicModeEnabled = t.magic);
                    })),
                  (this.applyFilterSubscription = this.commonService
                    .getApplyFilterListener()
                    .subscribe((t) => {
                      (this.sfgData.sfg_type =
                        t.groupBy.length > 0 ? "group" : "list"),
                        (this.isListViewLoading = !0),
                        console.log("groupby check....", structuredClone(t)),
                        this.commonService.setFilter(t),
                        (this.filterObject = t),
                        (this.activePage = 1),
                        (this.resourcePerPage = this.limitFromViewMap),
                        (this.isFilterApply = !0),
                        this.applyFilter(t);
                    })),
                  (this.magicModeToggleSubscription = this.commonService
                    .getMagicModeToggle()
                    .subscribe((t) => {
                      "boolean" == typeof t.isMagicEnabled &&
                        (this.isMagicModeEnabled = t.isMagicEnabled);
                    })),
                  (this.groupByPaginationSubscription = this.commonService
                    .getGroupbyPagination()
                    .subscribe((t) => {
                      if (null != t.group) {
                        console.log("asdasd", t),
                          (this.groupResourceCount = t.group.fValue),
                          console.log(
                            "updated fvalue",
                            this.groupResourceCount,
                          ),
                          (this.activeGroupbyPage = t.page),
                          (this.isGroupPage = !0);
                        let o = {
                          count: t.group.count,
                          value: t.group.value,
                          label: t.group.label,
                          groupby: t.group.groupby,
                          check: t.group.check,
                          paginator: t.group.paginator,
                        };
                        t.group.parent && (o.parent = t.group.parent),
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
                    .subscribe((t) => {
                      console.log(
                        "....inside page listener",
                        this.filterObject,
                      ),
                        (this.activePage = t),
                        (this.isGroupPage = !1),
                        (this.isPageChange = !0),
                        this.applyFilter(this.filterObject),
                        console.log("applying filter pagelistener");
                    })),
                  (this.ctaSubscription = this.commonService
                    .getCtaListener()
                    .subscribe((t) => {
                      t.cta &&
                        0 == t.cta.click?.type &&
                        this.ctaFunctionCaller(t);
                    })),
                  (this.groupByExpansionSubscription = this.commonService
                    .getExpansionOpenGroupBy()
                    .subscribe((t) => {
                      (this.isGroupPage = !0),
                        console.log(
                          "Value in get Expansion open groupby ",
                          structuredClone(t),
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
                        (this.filterObj = t.groupby);
                      const i = t.groupby.groupBy.split(" ");
                      0 != i.length && (this.currGrp = i[0]),
                        (this.grpArr = i.slice(1)),
                        console.log("Group array in expansion ", this.grpArr),
                        (this.resourcePerPage = t.paginator.itemPerPage),
                        (this.activePage = t.paginator.pageNumber),
                        this.commonService.setSelectedGroupBy(t),
                        (this.tableLoading = !0),
                        this.groupByClicked(t);
                    })),
                  this.getViewMap("00000005");
              }
              ngOnChanges(t) {}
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
              getViewMap(t) {
                console.log("....getViewMap called", t);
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
                    (r) => {
                      console.log("!! response from read", r),
                        (this.viewMap = r.result.viewmaps[0].view),
                        (this.viewMapId = r.result.viewmaps[0]._id),
                        (this.sourceCollection = r.result.viewmaps[0].source),
                        (this.limitFromViewMap =
                          r.result.viewmaps[0].limit || 10),
                        (this.resourcePerPage = this.limitFromViewMap);
                      let l = r.result.viewmaps[0].sort;
                      (this.sortInViewMap = l),
                        this.commonService.setItemsPerPage(
                          this.limitFromViewMap,
                        ),
                        this.commonService.setCompleteViewMap(
                          r.result.viewmaps[0],
                        ),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId,
                        );
                      const [_, p, g, m, c] = (0, x.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let P = _,
                        N = p || [];
                      (this.tableKeys = g || []),
                        (this.fieldViewIds = p || []),
                        this.commonService.setFieldViewsId(p),
                        this.commonService.setFieldProjection(P),
                        (this.fieldProjection = P);
                      let j = "",
                        Q = "",
                        J = "";
                      if (void 0 !== g && g.length > 0) {
                        console.log("tableKeystableKeystableKeys ", g);
                        let G = g.find(
                          ($) => (
                            console.log("tableKeystableKeystableKeys  ", $),
                            0 == $.elementType
                          ),
                        );
                        console.log("tableKeystableKeystableKeys  ", G),
                          (Q = `${G.key} skip ${(this.activePage - 1) * this.limitFromViewMap}`),
                          (j =
                            null != this.limitFromViewMap
                              ? `${G.key} limit ${this.limitFromViewMap}`
                              : ""),
                          (J = null != l ? l : "");
                      }
                      this.getViewData([], P, N, Q, j, J);
                    },
                    (r) => {
                      console.log("!! error from read", r),
                        (this.isListViewLoading = !1),
                        (this.viewApiSuccess = !1);
                    },
                  );
              }
              getViewData(t, o, i, r, l, y) {
                console.log(
                  "input in get view data....",
                  structuredClone(r),
                  structuredClone(l),
                  this.tableKeys,
                  t,
                );
                let p = (0, x.ZN)(o, t, this.tableKeys, "", r, l, y);
                console.log(
                  "newFIELDDATA IN GETVIEWDATA",
                  p,
                  structuredClone(this.filterObj),
                );
                const g = this.commonService.getUserCredentials();
                if (
                  (null != this.filterObj.search &&
                    this.filterObj.search.length > 0 &&
                    this.tableKeys.forEach((c) => {
                      p[c.key].search = this.filterObj.search;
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
                      this.tableKeys.forEach((c) => {
                        p[c.key].groupBy =
                          c.key + " groupBy '" + this.currGrp + "'";
                      }),
                      console.log("group......", structuredClone(this.grpArr)))
                    : ((this.grpArr = []),
                      this.commonService.setGroupByArr(this.grpArr)),
                  this.tableKeys.forEach((c) => {
                    p[c.key] &&
                      p[c.key].query.length <= 0 &&
                      delete p[c.key].query;
                  }),
                  console.log(
                    "input for filter...",
                    structuredClone(p),
                    structuredClone(this.tableKeys),
                    "filterObj>>",
                    structuredClone(this.filterObj),
                  ),
                  1 === this.tableKeys.length)
                ) {
                  const c = this.tableKeys[0].key;
                  console.log(
                    "input for filter... ",
                    c,
                    " paginator ",
                    !!p.paginator,
                    " table key ",
                    !!p[c],
                  ),
                    p.paginator &&
                      p[c] &&
                      (console.log("input for filter... updatedd"),
                      (p.paginator = { _id: 1 }),
                      p[c].query && (p.paginator.query = p[c].query),
                      p[c].search && (p.paginator.search = p[c].search),
                      p[c].groupBy && (p.paginator.groupBy = p[c].groupBy));
                }
                const m = {
                  orgs_id: g.orgId,
                  users_id: g.userId,
                  roles_id: g.roleId,
                  fields: p,
                  fieldViews: i,
                  collection: this.collection,
                  showHidden: this.showHiddenElement,
                };
                console.log("input in read...", structuredClone(m)),
                  this.commonService.setDeleteTableItems([]),
                  this.commonService.setTableDataLoader(!0),
                  this.backendService.readv4(m).subscribe(
                    (c) => {
                      if (
                        (console.log("!! response from read", c),
                        c.result.data &&
                          console.log(
                            "$DATA ",
                            c.result.data,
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
                            24 ==
                              this.gridsterPolicy.header[b][1240]
                                .valRepresentation)
                          )
                            if (this.isGroupPage) {
                              let P = this.gridsterPolicy.header[b].key;
                              console.log("updated fvalue key", P),
                                console.log("keey", P),
                                (this.groupResourceCount = c.result.data[P]);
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
                          (0, x.BD)(
                            this.gridsterPolicy.header,
                            c.result.fields,
                            c.result.fieldView,
                            c.result.data,
                            this.resourceCount,
                            this.resourcePerPage,
                            this.activePage,
                          );
                      (this.gridsterPolicy.body =
                        this.gridsterPolicy.body &&
                        0 != Object.keys(this.gridsterPolicy.body).length &&
                        "group" === this.sfgData.sfg_type &&
                        !this.isFilterApply &&
                        Array.isArray(c.result.data.listTable) &&
                        c.result.data.listTable.length > 0
                          ? this.gridsterPolicy.body
                          : structuredClone(this.viewMap.body)),
                        console.log(
                          "list view data...",
                          structuredClone(this.viewMap.body),
                        ),
                        "list" === this.sfgData.sfg_type &&
                          this.commonService.setTempFieldsAndFieldViews({
                            fields: c.result.fields,
                            fieldViews: c.result.fieldView,
                          }),
                        (0, x.BD)(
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
                        this.tableKeys.forEach((b) => {
                          this.groupByElements = c.result?.data
                            ? c.result?.data[b.key]
                            : [];
                        }),
                        Object.keys(this.gridsterPolicy.body).forEach((b) => {
                          if (this.gridsterPolicy.body[b].groupChild) {
                            const P = (0, x.a$)(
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
                        (this.groupByElements = c.result.data),
                        this.grpArr.length > 0 &&
                          this.createSfgData(this.gridsterPolicy.body),
                        this.commonService.emitGridster(this.gridsterPolicy),
                        (0, x.fV)(this.commonService),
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
                    (c) => {
                      (this.tableLoading = !1),
                        this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1),
                        console.log("!! error from read", c);
                    },
                  );
              }
              ctaFunctionCaller(t) {
                if (t.cta && t.cta.click.detail?.url)
                  switch (t.cta.click.detail?.url) {
                    case "addResourceModal":
                      this.addResourceModal(t);
                      break;
                    case "inviteModal":
                      this.inviteModal(t);
                      break;
                    case "remove":
                    case "archive":
                      this.actionClicked(t);
                      break;
                    case "getData":
                      this.getData(t);
                  }
              }
              createSfgData(t) {
                for (let o in t) console.log("inside createSfgData", t[o]);
              }
              onPanelOpened(t) {
                console.log("Panel opened:", t), this.groupByClicked(t);
              }
              onPanelClosed(t) {
                console.log("Panel closed:", t);
              }
              groupByClicked(t = "") {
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
                      ? "Others" == t.value
                        ? `(${i}) and ${this.currGrp} exists false`
                        : `(${i}) and ${this.currGrp} eq ${"string" == typeof t.value ? "'" + t.value + "'" : t.value}`
                      : "Others" == t.value
                        ? `${this.currGrp} exists false`
                        : `${this.currGrp} eq ${"string" == typeof t.value ? "'" + t.value + "'" : t.value}`),
                    (o = { ...o, query: i }),
                    this.grpArr && this.grpArr.length > 0
                      ? (o = { ...o, groupBy: this.grpArr.join(" ") })
                      : ((o = { ...o, groupBy: "" }),
                        (this.filterObj.groupBy = ""));
                }
                console.log("second level groupby...", structuredClone(o)),
                  this.applyFilter(o);
              }
              addResourceModal(t) {
                this.isMagicModeEnabled ||
                  ((t.collection = this.collection),
                  this.dialog.open(ie, {
                    height: "75vh",
                    width: "60vw",
                    data: t,
                  }));
              }
              inviteModal(t) {
                this.isMagicModeEnabled ||
                  ((t.collection = this.collection),
                  console.log("element for invite popup", t),
                  this.dialog.open(ae, {
                    height: "265px",
                    width: "250px",
                    data: t,
                  }));
              }
              actionClicked(t) {
                this.isMagicModeEnabled ||
                  this.dialog
                    .open(le.d, { height: "10rem", width: "25rem", data: t })
                    .afterClosed()
                    .subscribe((i) => {
                      let r = this.commonService.getDeleteTableItems();
                      if (i && 0 != r.length) {
                        console.log("table items", r, " result ", i);
                        const l = this.commonService.getUserCredentials();
                        if ("removeAction" === i.element.key)
                          this.backendService
                            .delete({
                              orgs_id: l.orgId,
                              users_id: l.userId,
                              roles_id: l.roleId,
                              collection: this.collection,
                              resourceIds: r,
                            })
                            .subscribe(
                              (_) => {
                                let p = 0,
                                  g = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                _.data.forEach((m) => {
                                  Z.UP.includes(m.status) || p++;
                                }),
                                  p > 0
                                    ? p === r.length
                                      ? ((g.data.isError = !0),
                                        (g.data.title =
                                          "Failed to delete records"))
                                      : ((g.data.isSuccess = !0),
                                        (g.data.title = `${r.length - p} out of the ${r.length} records deleted successfully`),
                                        this.applyFilter(this.filterObject))
                                    : ((g.data.isSuccess = !0),
                                      (g.data.title = `Record${p > 1 ? "s" : ""} deleted successfully`),
                                      this.applyFilter(this.filterObject)),
                                  this.snackBar.openFromComponent(C.B, g);
                              },
                              (_) => {
                                console.log("Error while deleting"),
                                  console.log(_);
                                let p = {
                                  duration: 5e3,
                                  horizontalPosition: "start",
                                  verticalPosition: "bottom",
                                  data: {},
                                };
                                this.snackBar.openFromComponent(C.B, {
                                  ...p,
                                  data: {
                                    ...p.data,
                                    isError: !0,
                                    title: _.error.message,
                                  },
                                });
                              },
                            );
                        else if ("archiveAction" === i.element.key) {
                          console.log(
                            "table items archive...",
                            structuredClone(i),
                          );
                          const y = this.commonService.getDbConfig(),
                            _ = r.map((g) => ({ state: 4, _id: g }));
                          console.log("archivedata", _);
                          const p = {
                            orgs_id: l.orgId,
                            action: 1,
                            users_id: l.userId,
                            roles_id: l.roleId,
                            data: _,
                            collection: this.collection,
                          };
                          y &&
                            y.collectionType &&
                            null != y.collectionType &&
                            (1 == y.collectionType
                              ? ((p.typeId = "00000001"),
                                (p.viewMapId = this.viewMapId.substring(0, 8)))
                              : 0 == y.collectionType &&
                                (p.viewMapId = this.viewMapId.substring(0, 8))),
                            this.backendService.updateAPI(p).subscribe(
                              (g) => {
                                let m = 0,
                                  c = {
                                    duration: 5e3,
                                    horizontalPosition: "start",
                                    verticalPosition: "bottom",
                                    data: {},
                                  };
                                g.data.forEach((b) => {
                                  Z.UP.includes(b) || m++;
                                }),
                                  m > 0
                                    ? ((c.data.isError = !0),
                                      m === r.length
                                        ? (c.data.title =
                                            "Failed to update records")
                                        : ((c.data.title = `${r.length - m} out of the ${r.length} records updated successfully`),
                                          this.applyFilter(this.filterObject)))
                                    : ((c.data.isSuccess = !0),
                                      (c.data.title = `Record${m > 1 ? "s" : ""} updated successfully`),
                                      this.applyFilter(this.filterObject)),
                                  this.snackBar.openFromComponent(C.B, c);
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
                                this.snackBar.openFromComponent(C.B, {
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
              getData(t) {
                this.tableData = structuredClone(this.groupByData);
              }
              applyFilter(t) {
                console.log(
                  "apply filter in list view",
                  structuredClone(t),
                  structuredClone(this.filterObj),
                ),
                  this.applyFilterObj || (this.applyFilterObj = t);
                const [o, i, r, l, y] = (0, x.BT)(
                  this.viewMap,
                  {},
                  [],
                  [],
                  [],
                  {},
                );
                let _ = [],
                  p = o,
                  g = i || [];
                (this.tableKeys = r || []),
                  (this.fieldViewIds = i || []),
                  this.commonService.setFieldViewsId(i),
                  this.commonService.setFieldProjection(p),
                  (this.fieldProjection = p);
                let m = "",
                  c = "",
                  b = "",
                  P = r.find((N) => 0 == N.elementType);
                (c = `${P.key} limit ${this.resourcePerPage}`),
                  console.log("aaactivegroupage", this.activeGroupbyPage),
                  (m = `${P.key} skip ${this.isGroupPage ? (this.activeGroupbyPage > 0 ? this.activeGroupbyPage - 1 : this.activeGroupbyPage) * this.resourcePerPage : (this.activePage > 0 ? this.activePage - 1 : this.activePage) * this.resourcePerPage}`),
                  null != this.sortInViewMap && (b = this.sortInViewMap),
                  void 0 !== r &&
                    r.length > 0 &&
                    (null != t.query && t.query?.length > 0
                      ? ((_ = t.query), (this.filterObj.query = t.query))
                      : (this.filterObj.query = ""),
                    (this.filterObj.groupBy =
                      null != t.groupBy && t.groupBy?.length > 0
                        ? t.groupBy
                        : ""),
                    (this.filterObj.search =
                      null != t.searchText && t.searchText.length > 0
                        ? `${"fields" == this.collection ? "label" : "name"} regex '${t.searchText}'`
                        : null != t.search && t.search.length > 0
                          ? t.search
                          : "")),
                  this.getViewData(_, p, g, m, c, b);
              }
              createFields(t, o) {
                const i = this.commonService.getUserCredentials();
                this.backendService
                  .write({
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    data: t,
                    viewMapId: "00000001",
                    source: "fields",
                  })
                  .subscribe(
                    (l) => {
                      console.log("!! response from write", l),
                        this.snackBar.openFromComponent(
                          C.B,
                          (0, x.Wq)(
                            l.data || [{ isSuccess: !0 }],
                            l.message || l.body.message,
                            "create",
                          ),
                        ),
                        this.createFieldViews(o, l.savedData);
                    },
                    (l) => {
                      console.log("!! error from write", l),
                        this.snackBar.openFromComponent(
                          C.B,
                          (0, x.Wq)([], l.error.message, "create"),
                        );
                    },
                  );
              }
              createFieldViews(t, o) {
                const i = this.commonService.getUserCredentials();
                this.backendService
                  .write({
                    orgs_id: i.orgId,
                    users_id: i.userId,
                    roles_id: i.roleId,
                    data: { name: o._id, fields_id: o._id, view: t },
                    source: "fieldviews",
                  })
                  .subscribe(
                    (l) => {
                      console.log("!! response from write", l),
                        this.snackBar.openFromComponent(
                          C.B,
                          (0, x.Wq)(
                            l.data || [{ isSuccess: !0 }],
                            l.message || l.body.message,
                            "create",
                          ),
                        );
                    },
                    (l) => {
                      console.log("!! error from write", l),
                        this.snackBar.openFromComponent(
                          C.B,
                          (0, x.Wq)([], l.error.message, "create"),
                        );
                    },
                  );
              }
              static #e = (this.ɵfac = function (o) {
                return new (o || s)(
                  e.Y36(L.v),
                  e.Y36(E.v),
                  e.Y36(K.ux),
                  e.Y36(n.gz),
                  e.Y36(n.F0),
                  e.Y36(A.uw),
                );
              });
              static #t = (this.ɵcmp = e.Xpm({
                type: s,
                selectors: [["app-list-view-component"]],
                features: [e.TTD],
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
                    (e.YNc(0, ge, 3, 5, "div", 0),
                    e.YNc(1, me, 2, 1, "div", 1),
                    e.YNc(2, be, 1, 0, "div", 2),
                    e.YNc(3, fe, 1, 1, "mat-icon", 3)),
                    2 & o &&
                      (e.Q6J("ngIf", !i.isListViewLoading),
                      e.xp6(1),
                      e.Q6J("ngIf", i.tableLoading),
                      e.xp6(1),
                      e.Q6J("ngIf", i.isListViewLoading && !i.tableLoading),
                      e.xp6(1),
                      e.Q6J("ngIf", !i.isListViewLoading && !i.viewApiSuccess));
                },
                dependencies: [S.mk, S.O5, ce.q, de.L, B.Hw],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:129.5px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.listViewFail[_ngcontent-%COMP%]{height:100%;width:100%;top:25%;left:30%;position:relative;height:40%;width:40%}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;width:2rem;height:2rem}.loaderContainer[_ngcontent-%COMP%]{display:flex;height:90%;justify-content:center;align-items:center}.height-unset[_ngcontent-%COMP%]{height:unset!important}',
                ],
              }));
            }
            return s;
          })(),
        },
      ];
      let ye = (() => {
        class s {
          static #e = (this.ɵfac = function (o) {
            return new (o || s)();
          });
          static #t = (this.ɵmod = e.oAB({ type: s }));
          static #i = (this.ɵinj = e.cJS({
            imports: [n.Bz.forChild(ve), n.Bz],
          }));
        }
        return s;
      })();
      var Ce = h(512),
        _e = h(6372);
      let we = (() => {
        class s {
          static #e = (this.ɵfac = function (o) {
            return new (o || s)();
          });
          static #t = (this.ɵmod = e.oAB({ type: s }));
          static #i = (this.ɵinj = e.cJS({
            imports: [S.ez, ye, Ce.h, _e.MainModule, B.Ps],
          }));
        }
        return s;
      })();
    },
    5013: (Y, F, h) => {
      h.d(F, { L: () => R });
      var S = h(8612),
        n = h(5879),
        D = h(4658),
        x = h(1896),
        C = h(6814),
        M = h(617),
        A = h(6311);
      function e(v, T) {
        if ((1 & v && n._UZ(0, "mat-icon", 9), 2 & v)) {
          const a = n.oxw(),
            d = a.$implicit,
            u = a.index,
            w = n.oxw();
          n.Q6J("svgIcon", w.getIcon(d, u));
        }
      }
      function E(v, T) {
        if ((1 & v && n._UZ(0, "mat-icon", 10), 2 & v)) {
          const a = n.oxw().index,
            d = n.oxw();
          n.Q6J(
            "ngClass",
            a === d.visibleCrumbs.length - 2 ? "frontArrowActive" : "",
          );
        }
      }
      function L(v, T) {
        if (1 & v) {
          const a = n.EpF();
          n.TgZ(0, "div", 11),
            n.NdJ("click", function () {
              const u = n.CHM(a),
                w = u.$implicit,
                I = u.index,
                O = n.oxw(2);
              return n.KtG(O.onClick(w, I, "hidden"));
            }),
            n._UZ(1, "mat-icon", 9),
            n.TgZ(2, "a", 12),
            n._uU(3),
            n.ALo(4, "slice"),
            n.qZA()();
        }
        if (2 & v) {
          const a = T.$implicit,
            d = n.oxw(2);
          n.xp6(1),
            n.Q6J("svgIcon", d.getIcon(a, 0)),
            n.xp6(2),
            n.Oqu(
              a.label && a.label.length > 25
                ? n.Dn7(4, 2, a.label, 0, 22) + "..."
                : a.label,
            );
        }
      }
      function B(v, T) {
        if (1 & v) {
          const a = n.EpF();
          n.TgZ(0, "span", 2)(1, "span", 2),
            n.YNc(2, e, 1, 1, "mat-icon", 3),
            n.TgZ(3, "a", 4),
            n.NdJ("click", function () {
              const u = n.CHM(a),
                w = u.$implicit,
                I = u.index,
                O = n.oxw();
              return n.KtG(O.onClick(w, I, "visible"));
            }),
            n._uU(4),
            n.ALo(5, "slice"),
            n.qZA(),
            n.YNc(6, E, 1, 1, "mat-icon", 5),
            n.TgZ(7, "mat-menu", 6, 7),
            n.YNc(9, L, 5, 6, "div", 8),
            n.qZA()()();
        }
        if (2 & v) {
          const a = T.$implicit,
            d = T.index,
            u = n.MAs(8),
            w = n.oxw();
          n.xp6(2),
            n.Q6J("ngIf", "..." != a.label && "" != a.url),
            n.xp6(1),
            n.Q6J(
              "ngClass",
              d === w.visibleCrumbs.length - 1
                ? "leadingCrumb"
                : "" != a.url
                  ? "trailingCrumb"
                  : "accordionCrumb",
            )("matMenuTriggerFor", "..." == a.label ? u : null),
            n.xp6(1),
            n.Oqu(
              a.label && a.label.length > 25
                ? n.Dn7(5, 6, a.label, 0, 22) + "..."
                : a.label,
            ),
            n.xp6(2),
            n.Q6J("ngIf", d != w.visibleCrumbs.length - 1),
            n.xp6(3),
            n.Q6J("ngForOf", w.hiddenCrumbs);
        }
      }
      const k = function (v) {
        return { "margin-inline": v };
      };
      let R = (() => {
        class v {
          constructor(a, d) {
            (this.commonService = a),
              (this.router = d),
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
              const a = localStorage.getItem("lastBreadcrumb");
              if (this.poppedItems && 0 == this.poppedItems.length) {
                const d = localStorage.getItem("poppedItem");
                if (null != d) {
                  let u = JSON.parse(d);
                  this.poppedItems = u;
                }
              }
              if (null != a) {
                console.log("localstorage", a, this.visibleCrumbs);
                let d = JSON.parse(a);
                (this.breadcrumb = d),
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
                    a,
                    this.poppedItems,
                    d,
                    this.visibleCrumbs,
                    this.breadcrumb,
                  );
              }
            }
            if (
              ((this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1]),
              (this.breadCrumbSubscription = this.commonService
                .getBreadcrumbListener()
                .subscribe((a) => {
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
                .subscribe((a) => {
                  console.log("Margin Loaded", a),
                    setTimeout(() => {
                      this.margin = a;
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
              let a = this.poppedItems[this.poppedItems.length - 1];
              (this.poppedItems = this.poppedItems.slice(
                0,
                this.poppedItems.length - 1,
              )),
                console.log("curl forward item", this.poppedItems, a),
                this.breadcrumb.push(a),
                this.commonService.setBreadcrumb(
                  this.breadcrumb,
                  this.poppedItems,
                );
            }
          }
          ngOnChanges(a) {
            console.log("changed...");
          }
          getIcon(a, d) {
            let u = "";
            return (
              "list" == a.url && (u = "listBreadcrumb"),
              "list" == a.url &&
                d === this.visibleCrumbs.length - 1 &&
                (u = "listBreadcrumbBlue"),
              "detail" == a.url && (u = "detailBreadcrumb"),
              "detail" == a.url &&
                d === this.visibleCrumbs.length - 1 &&
                (u = "detailBreadcrumbBlue"),
              "graphical" == a.url && (u = "canvasBreadcrumb"),
              "graphical" == a.url &&
                d === this.visibleCrumbs.length - 1 &&
                (u = "canvasBreadcrumbBlue"),
              u
            );
          }
          onClick(a, d, u) {
            if (
              (console.log("onclick...", this.lastCrumb, ">>>>", a),
              console.log(
                "current url:",
                a,
                d,
                u,
                this.breadcrumb,
                this.visibleCrumbs,
                this.hiddenCrumbs,
                !(0, S.JB)(this.lastCrumb.params, a.params),
              ),
              "..." != a.label &&
                (this.lastCrumb.url != a.url ||
                  !(0, S.JB)(this.lastCrumb.params, a.params)))
            ) {
              const w = a.url,
                I = this.commonService.getMagicMode();
              let O = a.params;
              I && (O = { ...O, magic: !0 }),
                this.router
                  .navigateByUrl("/loader", { skipLocationChange: !0 })
                  .then(() => {
                    this.router.navigate([w], { queryParams: O });
                  }),
                "visible" == u
                  ? (this.breadcrumb = this.breadcrumb.slice(
                      0,
                      this.hiddenCrumbs.length + d + 1,
                    ))
                  : "hidden" == u &&
                    (this.breadcrumb = this.breadcrumb.slice(0, d + 2)),
                console.log("slicing by:", this.hiddenCrumbs, d, d + 2),
                this.commonService.setBreadcrumb(this.breadcrumb);
            }
          }
          compareUrlAndObject(a, d) {
            if (null != d) {
              const u = this.extractParams(a);
              return (
                console.log("curl params", u),
                console.log("Object CURL Params:", d.params, d[0]?.params),
                u.url === d.url &&
                  u.key === d.params.key &&
                  u.resourceId === d.params.resourceId &&
                  u.collection === d.params.collection
              );
            }
            return !1;
          }
          extractParams(a) {
            const d = a.split("?"),
              u = d[0].slice(1),
              w = d[1] ? d[1].split("&") : [],
              I = {};
            return (
              w.forEach((O) => {
                const [V, U] = O.split("=");
                V && (I[V] = decodeURIComponent(U || ""));
              }),
              {
                url: u,
                resourceId: I.resourceId,
                key: I.key || "",
                collection: I.collection || "",
              }
            );
          }
          static #e = (this.ɵfac = function (d) {
            return new (d || v)(n.Y36(D.v), n.Y36(x.F0));
          });
          static #t = (this.ɵcmp = n.Xpm({
            type: v,
            selectors: [["app-breadcrumb"]],
            features: [n.TTD],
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
            template: function (d, u) {
              1 & d &&
                (n.TgZ(0, "div", 0), n.YNc(1, B, 10, 10, "span", 1), n.qZA()),
                2 & d &&
                  (n.Q6J("ngStyle", n.VKq(2, k, u.margin + "px")),
                  n.xp6(1),
                  n.Q6J("ngForOf", u.visibleCrumbs));
            },
            dependencies: [C.mk, C.sg, C.O5, C.PC, M.Hw, A.VK, A.p6, C.OU],
            styles: [
              ".breadcrumb{display:flex;background-color:#fff;padding-left:24px}.breadcrumbIcon{width:14px;padding-bottom:1px;padding-right:4px}.crumbText{display:flex;align-items:center;height:2rem}.leadingCrumb{color:var(--primary-color);font-weight:500;font-size:.75rem;line-height:.975rem;cursor:default}.trailingCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem}.accordionCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem;cursor:default}.leadingCrumbicon{fill:var(--primary-color)}.trailingCrumbicon{fill:var(--text-body-5-color)}.trailingCrumb:hover{text-decoration:underline;cursor:pointer}.frontArrowActive{stroke:var(--primary-color)!important}.frontArrow{stroke:#adb5bd;height:12px;padding-bottom:12px}.hiddenCrumbs{display:block;color:var(--text-body-6-color);font-weight:400;font-size:.75rem;line-height:.975rem}.matMenu{max-height:14rem!important;width:15rem;overflow:scroll;border-radius:.25rem;box-shadow:0 0 4px #00000040}.menuItem{height:2rem;padding-left:.5rem;display:flex;align-items:center}.menuItem:hover{background-color:var(--table-row-hover);cursor:pointer}.menuItem:active{background-color:var(--table-row-active)}::-webkit-scrollbar{width:4px;flex-shrink:0}::-webkit-scrollbar-track{background:white;width:.5rem;border-radius:8px}::-webkit-scrollbar-thumb{border-right:4px white transparent;background-clip:padding-box;background:var(--text-body-5-color);border-radius:12px}\n",
            ],
            encapsulation: 2,
          }));
        }
        return v;
      })();
    },
  },
]);
