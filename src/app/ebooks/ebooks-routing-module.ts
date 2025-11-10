import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EbooksList } from './ebooks-list/ebooks-list';
import { EbooksAdd } from './ebooks-add/ebooks-add';
import { EbooksEdit } from './ebooks-edit/ebooks-edit';

const routes: Routes = [
  { path: '', component: EbooksList },// synonyme de /ebooks: Affiche la liste des ebooks
  { path: 'add', component: EbooksAdd },//synonyme de /ebooks/add:Affiche le formulaire d’ajout
  { path: 'edit/:id', component: EbooksEdit },//Affiche le formulaire de modification
];

@NgModule({
  imports: [RouterModule.forChild(routes)],//permet de déclarer des routes enfants (propres à ce module), par opposition à forRoot() qui s’utilise dans le module principal (AppRoutingModule).
  exports: [RouterModule],//rend le module de routage disponible pour les autres parties de ton application (comme App)
})
export class EbooksRoutingModule {}
