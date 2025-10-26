import { Routes } from '@angular/router';
import { Etudiants } from './etudiants/etudiants';
import { AddEtudiants } from './add-etudiants/add-etudiants';
import { UpdateEtudiant } from './update-etudiant/update-etudiant';
import { RechercheParDepartement } from './recherche-par-departement/recherche-par-departement';
import { RechercheParNom } from './recherche-par-nom/recherche-par-nom';
export const routes: Routes = [
    {path : "etudiants", component: Etudiants},
    {path :"add-etudiants", component : AddEtudiants},
    {path : "updateEtudiant/:id", component : UpdateEtudiant},
    {path: "rechercheParDepartement", component : RechercheParDepartement},
    {path: "rechercheParNom", component : RechercheParNom},
    {path : "", redirectTo: "etudiants", pathMatch: "full"}
    
];