import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { RegisterComponent } from './site/register/register.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClient, HttpClientModule } from '@angular/common/http';
//Import prime ng
import { TableModule } from 'primeng/table';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { CardModule } from 'primeng/card';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { BadgeModule } from 'primeng/badge';
import { RatingModule } from 'primeng/rating';
import { TagModule } from 'primeng/tag';
import { DataViewModule } from 'primeng/dataview';
import { ToastModule } from 'primeng/toast';
import { CheckboxModule } from 'primeng/checkbox';
import { ProgressBarModule } from 'primeng/progressbar';
import { AccordionModule } from 'primeng/accordion';
import { ScrollPanelModule } from 'primeng/scrollpanel';
//Direttive SITO
import { LoginComponent } from './site/login/login.component';
import { HomepageComponent } from './site/homepage/homepage.component';
import { MenubarComponent } from './site/component/menubar/menubar.component';
import { PokedexComponent } from './site/pokedex/pokedex.component';
import { FootercardComponent } from './site/component/footercard/footercard.component';
import { SviluppoBEComponent } from './sviluppo-be/sviluppo-be.component';
import { ProfileComponent } from './site/profile/profile.component';
import { MessageService } from 'primeng/api';
import { AdminComponent } from './admin/admin.component';
import { YoutubeComponent } from './site/youtube/youtube.component';
//Direttive app card

@NgModule({
  declarations: [
    AppComponent,
    RegisterComponent,
    LoginComponent,
    HomepageComponent,
    MenubarComponent,
    PokedexComponent,
    FootercardComponent,
    SviluppoBEComponent,
    ProfileComponent,
    AdminComponent,
    YoutubeComponent
  ],
  imports: [
    HttpClientModule,
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    TableModule,
    FormsModule,
    DropdownModule,
    ButtonModule,
    InputTextModule,
    DialogModule,
    CardModule,
    AvatarGroupModule,
    AvatarModule,
    BadgeModule,
    RatingModule,
    TagModule,
    DataViewModule,
    ToastModule,
    CheckboxModule,
    ProgressBarModule,
    AccordionModule,
    ScrollPanelModule
  ],
  providers: [MessageService],
  bootstrap: [AppComponent]
})
export class AppModule { }
