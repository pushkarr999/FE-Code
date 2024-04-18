import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomStyleDirectives } from './custom-style.directive';



@NgModule({
  declarations: [
    CustomStyleDirectives
  ],
  imports: [
    CommonModule,
  ],
  exports: [
    CustomStyleDirectives
  ]
})
export class DirectivesModule { }
