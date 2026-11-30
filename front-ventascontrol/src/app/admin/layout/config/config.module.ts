import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PrimengModule } from '../../../primeng/primeng.module';
import { AppConfigComponent } from './app.config.component';

@NgModule({
  imports: [CommonModule, FormsModule, PrimengModule],
  declarations: [AppConfigComponent],
  exports: [AppConfigComponent]
})
export class AppConfigModule {}
