import { NgModule } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { MessageModule } from 'primeng/message';
import { ToolbarModule } from 'primeng/toolbar';
import { TagModule } from 'primeng/tag';
import { DropdownModule } from 'primeng/dropdown';
import { RippleModule } from 'primeng/ripple';
import { SidebarModule } from 'primeng/sidebar';
import { RadioButtonModule } from 'primeng/radiobutton';
import { InputSwitchModule } from 'primeng/inputswitch';

const MODULOS_PRIMENG = [ButtonModule, InputTextModule, InputTextareaModule,
  PasswordModule, CheckboxModule, TableModule, DialogModule, MessageModule,
  ToolbarModule, TagModule, DropdownModule, RippleModule, SidebarModule,
  RadioButtonModule, InputSwitchModule];

@NgModule({ imports: MODULOS_PRIMENG, exports: MODULOS_PRIMENG })
export class PrimengModule {}
