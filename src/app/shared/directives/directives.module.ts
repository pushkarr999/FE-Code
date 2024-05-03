import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomStyleDirectives } from './custom-style.directive';
import { MainModule } from 'src/app/core/modules/main/main.module';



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
