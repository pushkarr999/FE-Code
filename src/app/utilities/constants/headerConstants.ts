export const LISTVIEW_FIELDVIEW: any = {
  textTitle: {
    '1240': {
      visibility: 1,
      theme: {
        'font-size': '16px !important',
        'font-weight': '500 !important',
        'line-height': '20.8px !important',
        color: 'var(--text-body-1-color) !important',
        'margin-right': '1.5rem !important',
        'margin-left': '1.5rem !important',
      },
      isVisible: true,
    },
    edit: {
      isEditable: true,
    },
  },
  searchBox: {
    page_type: '',
    '1240': {
      visibility: 1,
      theme: {
        'background-color': 'blue',
      },

      fIcon: 'filter',
    },

    fIcon: 'filter',
    visible: {
      isVisible: true,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    edit: {
      isEditable: true,
    },
  },
  addButton: {
    '1240': {
      valRepresentation: 68,
      fIcon: 'addIcon',
      theme: {
        border: '#326EE9 1px solid !important',
        'margin-left': '24px',
        width: '80px !important',
        height: '32px !important',
        'border-radius': '4px !important',
        color: '#326EE9',
        'font-family': 'Poppins',
        stroke: '#326EE9 !important',
      },
      isVisible: true,
      cta: {
        click: {
          type: 1,
          detail: {
            url: 'addRecord',
            view: 'detail',
            data: {
              params: {
                resourceId: 'addRecord',
                collection: {
                  key: 'roleaccess',
                  _id: '00070022',
                },
              },
            },
          },
        },
      },
    },
    name: 'Add',
    cta: {
      click: {
        type: 1,
        detail: {
          url: 'addRecord',
          view: 'detail',
          data: {
            params: {
              resourceId: 'addRecord',
              collection: {
                key: 'roleaccess',
                _id: '00070022',
              },
            },
          },
        },
      },
    },
    edit: {
      isEditable: true,
    },
  },
  actionButton: {
    access_view: true,
    name: 'Action',
    fieldviews_id: 'actionButton',
    // valRepresentation: 68,
    '1240': {
      valRepresentation: 69,
      fIcon: 'settings',
      visible: {
        isVisible: true,
      },
      theme: {
        border: '#6C757D 1px solid !important',
        width: '104px !important',
        height: '32px !important',
        'border-radius': '4px !important',
        color: '#6C757D',
        'font-family': 'Poppins',
        stroke: '#6C757D !important',
      },
      isVisible: true,
    },
    cta: {
      click: {
        type: 0,
        detail: {
          url: '',
        },
      },
    },
    affected: [
      {
        action: [0, 2],
        dependentFields: ['00055657', '00055666'],
        expr: "function editable(data) {\n    let isVisible = false;\n   const checkChilds = (item) => {\n        if (item.check !== undefined) {\n            return item.check;\n        }\n        if (item.childs && item.childs.data) {\n            for (let child of item.childs.data) {\n                if (checkChilds(child)) {\n                    return true;\n                }\n            }\n        }\n        return false;\n    };\n\n    if (data.listTable) {\n        isVisible = data.listTable.some(row => checkChilds(row));\n    }\n\n    const returnValue = { '1240.isVisible': isVisible };\n    console.log('$actionButtonHide', data, returnValue);\n    return returnValue;\n}\n",
      },
    ],
    edit: {
      isEditable: true,
    },
  },
  removeButton: {
    name: 'Remove',
    key: 'removeAction',
    '1240': {
      key: 'removeAction',
      theme: {
        color: 'var(--body-regular)',
        display: 'flex',
        'justify-items': 'flex-start',
        'justify-content': 'flex-start !important',
      },
      layout: {
        x: 0,
        y: 0,
        cols: 1,
        rows: 1,
      },
      cta: {
        click: {
          type: 0,
          detail: {
            url: 'remove',
          },
        },
      },
      visible: {
        isVisible: true,
      },
      valRepresentation: 2,
      fIcon: '',
      isVisible: true,
    },
    cta: {
      click: {
        type: 0,
        detail: {
          url: 'remove',
          view: '',
        },
      },
    },
    edit: {
      isEditable: true,
    },
  },
};

export const GRAPHICAL_FIELVIEW: any = {
  name: {
    '1240': {
      visibility: 3,
      theme: {
        'font-size': '16px !important',
        'font-weight': '500 !important',
        'line-height': '20.8px !important',
        color: '#212529 !important',
        'margin-right': '1.5rem !important',
        'margin-left': '1.5rem !important',
        height: '100%',
        display: 'flex',
        'align-items': 'end',
      },
      isVisible: true,
    },
    edit: {
      isEditable: true,
    },
  },
  toggleEditMode: {
    cta: {
      click: {
        type: 0,
        detail: {
          url: 'toggleEditWidget',
        },
      },
    },
    '1240': {
      theme: {
        'margin-left': '20px',
        'margin-right': '-18px',
      },
      edit: {
        isEditable: true,
      },
      isVisible: true,
      cta: {
        click: {
          type: 0,
          detail: {
            url: 'toggleEditWidget',
          },
        },
      },

      visibility: 3,
    },
    edit: {
      isEditable: true,
    },
  },
  saveDashboard: {
    '1240': {
      fIcon: 'saveBlue',
      visibility: 2,
      valRepresentation: 68,
      name: 'Add',
      theme: {
        border: '#326EE9 1px solid !important',
        'margin-left': '24px',
        width: '72px !important',
        height: '32px !important',
        'border-radius': '4px !important',
        color: '#326EE9',
        'font-family': 'Poppins',
        stroke: '#326EE9 !important',
      },
      isVisible: false,
      cta: {
        click: {
          type: 0,
          detail: {
            url: 'saveDashboard',
          },
        },
      },
    },
    name: 'Save',
    edit: {
      isEditable: true,
    },
  },
  addWidget: {
    '1240': {
      fIcon: 'fullscreenButton',
      visibility: 2,
      valRepresentation: 69,
      name: 'Full Screen',
      theme: {
        border: '#326EE9 1px solid !important',
        'padding-inline': '20px',
        height: '32px !important',
        'border-radius': '4px !important',
        color: '#326EE9',
        'font-family': 'Poppins',
        stroke: '#326EE9 !important',
        gap: '8px',
      },
      isVisible: true,
      cta: {
        click: {
          type: 0,
          detail: {
            url: 'fullScreen',
          },
        },
      },
    },
    name: 'Full Screen',
    edit: {
      isEditable: true,
    },
  },
};

export const DETAIL_FIELDVIEW: any = {
  name: {
    '1240': {
      visibility: 3,
      theme: {
        'font-size': '16px !important',
        'font-weight': '500 !important',
        'line-height': '20.8px !important',
        color: '#212529 !important',
        'margin-right': '1.5rem !important',
        'margin-left': '1.5rem !important',
        height: '100%',
        display: 'flex',
        'align-items': 'end',
      },
      isVisible: true,
      name: 'Device Name',
    },
    edit: {
      isEditable: true,
    },
  },
  save: {
    name: 'Save',

    '1240': {
      fIcon: 'saveBlue',
      visibility: 2,
      theme: {
        border: '#326EE9 1px solid !important',
        width: '72px !important',
        height: '32px !important',
        'border-radius': '4px !important',
        color: '#326EE9',
        'font-family': 'Poppins',
        stroke: '#326EE9 !important',
        'margin-left': '1.5rem',
        'margin-right': '1.5rem',
      },
      valRepresentation: 68,
      isVisible: true,
      name: 'Save',
      cta: {
        click: {
          type: 0,
          detail: {
            url: 'addResource',
          },
        },
      },
    },
    edit: {
      isEditable: true,
    },
  },
  changePassword: {
    name: 'Change Password',
    '1240': {
      valRepresentation: 2,
      fIcon: 'changePassword',
      visible: {
        isVisible: true,
      },

      theme: {
        width: '150px !important',
        height: '32px !important',
        color: '#326EE9',
        'font-family': 'Poppins',
        fill: '#326EE9 !important',
        gap: '3px',
      },
      isVisible: true,

      cta: {
        click: {
          detail: {
            url: 'changePassword',
          },
          type: 0,
        },
      },
    },

    cta: {
      click: {
        detail: {
          url: 'changePassword',
        },
        type: 0,
      },
    },
    edit: {
      isEditable: true,
    },
  },

  export: {
    name: 'Export',
    '1240': {
      valRepresentation: 69,
      visible: {
        isVisible: true,
      },
      theme: {
        height: '32px !important',
        color: '#326EE9',
        'font-family': 'Poppins',
        stroke: '#326EE9 !important',
        'margin-left': '12px',
        gap: '3px',
      },
      isVisible: true,
      cta: {
        click: {
          detail: {
            url: 'exportDetail',
          },
          type: 0,
        },
      },
    },
    edit: {
      isEditable: true,
    },
  },
  fetch: {
    name: 'Update',
    '1240': {
      cta: {
        click: {
          detail: {
            url: 'updateAsset',
          },
          type: 0,
        },
      },
      valRepresentation: 69,
      fIcon: 'update',
      visible: {
        isVisible: true,
      },
      theme: {
        height: '32px !important',
        color: '#326EE9',
        'font-family': 'Poppins',
        stroke: '#326EE9 !important',
        'margin-left': '12px',
        gap: '3px',
      },
      isVisible: true,
    },
    edit: {
      isEditable: true,
    },
  },
  publishAsset: {
    name: 'Publish',
    '1240': {
      valRepresentation: 69,
      fIcon: 'publish',
      cta: {
        click: {
          type: 0,
          detail: {
            url: 'publishAsset',
          },
        },
      },
      theme: {
        width: '87px !important',
        height: '32px !important',
        'border-radius': '4px !important',
        color: '#326EE9',
        'font-family': 'Poppins',
        stroke: '#326EE9 !important',
      },
      visible: {
        isVisible: true,
      },
      isVisible: true,
    },
    affected: [
      {
        action: [0],
        dependentFields: ['00022631'],
        expr: 'function editable(data){\n   let isEdit = true;\n    if(data[\'_id\'] == null){\n        isEdit = false\n    }\n  const returnValue={"edit.isEditable": isEdit,"1240.isVisible": isEdit};  console.log(\'$tabHIDE\',data,returnValue);  return returnValue \n}',
      },
    ],
    edit: {
      isEditable: true,
    },
  },
  navigatetoDetail: {
    name: 'Detail',
    '1240': {
      valRepresentation: 69,
      visible: {
        isVisible: true,
      },

      cta: {
        click: {
          type: 0,
          detail: {
            url: 'navigateToDeviceDetailPage',
          },
        },
      },
      theme: {
        height: '32px !important',
        'border-radius': '4px !important',
        color: '#326EE9',
        'font-family': 'Poppins',
        stroke: '#326EE9 !important',
        'margin-right': '1.5rem',
        width: '96px !important',
      },
      isVisible: true,
    },
    edit: {
      isEditable: true,
    },
  },
};
