import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EtudiantService {

  info = {
        nom:"Baali",
        prenom:"Ayoub",
        mail:"ayoubbaali1949@gmail.com"
  };

  constructor() { }

  getEtudiantInfo(){
    return this.info;
  }
}
