import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EnseignantService {

    info = {
        nom:"Baali",
        prenom : "Said",
        mail : "saidbaali1966@gmail.com"
    };

  constructor() { }

  getEnseignantInfo(){
    return this.info;
  }
}
