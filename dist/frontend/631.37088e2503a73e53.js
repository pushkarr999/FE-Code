"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
  [631],
  {
    9631: (at, F, d) => {
      (d.r(F), d.d(F, { AuthModule: () => it }));
      var g = d(6814),
        u = d(1896),
        m = d(5500),
        h = d(6970),
        p = d(8612),
        e = d(5879),
        C = d(7462),
        v = d(2939),
        _ = d(4658),
        f = d(6223),
        M = d(9157),
        w = d(617),
        J = d(2032);
      function Y(o, l) {
        1 & o && (e.TgZ(0, "span", 10), e._uU(1, ":"), e.qZA());
      }
      const N = function (o) {
        return { "disabled-label": o };
      };
      function z(o, l) {
        if (
          (1 & o &&
            (e.TgZ(0, "label", 8),
            e._uU(1),
            e.YNc(2, Y, 2, 0, "span", 9),
            e.qZA()),
          2 & o)
        ) {
          const t = e.oxw(2);
          (e.Q6J(
            "ngClass",
            e.VKq(3, N, t.element.edit && !t.element.edit.isEditable),
          ),
            e.xp6(1),
            e.Oqu(t.element.name),
            e.xp6(1),
            e.Q6J("ngIf", t.element.name && t.element.name.length > 0));
        }
      }
      function W(o, l) {
        if (1 & o) {
          const t = e.EpF();
          (e.TgZ(0, "mat-icon", 11),
            e.NdJ("click", function () {
              e.CHM(t);
              const n = e.oxw(2);
              return e.KtG((n.hide = !n.hide));
            }),
            e.qZA());
        }
        if (2 & o) {
          const t = e.oxw(2);
          e.Q6J("svgIcon", t.hide ? "visibilityOff" : "visibilityOn");
        }
      }
      function K(o, l) {
        if (1 & o) {
          const t = e.EpF();
          (e.TgZ(0, "mat-icon", 12),
            e.NdJ("click", function () {
              e.CHM(t);
              const n = e.oxw(2);
              return e.KtG(n.changeVisibility());
            }),
            e.qZA());
        }
        if (2 & o) {
          const t = e.oxw(2);
          e.Q6J("svgIcon", t.element.prefixIcon);
        }
      }
      function j(o, l) {
        if (1 & o) {
          const t = e.EpF();
          (e.TgZ(0, "div", 1),
            e.YNc(1, z, 3, 5, "label", 2),
            e.TgZ(2, "mat-form-field", 3)(3, "input", 4),
            e.NdJ("change", function (n) {
              e.CHM(t);
              const a = e.oxw();
              return e.KtG(a.valueChanges(n));
            })("ngModelChange", function (n) {
              e.CHM(t);
              const a = e.oxw();
              return e.KtG((a.element.fValue = n));
            }),
            e.qZA(),
            e.YNc(4, W, 1, 1, "mat-icon", 5),
            e.YNc(5, K, 1, 1, "mat-icon", 6),
            e.TgZ(6, "mat-error", 7),
            e._uU(7),
            e.qZA()()());
        }
        if (2 & o) {
          const t = e.oxw();
          (e.xp6(1),
            e.Q6J("ngIf", t.element.name && t.element.name.length > 0),
            e.xp6(2),
            e.Q6J("ngModel", t.element.fValue)(
              "disabled",
              t.element.edit && !t.element.edit.isEditable,
            )("placeholder", t.element.placeholder || "placeholder")(
              "type",
              t.hide ? "password" : "text",
            ),
            e.xp6(1),
            e.Q6J("ngIf", "password" == t.element.type),
            e.xp6(1),
            e.Q6J("ngIf", t.element.prefixIcon),
            e.xp6(2),
            e.Oqu(t.element.error));
        }
      }
      function G(o, l) {
        1 & o && (e.TgZ(0, "span", 10), e._uU(1, ":"), e.qZA());
      }
      function $(o, l) {
        if (
          (1 & o &&
            (e.TgZ(0, "label", 8),
            e._uU(1),
            e.YNc(2, G, 2, 0, "span", 9),
            e.qZA()),
          2 & o)
        ) {
          const t = e.oxw(2);
          (e.Q6J(
            "ngClass",
            e.VKq(3, N, t.element.edit && !t.element.edit.isEditable),
          ),
            e.xp6(1),
            e.Oqu(t.element.name),
            e.xp6(1),
            e.Q6J("ngIf", t.element.name && t.element.name.length > 0));
        }
      }
      function X(o, l) {
        if (1 & o) {
          const t = e.EpF();
          (e.TgZ(0, "mat-icon", 11),
            e.NdJ("click", function () {
              e.CHM(t);
              const n = e.oxw(2);
              return e.KtG(n.changeVisibility());
            }),
            e.qZA());
        }
        if (2 & o) {
          const t = e.oxw(2);
          e.Q6J("svgIcon", t.hide ? "visibilityOff" : "visibilityOn");
        }
      }
      function R(o, l) {
        if ((1 & o && (e.TgZ(0, "mat-error", 7), e._uU(1), e.qZA()), 2 & o)) {
          const t = e.oxw(2);
          (e.xp6(1), e.Oqu(t.element.error));
        }
      }
      function ee(o, l) {
        if ((1 & o && (e.TgZ(0, "mat-error"), e._uU(1), e.qZA()), 2 & o)) {
          const t = e.oxw(2);
          (e.xp6(1), e.hij(" ", t.textboxFormField.errors.customError, ""));
        }
      }
      function te(o, l) {
        if (1 & o) {
          const t = e.EpF();
          (e.TgZ(0, "div", 1),
            e.YNc(1, $, 3, 5, "label", 2),
            e.TgZ(2, "mat-form-field", 13)(3, "input", 14),
            e.NdJ("change", function (n) {
              e.CHM(t);
              const a = e.oxw();
              return e.KtG(a.valueChanges(n));
            })("ngModelChange", function (n) {
              e.CHM(t);
              const a = e.oxw();
              return e.KtG((a.element.fValue = n));
            }),
            e.qZA(),
            e.YNc(4, X, 1, 1, "mat-icon", 5),
            e.YNc(5, R, 2, 1, "mat-error", 15),
            e.YNc(6, ee, 2, 1, "mat-error", 16),
            e.qZA()());
        }
        if (2 & o) {
          const t = e.oxw();
          (e.xp6(1),
            e.Q6J("ngIf", t.element.name && t.element.name.length > 0),
            e.xp6(2),
            e.Q6J("formControl", t.textboxFormField)(
              "type",
              t.hide ? "password" : "text",
            )("placeholder", t.element.placeholder || "placeholder")(
              "ngModel",
              t.element.fValue,
            ),
            e.uIk(
              "autocomplete",
              (null == (null == t.element ? null : t.element.autoComplete) &&
                null == (null == t.element ? null : t.element.autoComplete)) ||
                0 != t.element.autoComplete
                ? null
                : "new-password",
            ),
            e.xp6(1),
            e.Q6J("ngIf", "password" == t.element.type),
            e.xp6(1),
            e.Q6J(
              "ngIf",
              t.textboxFormField.errors &&
                !t.textboxFormField.errors.customError,
            ),
            e.xp6(1),
            e.Q6J(
              "ngIf",
              t.textboxFormField.errors &&
                t.textboxFormField.errors.customError,
            ));
        }
      }
      let O = (() => {
        class o {
          constructor(t, i) {
            ((this.backendService = t),
              (this.commonService = i),
              (this.element = {
                autoComplete: !0,
                name: "Label 1",
                edit: { isEditable: !0 },
                placeholder: "Placeholder",
              }),
              (this.newPassword = ""),
              (this.hide = !0),
              (this.input = new e.vpe()),
              (this.value = new e.vpe()),
              (this.fieldStatus = new e.vpe()));
          }
          ngOnInit() {
            ((this.getPassErrorSubscription = this.commonService
              .getPassError()
              .subscribe((t) => {})),
              (this.hide = "password" == this.element.type),
              this.element.error && "change" == this.element.passType
                ? ((this.textboxFormField = new f.NI(
                    {
                      value: this.element.fValue,
                      disabled:
                        this.element.edit && !this.element.edit.isEditable,
                    },
                    [f.kI.required, this.equalValidator.bind(this)],
                  )),
                  this.textboxFormField.statusChanges.subscribe((t) => {
                    this.element.status = t;
                  }))
                : this.element.error &&
                  ((this.textboxFormField = new f.NI(
                    {
                      value: this.element.fValue,
                      disabled:
                        this.element.edit && !this.element.edit.isEditable,
                    },
                    [f.kI.required, f.kI.pattern(this.element.pattern)],
                  )),
                  this.textboxFormField.statusChanges.subscribe((t) => {
                    ((this.element.status = t), this.fieldStatus.emit(t));
                  })));
          }
          ngOnDestroy() {
            this.getPassErrorSubscription &&
              this.getPassErrorSubscription.unsubscribe();
          }
          changeVisibility() {
            this.element.edit &&
              this.element.edit.isEditable &&
              (this.hide = !this.hide);
          }
          equalValidator(t) {
            let i = !1;
            return (
              (i = t.value === this.newPassword),
              i
                ? null
                : { customError: "Password doesn't match with new password" }
            );
          }
          inputChanges(t) {
            this.input.emit(t);
          }
          valueChanges(t) {
            this.value.emit(t);
          }
          static #e = (this.ɵfac = function (i) {
            return new (i || o)(e.Y36(C.v), e.Y36(_.v));
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: o,
            selectors: [["app-auth-textbox"]],
            inputs: { element: "element", newPassword: "newPassword" },
            outputs: {
              input: "input",
              value: "value",
              fieldStatus: "fieldStatus",
            },
            decls: 2,
            vars: 2,
            consts: [
              ["class", "authTextboxContainer", 4, "ngIf"],
              [1, "authTextboxContainer"],
              ["class", "authTextBoxLabel", 3, "ngClass", 4, "ngIf"],
              [
                "autocomplete",
                "off",
                "appearance",
                "outline",
                1,
                "textBox",
                "small",
              ],
              [
                "matInput",
                "",
                3,
                "ngModel",
                "disabled",
                "placeholder",
                "type",
                "change",
                "ngModelChange",
              ],
              [
                "class",
                "passwordVisibility",
                "matSuffix",
                "",
                3,
                "svgIcon",
                "click",
                4,
                "ngIf",
              ],
              [
                "matPrefix",
                "",
                "class",
                "passwordVisibility",
                "matSuffix",
                "",
                3,
                "svgIcon",
                "click",
                4,
                "ngIf",
              ],
              [1, "matError"],
              [1, "authTextBoxLabel", 3, "ngClass"],
              ["class", "authTextBoxLabel", 4, "ngIf"],
              [1, "authTextBoxLabel"],
              ["matSuffix", "", 1, "passwordVisibility", 3, "svgIcon", "click"],
              [
                "matPrefix",
                "",
                "matSuffix",
                "",
                1,
                "passwordVisibility",
                3,
                "svgIcon",
                "click",
              ],
              [
                "appearance",
                "outline",
                "autocomplete",
                "off",
                1,
                "textBox",
                "small",
              ],
              [
                "matInput",
                "",
                3,
                "formControl",
                "type",
                "placeholder",
                "ngModel",
                "change",
                "ngModelChange",
              ],
              ["class", "matError", 4, "ngIf"],
              [4, "ngIf"],
            ],
            template: function (i, n) {
              (1 & i &&
                (e.YNc(0, j, 8, 8, "div", 0), e.YNc(1, te, 7, 9, "div", 0)),
                2 & i &&
                  (e.Q6J("ngIf", null == n.element.error),
                  e.xp6(1),
                  e.Q6J("ngIf", null != n.element.error)));
            },
            dependencies: [
              g.mk,
              g.O5,
              M.KE,
              M.TO,
              M.qo,
              M.R9,
              w.Hw,
              f.Fj,
              f.JJ,
              f.On,
              J.Nt,
              f.oH,
            ],
            styles: [
              ".authTextboxContainer[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.5rem}.authTextboxContainer[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:1rem;padding:0rem;margin-inline:1rem}.authTextboxContainer[_ngcontent-%COMP%]   .authTextBoxLabel[_ngcontent-%COMP%]{font-size:var(--H3);white-space:nowrap;width:23ch;max-width:23ch;min-width:23ch;text-overflow:ellipsis;overflow:hidden;color:#212529;font-weight:400;font-family:poppins;line-height:.975rem}.authTextboxContainer[_ngcontent-%COMP%]   .passwordVisibility[_ngcontent-%COMP%]{cursor:pointer}.authTextboxContainer[_ngcontent-%COMP%]   .textBox[_ngcontent-%COMP%]{font-size:var(--H3);font-weight:400;font-family:poppins;line-height:.975rem}.authTextboxContainer[_ngcontent-%COMP%]   .textBox[_ngcontent-%COMP%]     .mdc-text-field--outlined{--mdc-outlined-text-field-outline-color: #adb5bd;--mdc-outlined-text-field-hover-outline-color: #adb5bd;--mdc-outlined-text-field-focus-outline-color: #326ee9}.authTextboxContainer[_ngcontent-%COMP%]     .mat-mdc-text-field-wrapper.mdc-text-field--outlined .mat-mdc-form-field-infix{padding-block:0px!important;align-items:center;padding-inline:.75rem}.authTextboxContainer[_ngcontent-%COMP%]     .mat-mdc-form-field-infix{min-height:2rem!important}.authTextboxContainer[_ngcontent-%COMP%]     .mdc-text-field{padding:0!important}.authTextboxContainer[_ngcontent-%COMP%]     .mdc-text-field--focused{border-color:#adb5bd!important}.authTextboxContainer[_ngcontent-%COMP%]     .mat-mdc-form-field-icon-prefix>.mat-icon{width:1rem;padding:0rem;margin-inline:.5rem}.authTextboxContainer[_ngcontent-%COMP%]     .mat-mdc-form-field-icon-prefix, .authTextboxContainer[_ngcontent-%COMP%]     [dir=rtl] .mat-mdc-form-field-icon-suffix{padding:0;margin-inline-end:-12px}.authTextboxContainer[_ngcontent-%COMP%]   .textBox[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{width:97%;height:1rem!important;border-width:1px!important;border-radius:4px;margin-block:0px;color:#6c757d}.authTextboxContainer[_ngcontent-%COMP%]   .textBox[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder{color:#adb5bd!important}.authTextboxContainer[_ngcontent-%COMP%]     .mat-mdc-form-field-flex:hover{background-color:#f8f9fa!important}.authTextboxContainer[_ngcontent-%COMP%]     .mat-mdc-form-field-subscript-wrapper{height:1rem}.authTextboxContainer   [_nghost-%COMP%]     .mat-mdc-form-field-error-wrapper{padding:0!important}",
            ],
          }));
        }
        return o;
      })();
      var U = d(2296);
      function ne(o, l) {
        (1 & o && e._UZ(0, "mat-icon", 4),
          2 & o && e.Q6J("svgIcon", "buttonLoader"));
      }
      const q = function (o) {
        return [o];
      };
      function ie(o, l) {
        if ((1 & o && (e.TgZ(0, "p", 5), e._uU(1), e.qZA()), 2 & o)) {
          const t = e.oxw();
          (e.Q6J(
            "ngClass",
            e.VKq(
              2,
              q,
              "flat" == t.element.type ? "labelButtonFlat" : "labelButton",
            ),
          ),
            e.xp6(1),
            e.hij(" ", t.element.name, " "));
        }
      }
      const oe = function (o) {
        return { cursor: o };
      };
      let P = (() => {
          class o {
            constructor() {
              ((this.element = { name: "Submit", edit: { isEditable: !0 } }),
                (this.isLoading = !1));
            }
            ngOnInit() {}
            btnClicked(t) {}
            static #e = (this.ɵfac = function (i) {
              return new (i || o)();
            });
            static #t = (this.ɵcmp = e.Xpm({
              type: o,
              selectors: [["app-auth-button"]],
              inputs: { element: "element", isLoading: "isLoading" },
              decls: 4,
              vars: 9,
              consts: [
                [1, "buttonParent"],
                [
                  "mat-flat-button",
                  "",
                  "color",
                  "primary",
                  3,
                  "ngClass",
                  "ngStyle",
                  "disabled",
                  "click",
                ],
                [
                  "class",
                  "iconStyle buttonLoader",
                  "mat-icon-button",
                  "",
                  3,
                  "svgIcon",
                  4,
                  "ngIf",
                ],
                [3, "ngClass", 4, "ngIf"],
                [
                  "mat-icon-button",
                  "",
                  1,
                  "iconStyle",
                  "buttonLoader",
                  3,
                  "svgIcon",
                ],
                [3, "ngClass"],
              ],
              template: function (i, n) {
                (1 & i &&
                  (e.TgZ(0, "div", 0)(1, "button", 1),
                  e.NdJ("click", function () {
                    return n.btnClicked(n.element);
                  }),
                  e.YNc(2, ne, 1, 1, "mat-icon", 2),
                  e.YNc(3, ie, 2, 4, "p", 3),
                  e.qZA()()),
                  2 & i &&
                    (e.xp6(1),
                    e.Q6J(
                      "ngClass",
                      e.VKq(
                        5,
                        q,
                        "flat" == n.element.type
                          ? n.element.edit && n.element.edit.isEditable
                            ? "whiteButtonStyle"
                            : " whiteButtonStyle disabled"
                          : n.element.edit && n.element.edit.isEditable
                            ? "blueButtonStyle"
                            : " blueButtonStyle disabled",
                      ),
                    )(
                      "ngStyle",
                      e.VKq(
                        7,
                        oe,
                        n.element.edit && n.element.edit.isEditable
                          ? "pointer"
                          : "not-allowed",
                      ),
                    )("disabled", n.element.edit && !n.element.edit.isEditable),
                    e.xp6(1),
                    e.Q6J("ngIf", n.isLoading),
                    e.xp6(1),
                    e.Q6J("ngIf", void 0 !== n.element.name && !n.isLoading)));
              },
              dependencies: [g.mk, g.O5, g.PC, w.Hw, U.lW],
              styles: [
                ".buttonParent[_ngcontent-%COMP%]   .disabled[_ngcontent-%COMP%]{background-color:#86a5e5!important;cursor:not-allowed!important}.buttonParent[_ngcontent-%COMP%]   .blueButtonStyle[_ngcontent-%COMP%]{height:2rem;width:100%;padding:0;background-color:#326ee9;font-family:Poppins;font-weight:500;font-size:.75rem;line-height:.975rem;align-items:center}.buttonParent[_ngcontent-%COMP%]   .blueButtonStyle[_ngcontent-%COMP%]:hover:not(.disabled){background-color:#295dc7!important}.buttonParent[_ngcontent-%COMP%]   .blueButtonStyle[_ngcontent-%COMP%]:active:not(.disabled){background-color:#21499a!important}.buttonParent[_ngcontent-%COMP%]   .whiteButtonStyle[_ngcontent-%COMP%]{height:2rem;width:100%;padding:0;background-color:#fff!important;font-family:Poppins;font-weight:500;font-size:.75rem;line-height:.975rem;align-items:center;border:1px solid #326ee9}.buttonParent[_ngcontent-%COMP%]   .whiteButtonStyle[_ngcontent-%COMP%]:hover:not(.disabled){background-color:#f8f9fa!important}.buttonParent[_ngcontent-%COMP%]   .whiteButtonStyle[_ngcontent-%COMP%]:active:not(.disabled){background-color:#e9ecef!important}.buttonParent[_ngcontent-%COMP%]   .labelButton[_ngcontent-%COMP%]{color:#fff;margin:0;height:1rem}.buttonParent[_ngcontent-%COMP%]   .labelButtonFlat[_ngcontent-%COMP%]{color:#326ee9;margin:0;height:1rem}.buttonLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;border-radius:50%;background:radial-gradient(farthest-side,#326ee9 94%,rgba(0,0,0,0)) top/8px 8px no-repeat,conic-gradient(rgba(0,0,0,0) 30%,#326ee9);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 8px),#000 0);animation:_ngcontent-%COMP%_l13 1s infinite linear}@keyframes _ngcontent-%COMP%_l13{to{transform:rotate(1turn)}}",
              ],
            }));
          }
          return o;
        })(),
        ae = (() => {
          class o {
            constructor() {
              ((this.emitClick = new e.vpe()), (this.onChange = (t) => {}));
            }
            toggleCheckbox(t, i) {
              (this.emitClick.emit(this.element.fValue),
                this.selectedElement &&
                  (this.selectedElement[this.element.key] =
                    this.element.fValue),
                this.onChange(this.element.fValue));
            }
            ngOnInit() {}
            writeValue(t) {
              this.element.fValue = t;
            }
            registerOnChange(t) {
              this.onChange = t;
            }
            registerOnTouched(t) {}
            static #e = (this.ɵfac = function (i) {
              return new (i || o)();
            });
            static #t = (this.ɵcmp = e.Xpm({
              type: o,
              selectors: [["app-auth-checkbox"]],
              inputs: {
                element: "element",
                selectedElement: "selectedElement",
              },
              outputs: { emitClick: "emitClick" },
              decls: 4,
              vars: 6,
              consts: [
                [1, "auth-checkbox-container"],
                [
                  "type",
                  "checkbox",
                  1,
                  "checkboxInput",
                  3,
                  "disabled",
                  "ngModel",
                  "id",
                  "ngModelChange",
                  "change",
                ],
                [1, "checkboxLabel", 3, "for", "ngClass"],
              ],
              template: function (i, n) {
                (1 & i &&
                  (e.TgZ(0, "div", 0)(1, "input", 1),
                  e.NdJ("ngModelChange", function (r) {
                    return (n.element.fValue = r);
                  })("change", function (r) {
                    return n.toggleCheckbox(r, n.element.key);
                  }),
                  e.qZA(),
                  e.TgZ(2, "label", 2),
                  e._uU(3),
                  e.qZA()()),
                  2 & i &&
                    (e.xp6(1),
                    e.Q6J(
                      "disabled",
                      n.element.edit && !n.element.edit.isEditable,
                    )("ngModel", n.element.fValue)("id", n.element.key),
                    e.xp6(1),
                    e.Q6J("for", n.element.key)(
                      "ngClass",
                      n.element.edit && !n.element.edit.isEditable
                        ? "disabled"
                        : "",
                    ),
                    e.xp6(1),
                    e.Oqu(n.element.name)));
              },
              dependencies: [g.mk, f.Wl, f.JJ, f.On],
              styles: [
                ".auth-checkbox-container[_ngcontent-%COMP%]{display:flex;flex-direction:row;cursor:pointer;align-items:center}.auth-checkbox-container[_ngcontent-%COMP%]   .checkboxInput[_ngcontent-%COMP%]{height:1rem;width:1rem;cursor:pointer;margin:0}.auth-checkbox-container[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]{border-color:#007bff}.auth-checkbox-container[_ngcontent-%COMP%]   .checkboxLabel[_ngcontent-%COMP%]{align-items:center;cursor:pointer;padding-left:1rem;color:var(--auth-checkbox-label);font-family:Poppins;font-size:var(--H3);font-weight:400;line-height:130%;text-align:left}",
              ],
            }));
          }
          return o;
        })();
      const D = function () {
          return { isEditable: !0 };
        },
        re = function (o) {
          return { name: "Sign in", edit: o };
        },
        se = function (o) {
          return { name: "Sign in with mail", edit: o, type: "flat" };
        };
      let le = (() => {
        class o {
          constructor(t, i, n, a, r) {
            ((this.backendService = t),
              (this.snackbar = i),
              (this.router = n),
              (this.commonService = a),
              (this.snackBar = r),
              (this.formSubmitted = !1),
              (this.emailElement = {
                name: "E-mail",
                placeholder: "user@domain.com",
                fValue: "",
                edit: { isEditable: !0 },
                pattern: h.QI,
                error: "Invalid Email Format",
                status: "",
              }),
              (this.passwordElement = {
                name: "Password",
                placeholder: "*****",
                fValue: "",
                edit: { isEditable: !0 },
                type: "password",
                error: "Password can\u2019t be empty",
                status: "",
              }),
              (this.rememberMeElement = {
                name: "Remember me",
                edit: { isEditable: !0 },
                fValue: !1,
              }),
              (this.isEmailInvalid = !1),
              (this.isLoading = !1));
          }
          ngOnInit() {
            (localStorage.clear(), sessionStorage.clear());
          }
          onValueChanged(t, i) {}
          gotStatus(t) {
            this.isEmailInvalid = "INVALID" === t;
          }
          navigate(t) {
            this.router.navigateByUrl(t);
          }
          onEnter() {
            this.callLoginApi();
          }
          callLoginApi() {
            const t = {
              email: this.emailElement.fValue,
              password: this.passwordElement.fValue,
            };
            ((this.formSubmitted = !0),
              null != t.email &&
                null != t.password &&
                t.email.length > 0 &&
                t.password.length > 0 &&
                !this.isLoading &&
                "VALID" == this.emailElement.status &&
                "VALID" == this.passwordElement.status &&
                ((this.isLoading = !0),
                this.backendService.login(t).subscribe(
                  (i) => {
                    this.isLoading = !1;
                    const n = i.body.result.orgs;
                    (console.log("org ", structuredClone(n)),
                      1 == n.length
                        ? this.getToken(
                            i.headers.get("emailLogin"),
                            "emailLogin",
                            n[0].orgs_id,
                            n[0].departments_id,
                          )
                        : (this.commonService.setLoginToken(
                            i.headers.get("emailLogin"),
                          ),
                          this.commonService.setRememberMe(
                            this.rememberMeElement.fValue,
                          ),
                          this.commonService.setOrgList(n),
                          this.router.navigateByUrl("chooseOrg")));
                  },
                  (i) => {
                    ((this.isLoading = !1),
                      this.snackbar.openFromComponent(
                        m.B,
                        (0, p.Wq)([], i.error.message, "login"),
                      ));
                  },
                )));
          }
          getToken(t, i, n, a) {
            this.backendService
              .getToken({ token: t, type: i, orgs_id: n })
              .subscribe(
                (s) => {
                  this.commonService.setOrgList([]);
                  const c = s.headers.get("access-token"),
                    x = s.headers.get("refresh-token"),
                    y = s.headers.get("workflow-token");
                  let k = this.rememberMeElement.fValue;
                  if (
                    (null == k && (k = !0),
                    this.commonService.setRememberMe(
                      this.rememberMeElement.fValue,
                    ),
                    this.commonService.setToken(c, x),
                    this.commonService.setWorkflowToken(y),
                    s.body.result && s.body.result.orgs?.length > 0)
                  ) {
                    const T = s.body.result.orgs[0].orgs_id,
                      I = s.body.result._id,
                      E = s.body.result.orgs[0].roles_id,
                      L = s.body.result.email,
                      A = s.body.result.name,
                      S = s.body.result.orgs[0].orgs_name,
                      Z = s.body.result.developermode,
                      B = s.body.result.hasWorkflowAccess,
                      V = s.body.result.magicmode,
                      Q =
                        void 0 !== s.body.result.roleDoc.rolelevel
                          ? s.body.result.roleDoc.rolelevel
                          : 10;
                    (console.log("settingrolelevel", Q),
                      this.commonService.setDeveloperAccess(Z),
                      this.commonService.setWorkflowAccess(B),
                      this.commonService.setMagicModeAccess(V),
                      this.commonService.setRoleLevel(Q),
                      console.log(
                        "setttingrolelevelww",
                        this.commonService.getRoleLevel(),
                      ),
                      this.commonService.setUserCredentials({
                        orgId: T,
                        userId: I,
                        roleId: E,
                        emailId: L,
                        userName: A,
                        orgName: S,
                      }));
                  }
                  this.router
                    .navigateByUrl("/loader", { skipLocationChange: !0 })
                    .then(() => {
                      this.router.navigateByUrl("/main");
                    });
                },
                (s) => {
                  this.snackBar.openFromComponent(
                    m.B,
                    (0, p.Wq)([], s.error.message, "login"),
                  );
                },
              );
          }
          static #e = (this.ɵfac = function (i) {
            return new (i || o)(
              e.Y36(C.v),
              e.Y36(v.ux),
              e.Y36(u.F0),
              e.Y36(_.v),
              e.Y36(v.ux),
            );
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: o,
            selectors: [["app-login"]],
            hostBindings: function (i, n) {
              1 & i &&
                e.NdJ(
                  "keydown.enter",
                  function (r) {
                    return n.onEnter(r);
                  },
                  !1,
                  e.Jf7,
                );
            },
            decls: 12,
            vars: 12,
            consts: [
              [1, "loginContainer"],
              [3, "element", "fieldStatus"],
              [1, "rememberAndForgot"],
              [1, "remeberMe", 3, "element"],
              [1, "forgotPasswordLink", 3, "click"],
              [1, "signInButton"],
              [3, "isLoading", "element", "click"],
              [1, "signInWithLink", 3, "element", "click"],
              [1, "signUpLink", 3, "click"],
            ],
            template: function (i, n) {
              (1 & i &&
                (e.TgZ(0, "div", 0)(1, "app-auth-textbox", 1),
                e.NdJ("fieldStatus", function (r) {
                  return n.gotStatus(r);
                }),
                e.qZA(),
                e.TgZ(2, "app-auth-textbox", 1),
                e.NdJ("fieldStatus", function (r) {
                  return n.gotStatus(r);
                }),
                e.qZA(),
                e.TgZ(3, "div", 2),
                e._UZ(4, "app-auth-checkbox", 3),
                e.TgZ(5, "div", 4),
                e.NdJ("click", function () {
                  return n.navigate("/forgotPassword");
                }),
                e._uU(6, " Forgot Password? "),
                e.qZA()(),
                e.TgZ(7, "div", 5)(8, "app-auth-button", 6),
                e.NdJ("click", function () {
                  return n.callLoginApi();
                }),
                e.qZA()(),
                e.TgZ(9, "app-auth-button", 7),
                e.NdJ("click", function () {
                  return n.navigate("signInWithLink");
                }),
                e.qZA(),
                e.TgZ(10, "div", 8),
                e.NdJ("click", function () {
                  return n.navigate("/signUp");
                }),
                e._uU(11, " Don\u2019t have an account? Sign Up "),
                e.qZA()()),
                2 & i &&
                  (e.xp6(1),
                  e.Q6J("element", n.emailElement),
                  e.xp6(1),
                  e.Q6J("element", n.passwordElement),
                  e.xp6(2),
                  e.Q6J("element", n.rememberMeElement),
                  e.xp6(4),
                  e.Q6J("isLoading", n.isLoading)(
                    "element",
                    e.VKq(7, re, e.DdM(6, D)),
                  ),
                  e.xp6(1),
                  e.Q6J("element", e.VKq(10, se, e.DdM(9, D)))));
            },
            dependencies: [O, P, ae],
            styles: [
              ".loginContainer[_ngcontent-%COMP%]{padding-inline:3rem;display:flex;flex-direction:column;gap:1.25rem}.loginContainer[_ngcontent-%COMP%]   .matError[_ngcontent-%COMP%]{position:relative;top:-40px;margin-bottom:-40px;font-size:var(--H3)}.loginContainer[_ngcontent-%COMP%]   .rememberAndForgot[_ngcontent-%COMP%]{display:flex;justify-content:space-between}.loginContainer[_ngcontent-%COMP%]   .rememberAndForgot[_ngcontent-%COMP%]   .remeberMe[_ngcontent-%COMP%]{cursor:pointer}.loginContainer[_ngcontent-%COMP%]   .rememberAndForgot[_ngcontent-%COMP%]   .remeberMe[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]{outline-color:#adb5bd}.loginContainer[_ngcontent-%COMP%]   .rememberAndForgot[_ngcontent-%COMP%]   .forgotPasswordLink[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H3);font-weight:500;line-height:130%;text-align:left;color:#326ee9;cursor:pointer}.loginContainer[_ngcontent-%COMP%]   .signUpLink[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H3);font-weight:500;line-height:15.6px;text-align:left;text-underline-position:from-font;-webkit-text-decoration-skip-ink:none;text-decoration-skip-ink:none;color:#326ee9;position:absolute;bottom:10%;left:50%;transform:translate(-50%);cursor:pointer;white-space:nowrap}",
            ],
          }));
        }
        return o;
      })();
      function ce(o, l) {
        if (1 & o) {
          const t = e.EpF();
          (e.TgZ(0, "mat-icon", 7),
            e.NdJ("click", function () {
              e.CHM(t);
              const n = e.oxw();
              return e.KtG(n.goBack());
            }),
            e.qZA());
        }
        2 & o && e.Q6J("svgIcon", "authBackArrow");
      }
      let de = (() => {
        class o {
          constructor(t, i) {
            ((this.commonService = t),
              (this.router = i),
              (this.enableBack = !1),
              (this.currentUrl = this.router.url),
              i.events.subscribe((n) => {
                n instanceof u.m2 &&
                  ((this.previousUrl = this.currentUrl),
                  (this.currentUrl = n.url));
              }));
          }
          ngOnInit() {
            (this.commonService.setDbConfigDetails({ btnColor: "red" }),
              (this.enableBack =
                this.router.url.includes("forgotPassword") ||
                this.router.url.includes("signInWithLink") ||
                this.router.url.includes("verify")),
              this.router.events.subscribe((t) => {
                t instanceof u.m2 &&
                  (this.enableBack =
                    this.router.url.includes("forgotPassword") ||
                    this.router.url.includes("signInWithLink") ||
                    this.router.url.includes("verify"));
              }));
          }
          goBack() {
            1 == this.router.url.includes("forgotPassword") ||
            1 == this.router.url.includes("signInWithLink")
              ? this.router.navigate(["/login"])
              : 1 == this.router.url.includes("verify") &&
                this.router.navigate([this.previousUrl]);
          }
          static #e = (this.ɵfac = function (i) {
            return new (i || o)(e.Y36(_.v), e.Y36(u.F0));
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: o,
            selectors: [["app-auth"]],
            decls: 8,
            vars: 1,
            consts: [
              [1, "authContainer"],
              [1, "bannerContainer"],
              [1, "authCard"],
              [1, "backSpace"],
              ["class", "authBackArrow", 3, "svgIcon", "click", 4, "ngIf"],
              [1, "EazyIoTLogo"],
              ["src", "assets/images/EazyIotLogoColor.svg"],
              [1, "authBackArrow", 3, "svgIcon", "click"],
            ],
            template: function (i, n) {
              (1 & i &&
                (e.TgZ(0, "div", 0),
                e._UZ(1, "div", 1),
                e.TgZ(2, "div", 2)(3, "div", 3),
                e.YNc(4, ce, 1, 1, "mat-icon", 4),
                e.qZA(),
                e.TgZ(5, "div", 5),
                e._UZ(6, "img", 6),
                e.qZA(),
                e._UZ(7, "router-outlet"),
                e.qZA()()),
                2 & i && (e.xp6(4), e.Q6J("ngIf", 1 == n.enableBack)));
            },
            dependencies: [g.O5, w.Hw, u.lC],
            styles: [
              ".authContainer[_ngcontent-%COMP%]{height:100vh;display:flex;background:linear-gradient(144deg,#326ee9 10.57%,#30d5c8 83.95%)}.authContainer[_ngcontent-%COMP%]   .bannerContainer[_ngcontent-%COMP%]   .bannerImg[_ngcontent-%COMP%]{width:100%;aspect-ratio:16/9;height:99dvh}.authContainer[_ngcontent-%COMP%]   .authCard[_ngcontent-%COMP%]{background-color:#fff;position:relative;border-radius:16px 0 0 16px}.authContainer[_ngcontent-%COMP%]   .authCard[_ngcontent-%COMP%]   .authBackArrow[_ngcontent-%COMP%]{cursor:pointer;margin:1.5rem 0rem 1.5rem 1.5rem}.authContainer[_ngcontent-%COMP%]   .authCard[_ngcontent-%COMP%]   .backSpace[_ngcontent-%COMP%]{height:4.5rem}.authContainer[_ngcontent-%COMP%]   .authCard[_ngcontent-%COMP%]   .EazyIoTLogo[_ngcontent-%COMP%]{display:flex;justify-content:center;width:100%;margin-bottom:2.5rem}@media screen and (max-width: 600px){.authContainer[_ngcontent-%COMP%]   .bannerContainer[_ngcontent-%COMP%], .authContainer[_ngcontent-%COMP%]   .bannerContainer[_ngcontent-%COMP%]   .bannerImg[_ngcontent-%COMP%]{display:none;width:0%!important}.authContainer[_ngcontent-%COMP%]   .authCard[_ngcontent-%COMP%]{border-radius:0;width:100%!important}}@media screen and (min-width: 601px) and (max-width: 900px){.authContainer[_ngcontent-%COMP%]   .bannerContainer[_ngcontent-%COMP%]{width:40%}.authContainer[_ngcontent-%COMP%]   .authCard[_ngcontent-%COMP%]{width:60%}}@media screen and (min-width: 901px) and (max-width: 1240px){.authContainer[_ngcontent-%COMP%]   .bannerContainer[_ngcontent-%COMP%]{width:60%}.authContainer[_ngcontent-%COMP%]   .authCard[_ngcontent-%COMP%]{width:40%}}@media screen and (min-width: 1241px) and (max-width: 1440px){.authContainer[_ngcontent-%COMP%]   .bannerContainer[_ngcontent-%COMP%]{width:75%}.authContainer[_ngcontent-%COMP%]   .authCard[_ngcontent-%COMP%]{width:25%}}@media screen and (min-width: 1440px){.authContainer[_ngcontent-%COMP%]   .bannerContainer[_ngcontent-%COMP%]{width:75%}.authContainer[_ngcontent-%COMP%]   .authCard[_ngcontent-%COMP%]{width:25%}}",
            ],
          }));
        }
        return o;
      })();
      const me = function () {
          return { isEditable: !0 };
        },
        ge = function (o) {
          return { name: "Send link", edit: o };
        };
      let ue = (() => {
        class o {
          constructor(t, i, n, a) {
            ((this.backendService = t),
              (this.snackBar = i),
              (this.router = n),
              (this.commonService = a),
              (this.emailElement = {
                name: "E-mail",
                placeholder: "user@domain.com",
                fValue: "",
                edit: { isEditable: !0 },
                pattern: h.QI,
                error: "Invalid Email Format",
                status: "",
              }),
              (this.isEmailInvalid = !1),
              (this.isLoading = !1));
          }
          onEnter() {
            this.signInWithLink(this.emailElement, this.isEmailInvalid);
          }
          ngOnInit() {
            this.commonService.resetAuthDetail();
          }
          goBack() {
            this.router.navigate(["/login"]);
          }
          gotStatus(t) {
            this.isEmailInvalid = "INVALID" === t;
          }
          signInWithLink(t, i) {
            if ("VALID" == this.emailElement.status && !this.isLoading) {
              this.isLoading = !0;
              const n = { email: t.fValue, type: "linkLogin" };
              this.backendService.sendLink(n).subscribe(
                (a) => {
                  ((this.isLoading = !1),
                    console.log("!! response from sendLink", a),
                    this.commonService.setAuthDetail(n),
                    this.snackBar.openFromComponent(
                      m.B,
                      (0, p.Wq)(
                        a.data || [{ isSuccess: !0 }],
                        a.body.message,
                        "sendMail",
                      ),
                    ),
                    this.router.navigateByUrl("verifyMail"));
                },
                (a) => {
                  ((this.isLoading = !1),
                    console.log("!! error from sendLink", a),
                    this.snackBar.openFromComponent(
                      m.B,
                      (0, p.Wq)([], a.error.message, "sendMail"),
                    ));
                },
              );
            }
          }
          onValueChanged(t, i) {
            console.log("Email changed ", t.target.value);
          }
          static #e = (this.ɵfac = function (i) {
            return new (i || o)(
              e.Y36(C.v),
              e.Y36(v.ux),
              e.Y36(u.F0),
              e.Y36(_.v),
            );
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: o,
            selectors: [["app-sign-in-with-link"]],
            hostBindings: function (i, n) {
              1 & i &&
                e.NdJ(
                  "keydown.enter",
                  function (r) {
                    return n.onEnter(r);
                  },
                  !1,
                  e.Jf7,
                );
            },
            decls: 9,
            vars: 6,
            consts: [
              [1, "signInWithLinkContainer"],
              [1, "textContainer"],
              [1, "header"],
              [1, "description"],
              [1, "actionBox"],
              [3, "element", "fieldStatus", "change"],
              [3, "isLoading", "element", "click"],
            ],
            template: function (i, n) {
              (1 & i &&
                (e.TgZ(0, "div", 0)(1, "div", 1)(2, "p", 2),
                e._uU(3, "Sign in with mail"),
                e.qZA(),
                e.TgZ(4, "p", 3),
                e._uU(
                  5,
                  " We will send a link on your email to verify you. Please enter your email. ",
                ),
                e.qZA()(),
                e.TgZ(6, "div", 4)(7, "app-auth-textbox", 5),
                e.NdJ("fieldStatus", function (r) {
                  return n.gotStatus(r);
                })("change", function (r) {
                  return n.onValueChanged(r, n.emailElement);
                }),
                e.qZA(),
                e.TgZ(8, "app-auth-button", 6),
                e.NdJ("click", function () {
                  return n.signInWithLink(n.emailElement, n.isEmailInvalid);
                }),
                e.qZA()()()),
                2 & i &&
                  (e.xp6(7),
                  e.Q6J("element", n.emailElement),
                  e.xp6(1),
                  e.Q6J("isLoading", n.isLoading)(
                    "element",
                    e.VKq(4, ge, e.DdM(3, me)),
                  )));
            },
            dependencies: [O, P],
            styles: [
              ".signInWithLinkContainer[_ngcontent-%COMP%]{padding-inline:3rem;display:flex;flex-direction:column;gap:2rem}.signInWithLinkContainer[_ngcontent-%COMP%]   .textContainer[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1rem}.signInWithLinkContainer[_ngcontent-%COMP%]   .textContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]{font-weight:600;font-size:var(--H2);line-height:1.313rem;margin:0;color:#212529}.signInWithLinkContainer[_ngcontent-%COMP%]   .textContainer[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%]{font-weight:400;font-size:var(--H3);line-height:.975rem;margin:0;color:#6c757d}.signInWithLinkContainer[_ngcontent-%COMP%]   .actionBox[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1.25rem}.signInWithLinkContainer[_ngcontent-%COMP%]   .matError[_ngcontent-%COMP%]{position:relative;top:-40px;font-size:var(--H3)}.signInWithLinkContainer[_ngcontent-%COMP%]   .authBackArrow[_ngcontent-%COMP%]{cursor:pointer}",
            ],
          }));
        }
        return o;
      })();
      var he = d(268);
      const pe = function () {
          return { isEditable: !0 };
        },
        fe = function (o) {
          return { name: "Reset", edit: o };
        };
      let _e = (() => {
        class o {
          constructor(t, i, n, a) {
            ((this.backendService = t),
              (this.commonService = i),
              (this.snackBar = n),
              (this.router = a),
              (this.newPassword = {
                name: "New password",
                placeholder: "*****",
                fValue: "",
                edit: { isEditable: !0 },
                type: "password",
                error: "Password can\u2019t be empty",
              }),
              (this.confirmPassword = {
                name: "Confirm new password",
                placeholder: "*****",
                fValue: "",
                edit: { isEditable: !0 },
                type: "password",
                error: "Password can\u2019t be empty",
                passType: "change",
              }),
              (this.isPasswordValid = !0),
              (this.arePasswordsDifferent = !1),
              (this.isLoading = !1));
          }
          ngOnInit() {
            this.commonService.setUserVerified(!1);
          }
          onValueChanged(t, i, n) {
            i.fValue !== n.fValue
              ? (this.arePasswordsDifferent = !0)
              : i.fValue === n.fValue && (this.arePasswordsDifferent = !1);
          }
          onEnter() {
            this.resetPassword(this.newPassword, this.confirmPassword);
          }
          resetPassword(t, i) {
            if (
              !0 !== this.arePasswordsDifferent &&
              "" != t.fValue &&
              !this.isLoading
            ) {
              const n = this.commonService.getAuthDetail(),
                a = {
                  password: t.fValue,
                  confirmPassword: i.fValue,
                  token: this.commonService.getLoginToken(),
                  email: n.email,
                  type: n.type,
                };
              if (!this.validatePassword(i.fValue))
                return void this.snackBar.openFromComponent(m.B, {
                  duration: 5e3,
                  horizontalPosition: "start",
                  verticalPosition: "bottom",
                  data: {
                    isError: !0,
                    title: "Password doesn't satisfy these conditions",
                    message:
                      "\u2022 Minimum 6 and Maximum 24 Characters \n\n               \u2022 Contains 1 uppercase and 1 lowercase letter\n\n               \u2022 Contains 1 number \n\n               \u2022 Contains 1 special character",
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
                });
              ((this.isLoading = !0),
                this.backendService.resetPassword(a).subscribe(
                  (r) => {
                    ((this.isLoading = !1),
                      this.commonService.resetAuthDetail(),
                      this.snackBar.openFromComponent(
                        m.B,
                        (0, p.Wq)(
                          r.data || [{ isSuccess: !0 }],
                          r.body.message,
                          "changePassword",
                        ),
                      ),
                      this.router.navigateByUrl("/login"));
                  },
                  (r) => {
                    ((this.isLoading = !1),
                      r.status == he.y3 &&
                        "Bad Request" == r.statusText &&
                        this.commonService.setPassError(r),
                      this.snackBar.openFromComponent(
                        m.B,
                        (0, p.Wq)([], r.error.message, "changePassword"),
                      ));
                  },
                ));
            }
          }
          validatePassword(t) {
            return (
              t.length >= 6 &&
              t.length <= 24 &&
              /[A-Z]/.test(t) &&
              /[a-z]/.test(t) &&
              /[0-9]/.test(t) &&
              /[!@#$%^&*(),.?":{}|<>]/.test(t)
            );
          }
          static #e = (this.ɵfac = function (i) {
            return new (i || o)(
              e.Y36(C.v),
              e.Y36(_.v),
              e.Y36(v.ux),
              e.Y36(u.F0),
            );
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: o,
            selectors: [["app-change-password"]],
            hostBindings: function (i, n) {
              1 & i &&
                e.NdJ(
                  "keydown.enter",
                  function (r) {
                    return n.onEnter(r);
                  },
                  !1,
                  e.Jf7,
                );
            },
            decls: 8,
            vars: 8,
            consts: [
              [1, "changePasswordContainer"],
              [1, "actionBox"],
              [3, "element", "change"],
              [3, "element", "newPassword", "change"],
              [3, "isLoading", "element", "click"],
            ],
            template: function (i, n) {
              (1 & i &&
                (e.TgZ(0, "div", 0)(1, "h4"),
                e._uU(2, "Reset password"),
                e.qZA(),
                e.TgZ(3, "div", 1)(4, "app-auth-textbox", 2),
                e.NdJ("change", function (r) {
                  return n.onValueChanged(r, n.newPassword, n.confirmPassword);
                }),
                e.qZA(),
                e.TgZ(5, "app-auth-textbox", 3),
                e.NdJ("change", function (r) {
                  return n.onValueChanged(r, n.newPassword, n.confirmPassword);
                }),
                e.qZA(),
                e.TgZ(6, "app-auth-button", 4),
                e.NdJ("click", function () {
                  return n.resetPassword(n.newPassword, n.confirmPassword);
                }),
                e._uU(7, "Reset"),
                e.qZA()()()),
                2 & i &&
                  (e.xp6(4),
                  e.Q6J("element", n.newPassword),
                  e.xp6(1),
                  e.Q6J("element", n.confirmPassword)(
                    "newPassword",
                    n.newPassword.fValue,
                  ),
                  e.xp6(1),
                  e.Q6J("isLoading", n.isLoading)(
                    "element",
                    e.VKq(6, fe, e.DdM(5, pe)),
                  )));
            },
            dependencies: [O, P],
            styles: [
              ".changePasswordContainer[_ngcontent-%COMP%]{padding-inline:3rem}.changePasswordContainer[_ngcontent-%COMP%]   .actionBox[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1.25rem}.changePasswordContainer[_ngcontent-%COMP%]   .matError[_ngcontent-%COMP%]{position:relative;top:-41px;margin-bottom:-41px;font-size:var(--H3)}",
            ],
          }));
        }
        return o;
      })();
      function Ce(o, l) {
        1 & o &&
          (e.TgZ(0, "mat-error", 8), e._uU(1, "Invalid Email Format"), e.qZA());
      }
      const ve = function () {
          return { isEditable: !0 };
        },
        be = function (o) {
          return { name: "Send verification mail", edit: o };
        };
      let xe = (() => {
        class o {
          constructor(t, i, n, a) {
            ((this.backendService = t),
              (this.snackBar = i),
              (this.router = n),
              (this.commonService = a),
              (this.emailElement = {
                name: "E-mail",
                placeholder: "user@domain.com",
                fValue: "",
                edit: { isEditable: !0 },
                pattern: h.QI,
                error: "Invalid Email Format",
                status: "",
              }),
              (this.isEmailInvalid = !1),
              (this.isLoading = !1));
          }
          ngOnInit() {
            this.commonService.resetAuthDetail();
          }
          goBack() {
            this.router.navigate(["/login"]);
          }
          onEnter() {
            this.sendVerificationMail(this.emailElement, this.isEmailInvalid);
          }
          sendVerificationMail(t, i) {
            if ("VALID" == this.emailElement.status && !this.isLoading) {
              this.isLoading = !0;
              const n = { email: t.fValue, type: "forgot" };
              this.backendService.sendLink(n).subscribe(
                (a) => {
                  ((this.isLoading = !1),
                    this.commonService.setAuthDetail(n),
                    this.snackBar.openFromComponent(
                      m.B,
                      (0, p.Wq)(
                        a.data || [{ isSuccess: !0 }],
                        a.body.message,
                        "mail",
                      ),
                    ),
                    this.router.navigateByUrl("/verifyMail"));
                },
                (a) => {
                  ((this.isLoading = !1),
                    this.snackBar.openFromComponent(
                      m.B,
                      (0, p.Wq)([], a.error.message, "mail"),
                    ));
                },
              );
            }
          }
          onValueChanged(t, i) {}
          static #e = (this.ɵfac = function (i) {
            return new (i || o)(
              e.Y36(C.v),
              e.Y36(v.ux),
              e.Y36(u.F0),
              e.Y36(_.v),
            );
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: o,
            selectors: [["app-forgot-password"]],
            hostBindings: function (i, n) {
              1 & i &&
                e.NdJ(
                  "keydown.enter",
                  function (r) {
                    return n.onEnter(r);
                  },
                  !1,
                  e.Jf7,
                );
            },
            decls: 10,
            vars: 7,
            consts: [
              [1, "forgotPasswordContainer"],
              [1, "textContainer"],
              [1, "header"],
              [1, "description"],
              [1, "actionBox"],
              [3, "element", "change"],
              ["class", "matError", 4, "ngIf"],
              [3, "isLoading", "element", "click"],
              [1, "matError"],
            ],
            template: function (i, n) {
              (1 & i &&
                (e.TgZ(0, "div", 0)(1, "div", 1)(2, "p", 2),
                e._uU(3, "Forgot Password"),
                e.qZA(),
                e.TgZ(4, "p", 3),
                e._uU(
                  5,
                  " Enter the email address linked with your account. We will send you a verification mail. ",
                ),
                e.qZA()(),
                e.TgZ(6, "div", 4)(7, "app-auth-textbox", 5),
                e.NdJ("change", function (r) {
                  return n.onValueChanged(r, n.emailElement);
                }),
                e.qZA(),
                e.YNc(8, Ce, 2, 0, "mat-error", 6),
                e.TgZ(9, "app-auth-button", 7),
                e.NdJ("click", function () {
                  return n.sendVerificationMail(
                    n.emailElement,
                    n.isEmailInvalid,
                  );
                }),
                e.qZA()()()),
                2 & i &&
                  (e.xp6(7),
                  e.Q6J("element", n.emailElement),
                  e.xp6(1),
                  e.Q6J("ngIf", n.isEmailInvalid),
                  e.xp6(1),
                  e.Q6J("isLoading", n.isLoading)(
                    "element",
                    e.VKq(5, be, e.DdM(4, ve)),
                  )));
            },
            dependencies: [g.O5, M.TO, O, P],
            styles: [
              ".forgotPasswordContainer[_ngcontent-%COMP%]{padding-inline:3rem;display:flex;flex-direction:column;gap:2rem}.forgotPasswordContainer[_ngcontent-%COMP%]   .textContainer[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1rem}.forgotPasswordContainer[_ngcontent-%COMP%]   .textContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]{font-weight:600;font-size:var(--H2);line-height:1.313rem;margin:0;color:#212529}.forgotPasswordContainer[_ngcontent-%COMP%]   .textContainer[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%]{font-weight:400;font-size:var(--H3);line-height:.975rem;margin:0;color:#6c757d}.forgotPasswordContainer[_ngcontent-%COMP%]   .actionBox[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1.25rem}.forgotPasswordContainer[_ngcontent-%COMP%]   .matError[_ngcontent-%COMP%]{position:relative;top:-40px;font-size:var(--H3)}.forgotPasswordContainer[_ngcontent-%COMP%]   .authBackArrow[_ngcontent-%COMP%]{cursor:pointer}",
            ],
          }));
        }
        return o;
      })();
      function ye(o, l) {
        1 & o && e._UZ(0, "div", 6);
      }
      function Oe(o, l) {
        if (
          (1 & o &&
            (e.TgZ(0, "div", 1),
            e._UZ(1, "mat-icon", 7),
            e.TgZ(2, "div", 8),
            e._uU(3),
            e.qZA(),
            e.TgZ(4, "div", 9),
            e._uU(5),
            e.qZA()()),
          2 & o)
        ) {
          const t = e.oxw();
          (e.xp6(1),
            e.Q6J("svgIcon", "tick"),
            e.xp6(2),
            e.Oqu(t.invitationTitle),
            e.xp6(2),
            e.hij(
              " You will be navigated to Sign In Page in ",
              t.navigationTimeLeft,
              " seconds ",
            ));
        }
      }
      function Pe(o, l) {
        1 & o &&
          (e.TgZ(0, "div", 16),
          e._uU(1, " Link will expire after "),
          e.TgZ(2, "span", 17),
          e._uU(3, " 15 mins "),
          e.qZA()());
      }
      function Me(o, l) {
        1 & o && (e.TgZ(0, "div", 18), e._uU(1, "Link has expired"), e.qZA());
      }
      const we = function (o) {
        return { cursor: o };
      };
      function ke(o, l) {
        if (1 & o) {
          const t = e.EpF();
          (e.TgZ(0, "div", 10)(1, "div", 8),
            e._uU(2),
            e.qZA(),
            e.TgZ(3, "div", 9),
            e._uU(
              4,
              " We have sent a link in your mail. Open it so we can verify you. ",
            ),
            e.qZA(),
            e.YNc(5, Pe, 4, 0, "div", 11),
            e.YNc(6, Me, 2, 0, "div", 12),
            e.TgZ(7, "div", 13),
            e._uU(8, " Resend link in "),
            e.TgZ(9, "span", 14),
            e._uU(10),
            e.qZA()(),
            e.TgZ(11, "app-auth-button", 15),
            e.NdJ("click", function () {
              e.CHM(t);
              const n = e.oxw();
              return e.KtG(
                n.resendButton.edit && n.resendButton.edit.isEditable
                  ? n.resendMail()
                  : {},
              );
            }),
            e.qZA()());
        }
        if (2 & o) {
          const t = e.oxw();
          (e.xp6(2),
            e.Oqu(t.title),
            e.xp6(3),
            e.Q6J("ngIf", !t.linkExpired),
            e.xp6(1),
            e.Q6J("ngIf", t.linkExpired),
            e.xp6(1),
            e.Q6J("ngClass", 0 == t.resendTime ? "hide" : "show"),
            e.xp6(3),
            e.hij("00:", t.resendTimeInString, ""),
            e.xp6(1),
            e.Q6J("element", t.resendButton)(
              "ngStyle",
              e.VKq(
                7,
                we,
                t.resendButton.edit && t.resendButton.edit.isEditable
                  ? "pointer"
                  : "not-allowed",
              ),
            ));
        }
      }
      function Te(o, l) {
        if (1 & o) {
          const t = e.EpF();
          (e.TgZ(0, "div", 19),
            e._UZ(1, "mat-icon", 7),
            e.TgZ(2, "div", 20),
            e._uU(3, "Couldn\u2019t verify Email"),
            e.qZA(),
            e.TgZ(4, "div", 21),
            e._uU(
              5,
              " There was an error verifying your email on our end. Please try again or contact support for help. ",
            ),
            e.qZA(),
            e.TgZ(6, "div", 22),
            e.NdJ("click", function () {
              e.CHM(t);
              const n = e.oxw();
              return e.KtG(n.navigate("/login"));
            }),
            e._uU(7, "Go to login"),
            e.qZA()());
        }
        2 & o && (e.xp6(1), e.Q6J("svgIcon", "authCross"));
      }
      let H = (() => {
        class o {
          constructor(t, i, n, a, r) {
            ((this.activatedRoute = t),
              (this.commonService = i),
              (this.backendService = n),
              (this.snackBar = a),
              (this.router = r),
              (this.isVerifyMail = !1),
              (this.linkExpired = !1),
              (this.hasVerificationFailed = !1),
              (this.title = "Verifying email"),
              (this.invitationTitle = "Email was verified"),
              (this.resendTimeInString = "15"),
              (this.resendTime = 15),
              (this.isLoading = !1),
              (this.resendButton = {
                name: "Resend mail",
                edit: { isEditable: !1 },
              }),
              (this.navigationTimeLeft = 5));
          }
          beforeUnloadHander(t) {
            return (
              t.preventDefault(),
              (t.returnValue = "Are you sure you want to exit?")
            );
          }
          ngOnInit() {
            (history.pushState(null, ""),
              (this.isVerifyMail = !!this.router.url.includes("/verifyMail")),
              (this.activatedRouteSubscription =
                this.activatedRoute.queryParams.subscribe((t) => {
                  ((this.paramsForOnboarding = t),
                    (this.verifyType = t.type),
                    (this.verifyToken = t.token),
                    this.isVerifyMail
                      ? this.isVerifyMail && (this.isLoading = !1)
                      : (this.isLoading = !0),
                    null != this.verifyToken &&
                      null != this.verifyType &&
                      this.callVerifyToken(this.verifyToken, this.verifyType));
                })),
              this.startResendTimer(),
              this.startExpiryTimer(),
              document.addEventListener(
                "beforeunload",
                (t) => (t.preventDefault(), (t.returnValue = !1)),
              ));
          }
          ngOnDestroy() {
            this.activatedRouteSubscription?.unsubscribe();
          }
          startResendTimer() {
            ((this.resendTime = 15),
              (this.resendInterval = setInterval(() => {
                this.decreaseResendTime();
              }, h.Q0)));
          }
          startExpiryTimer() {
            (clearTimeout(this.LinkExpiryTimeout),
              (this.LinkExpiryTimeout = setTimeout(() => {
                ((this.linkExpired = !0), this.router.navigateByUrl("login"));
              }, h.jU)));
          }
          startNavigationTimer() {
            (clearInterval(this.navigationTimeout),
              (this.navigationTimeout = setInterval(() => {
                (this.navigationTimeLeft--,
                  this.navigationTimeLeft <= 0 &&
                    clearInterval(this.navigationTimeout));
              }, 1e3)));
          }
          decreaseResendTime() {
            (this.resendTime--,
              (this.resendTimeInString =
                this.resendTime > 9
                  ? "" + this.resendTime
                  : "0" + this.resendTime),
              0 === this.resendTime &&
                ((this.resendTime = 0),
                (this.resendButton.edit.isEditable = !0),
                null != this.resendInterval &&
                  clearInterval(this.resendInterval)));
          }
          callVerifyToken(t, i) {
            this.backendService.verifyLink({ token: t, type: i }).subscribe(
              (a) => {
                (console.log("RESULT", a),
                  this.commonService.setUserVerified(!0),
                  this.commonService.setLoginToken(
                    a.headers.get("Linklogin"),
                    i,
                  ));
                let r = "/main";
                if ("forgot" == i)
                  (this.commonService.setAuthDetail({
                    email: a.body.result.email,
                    type: "forgot",
                  }),
                    (r = "changePassword"),
                    this.router
                      .navigateByUrl("/loader", { skipLocationChange: !0 })
                      .then(() => {
                        this.router.navigateByUrl(r);
                      }));
                else if ("register" == i)
                  (this.commonService.setAuthDetail({
                    type: "register",
                    ...a.body.result,
                  }),
                    (r = "register"),
                    this.router
                      .navigateByUrl("/loader", { skipLocationChange: !0 })
                      .then(() => {
                        this.router.navigateByUrl(r);
                      }));
                else {
                  const s = a.body.result.orgs;
                  if ("invitation" == i)
                    if (0 == a.body.result.state) {
                      const c = localStorage.getItem("rememberMe"),
                        x =
                          localStorage.getItem("accessToken") ||
                          sessionStorage.getItem("accessToken");
                      c
                        ? "true" === c && x
                          ? (this.commonService.setOrgList(s),
                            this.router.navigateByUrl(
                              1 === s.length ? "main" : "chooseOrg",
                            ))
                          : "false" === c
                            ? ((this.isLoading = !1),
                              x
                                ? (this.commonService.setOrgList(s),
                                  this.router.navigateByUrl(
                                    1 === s.length ? "main" : "chooseOrg",
                                  ))
                                : this.router.url.includes("verify?")
                                  ? setTimeout(() => {
                                      this.router.navigateByUrl("login");
                                    }, 2e3)
                                  : (console.log(
                                      "Access token is not available",
                                    ),
                                    this.router.navigateByUrl("login")))
                            : (console.log("Access token is not available"),
                              this.router.navigateByUrl("login"))
                        : (console.log(
                            "RememberMe not found, redirecting to login page",
                          ),
                          (this.isLoading = !1),
                          this.startNavigationTimer(),
                          setTimeout(() => {
                            this.router.navigateByUrl("login");
                          }, 5e3));
                    } else
                      1 == a.body.result.state &&
                        (this.commonService.setVerifyData(
                          a,
                          this.paramsForOnboarding,
                        ),
                        this.router.navigateByUrl("onboarding"));
                  else
                    1 == s.length
                      ? this.getToken(
                          a.headers.get("linkLogin"),
                          "linkLogin",
                          s[0].orgs_id,
                          s[0].departments_id,
                        )
                      : (this.commonService.setLoginToken(
                          a.headers.get("linkLogin"),
                          "linkLogin",
                        ),
                        this.commonService.setOrgList(s),
                        this.router.navigateByUrl("chooseOrg"));
                }
              },
              (a) => {
                (console.log("Call Verify token error ", a),
                  (this.isLoading = !1),
                  this.commonService.setUserVerified(!1),
                  localStorage.clear(),
                  (this.hasVerificationFailed = !0),
                  "jwt expired" == a.error.message.message ||
                    this.router.navigate(["login"]));
              },
            );
          }
          resendMail() {
            const t = this.commonService.getAuthDetail();
            t.email &&
              "" != t.email &&
              t.type &&
              "" != t.type &&
              !this.isLoading &&
              this.backendService.sendLink(t).subscribe(
                (i) => {
                  ((this.isLoading = !1),
                    (this.isLoading = !1),
                    console.log("!! response from sendLink", i),
                    (this.resendButton.edit.isEditable = !1),
                    this.startResendTimer(),
                    this.startExpiryTimer(),
                    this.snackBar.openFromComponent(
                      m.B,
                      (0, p.Wq)(
                        i.data || [{ isSuccess: !0 }],
                        i.body.message,
                        "sendMail",
                      ),
                    ),
                    this.router.navigateByUrl("/verifyMail"));
                },
                (i) => {
                  ((this.isLoading = !1),
                    console.log("!! error from sendLink", i),
                    this.snackBar.openFromComponent(
                      m.B,
                      (0, p.Wq)([], i.error.message, "sendMail"),
                    ));
                },
              );
          }
          getToken(t, i, n, a) {
            this.backendService
              .getToken({ token: t, type: i, orgs_id: n })
              .subscribe(
                (s) => {
                  (this.commonService.setOrgList([]),
                    console.log("!! getTokenResult", s));
                  const c = s.headers.get("access-token"),
                    x = s.headers.get("refresh-token"),
                    y = s.headers.get("workflow-token");
                  let k = localStorage.getItem("rememberMe");
                  (null == k && (k = !0),
                    this.commonService.setRememberMe(!1),
                    this.commonService.setToken(c, x),
                    this.commonService.setWorkflowToken(y),
                    s.body.result &&
                      s.body.result.orgs?.length > 0 &&
                      this.commonService.setUserCredentials({
                        orgId: s.body.result.orgs[0].orgs_id,
                        userId: s.body.result._id,
                        roleId: s.body.result.orgs[0].roles_id,
                        emailId: s.body.result.email,
                        userName: s.body.result.name,
                        orgName: s.body.result.orgs[0].orgs_name,
                      }),
                    this.router
                      .navigateByUrl("/loader", { skipLocationChange: !0 })
                      .then(() => {
                        this.router.navigateByUrl("/main");
                      }));
                },
                (s) => {
                  this.snackBar.openFromComponent(
                    m.B,
                    (0, p.Wq)([], s.error.message, "chooseOrg"),
                  );
                },
              );
          }
          navigate(t) {
            this.router.navigate([t]);
          }
          static #e = (this.ɵfac = function (i) {
            return new (i || o)(
              e.Y36(u.gz),
              e.Y36(_.v),
              e.Y36(C.v),
              e.Y36(v.ux),
              e.Y36(u.F0),
            );
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: o,
            selectors: [["app-verify"]],
            hostBindings: function (i, n) {
              1 & i &&
                e.NdJ(
                  "beforeunload",
                  function (r) {
                    return n.beforeUnloadHander(r);
                  },
                  !1,
                  e.Jf7,
                );
            },
            decls: 6,
            vars: 4,
            consts: [
              [1, "verifyContainer"],
              [1, "verifyingInvitation"],
              ["class", "navbarLoader", 4, "ngIf"],
              ["class", "verifyingInvitation", 4, "ngIf"],
              ["class", "verifying", 4, "ngIf"],
              ["class", "verifcationFailed", 4, "ngIf"],
              [1, "navbarLoader"],
              [2, "width", "3rem", "height", "3rem", 3, "svgIcon"],
              [1, "header"],
              [1, "subtitle"],
              [1, "verifying"],
              ["class", "expiry", 4, "ngIf"],
              ["class", "expired", 4, "ngIf"],
              [1, "resend", 3, "ngClass"],
              [1, "resendTime"],
              [3, "element", "ngStyle", "click"],
              [1, "expiry"],
              [1, "expiryTime"],
              [1, "expired"],
              [1, "verifcationFailed"],
              [1, "couldntVerify"],
              [1, "errorMessage"],
              [1, "goBack", 3, "click"],
            ],
            template: function (i, n) {
              (1 & i &&
                (e.TgZ(0, "div", 0)(1, "div", 1),
                e.YNc(2, ye, 1, 0, "div", 2),
                e.qZA(),
                e.YNc(3, Oe, 6, 3, "div", 3),
                e.YNc(4, ke, 12, 9, "div", 4),
                e.YNc(5, Te, 8, 1, "div", 5),
                e.qZA()),
                2 & i &&
                  (e.xp6(2),
                  e.Q6J("ngIf", n.isLoading && !n.isVerifyMail),
                  e.xp6(1),
                  e.Q6J(
                    "ngIf",
                    !n.hasVerificationFailed &&
                      !n.isLoading &&
                      "invitation" == n.verifyType,
                  ),
                  e.xp6(1),
                  e.Q6J("ngIf", !n.hasVerificationFailed && n.isVerifyMail),
                  e.xp6(1),
                  e.Q6J("ngIf", n.hasVerificationFailed)));
            },
            dependencies: [g.mk, g.O5, g.PC, w.Hw, P],
            styles: [
              '.hide[_ngcontent-%COMP%]{opacity:0}.show[_ngcontent-%COMP%]{opacity:1}.expired[_ngcontent-%COMP%]{color:red}.verifyContainer[_ngcontent-%COMP%]   .verifying[_ngcontent-%COMP%]{padding-inline:10%}.verifyContainer[_ngcontent-%COMP%]   .verifying[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H2);font-weight:600;line-height:21px;text-align:left;color:#212529;margin-bottom:.75rem}.verifyContainer[_ngcontent-%COMP%]   .verifying[_ngcontent-%COMP%]   .subtitle[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H3);font-weight:400;line-height:130%;text-align:left;color:#6c757d;margin-bottom:1.5rem}.verifyContainer[_ngcontent-%COMP%]   .verifying[_ngcontent-%COMP%]   .expiry[_ngcontent-%COMP%]{margin-bottom:1.5rem;font-family:Poppins;font-size:var(--H3);font-weight:400;line-height:130%;text-align:left;color:#6c757d}.verifyContainer[_ngcontent-%COMP%]   .verifying[_ngcontent-%COMP%]   .expiry[_ngcontent-%COMP%]   .expiryTime[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H3);font-weight:500;line-height:130%;text-align:left}.verifyContainer[_ngcontent-%COMP%]   .verifying[_ngcontent-%COMP%]   .resend[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H3);font-weight:500;line-height:130%;text-align:left;color:#6c757d;margin-bottom:2rem}.verifyContainer[_ngcontent-%COMP%]   .verifying[_ngcontent-%COMP%]   .resend[_ngcontent-%COMP%]   .resendTime[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H3);font-weight:500;line-height:130%;text-align:left}.verifyContainer[_ngcontent-%COMP%]   .verifcationFailed[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center;flex-direction:column;padding-inline:2%;position:absolute;top:0;bottom:0}.verifyContainer[_ngcontent-%COMP%]   .verifcationFailed[_ngcontent-%COMP%]   .couldntVerify[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H2);font-weight:600;line-height:21px;text-align:center;color:#212529;margin-bottom:1rem;margin-top:1.5rem}.verifyContainer[_ngcontent-%COMP%]   .verifcationFailed[_ngcontent-%COMP%]   .errorMessage[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H3);font-weight:400;line-height:130%;text-align:center;color:#6c757d;margin-bottom:.5rem}.verifyContainer[_ngcontent-%COMP%]   .verifcationFailed[_ngcontent-%COMP%]   .goBack[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H3);font-weight:500;line-height:130%;text-align:left;color:#326ee9;cursor:pointer}.verifyContainer[_ngcontent-%COMP%]   .verifyingInvitation[_ngcontent-%COMP%]{justify-content:center;display:flex;flex-direction:column;align-items:center;padding-inline:2%;position:absolute;left:50%;transform:translate(-50%,-50%);top:50%}.verifyContainer[_ngcontent-%COMP%]   .verifyingInvitation[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H2);font-weight:600;line-height:21px;text-align:left;color:#212529;margin-bottom:.5rem;margin-top:1.5rem}.verifyContainer[_ngcontent-%COMP%]   .verifyingInvitation[_ngcontent-%COMP%]   .subtitle[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H3);font-weight:400;line-height:130%;text-align:left;color:#6c757d;margin-bottom:1.5rem;white-space:nowrap}.verifcationFailed[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center;flex-direction:column;padding-inline:2%;position:absolute;top:0;bottom:0}.verifcationFailed[_ngcontent-%COMP%]   .couldntVerify[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H2);font-weight:600;line-height:21px;text-align:center;color:#212529;margin-bottom:1rem;margin-top:1.5rem}.verifcationFailed[_ngcontent-%COMP%]   .errorMessage[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H3);font-weight:400;line-height:130%;text-align:center;color:#6c757d;margin-bottom:.5rem;padding-inline:2rem}.verifcationFailed[_ngcontent-%COMP%]   .goBack[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H3);font-weight:500;line-height:130%;text-align:left;color:#326ee9}.navbarLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:45%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:absolute;animation:_ngcontent-%COMP%_l24 1s infinite linear}.navbarLoader[_ngcontent-%COMP%]:before, .navbarLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.navbarLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}',
            ],
          }));
        }
        return o;
      })();
      const Ie = function (o) {
        return { "background-color": o };
      };
      function Ee(o, l) {
        if (1 & o) {
          const t = e.EpF();
          (e.TgZ(0, "div", 2),
            e.NdJ("click", function () {
              const a = e.CHM(t).$implicit,
                r = e.oxw();
              return e.KtG(r.clickCard(a));
            }),
            e.TgZ(1, "div", 3),
            e._UZ(2, "mat-icon", 4),
            e.qZA(),
            e.TgZ(3, "div", 5),
            e._uU(4),
            e.qZA()());
        }
        if (2 & o) {
          const t = l.$implicit;
          (e.xp6(1),
            e.Q6J("ngStyle", e.VKq(3, Ie, t.bgColor)),
            e.xp6(1),
            e.Q6J("svgIcon", t.icon),
            e.xp6(2),
            e.hij(" ", t.title, " "));
        }
      }
      let Le = (() => {
        class o {
          constructor() {
            ((this.elementList = []),
              (this.emitClick = new e.vpe()),
              (this.iconBackgroundColorList = [
                "#FDE5E5",
                "#EAE5FD",
                "#E5FCFD",
                "#F3FDE5",
              ]));
          }
          ngOnInit() {
            this.elementList.forEach((t) => {
              const i = Math.floor(4 * Math.random());
              t.bgColor = this.iconBackgroundColorList[i] || "red";
            });
          }
          clickCard(t) {
            this.emitClick.emit(t);
          }
          static #e = (this.ɵfac = function (i) {
            return new (i || o)();
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: o,
            selectors: [["app-auth-cards"]],
            inputs: { elementList: "elementList" },
            outputs: { emitClick: "emitClick" },
            decls: 2,
            vars: 1,
            consts: [
              [1, "authCardsContainer"],
              ["class", "authCards", 3, "click", 4, "ngFor", "ngForOf"],
              [1, "authCards", 3, "click"],
              [1, "icon", 3, "ngStyle"],
              [3, "svgIcon"],
              [1, "title"],
            ],
            template: function (i, n) {
              (1 & i &&
                (e.TgZ(0, "div", 0), e.YNc(1, Ee, 5, 5, "div", 1), e.qZA()),
                2 & i && (e.xp6(1), e.Q6J("ngForOf", n.elementList)));
            },
            dependencies: [g.sg, g.PC, w.Hw],
            styles: [
              ".authCardsContainer[_ngcontent-%COMP%]{display:flex;gap:1.5rem;flex-wrap:wrap}.authCardsContainer[_ngcontent-%COMP%]   .authCards[_ngcontent-%COMP%]{box-shadow:0 0 4px #00000029;width:21.3125rem;height:5rem;border-radius:4px;display:flex;cursor:pointer}.authCardsContainer[_ngcontent-%COMP%]   .authCards[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]{width:5rem;height:5rem;display:flex;justify-content:center;align-items:center}.authCardsContainer[_ngcontent-%COMP%]   .authCards[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center;width:100%;background-color:var(--org-card-background)}",
            ],
          }));
        }
        return o;
      })();
      function Ae(o, l) {
        if (1 & o) {
          const t = e.EpF();
          (e.TgZ(0, "app-auth-cards", 8),
            e.NdJ("emitClick", function (n) {
              e.CHM(t);
              const a = e.oxw();
              return e.KtG(a.chooseOrg(n));
            }),
            e.qZA());
        }
        if (2 & o) {
          const t = e.oxw();
          e.Q6J("elementList", t.filteredOrgList);
        }
      }
      function Se(o, l) {
        1 & o && (e.TgZ(0, "div"), e._uU(1, "No orgs found"), e.qZA());
      }
      function Ze(o, l) {
        1 & o && (e.TgZ(0, "div", 9), e._UZ(1, "div", 10), e.qZA());
      }
      let Be = (() => {
        class o {
          constructor(t, i, n, a) {
            ((this.commonService = t),
              (this.backendService = i),
              (this.snackBar = n),
              (this.router = a),
              (this.isChangeOrgModal = !1),
              (this.orgSelected = new e.vpe()),
              (this.orgList = [
                { title: "Org 1", icon: "delete" },
                { title: "Org 2", icon: "magicAdd" },
                { title: "Org 1", icon: "delete" },
                { title: "Org 2", icon: "magicAdd" },
                { title: "Org 1", icon: "delete" },
                { title: "Org 2", icon: "magicAdd" },
                { title: "Org 1", icon: "delete" },
                { title: "Org 2", icon: "magicAdd" },
                { title: "Org 1", icon: "delete" },
                { title: "Org 2", icon: "magicAdd" },
                { title: "Org 1", icon: "delete" },
                { title: "Org 2", icon: "magicAdd" },
                { title: "Org 1", icon: "delete" },
                { title: "Org 2", icon: "magicAdd" },
                { title: "Org 1", icon: "delete" },
                { title: "Org 2", icon: "magicAdd" },
                { title: "Org 1", icon: "delete" },
                { title: "Org 2", icon: "magicAdd" },
                { title: "Org 1", icon: "delete" },
                { title: "Org 2", icon: "magicAdd" },
                { title: "Org 1", icon: "delete" },
                { title: "Org 2", icon: "magicAdd" },
                { title: "Org 1", icon: "delete" },
                { title: "Org 2", icon: "magicAdd" },
                { title: "Org 1", icon: "delete" },
                { title: "Org 2", icon: "magicAdd" },
              ]),
              (this.filteredOrgList = []),
              (this.searchOrgElement = {
                placeholder: "Search",
                fValue: "",
                edit: { isEditable: !0 },
                prefixIcon: "search",
              }),
              (this.isLoading = !1));
          }
          searchOrg() {
            const t = this.orgList.filter((i) =>
              i.title
                .toLowerCase()
                .includes(this.searchOrgElement.fValue.toLowerCase()),
            );
            this.filteredOrgList = t;
          }
          ngOnInit() {
            let t = this.commonService.getOrgList();
            if (this.isChangeOrgModal) {
              const i = this.commonService.getUserCredentials();
              this.backendService
                .readv4({
                  roles_id: i.roleId,
                  users_id: i.userId,
                  orgs_id: i.orgId,
                  collection: "users",
                  fields: { nameOfOrgs: 1, query: `_id eq '${i.userId}'` },
                })
                .subscribe((a) => {
                  (console.log(
                    "orgs list read result",
                    a.result.data.nameOfOrgs,
                  ),
                    a.result.data.nameOfOrgs &&
                      ((t = a.result.data.nameOfOrgs.map((r) => ({
                        title: name,
                        orgs_id: r._id,
                        orgs_name: r.name,
                      }))),
                      t?.forEach((r) => {
                        -1 ==
                          this.orgList.findIndex(
                            (c) => c.orgs_id == r.orgs_id,
                          ) &&
                          this.orgList.push({
                            title: r.orgs_name,
                            orgs_id: r.orgs_id,
                            departments_id: r.departments_id,
                            icon: "magicAdd",
                          });
                      })));
                });
            }
            ((this.orgList = []),
              t?.forEach((i) => {
                -1 == this.orgList.findIndex((a) => a.orgs_id == i.orgs_id) &&
                  this.orgList.push({
                    title: i.orgs_name,
                    orgs_id: i.orgs_id,
                    departments_id: i.departments_id,
                    icon: "magicAdd",
                  });
              }),
              console.log("$chooseOrg Init", t, this.orgList),
              (this.filteredOrgList = this.orgList || []));
          }
          chooseOrg(t) {
            this.orgSelected.emit(t);
            const i = this.isChangeOrgModal
                ? this.getTokenForModal()
                : this.commonService.getLoginToken(),
              n = this.isChangeOrgModal
                ? "refreshToken"
                : this.commonService.getLoginTokenType();
            this.getToken(i, n, t.orgs_id);
          }
          getTokenForModal() {
            const t = this.commonService.getRememberMe(),
              i = sessionStorage.getItem("refreshToken"),
              n = localStorage.getItem("refreshToken");
            return (
              console.log("rememberMe flag for choose Org:", t),
              console.log("localStorage accessToken:", n),
              console.log("sessionStorage accessToken:", i),
              t ? (n ?? "") : i || ""
            );
          }
          getToken(t, i, n) {
            const a = { token: t, type: i, orgs_id: n };
            ((this.isLoading = !0),
              this.backendService.getToken(a).subscribe(
                (r) => {
                  ((this.isLoading = !1),
                    this.commonService.setOrgList([]),
                    console.log("Token getTokenResult is here ", r.headers));
                  const s = r.headers.get("access-token"),
                    c = r.headers.get("refresh-token"),
                    x = r.headers.get("workflow-token");
                  if (
                    (console.log("Workflow token here ", x),
                    this.commonService.setToken(s, c),
                    this.commonService.setWorkflowToken(x),
                    r.body.result && r.body.result.orgs?.length > 0)
                  ) {
                    const y = r.body.result.orgs[0].orgs_id,
                      k = r.body.result._id,
                      T = r.body.result.orgs[0].roles_id,
                      I = r.body.result.email,
                      E = r.body.result.orgs[0].orgs_name,
                      L = r.body.result.name,
                      S = r.body.result.hasWorkflowAccess,
                      Z = r.body.result.magicmode,
                      B =
                        void 0 !== r.body.result.roleDoc.rolelevel
                          ? r.body.result.roleDoc.rolelevel
                          : 10;
                    (this.commonService.setDeveloperAccess(
                      r.body.result.developermode,
                    ),
                      this.commonService.setWorkflowAccess(S),
                      this.commonService.setMagicModeAccess(Z),
                      this.commonService.setRoleLevel(B),
                      this.commonService.setUserCredentials({
                        orgId: y,
                        userId: k,
                        roleId: T,
                        emailId: I,
                        orgName: E,
                        userName: L,
                      }));
                  }
                  this.router
                    .navigateByUrl("/loader", { skipLocationChange: !0 })
                    .then(() => {
                      this.router.navigateByUrl("/main");
                    });
                },
                (r) => {
                  ((this.isLoading = !1),
                    this.snackBar.openFromComponent(
                      m.B,
                      (0, p.Wq)([], r.error.message, "chooseOrg"),
                    ));
                },
              ));
          }
          static #e = (this.ɵfac = function (i) {
            return new (i || o)(
              e.Y36(_.v),
              e.Y36(C.v),
              e.Y36(v.ux),
              e.Y36(u.F0),
            );
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: o,
            selectors: [["app-choose-org"]],
            inputs: { isChangeOrgModal: "isChangeOrgModal" },
            outputs: { orgSelected: "orgSelected" },
            decls: 9,
            vars: 4,
            consts: [
              [1, "chooseOrgContainer"],
              [1, "title"],
              [1, "searchField"],
              [2, "width", "200px", "display", "block", 3, "element", "input"],
              [1, "orgCards"],
              [3, "elementList", "emitClick", 4, "ngIf"],
              [4, "ngIf"],
              ["class", "chooseOrgLoaderContainer", 4, "ngIf"],
              [3, "elementList", "emitClick"],
              [1, "chooseOrgLoaderContainer"],
              [1, "chooseOrgOverlayLoader"],
            ],
            template: function (i, n) {
              (1 & i &&
                (e.TgZ(0, "div", 0)(1, "div", 1),
                e._uU(2, "Choose your organization"),
                e.qZA(),
                e.TgZ(3, "div", 2)(4, "app-auth-textbox", 3),
                e.NdJ("input", function () {
                  return n.searchOrg();
                }),
                e.qZA()(),
                e.TgZ(5, "div", 4),
                e.YNc(6, Ae, 1, 1, "app-auth-cards", 5),
                e.qZA(),
                e.YNc(7, Se, 2, 0, "div", 6),
                e.qZA(),
                e.YNc(8, Ze, 2, 0, "div", 7)),
                2 & i &&
                  (e.xp6(4),
                  e.Q6J("element", n.searchOrgElement),
                  e.xp6(2),
                  e.Q6J("ngIf", n.filteredOrgList.length > 0),
                  e.xp6(1),
                  e.Q6J("ngIf", 0 == n.filteredOrgList.length),
                  e.xp6(1),
                  e.Q6J("ngIf", n.isLoading)));
            },
            dependencies: [g.O5, O, Le],
            styles: [
              '.chooseOrgContainer[_ngcontent-%COMP%]{display:flex;align-items:center;padding:1%;padding-top:4rem;flex-direction:column}.chooseOrgContainer[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]{font-family:Poppins;font-size:24px;font-weight:600;line-height:36px;text-align:left;margin-bottom:3.5rem}.chooseOrgContainer[_ngcontent-%COMP%]   .searchField[_ngcontent-%COMP%], .chooseOrgContainer[_ngcontent-%COMP%]   .orgCards[_ngcontent-%COMP%]{width:100%}.chooseOrgLoaderContainer[_ngcontent-%COMP%]{position:fixed;height:100vh;top:0;width:100vw;background-color:#0000001a}.chooseOrgOverlayLoader[_ngcontent-%COMP%]{width:50px;aspect-ratio:1;top:40%;left:49%;border-radius:50%;border:8px solid rgba(0,0,0,0);border-right-color:#326ee9;position:absolute;animation:_ngcontent-%COMP%_l24 1s infinite linear;z-index:1000000000}.chooseOrgOverlayLoader[_ngcontent-%COMP%]:before, .chooseOrgOverlayLoader[_ngcontent-%COMP%]:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:inherit;animation:inherit;animation-duration:2s}.chooseOrgOverlayLoader[_ngcontent-%COMP%]:after{animation-duration:4s}@keyframes _ngcontent-%COMP%_l24{to{transform:rotate(1turn)}}',
            ],
          }));
        }
        return o;
      })();
      var b = d(7194);
      function Ve(o, l) {
        1 & o &&
          (e.TgZ(0, "mat-error", 5), e._uU(1, "Invalid Email Format"), e.qZA());
      }
      function Fe(o, l) {
        1 & o &&
          (e.TgZ(0, "mat-error", 5), e._uU(1, "Invalid Email Format"), e.qZA());
      }
      function Je(o, l) {
        1 & o &&
          (e.TgZ(0, "mat-error", 5), e._uU(1, "Invalid Email Format"), e.qZA());
      }
      function Ne(o, l) {
        1 & o &&
          (e.TgZ(0, "mat-error", 5), e._uU(1, "Invalid Email Format"), e.qZA());
      }
      function Ue(o, l) {
        1 & o &&
          (e.TgZ(0, "mat-error", 5), e._uU(1, "Invalid Email Format"), e.qZA());
      }
      const qe = function () {
          return { isEditable: !0 };
        },
        De = function (o) {
          return { name: "Submit", edit: o };
        };
      let He = (() => {
        class o {
          constructor(t, i, n, a, r) {
            ((this.backendService = t),
              (this.activatedRoute = i),
              (this.snackBar = n),
              (this.router = a),
              (this.commonService = r),
              (this.verifyData = {}),
              (this.formData = []),
              (this.emailElement = {
                name: "E-mail",
                placeholder: "Enter E-mail",
                fValue: "",
                edit: { isEditable: !1 },
                disabled: !0,
                pattern: h.QI,
                error: "Invalid Email Format",
                status: "",
              }),
              (this.unameElement = {
                name: "Name",
                placeholder: "Enter Full Name",
                fValue: "",
                edit: { isEditable: !0 },
                pattern: h.Ge,
                error: "Invalid User Name",
                status: "",
              }),
              (this.cnameElement = {
                name: "Organisation Name ",
                placeholder: "Enter Organisation Name",
                fValue: "",
                edit: { isEditable: !1 },
                pattern: h.bK,
                error: "Invalid Email Format",
                status: "",
              }),
              (this.pnumElement = {
                name: "Mobile Number",
                placeholder: "Enter Mobile Number",
                fValue: "",
                edit: { isEditable: !0 },
                pattern: h.VN,
                error: "Invalid Mobile Number ",
                status: "",
              }),
              (this.createPassElement = {
                name: "Password",
                placeholder: "Min 6 chars, incl. A-Z, a-z, 0-9, special char",
                fValue: "",
                edit: { isEditable: !0 },
                type: "password",
                error: "Invalid Password",
                status: "",
                autoComplete: !1,
              }),
              (this.isEmailInvalid = !1),
              (this.isLoading = !1));
          }
          ngOnInit() {
            (this.commonService.setUserVerified(!1),
              (this.verifyData = this.commonService.getVerifyData()),
              this.verifyData &&
                this.verifyData[0].body &&
                this.verifyData[0].body.result &&
                ((this.emailElement.fValue =
                  this.verifyData[0].body.result.email),
                (this.cnameElement.fValue =
                  this.verifyData[0].body.result.orgs[0].orgs_name)));
          }
          onEnter() {
            this.continueApi(this.emailElement, this.isEmailInvalid);
          }
          goBack() {
            this.router.navigate(["/login"]);
          }
          continueApi(t, i) {
            let a,
              n = "",
              r = "";
            this.formData.forEach((c) => {
              "User Name" === c.name
                ? (n = c.value)
                : "Phone Number" === c.name
                  ? (a = c.value)
                  : "Password" === c.name && (r = c.value);
            });
            let s = {
              name: n,
              countryCode: "+91",
              mobNum: a,
              email: this.verifyData[0].body.result.email,
              type: "invitation",
              password: r,
              orgs_id: this.verifyData[0].body.result.orgs[0].orgs_id,
            };
            if (
              "VALID" == this.unameElement.status &&
              "VALID" == this.pnumElement.status
            ) {
              if (!this.validatePassword(r))
                return (
                  console.log("invalid password"),
                  void this.snackBar.openFromComponent(m.B, {
                    duration: 5e3,
                    horizontalPosition: "start",
                    verticalPosition: "bottom",
                    data: {
                      isError: !0,
                      title: "Password doesn't satisfy these conditions",
                      message:
                        "\u2022 Minimum 6 and Maximum 24 Characters \n\n             \u2022 Contains 1 uppercase and 1 lowercase letter\n\n             \u2022 Contains 1 number \n\n             \u2022 Contains 1 special character",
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
                  })
                );
              this.backendService
                .register(s, this.verifyData[1])
                .subscribe((c) => {
                  (console.log("Result for register:", c),
                    this.commonService.resetAuthDetail(),
                    this.router.navigateByUrl("/login"));
                });
            }
          }
          onValueChanged(t, i) {
            const n = t.target.value;
            i.fValue = n;
            const a = this.formData.find((r) => r.name === i.name);
            a ? (a.value = n) : this.formData.push({ name: i.name, value: n });
          }
          validatePassword(t) {
            return (
              t.length >= 6 &&
              t.length <= 24 &&
              /[A-Z]/.test(t) &&
              /[a-z]/.test(t) &&
              /[0-9]/.test(t) &&
              /[!@#$%^&*(),.?":{}|<>]/.test(t)
            );
          }
          static #e = (this.ɵfac = function (i) {
            return new (i || o)(
              e.Y36(C.v),
              e.Y36(u.gz),
              e.Y36(v.ux),
              e.Y36(u.F0),
              e.Y36(_.v),
            );
          });
          static #t = (this.ɵcmp = e.Xpm({
            type: o,
            selectors: [["app-onboarding"]],
            hostBindings: function (i, n) {
              1 & i &&
                e.NdJ(
                  "keydown.enter",
                  function (r) {
                    return n.onEnter(r);
                  },
                  !1,
                  e.Jf7,
                );
            },
            decls: 13,
            vars: 15,
            consts: [
              [1, "forgotPasswordContainer"],
              [1, "actionBox"],
              [3, "element", "change"],
              ["class", "matError", 4, "ngIf"],
              [3, "isLoading", "element", "click"],
              [1, "matError"],
            ],
            template: function (i, n) {
              (1 & i &&
                (e.TgZ(0, "div", 0)(1, "div", 1)(2, "app-auth-textbox", 2),
                e.NdJ("change", function (r) {
                  return n.onValueChanged(r, n.emailElement);
                }),
                e.qZA(),
                e.YNc(3, Ve, 2, 0, "mat-error", 3),
                e.TgZ(4, "app-auth-textbox", 2),
                e.NdJ("change", function (r) {
                  return n.onValueChanged(r, n.unameElement);
                }),
                e.qZA(),
                e.YNc(5, Fe, 2, 0, "mat-error", 3),
                e.TgZ(6, "app-auth-textbox", 2),
                e.NdJ("change", function (r) {
                  return n.onValueChanged(r, n.cnameElement);
                }),
                e.qZA(),
                e.YNc(7, Je, 2, 0, "mat-error", 3),
                e.TgZ(8, "app-auth-textbox", 2),
                e.NdJ("change", function (r) {
                  return n.onValueChanged(r, n.pnumElement);
                }),
                e.qZA(),
                e.YNc(9, Ne, 2, 0, "mat-error", 3),
                e.TgZ(10, "app-auth-textbox", 2),
                e.NdJ("change", function (r) {
                  return n.onValueChanged(r, n.createPassElement);
                }),
                e.qZA(),
                e.YNc(11, Ue, 2, 0, "mat-error", 3),
                e.TgZ(12, "app-auth-button", 4),
                e.NdJ("click", function () {
                  return n.continueApi(n.emailElement, n.isEmailInvalid);
                }),
                e.qZA()()()),
                2 & i &&
                  (e.xp6(2),
                  e.Q6J("element", n.emailElement),
                  e.xp6(1),
                  e.Q6J("ngIf", n.isEmailInvalid),
                  e.xp6(1),
                  e.Q6J("element", n.unameElement),
                  e.xp6(1),
                  e.Q6J("ngIf", n.isEmailInvalid),
                  e.xp6(1),
                  e.Q6J("element", n.cnameElement),
                  e.xp6(1),
                  e.Q6J("ngIf", n.isEmailInvalid),
                  e.xp6(1),
                  e.Q6J("element", n.pnumElement),
                  e.xp6(1),
                  e.Q6J("ngIf", n.isEmailInvalid),
                  e.xp6(1),
                  e.Q6J("element", n.createPassElement),
                  e.xp6(1),
                  e.Q6J("ngIf", n.isEmailInvalid),
                  e.xp6(1),
                  e.Q6J("isLoading", n.isLoading)(
                    "element",
                    e.VKq(13, De, e.DdM(12, qe)),
                  )));
            },
            dependencies: [g.O5, M.TO, O, P],
            styles: [
              ".forgotPasswordContainer[_ngcontent-%COMP%]{padding-inline:3rem;display:flex;flex-direction:column;gap:2rem}.forgotPasswordContainer[_ngcontent-%COMP%]   .textContainer[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1rem}.forgotPasswordContainer[_ngcontent-%COMP%]   .textContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]{font-weight:600;font-size:var(--H2);line-height:1.313rem;margin:0;color:#212529}.forgotPasswordContainer[_ngcontent-%COMP%]   .textContainer[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%]{font-weight:400;font-size:var(--H3);line-height:.975rem;margin:0;color:#6c757d}.forgotPasswordContainer[_ngcontent-%COMP%]   .actionBox[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1.25rem}.forgotPasswordContainer[_ngcontent-%COMP%]   .matError[_ngcontent-%COMP%]{position:relative;top:-40px;font-size:var(--H3)}.forgotPasswordContainer[_ngcontent-%COMP%]   .authBackArrow[_ngcontent-%COMP%]{cursor:pointer}",
            ],
          }));
        }
        return o;
      })();
      const Qe = function () {
          return { isEditable: !0 };
        },
        Ye = function (o) {
          return { name: "Continue", edit: o };
        };
      function We(o, l) {
        if (1 & o) {
          const t = e.EpF();
          (e.TgZ(0, "app-auth-textbox", 5),
            e.NdJ("fieldStatus", function (n) {
              const r = e.CHM(t).$implicit,
                s = e.oxw(2);
              return e.KtG(s.setInvalid(n, r));
            }),
            e.qZA());
        }
        2 & o && e.Q6J("element", l.$implicit);
      }
      function Ke(o, l) {
        if (
          (1 & o &&
            (e.ynx(0), e.YNc(1, We, 1, 1, "app-auth-textbox", 4), e.BQk()),
          2 & o)
        ) {
          const t = e.oxw();
          (e.xp6(1), e.Q6J("ngForOf", t.registerElements));
        }
      }
      function je(o, l) {
        (1 & o && e._UZ(0, "mat-icon", 6),
          2 & o && e.Q6J("svgIcon", "eazyCube"));
      }
      const Ge = function () {
          return { isEditable: !0 };
        },
        $e = function (o) {
          return { name: "Continue", edit: o };
        };
      function Xe(o, l) {
        if (1 & o) {
          const t = e.EpF();
          (e.TgZ(0, "app-auth-button", 7),
            e.NdJ("click", function () {
              e.CHM(t);
              const n = e.oxw();
              return e.KtG(n.registerUser());
            }),
            e.qZA());
        }
        if (2 & o) {
          const t = e.oxw();
          e.Q6J("isLoading", t.isLoading)(
            "element",
            e.VKq(3, $e, e.DdM(2, Ge)),
          );
        }
      }
      const et = [
        {
          path: "",
          component: de,
          children: [
            { path: "login", canActivate: [b.a], component: le },
            { path: "signInWithLink", canActivate: [b.a], component: ue },
            {
              path: "signUp",
              component: (() => {
                class o {
                  onEnter() {
                    this.sendSignupLink();
                  }
                  constructor(t, i, n, a) {
                    ((this.router = t),
                      (this._backendService = i),
                      (this._snackbar = n),
                      (this.commonService = a),
                      (this.emailElement = {
                        name: "E-mail",
                        key: "email",
                        placeholder: "Enter Email-ID",
                        fValue: "",
                        edit: { isEditable: !0 },
                        pattern: h.QI,
                        error: "Invalid Email Format",
                        status: "",
                      }));
                  }
                  navigate(t) {
                    this.router.navigateByUrl(t);
                  }
                  setInvalid(t, i) {
                    (console.log("$invalid", t), (i.invalid = "INVALID" == t));
                  }
                  sendSignupLink() {
                    if (this.emailElement.invalid) return;
                    const t = {
                      email: this.emailElement.fValue,
                      type: "register",
                    };
                    this._backendService.sendLink(t).subscribe(
                      (i) => {
                        (console.log("$sendLinkResult", i),
                          this._snackbar.openFromComponent(
                            m.B,
                            (0, p.Wq)(
                              i.data || [{ isSuccess: !0 }],
                              i.body.message,
                              "sendMail",
                            ),
                          ),
                          this.commonService.setAuthDetail(t),
                          this.router.navigateByUrl("verifyMail"));
                      },
                      (i) => {
                        this._snackbar.openFromComponent(
                          m.B,
                          (0, p.Wq)([], i.error.message, "sendMail"),
                        );
                      },
                    );
                  }
                  static #e = (this.ɵfac = function (i) {
                    return new (i || o)(
                      e.Y36(u.F0),
                      e.Y36(C.v),
                      e.Y36(v.ux),
                      e.Y36(_.v),
                    );
                  });
                  static #t = (this.ɵcmp = e.Xpm({
                    type: o,
                    selectors: [["app-signup"]],
                    hostBindings: function (i, n) {
                      1 & i &&
                        e.NdJ(
                          "keydown.enter",
                          function (r) {
                            return n.onEnter(r);
                          },
                          !1,
                          e.Jf7,
                        );
                    },
                    decls: 10,
                    vars: 6,
                    consts: [
                      [1, "signUpContainer"],
                      [1, "textContainer"],
                      [1, "header"],
                      [1, "description"],
                      [3, "element", "fieldStatus"],
                      [3, "isLoading", "element", "click"],
                      [1, "signInLink", 3, "click"],
                    ],
                    template: function (i, n) {
                      (1 & i &&
                        (e.TgZ(0, "div", 0)(1, "div", 1)(2, "p", 2),
                        e._uU(3, "Sign Up"),
                        e.qZA(),
                        e.TgZ(4, "p", 3),
                        e._uU(
                          5,
                          " We will send a link on your email to verify you. Please enter your email. ",
                        ),
                        e.qZA()(),
                        e.TgZ(6, "app-auth-textbox", 4),
                        e.NdJ("fieldStatus", function (r) {
                          return n.setInvalid(r, n.emailElement);
                        }),
                        e.qZA(),
                        e.TgZ(7, "app-auth-button", 5),
                        e.NdJ("click", function () {
                          return n.sendSignupLink();
                        }),
                        e.qZA(),
                        e.TgZ(8, "div", 6),
                        e.NdJ("click", function () {
                          return n.navigate("/login");
                        }),
                        e._uU(9, " Have an account? Sign In "),
                        e.qZA()()),
                        2 & i &&
                          (e.xp6(6),
                          e.Q6J("element", n.emailElement),
                          e.xp6(1),
                          e.Q6J("isLoading", !1)(
                            "element",
                            e.VKq(4, Ye, e.DdM(3, Qe)),
                          )));
                    },
                    dependencies: [O, P],
                    styles: [
                      ".signUpContainer[_ngcontent-%COMP%]{padding-inline:3rem;display:flex;flex-direction:column;gap:1.25rem}.signUpContainer[_ngcontent-%COMP%]   .textContainer[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1rem}.signUpContainer[_ngcontent-%COMP%]   .textContainer[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]{font-weight:600;font-size:var(--H2);line-height:1.313rem;margin:0;color:#212529}.signUpContainer[_ngcontent-%COMP%]   .textContainer[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%]{font-weight:400;font-size:var(--H3);line-height:.975rem;margin:0;color:#6c757d}.signUpContainer[_ngcontent-%COMP%]   .signInLink[_ngcontent-%COMP%]{font-family:Poppins;font-size:var(--H3);font-weight:500;line-height:15.6px;text-align:left;text-underline-position:from-font;-webkit-text-decoration-skip-ink:none;text-decoration-skip-ink:none;color:#326ee9;position:absolute;bottom:10%;left:50%;transform:translate(-50%);white-space:nowrap;cursor:pointer}",
                    ],
                  }));
                }
                return o;
              })(),
            },
            {
              path: "register",
              canActivate: [b.a],
              component: (() => {
                class o {
                  constructor(t, i, n, a) {
                    ((this._commonService = t),
                      (this._backendService = i),
                      (this._router = n),
                      (this._snackbar = a),
                      (this.registerElements = [
                        {
                          name: "E-mail",
                          key: "email",
                          placeholder: "Enter Email-ID",
                          fValue: "",
                          edit: { isEditable: !1 },
                          pattern: h.QI,
                          error: "Invalid Email Format",
                          status: "",
                          autoComplete: !1,
                        },
                        {
                          name: "Name",
                          placeholder: "Enter Full Name",
                          fValue: "",
                          key: "name",
                          edit: { isEditable: !0 },
                          pattern: h.Ge,
                          error: "Invalid User Name",
                          status: "",
                          autoComplete: !1,
                        },
                        {
                          name: "Organisation Name",
                          placeholder: "Enter Organisation Name",
                          fValue: "",
                          key: "orgName",
                          edit: { isEditable: !0 },
                          pattern: h.bK,
                          error: "Invalid Company Name",
                          status: "",
                          autoComplete: !1,
                        },
                        {
                          name: "Mobile Number",
                          placeholder: "Enter Mobile number",
                          fValue: "",
                          key: "mobNum",
                          edit: { isEditable: !0 },
                          pattern: h.VN,
                          error: "Invalid Mobile Number",
                          status: "",
                          autoComplete: !1,
                        },
                        {
                          name: "Password",
                          placeholder:
                            "Min 6 chars, incl. A-Z, a-z, 0-9, special char",
                          fValue: "",
                          key: "password",
                          edit: { isEditable: !0 },
                          pattern: h.mS,
                          type: "password",
                          error: "Invalid Password",
                          status: "",
                          autoComplete: !1,
                        },
                      ]),
                      (this.isLoading = !1));
                  }
                  ngOnInit() {
                    (this._commonService.setUserVerified(!1),
                      (this.authData = this._commonService.getAuthDetail()),
                      console.log("AUTH DETAILS ", this.authData));
                    const t = Object.keys(this.authData || {});
                    (this.registerElements.forEach((i) => {
                      t.includes(i.key) &&
                        ((i.fValue =
                          "mobNum" == i.key
                            ? this.authData[i.key].split("-")[1]
                            : this.authData[i.key]),
                        (i.edit.isEditable = !1));
                    }),
                      this._commonService.resetAuthDetail());
                  }
                  beforeUnloadHander(t) {
                    return (
                      t.preventDefault(),
                      console.log("reload"),
                      (t.returnValue = "Are you sure you want to exit?")
                    );
                  }
                  setInvalid(t, i) {
                    (console.log("$invalid", t), (i.invalid = "INVALID" == t));
                  }
                  onEnter() {
                    this.registerUser();
                  }
                  registerUser() {
                    if (this.isLoading) return;
                    console.log("$calling registerUser");
                    const t = {
                      countryCode: "+91",
                      type: this.authData.type,
                      email: this.authData.email,
                    };
                    let i = !0;
                    if (
                      (this.registerElements.forEach((a) => {
                        a.edit &&
                          a.edit.isEditable &&
                          ((t[a.key] = a.fValue),
                          a.invalid &&
                            i &&
                            ((i = !1),
                            console.log("$invalid", a),
                            this._snackbar.openFromComponent(m.B, {
                              duration: 5e3,
                              horizontalPosition: "start",
                              verticalPosition: "bottom",
                              data: { isError: !0, title: `Invalid ${a.name}` },
                            })));
                      }),
                      !i)
                    )
                      return;
                    const n = this._commonService.getLoginToken();
                    ((this.isLoading = !0),
                      this._backendService
                        .register(t, { token: n, type: this.authData.type })
                        .subscribe(
                          (a) => {
                            (console.log(
                              "$register successfully registered ",
                              a,
                            ),
                              (this.isLoading = !1),
                              this._snackbar.openFromComponent(m.B, {
                                duration: 5e3,
                                horizontalPosition: "start",
                                verticalPosition: "bottom",
                                data: {
                                  isSuccess: !0,
                                  title: "Registration Successfully",
                                  message: "Org created successfully",
                                },
                              }),
                              this._commonService.setAuthDetail({}),
                              this._router.navigateByUrl("login"));
                          },
                          (a) => {
                            ((this.isLoading = !1),
                              this._snackbar.openFromComponent(m.B, {
                                duration: 5e3,
                                horizontalPosition: "start",
                                verticalPosition: "bottom",
                                data: {
                                  isError: !0,
                                  title: "Error",
                                  message: a.error.message,
                                },
                              }),
                              console.log("$error: ", a));
                          },
                        ));
                  }
                  static #e = (this.ɵfac = function (i) {
                    return new (i || o)(
                      e.Y36(_.v),
                      e.Y36(C.v),
                      e.Y36(u.F0),
                      e.Y36(v.ux),
                    );
                  });
                  static #t = (this.ɵcmp = e.Xpm({
                    type: o,
                    selectors: [["app-register"]],
                    hostBindings: function (i, n) {
                      1 & i &&
                        e.NdJ(
                          "beforeunload",
                          function (r) {
                            return n.beforeUnloadHander(r);
                          },
                          !1,
                          e.Jf7,
                        )(
                          "keydown.enter",
                          function (r) {
                            return n.onEnter(r);
                          },
                          !1,
                          e.Jf7,
                        );
                    },
                    decls: 4,
                    vars: 3,
                    consts: [
                      [1, "registerContainer"],
                      [4, "ngIf"],
                      ["class", "loaderIcon", 3, "svgIcon", 4, "ngIf"],
                      [3, "isLoading", "element", "click", 4, "ngIf"],
                      [3, "element", "fieldStatus", 4, "ngFor", "ngForOf"],
                      [3, "element", "fieldStatus"],
                      [1, "loaderIcon", 3, "svgIcon"],
                      [3, "isLoading", "element", "click"],
                    ],
                    template: function (i, n) {
                      (1 & i &&
                        (e.TgZ(0, "div", 0),
                        e.YNc(1, Ke, 2, 1, "ng-container", 1),
                        e.YNc(2, je, 1, 1, "mat-icon", 2),
                        e.YNc(3, Xe, 1, 5, "app-auth-button", 3),
                        e.qZA()),
                        2 & i &&
                          (e.xp6(1),
                          e.Q6J("ngIf", !n.isLoading),
                          e.xp6(1),
                          e.Q6J("ngIf", n.isLoading),
                          e.xp6(1),
                          e.Q6J("ngIf", !n.isLoading)));
                    },
                    dependencies: [g.sg, g.O5, w.Hw, O, P],
                    styles: [
                      ".registerContainer[_ngcontent-%COMP%]{padding-inline:3rem;display:flex;flex-direction:column;gap:1.25rem}.registerContainer[_ngcontent-%COMP%]   .loaderIcon[_ngcontent-%COMP%]{position:absolute;top:50%;left:50%;scale:4.5;animation:_ngcontent-%COMP%_rotate 2s infinite ease}@keyframes _ngcontent-%COMP%_rotate{0%{transform:rotate(0)}to{transform:rotate(360deg)}}",
                    ],
                  }));
                }
                return o;
              })(),
            },
            { path: "changePassword", component: _e, canActivate: [b.a] },
            { path: "forgotPassword", canActivate: [b.a], component: xe },
            { path: "verify", canActivate: [b.a], component: H },
            { path: "verifyMail", canActivate: [b.a], component: H },
            { path: "onboarding", canActivate: [b.a], component: He },
          ],
        },
        { path: "chooseOrg", canActivate: [b.a], component: Be },
      ];
      let tt = (() => {
        class o {
          static #e = (this.ɵfac = function (i) {
            return new (i || o)();
          });
          static #t = (this.ɵmod = e.oAB({ type: o }));
          static #n = (this.ɵinj = e.cJS({
            imports: [u.Bz.forChild(et), u.Bz],
          }));
        }
        return o;
      })();
      var nt = d(9237);
      let it = (() => {
        class o {
          static #e = (this.ɵfac = function (i) {
            return new (i || o)();
          });
          static #t = (this.ɵmod = e.oAB({ type: o }));
          static #n = (this.ɵinj = e.cJS({
            imports: [g.ez, M.lN, w.Ps, f.u5, tt, U.ot, nt.q, J.c],
          }));
        }
        return o;
      })();
    },
  },
]);
