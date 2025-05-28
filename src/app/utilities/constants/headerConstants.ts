export const LISTVIEW_FIELDVIEW: any = {
  textTitle: {
    '1240': {
      visibility: 1,
      theme: {
        'font-size': '16px !important',
        'font-weight': '500 !important',
        'line-height': '20.8px !important',
        color: '#212529 !important',
        'margin-right': '1.5rem !important',
        'margin-left': '1.5rem !important',
      },
      isVisible: true,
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
  },
  addButton: {
    '1240': {
      valRepresentation: 2,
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
  },
  actionButton: {
    access_view: true,
    name: 'Action',
    '1240': {
      fIcon: 'settings',
      visible: {
        isVisible: true,
      },
      theme: {
        border: '#6C757D 1px solid !important',
        'margin-left': '24px',
        width: '104px !important',
        height: '32px !important',
        'border-radius': '4px !important',
        color: '#6C757D',
        'font-family': 'Poppins',
        stroke: '#6C757D !important',
      },
      isVisible: false,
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
  },
  removeButton: {
    name: 'Remove',

    '1240': {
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
      },
      isVisible: true,
    },
  },
  toggleEditMode: {
    edit: {
      isEditable: true,
    },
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
        'margin-inline': '20px',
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

      visibility: 2,
    },
  },
  addWidget: {
    '1240': {
      fIcon: 'fullscreen',
      visibility: 2,
      valRepresentation: 2,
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
      },
      isVisible: true,
      name: 'Device Name',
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
      valRepresentation: 2,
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
  },
  fetch: {
    name: 'Fetch',

    '1240': {
      fIcon: 'fetch',
      visibility: 2,
      theme: {
        width: '72px !important',
        height: '32px !important',
        color: '#326EE9',
        'font-family': 'Poppins',
        stroke: '#326EE9 !important',
        'margin-left': '12px',
        gap: '3px',
      },
      valRepresentation: 2,
      isVisible: true,
      name: 'Fetch',
      cta: {
        click: {
          detail: {
            url: 'globalFetch',
          },
          type: 0,
        },
      },
    },
  },
};
