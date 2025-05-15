import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { Subject, BehaviorSubject } from 'rxjs';
import { io } from 'socket.io-client';
import { changeDataInPolicy, isNotPresent, parseTypeSelectionAndM2MField, isPresent, } from 'src/app/utilities/helpers';
let SocketService = class SocketService {
    constructor() {
        this.nameSpaceConnected = '';
        this.rooms = [];
        this.message$ = new BehaviorSubject('');
        this.emitDataListener = new Subject();
        this.leaveRoom = (roomId, socket) => {
            // console.log('$socket, leave room', roomId, socket);
            if (socket) {
                socket.emit('leaveRoom', roomId);
                // socket.off('commonServiceEmitter');
            }
            // this.socket.disconnect()
        };
    }
    connect(commonService, nameSpace, roomId = '', tableData = {}, fValue = {}, columnData = {}) {
        // console.log('$Socket CONNECTING  ', nameSpace, roomId);
        if (this.nameSpaceConnected != nameSpace) {
            if (this.socket)
                this.socket.disconnect();
            let socketUrl = window.location.protocol + '//' + window.location.hostname;
            if (window.location.hostname == 'localhost' ||
                window.location.hostname.includes('192.168.1.29')) {
                socketUrl = 'https://app.eazyiot.in/';
            }
            this.socket = io(socketUrl, {
                transports: ['websocket'], // Only allow WebSocket transport
                upgrade: false, // Disable upgrading from polling to WebSocket
            });
            this.nameSpaceConnected = nameSpace;
        }
        const connectedRoom = roomId;
        this.joinRoom(roomId ? nameSpace + '_' + roomId : nameSpace, this.socket);
        this.socket.on('connect_error', (err) => {
            console.error('$Socket Connection Error:', err);
        });
        this.socket.on('disconnect', (reason) => {
            // console.warn('$Socket Disconnected:', reason);
        });
        if (Object.keys(tableData).length > 0) {
            this.socket.on('commonServiceEmitter', (message) => {
                // console.log('RECIVED SOCKET:', message);
                if (isNotPresent(message.data) || message.data._id !== connectedRoom) {
                    return;
                }
                else {
                    const dataKey = Object.keys(message.data);
                    const tableKeys = Object.keys(tableData);
                    const ignoreKeys = ['_id', 'inpr'];
                    const shouldRun = dataKey.some((item) => tableKeys.includes(item) && !ignoreKeys.includes(item));
                    if (shouldRun) {
                        dataKey.forEach((key) => {
                            tableData[key] = message.data[key];
                        });
                        Object.values(columnData).forEach((col) => {
                            const valueReturn = parseTypeSelectionAndM2MField(col, tableData, true);
                            fValue[col.key] = valueReturn;
                        });
                        if (isPresent(columnData)) {
                            columnData = structuredClone(columnData);
                        }
                        commonService?.setTableCardValueChanges({});
                    }
                }
            });
        }
        else {
            this.socket.on('commonServiceEmitter', (message) => {
                console.log('RECIVED SOCKET:', message);
                if (isNotPresent(message.data)) {
                    return;
                }
                else {
                    const typeSpecificPolicy = commonService.getGridsterPolicy();
                    const genericPolicy = commonService.getGenericGridsterPolicy();
                    if (genericPolicy) {
                        if (genericPolicy['header'])
                            changeDataInPolicy(genericPolicy['header'], message.data, commonService);
                        if (genericPolicy['body'])
                            changeDataInPolicy(genericPolicy['body'], message.data, commonService);
                        if (genericPolicy['footer'])
                            changeDataInPolicy(genericPolicy['footer'], message.data, commonService);
                    }
                    if (typeSpecificPolicy) {
                        if (typeSpecificPolicy['header'])
                            changeDataInPolicy(typeSpecificPolicy['header'], message.data, commonService);
                        if (typeSpecificPolicy['body'])
                            changeDataInPolicy(typeSpecificPolicy['body'], message.data, commonService);
                        if (typeSpecificPolicy['footer'])
                            changeDataInPolicy(typeSpecificPolicy['footer'], message.data, commonService);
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
    sendMessage(message, roomId, socket) {
        socket.emit('message', { roomId, message });
    }
    joinRoom(roomId, socket) {
        // console.log('$socket, join room', roomId, socket);
        socket.emit('joinRoom', roomId);
    }
    emitData(data) {
        this.emitDataListener.next(data);
    }
    getEmitDataListener() {
        return this.emitDataListener.asObservable();
    }
};
SocketService = __decorate([
    Injectable({
        providedIn: 'root',
    })
], SocketService);
export { SocketService };
//# sourceMappingURL=socketService.js.map