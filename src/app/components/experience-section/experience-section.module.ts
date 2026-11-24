/**
 * ARCHIVO: src/app/components/experience-section/experience-section.module.ts
 * 
 * DESCRIPCIÓN:
 * Módulo para la sección Experience con lazy loading.
 * Configuración de rutas y dependencias del componente.
 */

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular/lazy';
import { RouterModule, Routes } from '@angular/router';

import { ExperienceSectionComponent } from './experience-section.component';
import { FooterModule } from '../footer/footer.module';

const routes: Routes = [
  {
    path: '',
    component: ExperienceSectionComponent
  }
];

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    RouterModule.forChild(routes),
    FooterModule
  ],
  declarations: [ExperienceSectionComponent]
})
export class ExperienceSectionModule { }