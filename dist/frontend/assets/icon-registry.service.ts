import { Injectable } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root',
})
export class IconRegistryService {
  title = 'EazyIot';
  constructor(
    private iconRegistry: MatIconRegistry,
    private sanitizer: DomSanitizer,
  ) {}
  registerIconsFromSVG() {

    this.iconRegistry.addSvgIcon(
      'delete2',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/delete_2.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'fullscreenButton',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/fullscreenButton.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'downArrow2',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/downArrow2.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'plusSign',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/plusIcon.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'minusSign',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/minusIcon.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'heading',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/heading.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'file',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/fileIcon.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'download3',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/download3.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'computer',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/computer.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'uploadIcon',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/uploadIcon.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'upload',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/uploadButton.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'cross2',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/cross2.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'download2',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/download2.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'attach',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/attach.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'reorder',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/dragItem.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'publish',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/publish.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'update',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/update.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'selectSvg',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Select icon.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'select-outlined',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/select-outlined.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'solidColor',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/solidColor.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'gradient',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/gradient.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'export',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/export.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'reportSvg',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Reports.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'ruleSvg',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Rule.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'action',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Action.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'reportType',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Report Type.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'notification',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Notification.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'magicNavBack',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/backButton.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'changePassword',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/changePassword.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'devValOptions',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/devValOptions.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'userValOptions',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/userValOptions.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'next_button',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/next_button.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'edit',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/circum_edit.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'modalBack',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/ep_back.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'clearCross',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/clearCross.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'eazyCubeLoading',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/eazyCubeLoading.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'eazyCube',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/favicon.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'matrix',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Matrix.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'time',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/time.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'dateAndTime',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/dateAndTime.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'multiSelection',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/multiSelection.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'singleCard',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/singleCard.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'verticalCard',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/verticalCard.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'horizontalCard',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/horizontalCard.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'rectangle',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/ic_round-rectangle.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'triangle',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/tabler_triangle-filled.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'diamond',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/fluent_diamond-16-filled.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'circle',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/material-symbols-light_circle.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'arrow_up',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/ep_arrow-up.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'onlineDot',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/onlineDot.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'ucSelectedAdd',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/ucSelectedAdd.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'listViewFail',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/listViewFail.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'devloperMode',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/devloperMode.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'defaultIcon',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/EZCubeFinal.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'defaultIcon',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/EZCubeFinal.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'energyParameters',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/EnergyParameters.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'users',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Users.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'roles',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Roles.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'edit',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/circum_edit.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'listBreadcrumb',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/listViewB.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'detailBreadcrumb',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/detailViewB.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'canvasBreadcrumb',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/canvasViewB.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'listBreadcrumbBlue',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/listViewblueB.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'detailBreadcrumbBlue',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/detailViewblueB.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'canvasBreadcrumbBlue',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/canvasViewblueB.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'frontArrowB',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/frontArrowB.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'removeWhite',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/removeWhite.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'valOptionEdit',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/ValOptionEdit.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'saveBlue',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/saveBlue.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'noDeviceAdded',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/NoDeviceAdded.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'redModalCross',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/remove.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'modalBack',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/modalBack.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'rightArrow',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/rightArrow.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'rightArrowRelated',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/rightArrowRelated.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'dragItem',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/design_move.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'dragItemBlue',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/tdesign_move.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'model',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/model.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'removeUC',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/remove_black.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'valOptionDelete',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/valOptionDelete.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'valOptionDeleteUC',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/delete-black.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'copy',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/copy.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'buttonLoader',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/buttonLoader.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'tickMark',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/check_icon.svg',
      ),
    );

