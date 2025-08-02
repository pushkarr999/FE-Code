import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  AFFECTED_ACTION,
  VISIBILITY_ENUM,
} from 'src/app/utilities/constants/constants';
import { isNotPresent, isPresent, updateJSON } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { OnInit, OnChanges } from '@angular/core';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-toggle',
  templateUrl: './toggle.component.html',
  styleUrls: ['./toggle.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: ToggleComponent,
    },
  ],
})
export class ToggleComponent
  implements ControlValueAccessor, OnInit, OnChanges, OnDestroy
{
  @Input() element!: FieldInterface;
  // @Input() element.fValue!: FieldInterface;
  @Input() magicModeEnabled!: boolean;
  @Input() inDashboard!: boolean;
  @Input() hideLabel!: boolean;
  @Input() isInsideForm = false;
  @Input() tableInput!: any;
  @Input() inMagicModal: boolean = false;
  @Input() set fValue(value: boolean) {
    // console.log("Checking fValue and value before setting it to onchange", this.element.fValue, value)
    this.onChange(value);
  }
  @Output() valueChange = new EventEmitter<any>();
  @ViewChild('labelContent') labelContent!: ElementRef;
  @Input() insideTableCard: boolean = false;
  @Input() rowId!: number;
  @Input() tableId!: string;
  tableCardAffectedChangesSubscription!: Subscription;
  tooltipText: any = '';

  VISIBILITY_ENUM = VISIBILITY_ENUM;
  captionLabel = '';
  constructor(private commonService: CommonService) {}
  ngOnDestroy() {
    if (this.tableCardAffectedChangesSubscription) {
      this.tableCardAffectedChangesSubscription.unsubscribe();
    }
  }
  ngOnInit(): void {
    if (this.element) {
      // this.element.canEdit=this.element.edit.is
    }
    // this.commonService.setCanvasState(this.element.key as string,false)
    // if (!this.element.label?.endsWith(' ')) {
    //   this.element.label += ' ';
    //   console.log('yesse', this.element.label);
    // }

    //if this is a table textbox then deep copy the reference of row
    if (this.tableInput != undefined) {
      this.element = structuredClone(this.element);

      this.element.fValue =
        typeof this.tableInput === 'string'
          ? this.tableInput.toLowerCase() == 'true'
          : structuredClone(this.tableInput);
    }

    //!WHAT WAS THIS USED FOR
    //! used for dashboard canvas
    let toggleValue = this.commonService.getCanvasState(
      this.element.key as string,
    );
    // console.log('$toggleOnInit ', this.element, toggleValue, this.inDashboard);
    if (
      !isNotPresent(toggleValue) &&
      this.inDashboard &&
      this.tableInput == undefined
    ) {
      // console.log('$toggleOnInit yes', this.element, toggleValue, this.inDashboard);
      this.element.fValue =
        typeof toggleValue === 'string'
          ? (toggleValue as string).toLowerCase() == 'true'
          : toggleValue;
    }

    let developerMode = this.commonService.getDeveloperMode();
    let developerAccess = this.commonService.getDeveloperAccess();
    if (developerMode == true && developerAccess == false) {
      developerMode = false;
      this.commonService.setDeveloperModeSubscription(developerMode);
    }
    if (
      developerMode &&
      this.element.key == 'developerToggle' &&
      this.element['dbConfig']?.source == 'navbars'
    ) {
      this.element.fValue =
        typeof developerMode === 'string'
          ? (developerMode as string).toLowerCase() == 'true'
          : developerMode;
    }

    //Set the value of caption label
    if (
      this.element['1240'] &&
      !!this.element['1240'].visibility &&
      this.tableInput == undefined
    ) {
      const visibility = this.element['1240'].visibility;
      const valueOptions = this.element.valueOptions || [
        { key: true, label: 'True' },
        { key: false, label: 'False' },
      ];
      const isCaptionVisible =
        visibility === VISIBILITY_ENUM.LABEL_WITH_VALUE_AND_CAPTION ||
        visibility === VISIBILITY_ENUM.VALUE_WITH_CAPTION;

      if (isCaptionVisible) {
        const trueOption = valueOptions.find((option) => option.key == true);
        const falseOption = valueOptions.find((option) => option.key == false);

        if (this.element.fValue) {
          this.captionLabel = trueOption?.label ?? 'True';
        } else {
          this.captionLabel = falseOption?.label ?? 'False';
        }
      }
    }

    if (this.tableInput !== undefined) {
      this.tableCardAffectedChangesSubscription = this.commonService
        .getTableCardAffectedChanges()
        .subscribe((table: FieldInterface) => {
          // console.log(
          //   '$tableCardAffectedChangesSubscription ',
          //   this.element.name,
          //   table._id,
          //   this.rowId,
          //   this.tableId
          // );
          // console.log('$VALUS SETTOGGLE ', table, this.tableId, this.element);

          if (table._id == this.tableId) {
            table.fValue.forEach((row: any) => {
              if (
                (row.idx == this.rowId || row._id == this.rowId) &&
                isPresent(row?.$affected)
              ) {
                row?.$affected?.forEach((aff: any) => {
                  if (aff.key == this.element.key) {
                    this.element = structuredClone(this.element);
                    this.element = updateJSON(this.element, aff);

                    const visibility = this.element['1240'].visibility;
                    const valueOptions = this.element.valueOptions || [
                      { key: true, label: 'True' },
                      { key: false, label: 'False' },
                    ];
                    const isCaptionVisible =
                      visibility ===
                        VISIBILITY_ENUM.LABEL_WITH_VALUE_AND_CAPTION ||
                      visibility === VISIBILITY_ENUM.VALUE_WITH_CAPTION;

                    if (isCaptionVisible) {
                      const trueOption = valueOptions.find(
                        (option) => option.key == true,
                      );
                      const falseOption = valueOptions.find(
                        (option) => option.key == false,
                      );

                      if (this.element.fValue) {
                        this.captionLabel = trueOption?.label ?? 'True';
                      } else {
                        this.captionLabel = falseOption?.label ?? 'False';
                      }
                    }
                    console.log('$VALUS SETTOGGLE ', row, this.element);
                  }
                });
              }
            });
          }
        });
    }
  }

  ngAfterViewInit() {
    setTimeout(() => {
      if (
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.clientWidth ||
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.offsetWidth
      ) {
        this.tooltipText = this.element.name;
      } else {
        this.tooltipText = undefined;
      }
    }, 1000);
  }
  runAffectedOnce = false;
  ngOnChanges(changes: SimpleChanges) {
    // console.log("CHANGE HAS TRIGGERED");
    if (changes['tableInput'] != undefined) {
      this.element.fValue =
        typeof changes['tableInput'].currentValue === 'string'
          ? changes['tableInput'].currentValue.toLowerCase() === 'true'
          : changes['tableInput'].currentValue;
    } else {
      this.element.fValue =
        typeof this.element.fValue === 'string'
          ? this.element.fValue === 'true'
          : this.element.fValue;
      if (!this.runAffectedOnce) {
        this.runAffectedOnce = true;
        this.commonService.setHardCodeAffected({
          changed: this.element.key,
          type: this.element.type,
          value: this.element.fValue,
          action: 'load',
        });
      }
    }
  }
  stopPropogation(event: any) {
    console.log('Clicked the toggle', event, this.element.key);

    //!HARDCODE FOR NOW
    if (this.element.key == 'developerToggle') {
      event.stopPropagation();
    }
  }
  valueChanged(value: boolean) {
    // console.log('$toggle change ');
    this.element.fValue =
      typeof value === 'string'
        ? (value as string).toLowerCase() === 'true'
        : value;
    this.commonService.setHardCodeAffected({
      changed: this.element.key,
      type: this.element.type,
      value: this.element.fValue,
      action: 'change',
    });
    // console.log("FORM RAW VALUIE ",value);

    this.valueChange.emit({ value: value, key: this.element.key });
    //This is for caption label
    if (this.element['1240'] && !!this.element['1240'].visibility) {
      const visibility = this.element['1240'].visibility;
      const valueOptions = this.element.valueOptions || [];
      const isCaptionVisible =
        visibility === VISIBILITY_ENUM.LABEL_WITH_VALUE_AND_CAPTION ||
        visibility === VISIBILITY_ENUM.VALUE_WITH_CAPTION;

      if (isCaptionVisible) {
        const trueOption = valueOptions.find((option) => option.key === value);
        const falseOption = valueOptions.find((option) => option.key === value);

        if (value) {
          this.captionLabel = trueOption?.label ?? 'True';
        } else {
          this.captionLabel = falseOption?.label ?? 'False';
        }
      }
    }

    this.onChange(value);
    this.commonService.setCanvasState(this.element.key as string, value);
  }

  writeValue(input: any) {
    // console.log("CHANGE HAS TRIGGERED");

    if (this.tableInput != undefined) {
      this.element.fValue =
        typeof this.tableInput === 'string'
          ? this.tableInput.toLowerCase() === 'true'
          : structuredClone(this.tableInput);
    } else {
      this.element.fValue =
        typeof input === 'string' ? input.toLowerCase() === 'true' : input;
    }
    if (this.element['1240'] && !!this.element['1240'].visibility) {
      const visibility = this.element['1240'].visibility;
      const valueOptions = this.element.valueOptions || [
        { key: true, label: 'True' },
        { key: false, label: 'False' },
      ];
      const isCaptionVisible =
        visibility === VISIBILITY_ENUM.LABEL_WITH_VALUE_AND_CAPTION ||
        visibility === VISIBILITY_ENUM.VALUE_WITH_CAPTION;

      if (isCaptionVisible) {
        const trueOption = valueOptions.find((option) => option.key == true);
        const falseOption = valueOptions.find((option) => option.key == false);

        if (this.element.fValue) {
          this.captionLabel = trueOption?.label ?? 'True';
        } else {
          this.captionLabel = falseOption?.label ?? 'False';
        }
      }
    }
  }
  onChange = (input: any) => {
    // console.log("On change triggered ")
    if (!this.isInsideForm) {
      if (this.element.affectee) {
        for (let aff of this.element.affectee) {
          if (
            !!aff &&
            !!aff.action &&
            aff.action.includes(AFFECTED_ACTION['onClick'])
          ) {
            this.commonService.setApplyAffectee(aff);
          }
        }
      }
    }

    if (this.tableInput !== undefined) {
      for (let aff of this.element?.affectee || []) {
        if (
          !!aff &&
          !!aff.action &&
          (aff.action as any).includes(AFFECTED_ACTION['onChange'])
        ) {
          this.commonService.setTableCardValueChanges({
            id: this.rowId,
            type: 'affected',
            aff: aff,
            element: {
              key: this.element.key,
              // valueOptions: this.element.valueOptions,
            },
          });
          // this.commonService.setApplyAffectee(aff);
        }
      }
    }

    if (this.element['1240']?.cta?.click?.detail?.url == 'developerToggle') {
      if (this.element.affectee) {
        for (let aff of this.element.affectee) {
          if (
            !!aff &&
            !!aff.action &&
            aff.action.includes(AFFECTED_ACTION['onChange'])
          ) {
            // console.log('$toggle cta devmode', this.element);
            setTimeout(() => {
              this.commonService.setApplyAffectee(aff);
            }, 500);
          }
        }
      }
    }
    // setTimeout(() => { //why timeout
    this.commonService.callCta(this.element);
    // console.log('$toggle cta ', this.element);
    // }, 500);
  };

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}

  isOverflowing(element: HTMLElement): void {
    if (!!element)
      console.log('overflw', element.clientWidth, element.scrollWidth);
  }
}
