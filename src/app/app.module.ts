import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EnseignantComponent } from './enseignant/enseignant.component';
import { EtudiantComponent } from './etudiant/etudiant.component';
import { HomeComponent } from './home/home.component';
import { AccueilComponent } from './accueil/accueil.component';
import { ContactComponent } from './contact/contact.component';
import { AproposComponent } from './apropos/apropos.component';
import { UserComponent } from './user/user.component';
import { ProduitComponent } from './produit/produit.component';
import { ZoneComponent } from './zone/zone.component';

@NgModule({
  declarations: [
    AppComponent,
    EnseignantComponent,
    EtudiantComponent,
    HomeComponent,
    AccueilComponent,
    ContactComponent,
    AproposComponent,
    UserComponent,
    ProduitComponent,
    ZoneComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
