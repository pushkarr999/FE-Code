import { Injectable } from '@angular/core';
import { Subject, BehaviorSubject, Observable } from 'rxjs';
import { io, Socket } from 'socket.io-client';
import { CommonService } from '../commonServices/common.service';
import {
  changeDataInPolicy,
  makeGridsterPolicy,
  applyAffectee,
  isNotPresent,
  parseTypeSelectionAndM2MField,
  isPresent,
} from 'src/app/utilities/helpers';
import { CONFIG } from 'src/app/utilities/constants/constants';

@Injectable({
  providedIn: 'root',
})
export class SocketService {
  constructor() {}
  nameSpaceConnected: any = '';
  socket!: ReturnType<typeof io>;
  rooms: any[] = [];
  isDisconnected = false;
  public message$: BehaviorSubject<string> = new BehaviorSubject('');

  public emitDataListener = new Subject<any>();

  setSocket(socket: any) {
    this.socket = socket;
  }
  getSocket() {
    return this.socket;
  }
  connect(
    commonService: CommonService,
    nameSpace: string,
    roomId: string = '',
    tableData: any = {},
    fValue: any = {},
    columnData: any = {},
    realTimeUpdate: any = true,
  ): any {
    // console.log(
    //   '$Socket CONNECTING  ',
    //   tableData,
    //   columnData,
    //   fValue,
    //   nameSpace,
    // );
    if (this.nameSpaceConnected != nameSpace) {
      // if (this.socket) this.socket.disconnect();

      let socketUrl =
        window.location.protocol + '//' + window.location.hostname;
      if (
        window.location.hostname == 'localhost' ||
        window.location.hostname.includes('192.168.') ||
        window.location.hostname.includes('172.16')
      ) {
        socketUrl = 'https://app.eazyiot.in';
        // socketUrl = 'http://localhost:3000/';
      }
      // this.socket = io(socketUrl, {
      //   transports: ['websocket'], // Only allow WebSocket transport
      //   upgrade: false, // Disable upgrading from polling to WebSocket
      // });
      this.nameSpaceConnected = nameSpace;
    }
    const connectedRoom = roomId;
    //! Commenting this for now
    // if(realTimeUpdate){
    // this.joinRoom(roomId ? nameSpace + '_' + roomId : nameSpace, this.socket);
    // }
    this.socket.on('connect_error', (err) => {
      console.error('$Socket got Connection Error:', err);
    });
    this.socket.off('connect');
    this.socket.on('connect', () => {
      console.log('$Socket got connected here');
      if (this.isDisconnected) {
        //reconnect logic here
        console.log('$Socket got disconnected connecting again ');
        for (let room of this.rooms) {
          this.joinRoom(room, this.socket);
        }
        this.isDisconnected = false;
      }
    });

    this.socket.on('disconnect', (reason) => {
      console.warn('$Socket got Disconnected:', reason);
      this.isDisconnected = true;
    });

    this.socket.on('reconnect', () => {
      console.log('$Socket got reconnected here ');
    });
    // if (Object.keys(tableData).length > 0) {
    //   this.socket.on('commonServiceEmitter', (message) => {
    //     // console.log('RECIVED SOCKET:', message.data?.data, fValue);

    //     if (
    //       isNotPresent(message.data?.data) ||
    //       message.data?.data._id !== connectedRoom
    //     ) {
    //       return;
    //     } else {
    //       const dataKey = Object.keys(message.data?.data);
    //       const tableKeys = Object.keys(tableData);
    //       const ignoreKeys = ['_id', 'inpr'];
    //       const shouldRun = dataKey.some(
    //         (item) => tableKeys.includes(item) && !ignoreKeys.includes(item)
    //       );
    //       // console.log('Should Run?', shouldRun, dataKey, tableKeys);
    //       if (shouldRun) {
    //         dataKey.forEach((key) => {
    //           tableData[key] = message.data?.data[key];
    //         });

    //         Object.values(columnData).forEach((col: any) => {
    //           const valueReturn: any = parseTypeSelectionAndM2MField(
    //             col,
    //             tableData,
    //             true
    //           );
    //           fValue[col.key as string] = valueReturn;
    //         });

    //         if (isPresent(columnData)) {
    //           columnData = structuredClone(columnData);
    //         }

    //         commonService?.setTableCardValueChanges({});
    //         // console.log('Updated Data', columnData, tableData, fValue);
    //         commonService?.setTableValueChanges(tableData);
    //       }
    //     }
    //   });
    // }
    if (Object.keys(tableData).length > 0) {
      this.socket.on('commonServiceEmitter', (message) => {
        // Fast rejection first
        if (!message.data?.data || message.data.data._id !== connectedRoom)
          return;

        const messageData = message.data.data; // Cache reference
        const messageKeys = Object.keys(messageData);
        const tableKeys = Object.keys(tableData);
        const ignoreKeys: any = { _id: 1, inpr: 1 }; // Object for O(1) lookups

        // Optimized check for relevant keys
        let shouldRun = false;
        for (let i = 0; i < messageKeys.length; i++) {
          const key = messageKeys[i];
          if (!ignoreKeys[key] && tableKeys.includes(key)) {
            shouldRun = true;
            break; // Exit early if any relevant key found
          }
        }

        if (shouldRun) {
          // Direct assignment without extra loops
          for (const key in messageData) {
            if (!ignoreKeys[key] && tableData.hasOwnProperty(key)) {
              tableData[key] = messageData[key];
            }
          }

          // Optimized column processing
          const columnValues = Object.values(columnData);
          const fValueUpdates: Record<string, any> = {};

          for (let i = 0; i < columnValues.length; i++) {
            const col = columnValues[i] as any;
            fValueUpdates[col.key] = parseTypeSelectionAndM2MField(
              col,
              tableData,
              true,
            );
          }

          // Single assignment to fValue
          Object.assign(fValue, fValueUpdates);

          // Avoid cloning unless absolutely necessary
          if (isPresent(columnData)) {
            columnData = { ...columnData }; // Shallow clone only
          }

          // Group service calls
          commonService?.setTableCardValueChanges({});
          commonService?.setTableValueChanges(tableData);
        }
      });
    } else {
      this.socket.on('commonServiceEmitter', (message) => {
        // console.log('RECIVED SOCKET:', message);
        if (isNotPresent(message.data) || isNotPresent(message.data.data)) {
          return;
        } else {
          const typeSpecificPolicy: any = commonService.getGridsterPolicy();
          const genericPolicy: any = commonService.getGenericGridsterPolicy();
          if (genericPolicy) {
            if (genericPolicy['header'])
              changeDataInPolicy(
                genericPolicy['header'],
                message.data.data,
                commonService,
              );
            if (genericPolicy['body'])
              changeDataInPolicy(
                genericPolicy['body'],
                message.data.data,
                commonService,
              );
            if (genericPolicy['footer'])
              changeDataInPolicy(
                genericPolicy['footer'],
                message.data.data,
                commonService,
              );
          }
          if (typeSpecificPolicy) {
            if (typeSpecificPolicy['header'])
              changeDataInPolicy(
                typeSpecificPolicy['header'],
                message.data.data,
                commonService,
              );
            if (typeSpecificPolicy['body'])
              changeDataInPolicy(
                typeSpecificPolicy['body'],
                message.data.data,
                commonService,
              );

            if (typeSpecificPolicy['footer'])
              changeDataInPolicy(
                typeSpecificPolicy['footer'],
                message.data.data,
                commonService,
              );

            // makeGridsterPolicy(
            //   typeSpecificPolicy['header'],
            //   viewInformation.typeSpecific.fields,
            //   viewInformation.typeSpecific.fieldViews,
            //   message.data
            // );
            // makeGridsterPolicy(
            //   typeSpecificPolicy['body'],
            //   viewInformation.typeSpecific.fields,
            //   viewInformation.typeSpecific.fieldViews,
            //   message.data
            // );
            // makeGridsterPolicy(
            //   typeSpecificPolicy['footer'],
            //   viewInformation.typeSpecific.fields,
            //   viewInformation.typeSpecific.fieldViews,
            //   message.data
            // );
          }

          this.emitData(message.data);
        }
      });
    }

    return this.socket;
    // }
  }
  sendMessage(message: any, roomId: string, socket: Socket) {
    socket.emit('message', { roomId, message });
  }
  joinRoom(roomId: string, socket: Socket) {
    // console.log('$socket, join room', roomId, socket);
    const roomidx = this.rooms.findIndex((r) => r == roomId);
    if (roomidx == -1) {
      this.rooms.push(roomId);
    }
    socket.emit('joinRoom', roomId);
  }
  leaveRoom = (roomId: string, socket: Socket) => {
    // console.log('$socket, leave room', roomId, socket);
    if (socket) {
      socket.emit('leaveRoom', roomId);
      let copyOfRooms = [...this.rooms];
      const roomIdx = copyOfRooms.findIndex((r) => r == roomId);
      if (roomIdx != -1) {
        copyOfRooms.splice(roomIdx, 1);
        this.rooms = [...copyOfRooms];
      }
      // socket.off('commonServiceEmitter');
    }
    // this.socket.disconnect()
  };

  emitData(data: any) {
    this.emitDataListener.next(data);
  }
  getEmitDataListener() {
    return this.emitDataListener.asObservable();
  }
}
