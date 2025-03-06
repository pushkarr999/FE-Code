import { ErrorHandler, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { AuthGuard } from './core/modules/auth/auth-guard';
import { GridstackModule } from 'gridstack/dist/angular';
import { AuthInterceptorService } from './core/modules/auth/auth-interceptor';
import { MatMenuModule } from '@angular/material/menu';
import { ChunkNotFound } from './core/commonServices/chunkNotFound.service';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    RouterModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    GridstackModule,
    MatMenuModule,
  ],
  providers: [
    { provide: LocationStrategy, useClass: HashLocationStrategy },
    { provide: AuthGuard },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptorService,
      multi: true,
    },
    {
      provide: ErrorHandler,
      useClass: ChunkNotFound,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
