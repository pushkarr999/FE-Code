import { Component, ElementRef, Inject, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarRef } from '@angular/material/snack-bar';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { FileUploader, FileItem, ParsedResponseHeaders } from 'ng2-file-upload';
import { HttpClient, HttpEventType, HttpRequest } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import saveAs from 'file-saver';
import { ToasterComponent } from '../toaster/toaster.component';
import { REV_TYPE_ENUM } from 'src/app/utilities/constants/constants';
// import { error } from 'console';

const UPLOAD_URL = 'http://localhost:3000/upload';

@Component({
  selector: 'app-file-uploader-modal',
  templateUrl: './file-uploader-modal.component.html',
  styleUrls: ['./file-uploader-modal.component.scss'],
})
export class FileUploaderModalComponent {
  activatedRouteSubscription: any;

  constructor(
    // @Inject(MAT_DIALOG_DATA) public elementData: any,wwe
    private http: HttpClient,
    public dialogRef: MatDialogRef<FileUploaderModalComponent>,
    private commonService: CommonService,
    private snackBar: MatSnackBar,
    // private route: Router,
    private activatedRoute: ActivatedRoute,
    private backendService: BackendService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}

  closePolicyUC: { [key: string]: any } = {
    edit: { isEditable: true },
    name: '',
    '1240': {
      theme: {
        color: '#6C757D',
        '--button-background-color': '#EAF1F8',
        '--button-hover-color': '#DEE2E6',
        '--button-click-color': '#CED4DA',
        '--button-disabled-color': '#636363',
      },
      valRepresentation: 2,
      fIcon: 'modalcross',
      name: '',
      visibility: 1,
      edit: { isEditable: true },
      stroke: false,
      elementType: 11,
    },
  };

  REV_TYPE_ENUM = REV_TYPE_ENUM;
  collection!: string;

  errorOccured: boolean = false;
  returnData: any;
  files: any;
  addItems: boolean = true;
  removedFiles: any = [];
  allowMultiple: boolean = false;
  queueLimitExceeded: boolean = false;

  uploader!: FileUploader;
  hasBaseDropZoneOver = false;

  maxFiles: number = 10;

