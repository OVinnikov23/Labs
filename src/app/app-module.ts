import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from './app-routing-module'; // Якщо він є

// УВАГА: Тут шляхи до твоїх коротких файлів
import { App } from './app'; 
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Sidebar } from './sidebar/sidebar';
import { MainContent } from './main-content/main-content';
import { DynamicTableComponent } from './dynamic-table/dynamic-table';

@NgModule({
  declarations: [
    App,
    Header,
    Footer,
    Sidebar,
    MainContent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule,
    DynamicTableComponent
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }