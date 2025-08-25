import { Component } from '@angular/core';
import { Data1 } from '../../models/data1';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
   isapper:boolean=false;
   data:Data1;
   button:string="show";
  constructor(){
    this.data=new Data1("title","133983613612784049.jpg",["one","two","there"])
  }
  Toggle(){
    this.isapper=!this.isapper
   if(this.isapper){
    this.button="hide"
   }else if(!this.isapper)
    {this.button="show"}
  }
}
