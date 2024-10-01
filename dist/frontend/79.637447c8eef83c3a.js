"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [79],
  {
    8079: (Q, F, c) => {
      c.r(F), c.d(F, { ListViewModule: () => ke });
      var x = c(6814),
        r = c(1896),
        S = c(5024),
        w = c(8612),
        _ = c(5500),
        v = c(5313),
        I = c(7700),
        e = c(5879),
        A = c(7462),
        D = c(4658),
        B = c(617),
        M = c(6223),
        E = c(3001),
        g = c(9206),
        P = c(4894),
        a = c(4669);
      function u(i, d) {
        1 & i && e._UZ(0, "mat-icon", 15),
          2 & i && e.Q6J("svgIcon", "buttonLoader");
      }
      function h(i, d) {
        if (
          (1 & i &&
            (e.TgZ(0, "div", 14), e.YNc(1, u, 1, 1, "mat-icon", 13), e.qZA()),
          2 & i)
        ) {
          const t = e.oxw();
          e.xp6(1), e.Q6J("ngIf", t.isLoading);
        }
      }
      function b(i, d) {
        if ((1 & i && e._UZ(0, "app-filter", 18), 2 & i)) {
          const t = e.oxw(2);
          e.Q6J("element", t.filterElement);
        }
      }
      function L(i, d) {
        if ((1 & i && e._UZ(0, "app-paginator", 18), 2 & i)) {
          const t = e.oxw(2);
          e.Q6J("element", t.page_element);
        }
      }
      function j(i, d) {
        if (
          (1 & i &&
            (e.TgZ(0, "div", 16),
            e.YNc(1, b, 1, 1, "app-filter", 17),
            e.YNc(2, L, 1, 1, "app-paginator", 17),
            e.qZA()),
          2 & i)
        ) {
          const t = e.oxw();
          e.xp6(1),
            e.Q6J("ngIf", !t.isLoading),
            e.xp6(1),
            e.Q6J("ngIf", !t.isLoading);
        }
      }
      function G(i, d) {
        1 & i && (e.TgZ(0, "th", 31), e._UZ(1, "input", 32), e.qZA()),
          2 & i && (e.xp6(1), e.Q6J("disabled", !0));
      }
      function K(i, d) {
        if (1 & i) {
          const t = e.EpF();
          e.TgZ(0, "td", 33)(1, "input", 34),
            e.NdJ("ngModelChange", function (o) {
              const l = e.CHM(t).$implicit;
              return e.KtG((l.check = o));
            })("click", function () {
              const s = e.CHM(t).$implicit,
                l = e.oxw(3);
              return e.KtG(l.onChecked(s));
            }),
            e.qZA()();
        }
        if (2 & i) {
          const t = d.$implicit,
            n = e.oxw(3);
          e.xp6(1),
            e.Q6J(
              "disabled",
              !(!n.singleSelected || n.singleSelectedID == t._id),
            )("ngModel", t.check);
        }
      }
      function Y(i, d) {
        1 & i && (e.TgZ(0, "th", 35), e._uU(1, "Name"), e.qZA());
      }
      function $(i, d) {
        if ((1 & i && (e.TgZ(0, "td", 36), e._uU(1), e.qZA()), 2 & i)) {
          const t = d.$implicit;
          e.xp6(1), e.hij(" ", t.name, " ");
        }
      }
      function z(i, d) {
        1 & i && e._UZ(0, "tr", 37);
      }
      function q(i, d) {
        1 & i && e._UZ(0, "tr", 38);
      }
      function H(i, d) {
        if (
          (1 & i &&
            (e.TgZ(0, "table", 22),
            e.ynx(1, 23),
            e.YNc(2, G, 2, 1, "th", 24),
            e.YNc(3, K, 2, 2, "td", 25),
            e.BQk(),
            e.ynx(4, 26),
            e.YNc(5, Y, 2, 0, "th", 27),
            e.YNc(6, $, 2, 1, "td", 28),
            e.BQk(),
            e.YNc(7, z, 1, 0, "tr", 29),
            e.YNc(8, q, 1, 0, "tr", 30),
            e.qZA()),
          2 & i)
        ) {
          const t = e.oxw(2);
          e.Q6J("dataSource", t.dataSource),
            e.xp6(7),
            e.Q6J("matHeaderRowDef", t.displayedColumns),
            e.xp6(1),
            e.Q6J("matRowDefColumns", t.displayedColumns);
        }
      }
      function W(i, d) {
        if ((1 & i && (e.TgZ(0, "div", 39), e._uU(1), e.qZA()), 2 & i)) {
          const t = e.oxw(2);
          e.xp6(1), e.hij(" No Data in ", t.collectionTitle, " List ");
        }
      }
      function X(i, d) {
        if (
          (1 & i &&
            (e.TgZ(0, "div", 19),
            e.YNc(1, H, 9, 3, "table", 20),
            e.YNc(2, W, 2, 1, "div", 21),
            e.qZA()),
          2 & i)
        ) {
          const t = e.oxw();
          e.xp6(1),
            e.Q6J("ngIf", !t.isLoading),
            e.xp6(1),
            e.Q6J("ngIf", t.dataSource && 0 == t.dataSource.length);
        }
      }
      function ee(i, d) {
        if ((1 & i && e._UZ(0, "mat-icon", 40), 2 & i)) {
          const t = e.oxw();
          e.Q6J("svgIcon", t.addBtn.fIcon);
        }
      }
      function te(i, d) {
        if ((1 & i && (e.TgZ(0, "p", 41), e._uU(1), e.qZA()), 2 & i)) {
          const t = e.oxw();
          e.xp6(1), e.hij(" ", t.addBtn.label, " ");
        }
      }
      function ie(i, d) {
        if ((1 & i && e._UZ(0, "mat-icon", 40), 2 & i)) {
          const t = e.oxw();
          e.Q6J("svgIcon", t.addBtn.fIcon);
        }
      }
      function oe(i, d) {
        if ((1 & i && (e.TgZ(0, "p", 41), e._uU(1), e.qZA()), 2 & i)) {
          const t = e.oxw();
          e.xp6(1), e.hij(" ", t.addBtn.label, " ");
        }
      }
      function ne(i, d) {
        1 & i && e._UZ(0, "mat-icon", 15),
          2 & i && e.Q6J("svgIcon", "buttonLoader");
      }
      let re = (() => {
        class i {
          constructor(t, n, o, s) {
            (this.backendService = t),
              (this.commonService = n),
              (this.dialogRef = o),
              (this.data = s),
              (this.displayedColumns = ["check", "name"]),
              (this.activepage = 1),
              (this.searchText = ""),
              (this.itemsPerpage = 12),
              (this.isLoading = !0),
              (this.singleSelected = !1),
              (this.singleSelectedID = ""),
              (this.typeCollection = ""),
              (this.filterElement = {
                valRepresentation: 10,
                placeHolder: "Fields",
                page_type: "modal",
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
                  "--button-hover-color": "#F8F9FA",
                  "--button-click-color": "#E9ECEF",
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
            const n = this.commonService.getUserCredentials();
            let o = {
              orgs_id: n.orgId,
              users_id: n.userId,
              roles_id: n.roleId,
              fields: {
                listTable: {
                  _id: 1,
                  name: 1,
                  check: 1,
                  query: `orgs_id in ['${n.orgId}']`,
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
                  query: `orgs_id in ['${n.orgId}']`,
                },
                query: "",
              },
              fieldViews: [],
              collection: this.typeCollection,
              showHidden: !1,
            };
            this.searchText &&
              this.searchText.length > 0 &&
              (o.fields.listTable.search = `name regex '${this.searchText}'`),
              (this.isLoading = !0),
              this.backendService.readv4(o).subscribe(
                (s) => {
                  if (
                    (console.log("!! response from read", s),
                    null == s.result.data.listTable ||
                      null == s.result.data.listTable)
                  )
                    this.dataSource = [];
                  else {
                    let l = s.result.data.listTable;
                    l.forEach((O) => {
                      O.check = !1;
                    }),
                      (this.dataSource = l);
                  }
                  (this.page_element = {
                    fValue: s.result.data.paginator,
                    itemPerPage: this.itemsPerpage,
                    pageNumber: this.activepage,
                    page_type: "modal",
                  }),
                    console.log("response from readd:", this.page_element),
                    (this.isLoading = !1);
                },
                (s) => {
                  console.log("!! error from read", s);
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
          ngonDestroy() {
            this.groupByPaginationSubscription &&
              this.groupByPaginationSubscription.unsubscribe(),
              this.getSearchTextSubscription &&
                this.getSearchTextSubscription.unsubscribe();
          }
          static #e = (this.ɵfac = function (n) {
            return new (n || i)(
              e.Y36(A.v),
              e.Y36(D.v),
              e.Y36(I.so),
              e.Y36(I.WI),
            );
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: i,
            selectors: [["app-add-recource-modal"]],
            features: [e.TTD],
            decls: 18,
            vars: 12,
            consts: [
              ["Class", "listViewListNormal"],
              [1, "header"],
              [1, "headingText"],
              [1, "cross"],
              [2, "padding-right", "1rem", 3, "element", "click"],
              [1, "body"],
              ["class", "loaderContainer", 4, "ngIf"],
              ["class", "pageSearchDiv", 4, "ngIf"],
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
              ["class", "iconStyle buttonLoader", 3, "svgIcon", 4, "ngIf"],
              [1, "loaderContainer"],
              [1, "iconStyle", "buttonLoader", 3, "svgIcon"],
              [1, "pageSearchDiv"],
              [3, "element", 4, "ngIf"],
              [3, "element"],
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
            template: function (n, o) {
              1 & n &&
                (e.TgZ(0, "div", 0)(1, "div", 1)(2, "span", 2),
                e._uU(3),
                e.qZA(),
                e._UZ(4, "div", 3),
                e.TgZ(5, "app-button", 4),
                e.NdJ("click", function () {
                  return o.close();
                }),
                e.qZA()(),
                e.TgZ(6, "div", 5),
                e.YNc(7, h, 2, 1, "div", 6),
                e.YNc(8, j, 3, 2, "div", 7),
                e.YNc(9, X, 3, 2, "div", 8),
                e.qZA(),
                e.TgZ(10, "div", 9)(11, "button", 10),
                e.NdJ("click", function () {
                  return o.addBtnClicked(o.addBtn);
                }),
                e.YNc(12, ee, 1, 1, "mat-icon", 11),
                e.YNc(13, te, 2, 1, "p", 12),
                e.qZA()()(),
                e.TgZ(14, "button", 10),
                e.NdJ("click", function () {
                  return o.addBtnClicked(o.addBtn);
                }),
                e.YNc(15, ie, 1, 1, "mat-icon", 11),
                e.YNc(16, oe, 2, 1, "p", 12),
                e.YNc(17, ne, 1, 1, "mat-icon", 13),
                e.qZA()),
                2 & n &&
                  (e.xp6(3),
                  e.hij(" Select ", o.collectionTitle, ""),
                  e.xp6(2),
                  e.Q6J("element", o.closeButtonPolicy),
                  e.xp6(2),
                  e.Q6J("ngIf", o.isLoading),
                  e.xp6(1),
                  e.Q6J("ngIf", !o.isLoading),
                  e.xp6(1),
                  e.Q6J("ngIf", !o.isLoading),
                  e.xp6(2),
                  e.Q6J("customStyle", o.addBtn),
                  e.xp6(1),
                  e.Q6J("ngIf", o.addBtn.fIcon),
                  e.xp6(1),
                  e.Q6J("ngIf", void 0 !== o.addBtn.label),
                  e.xp6(1),
                  e.Q6J("customStyle", o.addBtn),
                  e.xp6(1),
                  e.Q6J("ngIf", o.addBtn.fIcon && !o.isLoading),
                  e.xp6(1),
                  e.Q6J("ngIf", void 0 !== o.addBtn.label && !o.isLoading),
                  e.xp6(1),
                  e.Q6J("ngIf", o.isLoading));
            },
            dependencies: [
              x.O5,
              B.Hw,
              v.BZ,
              v.fO,
              v.as,
              v.w1,
              v.Dz,
              v.nj,
              v.ge,
              v.ev,
              v.XQ,
              v.Gk,
              M.Wl,
              M.JJ,
              M.On,
              E.F,
              g.r,
              P.J,
              a.z,
            ],
            styles: [
              ".listViewListNormal[_ngcontent-%COMP%]{align-items:center;height:100%}.header[_ngcontent-%COMP%]{display:flex;align-items:center;height:2.5rem;background:#eaf1f8;font-family:Poppins;font-size:12px;font-weight:500;line-height:15.6px;text-align:left;box-shadow:0 0 4px #00000040;justify-content:space-between}.headingText[_ngcontent-%COMP%]{padding-left:1.5rem}.loaderContainer[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center}.body[_ngcontent-%COMP%]{height:calc(100% - 93px + .75rem);overflow-y:hidden}.pageSearchDiv[_ngcontent-%COMP%]{display:flex;flex-direction:row;padding-left:1.25rem;height:1.25rem;justify-content:space-between;padding-bottom:1.25rem;align-items:center;margin-top:1.5rem}.searchbar[_ngcontent-%COMP%]{width:12.5rem;height:1.5rem}.fullTable[_ngcontent-%COMP%]{margin:0 1rem;border:1px solid var(--Colors-Components-component-outline, #adb5bd);border-radius:4px;height:inherit;overflow:auto}.custom-table[_ngcontent-%COMP%]{width:100%}.custom-table[_ngcontent-%COMP%]   .mat-mdc-header-cell[_ngcontent-%COMP%]{border:none!important;font-size:12px!important;font-family:Poppins!important;font-weight:500!important}.custom-table[_ngcontent-%COMP%]   .mat-mdc-cell[_ngcontent-%COMP%]{border:none!important;font-size:12px!important;color:#6c757d;font-family:Poppins!important}.custom-header-row[_ngcontent-%COMP%], .custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{background-color:var(--table-header-color);height:32px;color:#fff;font-size:12px!important;font-weight:700;border:none!important;position:sticky;top:0;z-index:10000}.custom-header-row[_ngcontent-%COMP%]   .mat-header-cell[_ngcontent-%COMP%]{font-size:12px!important;border:none!important;text-align:center;padding:16px}.custom-data-row[_ngcontent-%COMP%]{height:32px}.custom-data-row[_ngcontent-%COMP%]   .mat-cell[_ngcontent-%COMP%]{text-align:left;padding:16px;font-size:12px!important}th.mat-header-cell[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center}.check-column[_ngcontent-%COMP%]{width:10%;text-align:center}.name-column[_ngcontent-%COMP%]{width:90%;text-align:left}.buttonStyle[_ngcontent-%COMP%]{width:100%;height:2rem;display:flex;align-items:center;justify-content:center;background-color:var(--button-background-color);border:0;cursor:pointer;border-radius:4px;font-family:poppins}.buttonStyle[_ngcontent-%COMP%]:hover{background-color:var(--button-hover-color)}.buttonStyle[_ngcontent-%COMP%]:active{background-color:var(--button-click-color)}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.downArrow[_ngcontent-%COMP%]{stroke:red}.heightClass[_ngcontent-%COMP%]{height:200px;display:block}.labelButton[_ngcontent-%COMP%]{margin:.25rem;font-family:Poppins;color:inherit;font-size:var(--button-font-size);font-weight:var(--button-font-weight);line-height:var(--button-line-height)}.strokeClass[_ngcontent-%COMP%]{stroke:var(--primary-color);color:var(--primary-color)}.iconRegular[_ngcontent-%COMP%]{stroke:var(--body-regular)}.buttonLoader[_ngcontent-%COMP%]{width:24px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/4px 4px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 4px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}.button-text-color[_ngcontent-%COMP%]{color:#326ee9}.footer[_ngcontent-%COMP%]{height:2.5rem;width:407px;border-top:1px solid var(--Colors-Outlines-divider, #eaf1f8);box-shadow:0 4px 4px #00000040;display:flex!important;align-items:center;justify-content:flex-end;position:sticky;bottom:0;right:0;width:-webkit-fill-available;background:#ffffff;padding-right:2rem}.emptyState[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;height:inherit;font-family:Poppins;font-size:12px;font-weight:400;line-height:12px;text-align:left;color:#adb5bd}",
            ],
          }));
        }
        return i;
      })();
      var se = c(9157),
        ae = c(8525),
        le = c(3680);
      function ce(i, d) {
        if (1 & i) {
          const t = e.EpF();
          e.TgZ(0, "div", 18)(1, "span"),
            e._uU(2),
            e.qZA(),
            e.TgZ(3, "mat-icon", 19),
            e.NdJ("click", function () {
              const s = e.CHM(t).$implicit,
                l = e.oxw();
              return e.KtG(l.removeChip(s));
            }),
            e.qZA()();
        }
        if (2 & i) {
          const t = d.$implicit;
          e.xp6(2), e.Oqu(t), e.xp6(1), e.Q6J("svgIcon", "removeUC");
        }
      }
      function de(i, d) {
        1 & i && (e.TgZ(0, "span", 23), e._uU(1, "No Data"), e.qZA());
      }
      function pe(i, d) {
        if (
          (1 & i &&
            (e.TgZ(0, "mat-option", 20),
            e._UZ(1, "mat-icon", 21),
            e.YNc(2, de, 2, 0, "span", 22),
            e.qZA()),
          2 & i)
        ) {
          const t = e.oxw();
          e.xp6(1),
            e.Q6J("svgIcon", "buttonLoader"),
            e.xp6(1),
            e.Q6J(
              "ngIf",
              0 ==
                (null == t.element || null == t.element.valueOptions
                  ? null
                  : t.element.valueOptions.length),
            );
        }
      }
      function ue(i, d) {
        if ((1 & i && (e.TgZ(0, "mat-option", 26), e._uU(1), e.qZA()), 2 & i)) {
          const t = e.oxw().$implicit;
          e.Q6J("value", t.key), e.xp6(1), e.Oqu(t.label);
        }
      }
      function ge(i, d) {
        if (
          (1 & i &&
            (e.TgZ(0, "div"), e.YNc(1, ue, 2, 2, "mat-option", 25), e.qZA()),
          2 & i)
        ) {
          const t = d.$implicit;
          e.xp6(1), e.Q6J("ngIf", "" != t.label);
        }
      }
      function he(i, d) {
        if (
          (1 & i && (e.TgZ(0, "div"), e.YNc(1, ge, 2, 1, "div", 24), e.qZA()),
          2 & i)
        ) {
          const t = e.oxw();
          e.xp6(1), e.Q6J("ngForOf", t.element.valueOptions);
        }
      }
      const me = function (i) {
          return { error: i };
        },
        fe = function (i) {
          return { disabled: i };
        },
        be = function (i, d) {
          return { dropDownOpen: i, dropDownClose: d };
        };
      let ve = (() => {
        class i {
          constructor(t, n) {
            (this.commonService = t),
              (this.backendService = n),
              (this.chips = []),
              (this.inputValue = ""),
              (this.emailValid = !0),
              (this.selectedRole = ""),
              (this.element = {
                1240: { valRepresentation: 33 },
                visibility: 3,
                canEdit: !0,
                fValue: "abc",
                type: 7,
                valueOptions: [
                  { key: "0", label: "boolean" },
                  { key: "1", label: "integer" },
                  { key: "2", label: "float" },
                  { key: "3", label: "string" },
                ],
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
                n = {
                  orgs_id: t.orgId,
                  users_id: t.userId,
                  roles_id: t.roleId,
                  fields: {},
                  collection: "roles",
                  showHidden: !1,
                };
              (n.fields.listTable = {}),
                (n.fields.listTable._id = 1),
                (n.fields.listTable.name = 1),
                this.backendService.readv4(n).subscribe((o) => {
                  console.log(
                    "result from dropdown API",
                    o.result.data.listTable,
                  ),
                    (o.result.data.listTable = o.result.data.listTable.map(
                      (s) =>
                        s._id && s.name ? { key: s._id, label: s.name } : s,
                    )),
                    (this.element.valueOptions = o.result.data.listTable),
                    console.log(
                      "valueOptions from dropdown API",
                      o.result.data.listTable,
                    );
                });
            }
          }
          callDropDownCta(t) {
            console.log("call dropdown cta called", t),
              (this.selectedRole = t.fValue);
          }
          convertToChip(t) {
            const n = t;
            if ("Enter" === n.key) {
              n.preventDefault();
              const o = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                l = n.target.value.trim();
              o.test(l)
                ? (this.chips.push(l),
                  (this.inputValue = ""),
                  (this.emailValid = !0))
                : ((this.emailValid = !1),
                  console.log("Invalid email address"));
            }
          }
          removeChip(t) {
            (this.chips = this.chips.filter((n) => n !== t)),
              console.log("Chipsss", this.chips);
          }
          handleChipAdded(t) {
            this.chips.push(t), console.log("chipssss", this.chips);
          }
          inviteClicked() {
            console.log("Invite clicked");
            const t = this.commonService.getUserCredentials();
            console.log("userCredentials", t, this.chips);
            const n = {
              orgs_id: t.orgId,
              users_id: t.userId,
              roles_id: t.roleId,
              email: t.emailId,
              type: "invitation",
              invites: this.chips.map((o) => ({
                email: o,
                orgs_id: t.orgId,
                roles_id: this.selectedRole,
              })),
            };
            console.log("Api input for sendlink", n),
              this.backendService.sendLink(n).subscribe((o) => {
                console.log("Send link called", o);
              });
          }
          close() {}
          static #e = (this.ɵfac = function (n) {
            return new (n || i)(e.Y36(D.v), e.Y36(A.v));
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: i,
            selectors: [["app-invite-modal"]],
            decls: 19,
            vars: 19,
            consts: [
              [1, "wholeModal"],
              [1, "inviteModalHeader"],
              [1, "headerLabel"],
              ["svgIcon", "removeUC", 1, "headerCross", 3, "click"],
              [1, "inviteModalBody"],
              ["contenteditable", "true", 1, "textArea", 3, "keydown.enter"],
              ["class", "chip", 4, "ngFor", "ngForOf"],
              [
                "placeholder",
                "Type and press Enter",
                1,
                "input-span",
                3,
                "ngModel",
                "ngClass",
                "ngModelChange",
                "keydown.enter",
              ],
              [1, "dropdownContainer"],
              ["appearance", "outline", 1, "dropDownInputField", 3, "ngClass"],
              [1, "dropdown"],
              [
                3,
                "disabled",
                "ngModel",
                "placeholder",
                "ngModelChange",
                "openedChange",
                "selectionChange",
              ],
              ["dropdown", ""],
              ["value", "null", "class", "matOptions", 4, "ngIf"],
              [4, "ngIf"],
              [1, "dropdownIcon", 3, "ngClass", "svgIcon"],
              [1, "inviteModalFooter"],
              [1, "inviteButton", 3, "element", "submitEmitter"],
              [1, "chip"],
              [1, "crossIcon", 3, "svgIcon", "click"],
              ["value", "null", 1, "matOptions"],
              [1, "iconStyle", "buttonLoader", 3, "svgIcon"],
              ["class", "no-data", 4, "ngIf"],
              [1, "no-data"],
              [4, "ngFor", "ngForOf"],
              [3, "value", 4, "ngIf"],
              [3, "value"],
            ],
            template: function (n, o) {
              if (
                (1 & n &&
                  (e.TgZ(0, "div", 0)(1, "div", 1)(2, "label", 2),
                  e._uU(3, "Invite Users "),
                  e.qZA(),
                  e.TgZ(4, "mat-icon", 3),
                  e.NdJ("click", function () {
                    return o.close();
                  }),
                  e.qZA()(),
                  e.TgZ(5, "div", 4)(6, "div", 5),
                  e.NdJ("keydown.enter", function (l) {
                    return o.convertToChip(l);
                  }),
                  e.YNc(7, ce, 4, 2, "div", 6),
                  e.TgZ(8, "input", 7),
                  e.NdJ("ngModelChange", function (l) {
                    return (o.inputValue = l);
                  })("keydown.enter", function (l) {
                    return o.convertToChip(l);
                  }),
                  e.qZA()(),
                  e.TgZ(9, "div", 8)(10, "mat-form-field", 9)(11, "div", 10)(
                    12,
                    "mat-select",
                    11,
                    12,
                  ),
                  e.NdJ("ngModelChange", function (l) {
                    return (o.element.fValue = l);
                  })("openedChange", function () {
                    return o.callAPI();
                  })("selectionChange", function () {
                    return o.callDropDownCta(o.element);
                  }),
                  e.YNc(14, pe, 3, 2, "mat-option", 13),
                  e.YNc(15, he, 2, 1, "div", 14),
                  e.qZA(),
                  e._UZ(16, "mat-icon", 15),
                  e.qZA()()()(),
                  e.TgZ(17, "div", 16)(18, "app-button", 17),
                  e.NdJ("submitEmitter", function () {
                    return o.inviteClicked();
                  }),
                  e.qZA()()()),
                2 & n)
              ) {
                const s = e.MAs(13);
                e.xp6(7),
                  e.Q6J("ngForOf", o.chips),
                  e.xp6(1),
                  e.Q6J("ngModel", o.inputValue)(
                    "ngClass",
                    e.VKq(12, me, !o.emailValid),
                  ),
                  e.xp6(2),
                  e.Q6J("ngClass", e.VKq(14, fe, !o.element.canEdit)),
                  e.xp6(2),
                  e.Q6J("disabled", !o.element.canEdit)(
                    "ngModel",
                    o.element.fValue,
                  )("placeholder", "Select a role"),
                  e.xp6(2),
                  e.Q6J(
                    "ngIf",
                    0 ==
                      (null == o.element || null == o.element.valueOptions
                        ? null
                        : o.element.valueOptions.length),
                  ),
                  e.xp6(1),
                  e.Q6J("ngIf", o.element.valueOptions),
                  e.xp6(1),
                  e.Q6J("ngClass", e.WLB(16, be, !s.panelOpen, s.panelOpen))(
                    "svgIcon",
                    "down",
                  ),
                  e.xp6(2),
                  e.Q6J("element", o.inviteBtn);
              }
            },
            dependencies: [
              x.mk,
              x.sg,
              x.O5,
              B.Hw,
              se.KE,
              M.Fj,
              M.JJ,
              M.On,
              ae.gD,
              le.ey,
              g.r,
            ],
            styles: [
              ".inviteModalHeader[_ngcontent-%COMP%]{display:flex;height:40px;background-color:#eaf1f8;justify-content:space-between;align-items:center;box-shadow:0 0 4px #00000040}.wholeModal[_ngcontent-%COMP%]{height:264px;width:250px;border-radius:4px;box-shadow:0 0 8px #00000040}.headerLabel[_ngcontent-%COMP%]{margin-left:24px;font-family:Poppins!important;font-weight:500}.inviteModalFooter[_ngcontent-%COMP%]{height:40px;background-color:#fff;display:flex;justify-content:end;align-items:center;box-shadow:0 0 4px #00000040}.crossIcon[_ngcontent-%COMP%]{cursor:pointer;width:1rem;justify-content:center}.textArea[_ngcontent-%COMP%]{width:200px;min-height:72px;display:flex;flex-wrap:wrap;align-items:center;border:1px solid #ccc;padding:5px;overflow:auto}.chip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;padding:2px 5px;background-color:#fff;border:1px solid grey;border-radius:5px;margin:2px;height:16px;font-size:12px}.input-span.error[_ngcontent-%COMP%]{border:1px solid red}.input-span[_ngcontent-%COMP%]{outline:none;flex-grow:1;min-width:10px;border:none;padding:5px;box-sizing:border-box;width:auto}.button[_ngcontent-%COMP%]{width:200px;height:24.45px;gap:24px;opacity:0px}.inviteModalBody[_ngcontent-%COMP%]{height:183px;display:grid;align-items:center;justify-content:center}.inviteButton[_ngcontent-%COMP%]{height:32px;width:48px;background:transparent;color:#326ee9;border:1px solid #326ee9;border-radius:4px;margin-right:16px}.headerCross[_ngcontent-%COMP%]{width:1rem;height:1rem;cursor:pointer;margin-right:24px}.dropDownOpen[_ngcontent-%COMP%]{transform:rotate(180deg)}.dropDownClose[_ngcontent-%COMP%]{transform:rotate(0)}.dropdownIcon[_ngcontent-%COMP%]{stroke:#495057;width:.75rem}.disabled[_ngcontent-%COMP%]   .dropdownIcon[_ngcontent-%COMP%]{stroke:#adb5bd}.labelAndIcon[_ngcontent-%COMP%]{display:flex;width:17.6ch;max-width:23ch}.maxWidth[_ngcontent-%COMP%]{max-width:12.5rem}.dropdownContainer[_ngcontent-%COMP%]{display:flex;width:100%;height:1.5rem;max-width:100%;min-width:100%;justify-content:space-between}.dropdownContainer[_ngcontent-%COMP%]   .dropdownLabel[_ngcontent-%COMP%]{font-size:.75rem;color:#6c757d;margin-right:4px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.dropdown[_ngcontent-%COMP%]{display:flex;justify-content:space-between;width:100%}.dropDownInputField[_ngcontent-%COMP%]     .mat-mdc-text-field-wrapper.mdc-text-field--outlined .mat-mdc-form-field-infix{padding-top:0!important}.matOptions[_ngcontent-%COMP%]{height:2rem}.matOptions[_ngcontent-%COMP%]     .mdc-list-item__primary-text{width:100%;display:flex;justify-content:center}  .mdc-text-field--outlined{--mdc-outlined-text-field-focus-outline-color: var( --textbox-border-active-color );--mdc-outlined-text-field-outline-color: var(--textbox-border-color);--mdc-outlined-text-field-hover-outline-color: var( --textbox-border-hover-color );--mdc-outlined-text-field-disabled-outline-color: var( --textbox-border-disabled-color )}.iconStyle[_ngcontent-%COMP%]{justify-content:center;align-content:center;flex-wrap:wrap;display:flex;height:1rem;width:1rem}.buttonLoader[_ngcontent-%COMP%]{margin:0 auto;width:30px;height:auto;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/7px 7px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 6px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}",
            ],
          }));
        }
        return i;
      })();
      var ye = c(2939),
        Ce = c(796),
        _e = c(5013);
      function xe(i, d) {
        if (
          (1 & i &&
            (e.TgZ(0, "div", 6),
            e._UZ(1, "app-breadcrumb")(2, "app-ui-builder", 7),
            e.qZA()),
          2 & i)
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
      function we(i, d) {
        if (
          (1 & i &&
            (e.TgZ(0, "div", 2),
            e.YNc(1, xe, 3, 8, "div", 3),
            e.TgZ(2, "div", 4),
            e._UZ(3, "app-ui-builder", 5),
            e.qZA()()),
          2 & i)
        ) {
          const t = e.oxw();
          e.xp6(1),
            e.Q6J("ngIf", !t.isMagicModeEnabled),
            e.xp6(2),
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
      function Me(i, d) {
        1 & i && e._UZ(0, "div", 8);
      }
      const Pe = [
        {
          path: "",
          component: (() => {
            class i {
              constructor(t, n, o, s, l, O) {
                (this.commonService = t),
                  (this.backendService = n),
                  (this.snackBar = o),
                  (this.activatedRoute = s),
                  (this.route = l),
                  (this.dialog = O),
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
                  (this.sfgData = { type: "list" }),
                  (this.groupBy = []),
                  (this.gridsterPolicy = { header: {}, body: {} }),
                  (this.gridstackHeaderOptions = {
                    float: !0,
                    cellHeight: 16,
                    acceptWidgets: !1,
                  }),
                  (this.gridsterOptions = {
                    gridType: S.tQ.VerticalFixed,
                    compactType: S.RU.None,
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
                    displayGrid: S.KY.OnDragAndResize,
                    disableWindowResize: !1,
                    disableWarnings: !1,
                    scrollToNewItems: !1,
                  }),
                  (this.isPageChange = !1),
                  (this.viewMapId = ""),
                  (this.limit = ""),
                  (this.fields = []),
                  (this.fieldViews = []),
                  (this.filterObj = { search: "", query: "", groupBy: "" }),
                  (this.groupByApplied = !1),
                  (this.grpArr = []),
                  (this.currGrp = ""),
                  (this.isFilterApply = !1),
                  (this.dataSource = new v.by([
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
                  (this.activatedRouteSubscription =
                    this.activatedRoute.queryParams.subscribe((t) => {
                      null != t.collection &&
                        ((this.collection = t.collection),
                        (this.viewMapKey = t.key),
                        this.commonService.setNavigationKey(this.viewMapKey)),
                        null == t.key &&
                          this.route.navigateByUrl("noPageFound");
                    })),
                  (this.applyFilterSubscription = this.commonService
                    .getApplyFilterListener()
                    .subscribe((t) => {
                      (this.sfgData.type =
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
                  this.commonService
                    .getHiddenELementListener()
                    .subscribe((t) => {
                      console.log("showHiddenElement ", t),
                        null != t &&
                          ((this.showHiddenElement = t),
                          this.getViewMap("000"));
                    }),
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
                        let n = {
                          count: t.group.count,
                          value: t.group.value,
                          label: t.group.label,
                          groupby: t.group.groupby,
                          check: t.group.check,
                          paginator: t.group.paginator,
                        };
                        t.group.parent && (n.parent = t.group.parent),
                          console.log(
                            this.activeGroupbyPage,
                            "fvalueee asdasd from getgroupby",
                            n,
                          ),
                          this.commonService.setSelectedGroupBy(n),
                          this.commonService.setExpansionOpenGroupBy(n),
                          console.log(
                            "applying filter ffilterobj",
                            this.filterObject,
                          );
                      }
                    })),
                  (this.paginatorSubscription = this.commonService
                    .getPageListener()
                    .subscribe((t) => {
                      console.log("....inside page listener", t),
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
                      const n = this.commonService.getSelectedGroupBy();
                      console.log("Previous selected groupby ", n),
                        null != n &&
                          this.commonService.setPreviousSelectedGroupBy(n),
                        (this.gridsterPolicy.body = structuredClone(
                          this.gridsterPolicy.body,
                        )),
                        (this.filterObj = t.groupby);
                      const o = t.groupby.groupBy.split(" ");
                      0 != o.length && (this.currGrp = o[0]),
                        (this.grpArr = o.slice(1)),
                        console.log("Group array in expansion ", this.grpArr),
                        (this.resourcePerPage = t.paginator.itemPerPage),
                        (this.activePage = t.paginator.pageNumber),
                        this.commonService.setSelectedGroupBy(t),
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
                    this.groupByPaginationSubscription.unsubscribe();
              }
              getViewMap(t) {
                console.log("....getViewMap called", t);
                const n = this.commonService.getUserCredentials();
                this.backendService
                  .getViewMap({
                    orgs_id: n.orgId,
                    users_id: n.userId,
                    roles_id: n.roleId,
                    key: this.viewMapKey,
                    source: this.collection,
                    viewType: 1,
                  })
                  .subscribe(
                    (s) => {
                      console.log("!! response from read", s),
                        (this.viewMap = s.result.viewmaps[0].view),
                        (this.viewMapId = s.result.viewmaps[0]._id),
                        (this.sourceCollection = s.result.viewmaps[0].source),
                        (this.limitFromViewMap =
                          s.result.viewmaps[0].limit || 10),
                        (this.resourcePerPage = this.limitFromViewMap);
                      let l = s.result.viewmaps[0].sort;
                      this.commonService.setCompleteViewMap(
                        s.result.viewmaps[0],
                      ),
                        this.commonService.setViewDetails(
                          this.viewMap,
                          this.viewMapId,
                        );
                      const [T, f, C, k, p] = (0, w.BT)(
                        this.viewMap,
                        {},
                        [],
                        [],
                        [],
                        {},
                      );
                      let y = T,
                        R = f || [];
                      (this.tableKeys = C || []),
                        (this.fieldViewIds = f || []),
                        this.commonService.setFieldViewsId(f),
                        this.commonService.setFieldProjection(y),
                        (this.fieldProjection = y);
                      let V = "",
                        J = "",
                        Z = "";
                      if (void 0 !== C && C.length > 0) {
                        console.log("tableKeystableKeystableKeys ", C);
                        let N = C.find(
                          (U) => (
                            console.log("tableKeystableKeystableKeys  ", U),
                            0 == U.elementType
                          ),
                        );
                        console.log("tableKeystableKeystableKeys  ", N),
                          (J = `${N.key} skip ${(this.activePage - 1) * this.limitFromViewMap}`),
                          (V =
                            null != this.limitFromViewMap
                              ? `${N.key} limit ${this.limitFromViewMap}`
                              : ""),
                          (Z = null != l ? l : "");
                      }
                      this.getViewData([], y, R, J, V, Z);
                    },
                    (s) => {
                      console.log("!! error from read", s);
                    },
                  );
              }
              getViewData(t, n, o, s, l, O) {
                console.log(
                  "input in get view data....",
                  structuredClone(s),
                  structuredClone(l),
                  this.tableKeys,
                );
                let f = (0, w.ZN)(n, t, this.tableKeys, "", s, l, O);
                console.log(
                  "newFIELDDATA IN GETVIEWDATA",
                  f,
                  structuredClone(this.filterObj),
                );
                const C = this.commonService.getUserCredentials();
                null != this.filterObj.search &&
                  this.filterObj.search.length > 0 &&
                  this.tableKeys.forEach((p) => {
                    f[p.key].search = this.filterObj.search;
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
                      this.tableKeys.forEach((p) => {
                        f[p.key].groupBy =
                          p.key + " groupBy '" + this.currGrp + "'";
                      }),
                      console.log("group......", structuredClone(this.grpArr)))
                    : ((this.grpArr = []),
                      this.commonService.setGroupByArr(this.grpArr)),
                  this.tableKeys.forEach((p) => {
                    f[p.key] &&
                      f[p.key].query.length <= 0 &&
                      delete f[p.key].query;
                  }),
                  console.log(
                    "input for filter...",
                    structuredClone(f),
                    structuredClone(this.tableKeys),
                    "filterObj>>",
                    structuredClone(this.filterObj),
                  );
                const k = {
                  orgs_id: C.orgId,
                  users_id: C.userId,
                  roles_id: C.roleId,
                  fields: f,
                  fieldViews: o,
                  collection: this.collection,
                  showHidden: this.showHiddenElement,
                };
                console.log("input in read...", structuredClone(k)),
                  this.commonService.setTableDataLoader(!0),
                  this.backendService.readv4(k).subscribe(
                    (p) => {
                      if (
                        (console.log("!! response from read", p),
                        p.result.data &&
                          console.log(
                            "$DATA ",
                            p.result.data,
                            this.isGroupPage,
                            this.isPageChange,
                          ),
                        this.isPageChange || this.isGroupPage)
                      ) {
                        for (let m in this.gridsterPolicy.header)
                          if (
                            24 ==
                            this.gridsterPolicy.header[m][1240]
                              .valRepresentation
                          )
                            if (this.isGroupPage) {
                              let y = this.gridsterPolicy.header[m].key;
                              console.log("updated fvalue key", y),
                                console.log("keey", y),
                                (this.groupResourceCount = p.result.data[y]);
                            } else
                              console.log("heaer", m),
                                (this.gridsterPolicy.header[m][1240].itemCount =
                                  this.resourceCount),
                                (this.gridsterPolicy.header[
                                  m
                                ][1240].itemPerPage = this.resourcePerPage),
                                (this.gridsterPolicy.header[
                                  m
                                ][1240].pageNumber = this.activePage),
                                (this.gridsterPolicy.header[m] = {
                                  ...this.gridsterPolicy.header[m],
                                });
                      } else
                        (this.gridsterPolicy.header = structuredClone(
                          this.viewMap.header,
                        )),
                          (0, w.BD)(
                            this.gridsterPolicy.header,
                            p.result.fields,
                            p.result.fieldView,
                            p.result.data,
                            this.resourceCount,
                            this.resourcePerPage,
                            this.activePage,
                          );
                      (this.gridsterPolicy.body =
                        this.gridsterPolicy.body &&
                        0 != Object.keys(this.gridsterPolicy.body).length &&
                        "group" === this.sfgData.type &&
                        !this.isFilterApply &&
                        Array.isArray(p.result.data.listTable) &&
                        p.result.data.listTable.length > 0
                          ? this.gridsterPolicy.body
                          : structuredClone(this.viewMap.body)),
                        console.log(
                          "list view data...",
                          structuredClone(this.viewMap.body),
                        ),
                        "list" === this.sfgData.type &&
                          this.commonService.setTempFieldsAndFieldViews({
                            fields: p.result.fields,
                            fieldViews: p.result.fieldView,
                          }),
                        (0, w.BD)(
                          this.gridsterPolicy.body,
                          "list" == this.sfgData.type
                            ? p.result.fields
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fields,
                          "list" == this.sfgData.type
                            ? p.result.fieldView
                            : this.commonService.getTempFieldsAndFieldViews()
                                .fieldViews,
                          p.result.data,
                          this.resourceCount,
                          this.resourcePerPage,
                          this.activePage,
                          this.commonService,
                          this.sfgData.type,
                          this.filterObj,
                        ),
                        this.tableKeys.forEach((m) => {
                          this.groupByElements = p.result.data[m.key];
                        }),
                        Object.keys(this.gridsterPolicy.body).forEach((m) => {
                          if (this.gridsterPolicy.body[m].groupChild) {
                            const y = (0, w.a$)(
                              this.gridsterPolicy.body[m].fValue,
                              this.commonService,
                              this.gridsterPolicy.body[m].groupChild,
                              this.sfgData.type,
                              this.filterObj,
                              this.activeGroupbyPage,
                              this.groupResourceCount,
                            );
                            console.log(
                              "Updated fValue in getViewData ",
                              y,
                              this.activeGroupbyPage,
                              this.groupResourceCount,
                            ),
                              (this.gridsterPolicy.body[m].fValue = y);
                          }
                        }),
                        (this.isFilterApply = !1),
                        (this.groupByElements = p.result.data),
                        this.grpArr.length > 0 &&
                          this.createSfgData(this.gridsterPolicy.body),
                        console.log(
                          "LIST VIEW GRIDster Policy ",
                          structuredClone(this.gridsterPolicy),
                          structuredClone(this.groupByElements),
                        ),
                        this.commonService.setMagicModeLoaderListener(!1),
                        this.commonService.setTableDataLoader(!1),
                        (this.isListViewLoading = !1),
                        (this.isGroupPage = !1),
                        (this.activeGroupbyPage = 1);
                    },
                    (p) => {
                      this.commonService.setTableDataLoader(!1),
                        console.log("!! error from read", p);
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
                    case "getData":
                      this.getData(t);
                  }
              }
              createSfgData(t) {
                for (let n in t) console.log("inside createSfgData", t[n]);
              }
              onPanelOpened(t) {
                console.log("Panel opened:", t), this.groupByClicked(t);
              }
              onPanelClosed(t) {
                console.log("Panel closed:", t);
              }
              groupByClicked(t = "") {
                let n = structuredClone(this.filterObj);
                if (
                  (console.log(
                    "Apply filter in groupby clicked ",
                    this.applyFilterObj,
                    this.currGrp,
                    structuredClone(this.grpArr),
                  ),
                  void 0 !== this.currGrp)
                ) {
                  let o = n.query;
                  console.log("Query to be extended ", o, this.currGrp),
                    (o = o
                      ? "Others" == t.value
                        ? `(${o}) and ${this.currGrp} exists false`
                        : `(${o}) and ${this.currGrp} eq ${"string" == typeof t.value ? "'" + t.value + "'" : t.value}`
                      : "Others" == t.value
                        ? `${this.currGrp} exists false`
                        : `${this.currGrp} eq ${"string" == typeof t.value ? "'" + t.value + "'" : t.value}`),
                    (n = { ...n, query: o }),
                    this.grpArr && this.grpArr.length > 0
                      ? (n = { ...n, groupBy: this.grpArr.join(" ") })
                      : ((n = { ...n, groupBy: "" }),
                        (this.filterObj.groupBy = ""));
                }
                console.log("second level groupby...", structuredClone(n)),
                  this.applyFilter(n);
              }
              addResourceModal(t) {
                this.isMagicModeEnabled ||
                  ((t.collection = this.collection),
                  this.dialog.open(re, {
                    height: "75vh",
                    width: "60vw",
                    data: t,
                  }));
              }
              inviteModal(t) {
                this.isMagicModeEnabled ||
                  ((t.collection = this.collection),
                  console.log("element for invite popup", t),
                  this.dialog.open(ve, {
                    height: "265px",
                    width: "250px",
                    data: t,
                  }));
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
                const [n, o, s, l, O] = (0, w.BT)(
                  this.viewMap,
                  {},
                  [],
                  [],
                  [],
                  {},
                );
                let T = [],
                  f = n,
                  C = o || [];
                (this.tableKeys = s || []),
                  (this.fieldViewIds = o || []),
                  this.commonService.setFieldViewsId(o),
                  this.commonService.setFieldProjection(f),
                  (this.fieldProjection = f);
                let k = "",
                  p = "",
                  y = s.find((R) => 0 == R.elementType);
                (p = `${y.key} limit ${this.resourcePerPage}`),
                  console.log("aaactivegroupage", this.activeGroupbyPage),
                  (k = `${y.key} skip ${this.isGroupPage ? (this.activeGroupbyPage > 0 ? this.activeGroupbyPage - 1 : this.activeGroupbyPage) * this.resourcePerPage : (this.activePage > 0 ? this.activePage - 1 : this.activePage) * this.resourcePerPage}`),
                  void 0 !== s &&
                    s.length > 0 &&
                    (null != t.query && t.query?.length > 0
                      ? ((T = t.query), (this.filterObj.query = t.query))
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
                  this.getViewData(T, f, C, k, p, "");
              }
              createFields(t, n) {
                const o = this.commonService.getUserCredentials();
                this.backendService
                  .write({
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
                    data: t,
                    viewMapId: "00000001",
                    source: "fields",
                  })
                  .subscribe(
                    (l) => {
                      console.log("!! response from write", l),
                        this.snackBar.openFromComponent(_.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: l.message },
                        }),
                        this.createFieldViews(n, l.savedData);
                    },
                    (l) => {
                      console.log("!! error from write", l),
                        this.snackBar.openFromComponent(_.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: l.error.message },
                        });
                    },
                  );
              }
              createFieldViews(t, n) {
                const o = this.commonService.getUserCredentials();
                this.backendService
                  .write({
                    orgs_id: o.orgId,
                    users_id: o.userId,
                    roles_id: o.roleId,
                    data: { name: n._id, fields_id: n._id, view: t },
                    source: "fieldviews",
                  })
                  .subscribe(
                    (l) => {
                      console.log("!! response from write", l),
                        this.snackBar.openFromComponent(_.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isSuccess: !0, title: l.message },
                        });
                    },
                    (l) => {
                      console.log("!! error from write", l),
                        this.snackBar.openFromComponent(_.B, {
                          duration: 5e3,
                          horizontalPosition: "start",
                          verticalPosition: "bottom",
                          data: { isError: !0, title: l.error.message },
                        });
                    },
                  );
              }
              static #e = (this.ɵfac = function (n) {
                return new (n || i)(
                  e.Y36(D.v),
                  e.Y36(A.v),
                  e.Y36(ye.ux),
                  e.Y36(r.gz),
                  e.Y36(r.F0),
                  e.Y36(I.uw),
                );
              });
              static #t = (this.ɵcmp = e.Xpm({
                type: i,
                selectors: [["app-list-view-component"]],
                features: [e.TTD],
                decls: 2,
                vars: 2,
                consts: [
                  ["class", "listViewComponent", 4, "ngIf"],
                  ["class", "overlayLoader", 4, "ngIf"],
                  [1, "listViewComponent"],
                  ["class", "headerListView", 4, "ngIf"],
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
                  [1, "overlayLoader"],
                ],
                template: function (n, o) {
                  1 & n &&
                    (e.YNc(0, we, 4, 10, "div", 0),
                    e.YNc(1, Me, 1, 0, "div", 1)),
                    2 & n &&
                      (e.Q6J("ngIf", !o.isListViewLoading),
                      e.xp6(1),
                      e.Q6J("ngIf", o.isListViewLoading));
                },
                dependencies: [x.O5, Ce.q, _e.L],
                styles: [
                  '.listView[_ngcontent-%COMP%]{overflow-x:hidden;overflow-y:scroll}.listViewComponent[_ngcontent-%COMP%]{height:100%;display:block}.listViewComponent[_ngcontent-%COMP%]   .headerListView[_ngcontent-%COMP%]{height:129.5px;display:block;overflow-x:hidden;overflow-y:hidden;box-shadow:0 2px 4px #0000001f;position:relative;z-index:1}.listViewComponent[_ngcontent-%COMP%]   .bodyListView[_ngcontent-%COMP%]{height:calc(100% - 129.5px);display:block;overflow-x:hidden;overflow-y:scroll}.overlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:relative;animation:_ngcontent-%COMP%_l24 1s infinite linear}.overlayLoader[_ngcontent-%COMP%]:before, .overlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.overlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}.emptyPage[_ngcontent-%COMP%]{height:100%;width:100%;top:20%;left:25%;position:relative;height:40%;width:40%}',
                ],
              }));
            }
            return i;
          })(),
        },
      ];
      let Oe = (() => {
        class i {
          static #e = (this.ɵfac = function (n) {
            return new (n || i)();
          });
          static #t = (this.ɵmod = e.oAB({ type: i }));
          static #i = (this.ɵinj = e.cJS({
            imports: [r.Bz.forChild(Pe), r.Bz],
          }));
        }
        return i;
      })();
      var Ie = c(3200),
        Te = c(6372);
      let ke = (() => {
        class i {
          static #e = (this.ɵfac = function (n) {
            return new (n || i)();
          });
          static #t = (this.ɵmod = e.oAB({ type: i }));
          static #i = (this.ɵinj = e.cJS({
            imports: [x.ez, Oe, Ie.h, Te.MainModule, B.Ps],
          }));
        }
        return i;
      })();
    },
    5013: (Q, F, c) => {
      c.d(F, { L: () => E });
      var x = c(8612),
        r = c(5879),
        S = c(4658),
        w = c(1896),
        _ = c(6814),
        v = c(617),
        I = c(6311);
      function e(g, P) {
        if ((1 & g && r._UZ(0, "mat-icon", 9), 2 & g)) {
          const a = r.oxw(),
            u = a.$implicit,
            h = a.index,
            b = r.oxw();
          r.Q6J("svgIcon", b.getIcon(u, h));
        }
      }
      function A(g, P) {
        if ((1 & g && r._UZ(0, "mat-icon", 10), 2 & g)) {
          const a = r.oxw().index,
            u = r.oxw();
          r.Q6J(
            "ngClass",
            a === u.visibleCrumbs.length - 2 ? "frontArrowActive" : "",
          );
        }
      }
      function D(g, P) {
        if (1 & g) {
          const a = r.EpF();
          r.TgZ(0, "div", 11),
            r.NdJ("click", function () {
              const b = r.CHM(a).$implicit,
                L = r.oxw(2);
              return r.KtG(L.onClick(b));
            }),
            r.TgZ(1, "a", 12),
            r._uU(2),
            r.ALo(3, "slice"),
            r.qZA()();
        }
        if (2 & g) {
          const a = P.$implicit;
          r.xp6(2),
            r.Oqu(
              a.label && a.label.length > 25
                ? r.Dn7(3, 1, a.label, 0, 22) + "..."
                : a.label,
            );
        }
      }
      function B(g, P) {
        if (1 & g) {
          const a = r.EpF();
          r.TgZ(0, "span", 2)(1, "span", 2),
            r.YNc(2, e, 1, 1, "mat-icon", 3),
            r.TgZ(3, "a", 4),
            r.NdJ("click", function () {
              const b = r.CHM(a).$implicit,
                L = r.oxw();
              return r.KtG(L.onClick(b));
            }),
            r._uU(4),
            r.ALo(5, "slice"),
            r.qZA(),
            r.YNc(6, A, 1, 1, "mat-icon", 5),
            r.TgZ(7, "mat-menu", 6, 7),
            r.YNc(9, D, 4, 5, "div", 8),
            r.qZA()()();
        }
        if (2 & g) {
          const a = P.$implicit,
            u = P.index,
            h = r.MAs(8),
            b = r.oxw();
          r.xp6(2),
            r.Q6J("ngIf", "..." != a.label && "" != a.url),
            r.xp6(1),
            r.Q6J(
              "ngClass",
              u === b.visibleCrumbs.length - 1
                ? "leadingCrumb"
                : "trailingCrumb",
            )("matMenuTriggerFor", "..." == a.label ? h : null),
            r.xp6(1),
            r.Oqu(
              a.label && a.label.length > 25
                ? r.Dn7(5, 6, a.label, 0, 22) + "..."
                : a.label,
            ),
            r.xp6(2),
            r.Q6J("ngIf", u != b.visibleCrumbs.length - 1),
            r.xp6(3),
            r.Q6J("ngForOf", b.hiddenCrumbs);
        }
      }
      const M = function (g) {
        return { "margin-inline": g };
      };
      let E = (() => {
        class g {
          constructor(a, u) {
            (this.commonService = a),
              (this.router = u),
              (this.currentUrl = this.router.url),
              (this.margin = 0),
              console.log("breadcrumb constructor");
          }
          ngOnInit() {
            if (
              ((this.breadcrumb = this.commonService.breadcrumb),
              (this.visibleCrumbs = this.commonService.visibleCrumb),
              (this.hiddenCrumbs = this.commonService.hiddenCrumb),
              console.log(
                "breadcrumb init",
                this.breadcrumb,
                this.visibleCrumbs,
                this.hiddenCrumbs,
                this.router.url,
              ),
              this.breadcrumb && 0 == this.breadcrumb.length)
            ) {
              const a = localStorage.getItem("lastElement");
              if (null != a) {
                console.log("localstorage", a, this.visibleCrumbs);
                let u = JSON.parse(a);
                this.visibleCrumbs.push(u);
              }
            }
            (this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1]),
              this.commonService.getBreadcrumbListener().subscribe((a) => {
                (this.breadcrumb = this.commonService.breadcrumb),
                  (this.visibleCrumbs = this.commonService.visibleCrumb),
                  (this.hiddenCrumbs = this.commonService.hiddenCrumb),
                  (this.lastCrumb =
                    this.breadcrumb[this.breadcrumb.length - 1]);
              }),
              this.commonService
                .getBreadCrumbMarginListener()
                .subscribe((a) => {
                  console.log("Margin Loaded", a),
                    setTimeout(() => {
                      this.margin = a;
                    }, 200);
                });
          }
          ngOnChanges(a) {
            console.log("changed...");
          }
          getIcon(a, u) {
            let h = "";
            return (
              "list" == a.url && (h = "listBreadcrumb"),
              "list" == a.url &&
                u === this.visibleCrumbs.length - 1 &&
                (h = "listBreadcrumbBlue"),
              "detail" == a.url && (h = "detailBreadcrumb"),
              "detail" == a.url &&
                u === this.visibleCrumbs.length - 1 &&
                (h = "detailBreadcrumbBlue"),
              "graphical" == a.url && (h = "canvasBreadcrumb"),
              "graphical" == a.url &&
                u === this.visibleCrumbs.length - 1 &&
                (h = "canvasBreadcrumbBlue"),
              h
            );
          }
          onClick(a) {
            if (
              (console.log("onclick...", this.lastCrumb, ">>>>", a),
              console.log(
                "current url:",
                a.url,
                !(0, x.JB)(this.lastCrumb.params, a.params),
              ),
              "..." != a.label &&
                (this.lastCrumb.url != a.url ||
                  !(0, x.JB)(this.lastCrumb.params, a.params)))
            ) {
              const u = a.url,
                h = this.commonService.getMagicMode();
              let b = a.params;
              h && (b = { ...b, magic: !0 }),
                this.router
                  .navigateByUrl("/loader", { skipLocationChange: !0 })
                  .then(() => {
                    this.router.navigate([u], { queryParams: b });
                  }),
                this.breadcrumb.push(a),
                this.commonService.setBreadcrumb(this.breadcrumb);
            }
          }
          static #e = (this.ɵfac = function (u) {
            return new (u || g)(r.Y36(S.v), r.Y36(w.F0));
          });
          static #t = (this.ɵcmp = r.Xpm({
            type: g,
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
            template: function (u, h) {
              1 & u &&
                (r.TgZ(0, "div", 0), r.YNc(1, B, 10, 10, "span", 1), r.qZA()),
                2 & u &&
                  (r.Q6J("ngStyle", r.VKq(2, M, h.margin + "px")),
                  r.xp6(1),
                  r.Q6J("ngForOf", h.visibleCrumbs));
            },
            dependencies: [_.mk, _.sg, _.O5, _.PC, v.Hw, I.VK, I.p6, _.OU],
            styles: [
              ".breadcrumb{display:flex;background-color:#fff;padding-left:24px}.breadcrumbIcon{width:14px;padding-bottom:1px;padding-right:4px}.crumbText{display:flex;align-items:center;height:2rem}.leadingCrumb{color:var(--primary-color);font-weight:500;font-size:.75rem;line-height:.975rem}.trailingCrumb{color:var(--text-body-5-color);font-weight:400;font-size:.75rem;line-height:.975rem}.leadingCrumbicon{fill:var(--primary-color)}.trailingCrumbicon{fill:var(--text-body-5-color)}.trailingCrumb:hover{text-decoration:underline;cursor:pointer}.frontArrowActive{stroke:var(--primary-color)!important}.frontArrow{stroke:#adb5bd;height:12px;padding-bottom:12px}.hiddenCrumbs{margin-left:.5rem;display:block;color:var(--text-body-6-color);font-weight:400;font-size:.75rem;line-height:.975rem}.matMenu{max-height:14rem!important;width:15rem;overflow:scroll;border-radius:.25rem;box-shadow:0 0 4px #00000040}.menuItem{height:2rem;display:flex;align-items:center}.menuItem:hover{background-color:var(--table-row-hover);cursor:pointer}.menuItem:active{background-color:var(--table-row-active)}::-webkit-scrollbar{width:4px;flex-shrink:0}::-webkit-scrollbar-track{background:white;width:.5rem;border-radius:8px}::-webkit-scrollbar-thumb{border-right:4px white transparent;background-clip:padding-box;background:var(--text-body-5-color);border-radius:12px}\n",
            ],
            encapsulation: 2,
          }));
        }
        return g;
      })();
    },
  },
]);
