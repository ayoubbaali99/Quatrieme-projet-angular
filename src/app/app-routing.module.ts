import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { EnseignantComponent } from './enseignant/enseignant.component';
import { EtudiantComponent } from './etudiant/etudiant.component';
import { AccueilComponent } from './accueil/accueil.component';
import { ContactComponent } from './contact/contact.component';
import { AproposComponent } from './apropos/apropos.component';
import { UserComponent } from './user/user.component';
import { ProduitComponent } from './produit/produit.component';
import { ZoneComponent } from './zone/zone.component';

const routes: Routes = [
  {path:'home', component:HomeComponent},
  {path:'enseignant' , component:EnseignantComponent},
  {path:'etudiant', component:EtudiantComponent},
  {path:'accueil', component:AccueilComponent},
  {path:'contact', component:ContactComponent},
  {path:'apropos', component:AproposComponent},
  {path:'user', component:UserComponent},
  {path:'produit', component:ProduitComponent},
  {path:'zone', component:ZoneComponent}

  //{path:'', redirectTo:'/home', pathMatch:'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
