import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { io, Socket } from 'socket.io-client';
import { CommonService } from '../commonServices/common.service';
import {
  changeDataInPolicy,
  makeGridsterPolicy,
  applyAffectee,
} from 'src/app/utilities/helpers';

@Injectable({
  providedIn: 'root',
})
export class SocketService {
  constructor() {}
  nameSpacesConnected: any = [];

  public message$: BehaviorSubject<string> = new BehaviorSubject('');
  connect(
    commonService: CommonService,
    nameSpace: string,
    roomId: string,
  ): any {
    console.log('$Socket CONNECTING  ', nameSpace, roomId);
    if (!this.nameSpacesConnected.includes(nameSpace)) {
      const socket = io('http://192.168.1.50:3000/' + nameSpace, {
        transports: ['websocket'], // Only allow WebSocket transport
        upgrade: false, // Disable upgrading from polling to WebSocket
      });

      this.joinRoom(roomId, socket);
      socket.on('connect_error', (err) => {
        console.error('$Socket Connection Error:', err);
      });

      socket.on('disconnect', (reason) => {
        console.warn('$Socket Disconnected:', reason);
      });
      socket.on('message', (message) => {
        const typeSpecificPolicy: any = commonService.getGridsterPolicy();
        const genericPolicy: any = commonService.getGenericGridsterPolicy();
        console.log(
          'RECEIVED Message ',
          message,
          typeSpecificPolicy,
          genericPolicy,
        );
        if (genericPolicy) {
          changeDataInPolicy(
            genericPolicy['header'],
            message.data,
            commonService,
          );
          changeDataInPolicy(
            genericPolicy['body'],
            message.data,
            commonService,
          );
          changeDataInPolicy(
            genericPolicy['footer'],
            message.data,
            commonService,
          );

          // makeGridsterPolicy(
          //   genericPolicy['header'],
          //   viewInformation.generic.fields,
          //   viewInformation.generic.fieldViews,
          //   message.data
          // );
          // makeGridsterPolicy(
          //   genericPolicy['body'],
          //   viewInformation.generic.fields,
          //   viewInformation.generic.fieldViews,
          //   message.data
          // );
          // makeGridsterPolicy(
          //   genericPolicy['footer'],
          //   viewInformation.generic.fields,
          //   viewInformation.generic.fieldViews,
          //   message.data
          // );
        }
        if (typeSpecificPolicy) {
          changeDataInPolicy(
            typeSpecificPolicy['header'],
            message.data,
            commonService,
          );
          changeDataInPolicy(
            typeSpecificPolicy['body'],
            message.data,
            commonService,
          );
          changeDataInPolicy(
            typeSpecificPolicy['footer'],
            message.data,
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
        // this.socket.disconnect();
      });
      return socket;
    }
  }
  sendMessage(message: any, roomId: string, socket: Socket) {
    socket.emit('message', { roomId, message });
  }
  joinRoom = (roomId: string, socket: Socket) => {
    console.log('$socket, join room', roomId, socket);
    socket.emit('joinRoom', roomId);
  };
  leaveRoom = (roomId: string, socket: Socket) => {
    console.log('$socket, join room', roomId, socket);
    socket.emit('leaveRoom', roomId);
  };
}
