import { Component, Input } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatMenuTrigger } from '@angular/material/menu';

@Component({
  selector: 'app-time-dropdown',
  templateUrl: './time-dropdown.component.html',
  styleUrls: ['./time-dropdown.component.scss']
})
export class TimeDropdownComponent {
  constructor(public dialogRef: MatDialogRef<TimeDropdownComponent>,){}
@Input() element!:any;
@Input() menuTrigger!: MatMenuTrigger; 
duration: number | null = null; 
unitOfTime: string | null = null; 
hardCodedElement:any={
  "1240": {
      "valRepresentation": 18,
      "visible": {
          "isVisible": true,
          "condition": {
              "dependentField": [],
              "expr": ""
          }
      },
      "layout": {
          "rows": 1,
          "cols": 1,
          "x": 0,
          "y": 0
      },
      "canEdit": true,
      "visibility": 3,
      "name": "Date and Time",
      "fValue": 1072471965,
      "fType": 5,
      "key": "mhjssluxhy",
      "_id": "00006072",
      "fieldviews_id": "00006440",
      "parent": "Type 5 (Date)",
      "parentGridKey": "00006053",
      "tempfValue": 1072471965
  },
  "key": "mhjssluxhy",
  "fieldviews_id": "00006440",
  "isVisible": true,
  "_id": "00006072",
  "valueType": 1,
  "valueOptions": [],
  "create": {
      "canStore": true,
      "condition": {
          "dependentField": [],
          "expr": ""
      }
  },
  "edit": {
      "isEditable": true,
      "condition": {
          "dependentField": [],
          "expr": ""
      }
  },
  "visible": {
      "isVisible": true,
      "condition": {
          "dependentField": [],
          "expr": ""
      }
  },
  "onDelete": {
      "dType": 4
  },
  "parsing": {
      "ui2db": {
          "dependentField": [],
          "parsing": null
      },
      "db2ui": {
          "dependentField": [],
          "parsing": null
      },
      "device2db": {
          "dependentField": [],
          "parsing": null
      },
      "db2device": {
          "dependentField": [],
          "parsing": null
      }
  },
  "validation": [],
  "query": {
      "userQuery": [],
      "defaultQuery": []
  },
  "expr": {
      "user": "",
      "sys": ""
  },
  "realTimeUpdate": true,
  "read": {
      "getSource": 0,
      "condition": {
          "dependentField": [],
          "expr": ""
      }
  },
  "copyValue": false,
  "help": "date and time",
  "typeId": [
      "00000000"
  ],
  "relation": {
      "source": null,
      "localKey": "",
      "queryKey": null,
      "projectionKey": null
  },
  "dbConfig": {
      "collectionType": false,
      "primaryKey": "_id",
      "source": "tests",
      "dbType": 0,
      "idex": false
  },
  "orgs_id": [
      "00000001"
  ],
  "systemField": false,
  "placeHolder": null,
  "logChanges": false,
  "createdBy": "00000001",
  "updatedBy": "00000001",
  "state": 0,
  "accessControl": false,
  "access": {
      "view": [],
      "control": []
  },
  "parentId": [
      0
  ],
  "value": [],
  "isDefault": false,
  "createdAt": "Mon Nov 04 2024 06:15:27 GMT+0000 (Coordinated Universal Time)",
  "updatedAt": "Tue Nov 05 2024 11:03:02 GMT+0000 (Coordinated Universal Time)",
  "__v": 0,
  "chkv": {
      "isValueCheck": false,
      "condition": {
          "dependentField": [],
          "expr": ""
      }
  },
  "defv": {
      "isDefault": false,
      "condition": {
          "dependentField": [],
          "expr": ""
      }
  },
  "fType": 5,
  "groups": [],
  "name": "Date and Time",
  "reqv": {
      "isRequired": false,
      "condition": {
          "dependentField": [],
          "expr": ""
      }
  },
  "unqv": {
      "isUnique": false,
      "condition": {
          "dependentField": [],
          "expr": ""
      }
  },
  "updt": {
      "updateSource": 1,
      "sendToDevice": false,
      "conditionalSend": [],
      "condition": {
          "dependentField": [],
          "expr": ""
      }
  },
  "parsingDone": true,
  "parent": "Type 5 (Date)",
  "parentGridKey": "00006053",
  "canEdit": true,
  "tempfValue": 1072471965,
  "fValue": 1072471965
}
timeElement:any={
  "1240": {
      "valRepresentation": 18
  },
  "canEdit": true,
  "fValue": 8565
}
// Handles changes to the duration input
onDurationChange(value: number): void {
  console.log('Duration changed:', value);
  this.duration = value;
}

// Handles changes to the unit of time selection
onUnitOfTimeChange(event: any): void {
  console.log('Unit of time changed:', event.value);
  this.unitOfTime = event.value;
}

// Clear the inputs
clearSelections(): void {
  this.duration = null;
  this.unitOfTime = null;
  console.log('Selections cleared');
}


applySelections(): void {
  //C_1_D_X: C: Current, 1 is the Duration, D is the unit of time, X is the inclusion type
const state = 'C'; 
  const duration = this.duration ? this.duration : 1; 

  let unit = '';
  switch (this.unitOfTime) {
    case 'minutes':
      unit = 'H'; 
      break;
    case 'hours':
      unit = 'H';
      break;
    case 'days':
      unit = 'D';
      break;
    case 'weeks':
      unit = 'W';
      break;
    case 'months':
      unit = 'M';
      break;
    case 'years':
      unit = 'Y';
      break;
    default:
      unit = 'H'; 
  }

  const inclusionType = 'X'; 

 
  const formattedOutput = `${state}_${duration}_${unit}_${inclusionType}`;

  console.log('Formatted Output:', formattedOutput);
  if (this.menuTrigger) {
    this.menuTrigger.closeMenu();
  }
  
}

}