  ngOnInit() {
    this.allowMultiple =
      this.data.element.fType == this.REV_TYPE_ENUM['FILE']
        ? false
        : this.data.element.fType == this.REV_TYPE_ENUM['MULTIPLE_FILE']
          ? true
          : false;

    this.initializeUploader();

    this.files = this.data?.files;
    if (this.files?.length > 0) {
      this.addItems = false;
    }

    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
        }
      },
    );
  }

  checkIfTruncated(el: HTMLElement): boolean {
    return el.offsetWidth < el.scrollWidth;
  }

  close() {
    console.log('close called..');
    this.dialogRef.close();

    if (!this.addItems) {
      //resetting files data as close button is pressed
      this.files = this.data.files;
      this.removedFiles = [];
    }
  }

  goBack() {
    this.addItems = false;
    this.uploader.queue = [];
  }

  action() {
    //for add files page, to call api to upload files
    if (this.addItems) {
      if (this.uploader.queue.length > 0) {
        if (!this.errorOccured) {
          let fileData: any = [];
          this.uploader.queue.forEach((item) => {
            let dataItem: any = {};
            dataItem.name = item?.file?.name;
            // dataItem.size = item?.file?.size
            dataItem.type = item?.file?.type;
            fileData.push(dataItem);
          });
          const userCredentials = this.commonService.getUserCredentials();

          let payload = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            action: 0,
            data: fileData,
          };

          this.backendService.fileHandler(payload).subscribe(
            (result: any) => {
              this.uploadAllToS3(result.result, this.uploader.queue);
            },
            (error) => {
              this.showErrorToaster('Error', error.error?.name);
              console.log('error', error);
            },
          );

          console.log('final data', payload);
        } else {
          this.showInfoToaster(
            'Try Again',
            'Some Uploads were Failed. Please try again after closing this modal',
          );
        }
      } else {
        this.showInfoToaster('No Files in Queue', 'No Files to save');
        console.log('No Files to save');
      }
    }
    //save pressed at stored files list page after removing items
    else {
      if (this.removedFiles.length > 0) {
        let fileData: any = [];

        this.removedFiles.forEach((file: any) => {
          fileData.push({
            key: file.key,
          });
        });
        const userCredentials = this.commonService.getUserCredentials();

        let payload = {
          orgs_id: userCredentials.orgId,
          users_id: userCredentials.userId,
          roles_id: userCredentials.roleId,
          action: 2,
          data: fileData,
        };

        console.log('final data', payload);

        this.backendService.fileHandler(payload).subscribe(
          (result: any) => {
            console.log('deleted files', result);
            let filteredData: any;

            // Convert result.result to a Set of keys for fast lookup
            const resultKeys = new Set(
              result.result.map((res: any) => res.key),
            );

            if (this.data.element.fValue) {
              filteredData = this.data.element.fValue.filter(
                (element: any) => !resultKeys.has(element.key),
              );
            }

            let fields: any = {};

            fields[this.data.element.key] = filteredData;
            fields['_id'] = this.commonService.getResourceID();

            const userCredentials = this.commonService.getUserCredentials();
            const fieldData = {
              orgs_id: userCredentials.orgId,
              users_id: userCredentials.userId,
              roles_id: userCredentials.roleId,
              data: [fields],
              collection: this.collection,
              viewMapId: this.data.viewmapId.substring(0, 8),
              action: 1,
            };

            console.log('final update data', fieldData);

            this.backendService.updateAPI(fieldData).subscribe(
              (result: any) => {
                console.log('sucessfuly deleted', result);
                this.showSuccessToaster(
                  'Success',
                  'Successfully Deleted Files',
                );
                this.returnData = filteredData;
                this.dialogRef.close(this.returnData);
              },
              (error: any) => {
                this.showErrorToaster('Error', 'Failed to upload Files');
                console.log('error', error);
              },
            );
          },
          (error) => {
            this.showErrorToaster('Error', 'Failed to remove Files');
            console.log('error deleting', error);
          },
        );
      } else {
        this.showInfoToaster('No Changes', 'No Changes to Save');
        console.log('no changes');
      }
    }
  }

  download(file: any) {
    let fileData: any = {
      name: file.name,
      key: file.key,
    };
    const userCredentials = this.commonService.getUserCredentials();

    let payload = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      action: 1,
      data: [fileData],
    };
    console.log('final data', payload);

    this.backendService.fileHandler(payload).subscribe(
      (result: any) => {
        this.http
          .get(result.result[0].url, {
            observe: 'response', // Make sure to observe the full response including headers
            responseType: 'blob', // Ensure the response is of type blob (file content)
          })
          .subscribe((response: any) => {
            console.log('result', response);
            // Extract the Content-Disposition header
            const contentDisposition = response.headers.get(
              'Content-Disposition',
            );

            let filename = result.result[0].name; // Fallback to the name from your result if the header isn't present
            // If Content-Disposition header is present, try to extract the filename
            if (
              contentDisposition &&
              contentDisposition.indexOf('attachment') !== -1
            ) {
              const filenameMatch =
                contentDisposition.match(/filename="([^"]+)"/);
              if (filenameMatch && filenameMatch[1]) {
                filename = filenameMatch[1];
              }
            }
            // Now, save the file using the correct filename
            saveAs(response.body, filename);
          });
      },
      (error) => {
        this.showErrorToaster('Error', 'Failed to download Files');
        console.log('error downloading', error);
      },
    );
  }

  add() {
    if (this.files?.length >= this.maxFiles) {
      this.showErrorToaster(
        'File Limit Exceeded',
        'Cannot Add More Than 10 Files',
      );
    } else {
      this.addItems = true;
      this.files = this.data.files;
      this.removedFiles = [];
    }
  }

  removeAddedFile(fileItem: any) {
    console.log('file', fileItem);

    this.files = this.files.filter((file: any) => {
      if (file.key === fileItem.key) {
        this.removedFiles.push(file);
        return false; // don't keep it in the array
      }
      return true; // keep it
    });
  }

  fileOverBase(e: boolean): void {
    this.hasBaseDropZoneOver = e;
  }

  uploadToS3(presigned: any, fileItem: FileItem, index: any): Promise<any> {
    console.log('in uploadtos3');
    return new Promise((resolve, reject) => {
      console.log('callin http ', presigned, fileItem);
      const formData = new FormData();
      Object.entries(presigned.fields).forEach(([k, v]) => {
        formData.append(k, v as string);
      });
      formData.append('file', fileItem._file);
      const xhr = new XMLHttpRequest();
      console.log('callin htt2p ', formData, xhr, presigned, fileItem);
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percent = Math.round((event.loaded / event.total) * 100);
          this.uploader.queue[index].progress = percent;
        }
      };
      xhr.onload = () => {
        if (xhr.status === 204 || xhr.status === 200) {
          resolve({
            name: fileItem.file.name,
            size: fileItem.file.size,
            type: presigned.fields['Content-Type'],
            key: presigned.fields.key,
            createdAt: new Date().toISOString(),
          });
        } else {
          this.uploader.queue[index].isError = true;
          this.errorOccured = true;
          reject(
            new Error(
              `Failed to upload ${fileItem.file.name} key: ${presigned.key}`,
            ),
          );
        }
      };
      xhr.onerror = () => {
        this.uploader.queue[index].isError = true;
        this.errorOccured = true;
        reject(
          new Error(
            `XHR error for ${fileItem.file.name} key: ${presigned.key}`,
          ),
        );
      };
      xhr.open('POST', presigned.url, true);
      xhr.send(formData);
    });
  }

  uploadAllToS3(presignedList: any[], fileItems: FileItem[]) {
    console.log('succes', presignedList, fileItems);
    const uploadPromises: Promise<any>[] = [];

    presignedList.forEach((presigned, index) => {
      const fileItem = fileItems[index];
      const promise: any = this.uploadToS3(presigned, fileItem, index);
      uploadPromises.push(promise);
    });

    Promise.allSettled(uploadPromises).then((results) => {
      console.log('results', results);

      const successfulUploads = results
        .filter(
          (r): r is PromiseFulfilledResult<any> => r.status === 'fulfilled',
        )
        .map((r) => r.value);

      const failedUploads = results
        .map((r, i) => ({ status: r.status, key: presignedList[i].fields.key }))
        .filter((r) => r.status === 'rejected');

      console.log('Success:', successfulUploads);
      console.log('Failed:', failedUploads);

      let fields: any = {};

      if (this.data.element.fValue) {
        fields[this.data.element.key] = [
          ...this.data.element.fValue,
          ...successfulUploads,
        ];
      } else {
        fields[this.data.element.key] = successfulUploads;
      }

      fields['_id'] = this.commonService.getResourceID();

      const userCredentials = this.commonService.getUserCredentials();
      const fieldData = {
        orgs_id: userCredentials.orgId,
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        data: [fields],
        collection: this.collection,
        viewMapId: this.data.viewmapId.substring(0, 8),
        action: 1,
      };

      console.log('final update data', fieldData);

      this.backendService.updateAPI(fieldData).subscribe(
        (result: any) => {
          console.log(
            'sucess',
            result,
            successfulUploads.length,
            failedUploads.length,
          );
          this.returnData = fields[this.data.element.key];
          if (failedUploads?.length === 0 && successfulUploads?.length > 0) {
            this.showSuccessToaster('Success', 'Files Successfully Uploaded');
            this.dialogRef.close(this.returnData);
          } else if (
            failedUploads?.length > 0 &&
            successfulUploads?.length > 0
          ) {
            this.showSuccessToaster(
              'Partial Success',
              `${successfulUploads?.length} successful \n ${failedUploads?.length} unsuccessful`,
              true,
            );
          } else if (
            failedUploads?.length > 0 &&
            successfulUploads?.length === 0
          ) {
            this.showErrorToaster('Error', 'Failed to upload Files');
          }

          // if(failedUploads?.length>0)
        },
        (error: any) => {
          console.log('error', error);
          this.showErrorToaster('Error', 'Failed to upload Files');
        },
      );
    });
  }

  showSuccessToaster(title: string, message: string, warn?: boolean) {
    this.snackBar.openFromComponent(ToasterComponent, {
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      duration: 5000,
      data: {
        [warn ? 'isWarn' : 'isSuccess']: true,
        title: title,
        message: message,
      },
    });
  }
  showErrorToaster(title: string, message: string) {
    this.snackBar.openFromComponent(ToasterComponent, {
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      duration: 5000,
      data: {
        isError: true,
        title: title,
        message: message,
      },
    });
  }
  showInfoToaster(title: string, message: string) {
    this.snackBar.openFromComponent(ToasterComponent, {
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      duration: 5000,
      data: {
        isInfo: true,
        title: title,
        message: message,
      },
    });
  }

  initializeUploader() {
    this.uploader = new FileUploader({
      url: UPLOAD_URL,
      autoUpload: false,
      allowedMimeType: [
        'application/pdf', // .pdf
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
        'image/jpeg', // .jpg
        'image/png', // .png
        'image/svg+xml', // .svg
        'text/csv', // .csv
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
        'application/octet-stream', // .hex (generic binary file)
      ],
      maxFileSize: 10 * 1024 * 1024, // 10MB
      queueLimit: this.allowMultiple ? undefined : 1,
      removeAfterUpload: true,
    });

    this.uploader.onAfterAddingFile = (fileItem) => {
      // Manually set MIME type for .hex files if it's not detected
      const fileExtension = fileItem?.file?.name
        ?.split('.')
        .pop()
        ?.toLowerCase();
      if (fileExtension === 'hex') {
        fileItem.file.type = 'application/octet-stream'; // Set MIME type
      }

      // Check the total number of files, including files already selected and those added now
      const totalFiles =
        this.uploader.queue.length + (this.files ? this.files.length : 0);

      // If the total files exceed the maxFiles limit, remove the excess files
      if (totalFiles > this.maxFiles) {
        const excessFiles = totalFiles - this.maxFiles;

        // Remove the excess files from the uploader queue
        for (let i = 0; i < excessFiles; i++) {
          // Instead of using an invalid index, remove the last added file if the queue is full
          this.uploader.removeFromQueue(
            this.uploader.queue[this.uploader.queue.length - 1],
          );
        }

        // Show an error toast if files exceed the limit
        if (this.files != null && this.files.length > 0) {
          this.showErrorToaster(
            'File Limit Exceeded',
            `Max ${this.maxFiles} Files can be Uploaded. You can add only ${this.maxFiles - (this.files ? this.files.length : 0)} more files.`,
          );
        } else {
          this.showErrorToaster(
            'File Limit Exceeded',
            `Max ${this.maxFiles} Files can be Uploaded.`,
          );
        }
      }

      // Log the file type and name for debugging purposes
      console.log(
        `File added: ${fileItem.file.name}, Type: ${fileItem.file.type}`,
      );
    };

    this.uploader.onWhenAddingFileFailed = (item, filter, options) => {
      console.log(
        'error',
        filter,
        options,
        item,
        this.queueLimitExceeded,
        this.allowMultiple,
      );
      let errorMessage = 'Invalid file!';

      // Check if it's a file size issue
      if (filter.name === 'fileSize') {
        errorMessage = `File is too large. Max size is ${filter.maxSize / (1024 * 1024)} MB.`;
        // alert(errorMessage);
        this.showErrorToaster('Error', errorMessage);
      }

      // Check if it's a mime type issue
      if (filter.name === 'mimeType') {
        errorMessage = `Invalid file! Only JPEG,PNG,PDF,CSV,HEX files allowed below 10Mb .`;
        // alert(errorMessage);
        this.showErrorToaster('Error', errorMessage);
      }

      if (filter.name === 'queueLimit') {
        if (this.allowMultiple == false && this.queueLimitExceeded == false) {
          errorMessage = `You can only upload a Single file.`;
          // alert(errorMessage);
          this.showErrorToaster('Error', errorMessage);
        }
        if (this.allowMultiple) this.queueLimitExceeded = true;
      }
    };

    this.uploader.onAfterAddingAll = (files: any[]) => {
      console.log('all added');
      this.queueLimitExceeded = false;
    };

    this.uploader.onSuccessItem = (
      item: FileItem,
      response: string,
      status: number,
      headers: ParsedResponseHeaders,
    ) => {
      console.log('Upload success:', item, response);
      // Save metadata here if needed
    };
  }
}
