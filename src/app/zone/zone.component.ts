import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-zone',
  templateUrl: './zone.component.html',
  styleUrls: ['./zone.component.css']
})
export class ZoneComponent implements OnInit {

  constructor(private route: Router) { }

  ngOnInit(): void {
  }
allezVersUser(){
    this.route.navigate(['/user']);
  }

  allezVersProduit(){
    this.route.navigate(['/produit'])
  }

}
