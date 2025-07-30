import { HttpClient } from '@angular/common/http';
import { Component, Input } from '@angular/core';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-image',
  templateUrl: './image.component.html',
  styleUrls: ['./image.component.scss'],
})
export class ImageComponent {
  @Input() element!: any;
  isDarkMode: boolean = false;

  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private http: HttpClient,
  ) {}

  ngOnInit() {
    // this.download({});
    if(localStorage.getItem('theme') == 'dark'){
      this.isDarkMode = true;
    }
    

  }
  download(file: any) {
    let fileData: any = {
      name: 'NMIA Logo.png',
      key: 'uploads/00000039/c1adbd72-82da-479c-b248-367439814b22-nmia-logo.png',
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
            // saveAs(response.body, filename);
          });
      },
      (error) => {
        console.log('error downloading', error);
      },
    );
  }
}
