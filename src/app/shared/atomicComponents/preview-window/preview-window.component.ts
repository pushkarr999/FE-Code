import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';

@Component({
  selector: 'app-preview-window',
  templateUrl: './preview-window.component.html',
  styleUrls: ['./preview-window.component.scss']
})
export class PreviewWindowComponent {
    constructor(private router: Router, private commonService:CommonService, private backendService:BackendService){
    }
  widgetPolicy:any={
    "1240": {
        "valRepresentation": 35,
        "layout": {
            "x": 0,
            "y": 0,
            "cols": 4,
            "rows": 8,
            "minCols": 2,
            "maxCols": 12,
            "minRows": 2,
            "maxRows": 12
        },
        "isVisible": true,
        "name": "Default Label",
        "visible": {
            "isVisible": true,
            "condition": {
                "dependentField": [],
                "expr": ""
            }
        },
        "fType": 15,
        "key": "jxxqvubvvb",
        "_id": "00070948",
        "fieldviews_id": "00070439",
        "parent": "Canvas",
        "parentGridKey": "00057989",
        "edit": {
            "isEditable": true,
            "condition": {
                "dependentField": [],
                "expr": ""
            }
        },
        "access_view": true,
        "access_control": true,
        "accessControl": false,
        "relation": {
            "expr": null,
            "source": null,
            "localKey": "",
            "queryKey": null,
            "projectionKey": null,
            "rfType": null
        }
    },
    "key": "jxxqvubvvb",
    "fieldviews_id": "00070439",
    "viewMapId": "00013600",
    "_id": "00070948",
    "name": "Default Label",
    "valueType": 6,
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
    "updt": {
        "updateSource": 1,
        "sendToDevice": false,
        "conditionalSend": [],
        "condition": {
            "dependentField": [],
            "expr": ""
        }
    },
    "onDelete": {
        "dType": 3,
        "type": 0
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
    "expr": {
        "user": "",
        "sys": "",
        "default": ""
    },
    "validation": [],
    "realTimeUpdate": true,
    "read": {
        "getSource": 0,
        "condition": {
            "dependentField": [],
            "expr": ""
        }
    },
    "fType": 15,
    "copyValue": false,
    "help": "",
    "typeId": [],
    "relation": {
        "expr": null,
        "source": null,
        "localKey": "",
        "queryKey": null,
        "projectionKey": null,
        "rfType": null
    },
    "dbConfig": {
        "collectionType": false,
        "primaryKey": "_id",
        "source": "dashboards",
        "idex": false,
        "dbType": 0
    },
    "orgs_id": [
        "00000040"
    ],
    "groups": [],
    "groups_id": [],
    "group": [],
    "systemField": false,
    "placeHolder": null,
    "logChanges": false,
    "createdAt": 1743148078,
    "createdBy": "00000025",
    "updatedAt": 1743148078,
    "updatedBy": "00000025",
    "state": 0,
    "accessControl": false,
    "access": {
        "view": [],
        "control": [],
        "crt": [],
        "updt": [],
        "dlt": []
    },
    "parentId": [],
    "value": [
        "00000180"
    ],
    "isDefault": false,
    "unit": {
        "value": null,
        "autoScalling": false,
        "resolution": null,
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
    "reqv": {
        "isRequired": false,
        "condition": {
            "dependentField": [],
            "expr": ""
        }
    },
    "chkv": {
        "isValueCheck": false,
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
    "childOf": [],
    "params": {},
    "ovride": {
        "props": []
    },
    "__v": 0,
    "parent": "Canvas",
    "parentGridKey": "00057989",
    "access_view": true,
    "access_control": true,
    "tempfValue": null,
    "fValue": null
}
widgetElement:any={
  "header": {
      "00058150": {
          "1240": {
              "valRepresentation": 0,
              "visibility": 3,
              "layout": {
                  "x": 0,
                  "y": 0,
                  "rows": 1,
                  "cols": 6
              },
              "theme": {
                  "padding-inline-start": "1rem",
                  "font-weight": "500",
                  "font-family": "Poppins",
                  "color": "#212529 !important"
              },
              "isVisible": true,
              "name": "Name",
              "visible": {
                  "isVisible": true,
                  "condition": {
                      "dependentField": [],
                      "expr": ""
                  }
              },
              "placeHolder": "Label",
              "fValue": "Oxidation Reduction Potential",
              "fType": 3,
              "key": "name",
              "_id": "00058150",
              "fieldviews_id": "00067048",
              "tempfValue": "Oxidation Reduction Potential",
              "edit": {
                  "isEditable": true,
                  "condition": {
                      "dependentField": [],
                      "expr": ""
                  }
              },
              "access_view": true,
              "access_control": true,
              "accessControl": false,
              "relation": {
                  "expr": null,
                  "source": "",
                  "localKey": "",
                  "queryKey": "",
                  "projectionKey": ""
              }
          },
          "key": "name",
          "fieldviews_id": "00067048",
          "_id": "00058150",
          "name": "Name",
          "valueType": 3,
          "valueOptions": [
              {}
          ],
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
          "updt": {
              "updateSource": 1,
              "sendToDevice": true,
              "conditionalSend": [],
              "condition": {
                  "dependentField": [],
                  "expr": ""
              }
          },
          "onDelete": {
              "dType": 4,
              "type": 0,
              "value": null
          },
          "parsing": {
              "ui2db": {
                  "dependentField": [],
                  "parsing": ""
              },
              "db2ui": {
                  "dependentField": [],
                  "parsing": ""
              },
              "device2db": {
                  "dependentField": [],
                  "parsing": ""
              },
              "db2device": {
                  "dependentField": [],
                  "parsing": ""
              }
          },
          "expr": {
              "user": "",
              "sys": "",
              "default": ""
          },
          "validation": [],
          "realTimeUpdate": false,
          "read": {
              "getSource": 0,
              "condition": {
                  "dependentField": [],
                  "expr": ""
              }
          },
          "fType": 3,
          "copyValue": true,
          "help": "",
          "typeId": [
              "00000000",
              "00000022",
              "00000024",
              "00000074",
              "00000076",
              "00000080",
              "00000081",
              "00000083",
              "00000084",
              "00000096",
              "00000104",
              "00000105"
          ],
          "relation": {
              "expr": null,
              "source": "",
              "localKey": "",
              "queryKey": "",
              "projectionKey": ""
          },
          "dbConfig": {
              "collectionType": false,
              "dbType": 0,
              "source": "widgets",
              "idex": false,
              "primaryKey": "_id"
          },
          "orgs_id": [
              "00000040"
          ],
          "groups": [],
          "groups_id": [],
          "group": [],
          "systemField": false,
          "placeHolder": "Label",
          "logChanges": false,
          "createdAt": 1741678914,
          "createdBy": "00000011",
          "updatedAt": 1742447062,
          "updatedBy": "00000004",
          "state": 0,
          "accessControl": false,
          "access": {
              "view": [],
              "control": [],
              "crt": [],
              "updt": [],
              "dlt": []
          },
          "parentId": [],
          "value": null,
          "isDefault": false,
          "defv": {
              "isDefault": true,
              "value": 0,
              "condition": {
                  "dependentField": [],
                  "expr": "function getRandomFieldKey(data) {\n  return 'Default Label'  \n}"
              }
          },
          "reqv": {
              "isRequired": false,
              "condition": {
                  "dependentField": [],
                  "expr": ""
              }
          },
          "chkv": {
              "isValueCheck": false,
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
          "childOf": [],
          "__v": 0,
          "access_view": true,
          "access_control": true,
          "tempfValue": "Oxidation Reduction Potential",
          "fValue": "Oxidation Reduction Potential"
      },
      "00062352": {
          "1240": {
              "layout": {
                  "x": 11,
                  "y": 0,
                  "rows": 1,
                  "cols": 1
              },
              "theme": {
                  "width": "100%",
                  "height": "24px",
                  "position": "relative",
                  "right": "0"
              },
              "visible": {
                  "isVisible": true,
                  "condition": {
                      "dependentField": [],
                      "expr": ""
                  }
              },
              "valRepresentation": 7,
              "fValue": "kebab",
              "isVisible": true,
              "name": "Kebab Menu",
              "childs": {
                  "00062353": {
                      "1240": {
                          "theme": {
                              "color": "var(--body-regular)",
                              "display": "flex",
                              "justify-items": "flex-start"
                          },
                          "layout": {
                              "x": 1,
                              "y": 0,
                              "rows": 2,
                              "cols": 1
                          },
                          "visible": {
                              "isVisible": true,
                              "condition": {
                                  "dependentField": [],
                                  "expr": ""
                              }
                          },
                          "valRepresentation": 2,
                          "fIcon": "",
                          "isVisible": true,
                          "name": "Remove",
                          "cta": {
                              "click": {
                                  "type": 0,
                                  "detail": {
                                      "url": "removeWidget"
                                  }
                              }
                          },
                          "fType": 0,
                          "key": "widgetRemove",
                          "_id": "00062353",
                          "fieldviews_id": "00067050",
                          "parent": "Kebab Menu",
                          "parentGridKey": "00062352",
                          "edit": {
                              "isEditable": true,
                              "condition": {
                                  "dependentField": [],
                                  "expr": ""
                              }
                          },
                          "access_view": true,
                          "access_control": true,
                          "accessControl": false,
                          "relation": {
                              "source": null,
                              "localKey": "",
                              "queryKey": null,
                              "projectionKey": null,
                              "expr": null
                          }
                      },
                      "key": "widgetRemove",
                      "fieldviews_id": "00067050",
                      "cta": {
                          "click": {
                              "type": 0,
                              "detail": {
                                  "url": "removeWidget"
                              }
                          }
                      },
                      "_id": "00062353",
                      "name": "Remove",
                      "valueType": 0,
                      "valueOptions": [],
                      "create": {
                          "canStore": false,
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
                      "updt": {
                          "updateSource": 1,
                          "sendToDevice": false,
                          "conditionalSend": [],
                          "condition": {
                              "dependentField": [],
                              "expr": ""
                          }
                      },
                      "onDelete": {
                          "dType": 4,
                          "type": 0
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
                      "expr": {
                          "user": "",
                          "sys": "",
                          "default": ""
                      },
                      "validation": [],
                      "realTimeUpdate": false,
                      "read": {
                          "getSource": 0,
                          "condition": {
                              "dependentField": [],
                              "expr": ""
                          }
                      },
                      "fType": 0,
                      "copyValue": true,
                      "help": "",
                      "typeId": [
                          "00000074",
                          "00000076",
                          "00000080",
                          "00000081",
                          "00000083",
                          "00000084",
                          "00000096",
                          "00000104",
                          "00000105"
                      ],
                      "relation": {
                          "source": null,
                          "localKey": "",
                          "queryKey": null,
                          "projectionKey": null,
                          "expr": null
                      },
                      "dbConfig": {
                          "collectionType": false,
                          "dbType": 0,
                          "source": "widgets",
                          "idex": false,
                          "primaryKey": "_id"
                      },
                      "orgs_id": [
                          "00000040"
                      ],
                      "groups": [],
                      "groups_id": [],
                      "group": [],
                      "systemField": false,
                      "placeHolder": null,
                      "logChanges": false,
                      "createdAt": 1741678914,
                      "createdBy": "00000011",
                      "updatedAt": 1742447062,
                      "updatedBy": "00000004",
                      "state": 0,
                      "accessControl": false,
                      "access": {
                          "view": [],
                          "control": [],
                          "crt": [],
                          "updt": [],
                          "dlt": []
                      },
                      "parentId": [],
                      "value": null,
                      "isDefault": false,
                      "unit": {
                          "value": null,
                          "autoScalling": false,
                          "resolution": null,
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
                      "reqv": {
                          "isRequired": false,
                          "condition": {
                              "dependentField": [],
                              "expr": ""
                          }
                      },
                      "chkv": {
                          "isValueCheck": false,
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
                      "childOf": [],
                      "__v": 0,
                      "parent": "Kebab Menu",
                      "parentGridKey": "00062352",
                      "access_view": true,
                      "access_control": true
                  },
                  "00062354": {
                      "1240": {
                          "theme": {
                              "color": "var(--body-regular)",
                              "display": "flex",
                              "justify-items": "flex-start"
                          },
                          "layout": {
                              "x": 1,
                              "y": 1,
                              "rows": 2,
                              "cols": 1
                          },
                          "visible": {
                              "isVisible": true,
                              "condition": {
                                  "dependentField": [],
                                  "expr": ""
                              }
                          },
                          "valRepresentation": 2,
                          "fIcon": "",
                          "isVisible": true,
                          "name": "Detail",
                          "cta": {
                              "click": {
                                  "type": 1,
                                  "detail": {
                                      "url": "",
                                      "view": "detail",
                                      "data": {
                                          "params": {
                                              "resourceId": "",
                                              "collection": {
                                                  "key": "widgets",
                                                  "_id": "00057635"
                                              }
                                          }
                                      }
                                  }
                              }
                          },
                          "fType": 106,
                          "key": "widgetDetail",
                          "_id": "00062354",
                          "fieldviews_id": "00067051",
                          "parent": "Kebab Menu",
                          "parentGridKey": "00062352",
                          "edit": {
                              "isEditable": true,
                              "condition": {
                                  "dependentField": [],
                                  "expr": ""
                              }
                          },
                          "access_view": true,
                          "access_control": true,
                          "accessControl": false,
                          "relation": {
                              "source": null,
                              "localKey": "",
                              "queryKey": null,
                              "projectionKey": null,
                              "expr": null
                          }
                      },
                      "key": "widgetDetail",
                      "fieldviews_id": "00067051",
                      "cta": {
                          "click": {
                              "type": 1,
                              "detail": {
                                  "url": "",
                                  "view": "detail",
                                  "data": {
                                      "params": {
                                          "resourceId": "",
                                          "collection": {
                                              "key": "widgets",
                                              "_id": "00057635"
                                          }
                                      }
                                  }
                              }
                          }
                      },
                      "_id": "00062354",
                      "name": "Detail",
                      "valueType": 0,
                      "valueOptions": [],
                      "create": {
                          "canStore": false,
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
                      "updt": {
                          "updateSource": 1,
                          "sendToDevice": false,
                          "conditionalSend": [],
                          "condition": {
                              "dependentField": [],
                              "expr": ""
                          }
                      },
                      "onDelete": {
                          "dType": 4,
                          "type": 0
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
                      "expr": {
                          "user": "",
                          "sys": "",
                          "default": ""
                      },
                      "validation": [],
                      "realTimeUpdate": false,
                      "read": {
                          "getSource": 0,
                          "condition": {
                              "dependentField": [],
                              "expr": ""
                          }
                      },
                      "fType": 106,
                      "copyValue": true,
                      "help": "",
                      "typeId": [
                          "00000074",
                          "00000076",
                          "00000080",
                          "00000081",
                          "00000083",
                          "00000084",
                          "00000096",
                          "00000104",
                          "00000105"
                      ],
                      "relation": {
                          "source": null,
                          "localKey": "",
                          "queryKey": null,
                          "projectionKey": null,
                          "expr": null
                      },
                      "dbConfig": {
                          "collectionType": false,
                          "source": "widgets",
                          "idex": false,
                          "primaryKey": "_id"
                      },
                      "orgs_id": [
                          "00000040"
                      ],
                      "groups": [],
                      "groups_id": [],
                      "group": [],
                      "systemField": false,
                      "placeHolder": null,
                      "logChanges": false,
                      "createdAt": 1741678914,
                      "createdBy": "00000011",
                      "updatedAt": 1742447062,
                      "updatedBy": "00000004",
                      "state": 0,
                      "accessControl": false,
                      "access": {
                          "view": [],
                          "control": [],
                          "crt": [],
                          "updt": [],
                          "dlt": []
                      },
                      "parentId": [],
                      "value": null,
                      "isDefault": false,
                      "unit": {
                          "value": null,
                          "autoScalling": false,
                          "resolution": null,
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
                      "reqv": {
                          "isRequired": false,
                          "condition": {
                              "dependentField": [],
                              "expr": ""
                          }
                      },
                      "chkv": {
                          "isValueCheck": false,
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
                      "childOf": [],
                      "__v": 0,
                      "parent": "Kebab Menu",
                      "parentGridKey": "00062352",
                      "access_view": true,
                      "access_control": true
                  }
              },
              "fType": 107,
              "key": "widgetKebab",
              "_id": "00062352",
              "fieldviews_id": "00067049",
              "edit": {
                  "isEditable": true,
                  "condition": {
                      "dependentField": [],
                      "expr": ""
                  }
              },
              "access_view": true,
              "access_control": true,
              "accessControl": false,
              "relation": {
                  "source": null,
                  "localKey": "",
                  "queryKey": null,
                  "projectionKey": null,
                  "expr": null
              }
          },
          "key": "widgetKebab",
          "fieldviews_id": "00067049",
          "childs": {
              "00062353": {
                  "1240": {
                      "theme": {
                          "color": "var(--body-regular)",
                          "display": "flex",
                          "justify-items": "flex-start"
                      },
                      "layout": {
                          "x": 1,
                          "y": 0,
                          "rows": 2,
                          "cols": 1
                      },
                      "visible": {
                          "isVisible": true,
                          "condition": {
                              "dependentField": [],
                              "expr": ""
                          }
                      },
                      "valRepresentation": 2,
                      "fIcon": "",
                      "isVisible": true,
                      "name": "Remove",
                      "cta": {
                          "click": {
                              "type": 0,
                              "detail": {
                                  "url": "removeWidget"
                              }
                          }
                      },
                      "fType": 0,
                      "key": "widgetRemove",
                      "_id": "00062353",
                      "fieldviews_id": "00067050",
                      "parent": "Kebab Menu",
                      "parentGridKey": "00062352",
                      "edit": {
                          "isEditable": true,
                          "condition": {
                              "dependentField": [],
                              "expr": ""
                          }
                      },
                      "access_view": true,
                      "access_control": true,
                      "accessControl": false,
                      "relation": {
                          "source": null,
                          "localKey": "",
                          "queryKey": null,
                          "projectionKey": null,
                          "expr": null
                      }
                  },
                  "key": "widgetRemove",
                  "fieldviews_id": "00067050",
                  "cta": {
                      "click": {
                          "type": 0,
                          "detail": {
                              "url": "removeWidget"
                          }
                      }
                  },
                  "_id": "00062353",
                  "name": "Remove",
                  "valueType": 0,
                  "valueOptions": [],
                  "create": {
                      "canStore": false,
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
                  "updt": {
                      "updateSource": 1,
                      "sendToDevice": false,
                      "conditionalSend": [],
                      "condition": {
                          "dependentField": [],
                          "expr": ""
                      }
                  },
                  "onDelete": {
                      "dType": 4,
                      "type": 0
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
                  "expr": {
                      "user": "",
                      "sys": "",
                      "default": ""
                  },
                  "validation": [],
                  "realTimeUpdate": false,
                  "read": {
                      "getSource": 0,
                      "condition": {
                          "dependentField": [],
                          "expr": ""
                      }
                  },
                  "fType": 0,
                  "copyValue": true,
                  "help": "",
                  "typeId": [
                      "00000074",
                      "00000076",
                      "00000080",
                      "00000081",
                      "00000083",
                      "00000084",
                      "00000096",
                      "00000104",
                      "00000105"
                  ],
                  "relation": {
                      "source": null,
                      "localKey": "",
                      "queryKey": null,
                      "projectionKey": null,
                      "expr": null
                  },
                  "dbConfig": {
                      "collectionType": false,
                      "dbType": 0,
                      "source": "widgets",
                      "idex": false,
                      "primaryKey": "_id"
                  },
                  "orgs_id": [
                      "00000040"
                  ],
                  "groups": [],
                  "groups_id": [],
                  "group": [],
                  "systemField": false,
                  "placeHolder": null,
                  "logChanges": false,
                  "createdAt": 1741678914,
                  "createdBy": "00000011",
                  "updatedAt": 1742447062,
                  "updatedBy": "00000004",
                  "state": 0,
                  "accessControl": false,
                  "access": {
                      "view": [],
                      "control": [],
                      "crt": [],
                      "updt": [],
                      "dlt": []
                  },
                  "parentId": [],
                  "value": null,
                  "isDefault": false,
                  "unit": {
                      "value": null,
                      "autoScalling": false,
                      "resolution": null,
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
                  "reqv": {
                      "isRequired": false,
                      "condition": {
                          "dependentField": [],
                          "expr": ""
                      }
                  },
                  "chkv": {
                      "isValueCheck": false,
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
                  "childOf": [],
                  "__v": 0,
                  "parent": "Kebab Menu",
                  "parentGridKey": "00062352",
                  "access_view": true,
                  "access_control": true
              },
              "00062354": {
                  "1240": {
                      "theme": {
                          "color": "var(--body-regular)",
                          "display": "flex",
                          "justify-items": "flex-start"
                      },
                      "layout": {
                          "x": 1,
                          "y": 1,
                          "rows": 2,
                          "cols": 1
                      },
                      "visible": {
                          "isVisible": true,
                          "condition": {
                              "dependentField": [],
                              "expr": ""
                          }
                      },
                      "valRepresentation": 2,
                      "fIcon": "",
                      "isVisible": true,
                      "name": "Detail",
                      "cta": {
                          "click": {
                              "type": 1,
                              "detail": {
                                  "url": "",
                                  "view": "detail",
                                  "data": {
                                      "params": {
                                          "resourceId": "",
                                          "collection": {
                                              "key": "widgets",
                                              "_id": "00057635"
                                          }
                                      }
                                  }
                              }
                          }
                      },
                      "fType": 106,
                      "key": "widgetDetail",
                      "_id": "00062354",
                      "fieldviews_id": "00067051",
                      "parent": "Kebab Menu",
                      "parentGridKey": "00062352",
                      "edit": {
                          "isEditable": true,
                          "condition": {
                              "dependentField": [],
                              "expr": ""
                          }
                      },
                      "access_view": true,
                      "access_control": true,
                      "accessControl": false,
                      "relation": {
                          "source": null,
                          "localKey": "",
                          "queryKey": null,
                          "projectionKey": null,
                          "expr": null
                      }
                  },
                  "key": "widgetDetail",
                  "fieldviews_id": "00067051",
                  "cta": {
                      "click": {
                          "type": 1,
                          "detail": {
                              "url": "",
                              "view": "detail",
                              "data": {
                                  "params": {
                                      "resourceId": "",
                                      "collection": {
                                          "key": "widgets",
                                          "_id": "00057635"
                                      }
                                  }
                              }
                          }
                      }
                  },
                  "_id": "00062354",
                  "name": "Detail",
                  "valueType": 0,
                  "valueOptions": [],
                  "create": {
                      "canStore": false,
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
                  "updt": {
                      "updateSource": 1,
                      "sendToDevice": false,
                      "conditionalSend": [],
                      "condition": {
                          "dependentField": [],
                          "expr": ""
                      }
                  },
                  "onDelete": {
                      "dType": 4,
                      "type": 0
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
                  "expr": {
                      "user": "",
                      "sys": "",
                      "default": ""
                  },
                  "validation": [],
                  "realTimeUpdate": false,
                  "read": {
                      "getSource": 0,
                      "condition": {
                          "dependentField": [],
                          "expr": ""
                      }
                  },
                  "fType": 106,
                  "copyValue": true,
                  "help": "",
                  "typeId": [
                      "00000074",
                      "00000076",
                      "00000080",
                      "00000081",
                      "00000083",
                      "00000084",
                      "00000096",
                      "00000104",
                      "00000105"
                  ],
                  "relation": {
                      "source": null,
                      "localKey": "",
                      "queryKey": null,
                      "projectionKey": null,
                      "expr": null
                  },
                  "dbConfig": {
                      "collectionType": false,
                      "source": "widgets",
                      "idex": false,
                      "primaryKey": "_id"
                  },
                  "orgs_id": [
                      "00000040"
                  ],
                  "groups": [],
                  "groups_id": [],
                  "group": [],
                  "systemField": false,
                  "placeHolder": null,
                  "logChanges": false,
                  "createdAt": 1741678914,
                  "createdBy": "00000011",
                  "updatedAt": 1742447062,
                  "updatedBy": "00000004",
                  "state": 0,
                  "accessControl": false,
                  "access": {
                      "view": [],
                      "control": [],
                      "crt": [],
                      "updt": [],
                      "dlt": []
                  },
                  "parentId": [],
                  "value": null,
                  "isDefault": false,
                  "unit": {
                      "value": null,
                      "autoScalling": false,
                      "resolution": null,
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
                  "reqv": {
                      "isRequired": false,
                      "condition": {
                          "dependentField": [],
                          "expr": ""
                      }
                  },
                  "chkv": {
                      "isValueCheck": false,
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
                  "childOf": [],
                  "__v": 0,
                  "parent": "Kebab Menu",
                  "parentGridKey": "00062352",
                  "access_view": true,
                  "access_control": true
              }
          },
          "_id": "00062352",
          "name": "Kebab Menu",
          "valueType": 0,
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
          "updt": {
              "updateSource": 1,
              "sendToDevice": false,
              "conditionalSend": [],
              "condition": {
                  "dependentField": [],
                  "expr": ""
              }
          },
          "onDelete": {
              "dType": 4,
              "type": 0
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
          "expr": {
              "user": "",
              "sys": "",
              "default": ""
          },
          "validation": [],
          "realTimeUpdate": false,
          "read": {
              "getSource": 0,
              "condition": {
                  "dependentField": [],
                  "expr": ""
              }
          },
          "fType": 107,
          "copyValue": true,
          "help": "",
          "typeId": [
              "00000074",
              "00000076",
              "00000080",
              "00000081",
              "00000083",
              "00000084",
              "00000096",
              "00000104",
              "00000105"
          ],
          "relation": {
              "source": null,
              "localKey": "",
              "queryKey": null,
              "projectionKey": null,
              "expr": null
          },
          "dbConfig": {
              "collectionType": false,
              "dbType": 0,
              "source": "widgets",
              "idex": false,
              "primaryKey": "_id"
          },
          "orgs_id": [
              "00000040"
          ],
          "groups": [],
          "groups_id": [],
          "group": [],
          "systemField": false,
          "placeHolder": null,
          "logChanges": false,
          "createdAt": 1741678914,
          "createdBy": "00000011",
          "updatedAt": 1742447062,
          "updatedBy": "00000004",
          "state": 0,
          "accessControl": false,
          "access": {
              "view": [],
              "control": [],
              "crt": [],
              "updt": [],
              "dlt": []
          },
          "parentId": [],
          "value": null,
          "isDefault": false,
          "unit": {
              "value": null,
              "autoScalling": false,
              "resolution": null,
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
          "reqv": {
              "isRequired": false,
              "condition": {
                  "dependentField": [],
                  "expr": ""
              }
          },
          "chkv": {
              "isValueCheck": false,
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
          "childOf": [],
          "__v": 0,
          "access_view": true,
          "access_control": true
      }
  },
  "body": {
      "00070306": {
          "1240": {
              "valRepresentation": 34,
              "visibility": 1,
              "layout": {
                  "x": 0,
                  "y": 0,
                  "rows": 100,
                  "cols": 12,
                  "minCols": 2,
                  "maxCols": 12,
                  "minRows": 4,
                  "maxRows": 12
              },
              "theme": {
                  "font-weight": "500",
                  "font-size": "2.5rem",
                  "right": "0.5rem",
                  "bottom": "1rem",
                  "position": "relative"
              },
              "isVisible": true,
              "name": "Guage",
              "visible": {
                  "isVisible": true,
                  "condition": {
                      "dependentField": [],
                      "expr": ""
                  }
              },
              "fType": 109,
              "key": "GuageChart",
              "_id": "00070306",
              "fieldviews_id": "00067052",
              "edit": {
                  "isEditable": true,
                  "condition": {
                      "dependentField": [],
                      "expr": ""
                  }
              },
              "access_view": true,
              "access_control": true,
              "accessControl": false,
              "relation": {
                  "expr": null,
                  "source": null,
                  "localKey": "",
                  "queryKey": null,
                  "projectionKey": null,
                  "rfType": null
              }
          },
          "key": "GuageChart",
          "fieldviews_id": "00067052",
          "_id": "00070306",
          "name": "Guage",
          "valueType": 6,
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
          "updt": {
              "updateSource": 1,
              "sendToDevice": false,
              "conditionalSend": [],
              "condition": {
                  "dependentField": [],
                  "expr": ""
              }
          },
          "onDelete": {
              "dType": 4,
              "type": 0
          },
          "parsing": {
              "ui2db": {
                  "dependentField": [],
                  "parsing": null
              },
              "db2ui": {
                  "dependentField": [],
                  "parsing": "function parseGaugeWidgetData(data) {\n  // Default configurations\n  const defaultConfig = {\n    series: {\n      radius: \"90%\",\n      type: \"gauge\",\n      pointer: {\n        icon: 'path://M2.9,0.7L2.9,0.7c1.4,0,2.6,1.2,2.6,2.6v115c0,1.4-1.2,2.6-2.6,2.6l0,0c-1.4,0-2.6-1.2-2.6-2.6V3.3C0.3,1.9,1.4,0.7,2.9,0.7z',\n        width: '2%',\n        length: '80%',\n        offsetCenter: [0, '8%'],\n        itemStyle: {\n          color: \"auto\",\n        },\n      },\n    //   axisTick: {\n    //     distance: -30,\n    //     length: 8,\n    //     lineStyle: { color: '#fff', width: 2 },\n    //   },\n    //   splitLine: {\n    //     distance: -30,\n    //     length: 30,\n    //     lineStyle: { color: '#fff', width: 4 },\n    //   },\n      axisLabel: {\n        color: 'inherit',\n        distance: 15,\n        fontSize: 14,\n        formatter: \"function (value) {return value.toFixed(0);}\",\n      },\n      detail: {\n        valueAnimation: false,\n        color: 'inherit',\n        formatter: null, // To be set dynamically\n      },\n      min: 0,\n      max: 100,\n      splitNumber: 10,\n    },\n    axisLine: {\n      roundCap: true,\n      lineStyle: {\n        width: 10,\n        color: [], // To be dynamically calculated\n      },\n    },\n    tooltip: {\n      trigger: 'item',\n      show: true,\n    },\n  };\n\n  // Extract and assign values from data\n  const widgetData = data.widgetData || {};\n  const theme = widgetData.theme || [\"#67e0e3\", \"#37a2da\", \"#fd666d\"];\n  const thresholds = (widgetData.threshold || \"10,20,30\").split(\",\").map(Number);\n\n  const max = widgetData.options?.series?.max || defaultConfig.series.max;\n  const min = widgetData.options?.series?.min || defaultConfig.series.min;\n  const splitNumber = widgetData.options?.series?.splitNumber || defaultConfig.series.splitNumber;\n\n  // Calculate axisLine color array based on thresholds within the min-max range\n  const filteredThresholds = thresholds.filter((threshold) => threshold >= min && threshold <= max);\n\n  const axisLineColors = filteredThresholds.map((threshold, index) => {\n    const percentage = (threshold - min) / (max - min); // Normalize to the min-max range\n    return [percentage, theme[index] || \"#000\"];\n  });\n\n  // Ensure the last segment reaches 1 with the last theme color\n  axisLineColors.push([1, theme[axisLineColors.length] || \"#000\"]);\n\n  // Helper function to find the name in parameterFields\n  const findFieldName = (key, parameterFields) => {\n    const field = parameterFields.find((field) => field.key === key);\n    return field ? field.name : key; // Fallback to key if no match\n  };\n\n  // Helper function to assign units based on the key\n  const getUnit = (key) => {\n    if (key === 'temp1') return '°C'; // Degrees Celsius\n    if (key === 'hum1') return '%';  // Percentage\n    return ''; // Default empty unit\n  };\n\n  // Extract series data values from timeSeriesData\n  const seriesData = (data.timeSeriesData || []).map((device) => {\n    for (const [key, values] of Object.entries(device)) {\n      if (key !== 'id' && values?.value !== undefined) {\n        const name = findFieldName(key, data.parameterFields || []);\n        const unit = getUnit(key); // Get the unit for the key\n        return {\n          value: values.value || 0,\n          name, // Use the name from parameterFields\n          title: {\n            fontSize: 14,\n            offsetCenter: ['0%', '55%'],\n          },\n          detail: {\n            width: 40,\n            height: 14,\n            fontSize: 14,\n            color: '#fff',\n            backgroundColor: 'inherit',\n            offsetCenter: ['0%', '70%'],\n            borderRadius: 3,\n            formatter: `{value} ${unit}`, // Append the unit\n          },\n        };\n      }\n    }\n    return null; // Fallback\n  }).filter(Boolean); // Filter out any null values\n\n  // If no data in seriesData, return an empty object for series\n  const finalSeries = seriesData.length > 0 ? [{\n    ...defaultConfig.series,\n    min,\n    max,\n    center: ['50%', '55%'],\n    splitNumber,\n    axisLine: {\n      lineStyle: {\n        ...defaultConfig.axisLine.lineStyle,\n        color: axisLineColors,\n      },\n    },\n    data: seriesData,\n  }] : {\n    data: [], // Empty data array if no timeSeriesData\n  };\n\n  return {\n      theme:{\n        // cardHeaderColor:\"#D1F6F4\" \n        cardHeaderColor:data?.widgetData?.cardheadercolor === undefined ? '#D1F6F4' : data?.widgetData?.cardheadercolor\n      },\n    tooltip: widgetData.options?.tooltip || defaultConfig.tooltip,\n    series: finalSeries,\n  };\n}\n"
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
          "expr": {
              "user": "",
              "sys": "",
              "default": ""
          },
          "validation": [],
          "realTimeUpdate": true,
          "read": {
              "getSource": 0,
              "condition": {
                  "dependentField": [],
                  "expr": ""
              }
          },
          "fType": 109,
          "copyValue": false,
          "help": "",
          "typeId": [
              "00000076"
          ],
          "relation": {
              "expr": null,
              "source": null,
              "localKey": "",
              "queryKey": null,
              "projectionKey": null,
              "rfType": null
          },
          "dbConfig": {
              "collectionType": false,
              "dbType": 0,
              "source": "widgets",
              "primaryKey": "_id"
          },
          "orgs_id": [
              "00000040"
          ],
          "groups": [],
          "groups_id": [],
          "group": [],
          "systemField": false,
          "placeHolder": null,
          "logChanges": false,
          "createdAt": 1742383594,
          "createdBy": "00000068",
          "updatedAt": 1742383594,
          "updatedBy": "00000068",
          "state": 0,
          "accessControl": false,
          "access": {
              "view": [],
              "control": [],
              "crt": [],
              "updt": [],
              "dlt": []
          },
          "parentId": [],
          "value": null,
          "isDefault": false,
          "unit": {
              "value": null,
              "autoScalling": false,
              "resolution": null,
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
          "reqv": {
              "isRequired": false,
              "condition": {
                  "dependentField": [],
                  "expr": ""
              }
          },
          "chkv": {
              "isValueCheck": false,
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
          "childOf": [],
          "__v": 0,
          "access_view": true,
          "access_control": true
      }
  }
}
viewmapId:any
@Input() widgetTypeId!:any
element:any
// resourceId:any
  ngOnInit(){
    // if(this.router.url.includes('resourceId')){
    //     const params = new URLSearchParams(this.router.url.split('?')[1]);
    //     this.resourceId = params.get('resourceId');
    // }
        const userCredentails=this.commonService.getUserCredentials()
        // {
        //     "orgs_id": "00000040",
        //     "users_id": "00000090",
        //     "roles_id": "00000144",
        //     "source": "00057635",
        //     "viewType": 4,
        //     "type": "00000074"
        // }
        const navbarFields=this.commonService.getNavbarFields()
        console.log('preview init',navbarFields)
        let data={
            orgs_id:userCredentails.orgId,
            users_id:userCredentails.userId,
            roles_id:userCredentails.roleId,
            viewType:4,
            type:this.widgetTypeId,
            source:navbarFields['widgets']
        }
        this.backendService.getViewMap(data).subscribe((result:any)=>{
            this.viewmapId=result.result.viewmaps[0]['_id']
            this.element=result.result.viewmaps[0]['view']
            console.log("This is the data from getview", result,this.viewmapId,this.element)
        })
  }
}