    this.iconRegistry.addSvgIcon(
      'editWhite',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/edit_white.svg',
      ),
    );

    this.iconRegistry.addSvgIcon(
      'authBackArrow',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/authBackArrow.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'expressionAdd',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/expressionAdd.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'childExpressionAdd',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/childExpressionAdd.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'backArrow',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/backArrow.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'frontArrow',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/frontArrow.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'visibilityOff',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/hide.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'visibilityOn',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/show.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'fullscreen',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/fullscreen.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'exitfullscreen',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/exitfullscreen.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'plus',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/plus.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'archive',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/archive.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'filter',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/filter.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'groupby',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/groupby.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'magicFilter',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/magicFilter.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'tick',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/icon-success.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'error',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/icon-error.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'info',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/icon-information.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'loader',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/loader.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'down',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/down.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'chevronRight',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/chevronRight.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'chevronRight',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/chevronRight.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'downArrow',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/downArrow.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'hamburger',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/hamburger.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'tooltip',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/info.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'warn',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/icon-warning.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'magicSearch',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/magicSearch.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'magicMenu',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/magicMenu.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'graph',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/graph.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'kebab',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/kebab.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'flowView',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/flowView.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'modalcross',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/modalcross.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'navbar',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/navbar.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'calender',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/calender.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'delete',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/delete.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'downArrow',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/icon-caret-default.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'downArrowActive',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/icon-caret-active-closed.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'upArrowActive',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/icon-caret-active-open.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'addIcon',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/ion_add-outline.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'hamburger',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/quill_hamburger.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'previous',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Previous.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'next',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Next.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'fetch',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/fetch.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'paginatorNext',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/PaginatorNext.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'paginatorPrevious',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/PaginatorPrevious.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'dashboard',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/dashboard.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'reports',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/report.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'devices',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/devices.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'workflow',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/workflow.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'settings',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/setting.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'alert',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/alert.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'integer',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/integer.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'float',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/float.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'string',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/string.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'boolean',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/boolean.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'ucExprAdd',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/mm-icon-add.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'magicAdd',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/magicAdd.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'childExpressionUC',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/childExpressionUC.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'magicHeader',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/magic.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'selectedMagicAdd',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/selectedMagicAdd.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'viewMap',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/viewMap.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'selectedViewMap',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/selectedViewMap.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'disabledViewMap',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/disabledViewMap.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'selectedFieldView',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/selectedFieldView.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'disabledFieldView',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/disabledFieldView.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'table',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/table.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'tab',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/tab.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'fieldsDefault',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/fieldsDefault.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'fieldsDefault',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/fieldsDefault.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'fieldsDefault',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/fieldsDefault.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'fields',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/fields.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'disabledFields',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/disabledFields.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'selectedFields',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/selectedFields.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'fieldView',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/fieldView.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'form',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/form.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'link',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/link.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'accordion',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/accordion.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'container',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/container.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'datetime',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/datetime.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'selection',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/selection.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'many2many',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/many2many.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'many2one',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/many2one.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'search',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/search.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'exit',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/exit.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'one2many',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/one2many.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'authCross',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/authCross.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'chipCross',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/chipCross.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'save',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/save.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'listview',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/listview.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'detailview',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/detailview.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'select',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/select.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'noData',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/noData.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'refresh',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/refresh.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'magicSave',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/magicSave.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'primarySave',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/primarySave.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'magicDelete',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/magicDelete.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'move',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/move.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'rcityLogo',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/rcity.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'dashboards',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/dashboards.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'fieldviews',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/fieldviews.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'orgs',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/orgs.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'devicetypes',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/devicetype.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'widgets',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/widgets.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'widgettypes',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/widgettypes.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'viewmaps',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/viewmaps.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'saved_search',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/saveSearch.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'filterHeader',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/filterHeader.svg', //svg resource
      ),
    );

    this.iconRegistry.addSvgIcon(
      'searchBar',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/searchBar.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'searchbar_filter',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/searchbar_filter.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'smallLoader',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/smallLoader.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'datenew',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Date_new.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'dateandtimenew',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Dateandtime_new.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'm2m_new',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/m2m.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'm21_new',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/m2O.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'multiselect_new',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Multi_Select_new.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'o2m_new',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/O2m.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'related_new',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Related_new.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'selection_new',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Selection_new.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'string_new',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/String_new.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'time_new',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Time_new.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'focus_search_cross',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/focus_search.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'focus_search_disable_cross',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/focus_search_disable.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'download',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/download_button.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'hw_fetch',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/hw_fetch.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'hw_save',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/hw_save.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'hw_fetch_updated',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/hw_fetch_updated.svg', //svg resource
      ),
    );
    this.iconRegistry.addSvgIcon(
      'hw_save_updated',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/hw_save_updated.svg', //svg resource
      ),
    );
  }
}
