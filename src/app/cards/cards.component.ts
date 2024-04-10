import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-cards',
  templateUrl: './cards.component.html',
  styleUrls: ['./cards.component.css']
})
export class CardsComponent implements OnInit{

  Message:any=''
  isLoader:any=false;
  isZero:any=false;
  cardResponse:any=[]
  accounts:any=[]
  isView:any=false;
  text:any='SHOW'
  constructor(private router:Router, private userService:UserserviceService){}

  ngOnInit(): void {
    if(localStorage.getItem("userLogin")!='true'){
      this.router.navigate(['/login'])
    }
    this.isLoader=true;
    
    this.userService.getCard().subscribe((m:any)=>{
      if(m.Status==200){
        setTimeout(()=>{                           
          this.isLoader=false;
          this.cardResponse = m.Data
          }, 1000);
      }else{
        setTimeout(()=>{                           
          this.isLoader=false;
          this.isZero=true;
          this.Message=m.Message
          }, 1000);
      }
    })
  
  }

  clickView(){
    if(this.isView==true){
      this.isView=false;
      this.text='SHOW'
    }else{
      this.isView=true;
      this.text='HIDE'
    }
   } 
}
