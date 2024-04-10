import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-applycard',
  templateUrl: './applycard.component.html',
  styleUrls: ['./applycard.component.css']
})
export class ApplycardComponent implements OnInit {

  Message:any=''
  isLoader:any=false;
  isZero:any=false;
  cardResponse:any={}
  accounts:any=[]
  isSuccess:any=false;
  constructor(private router:Router, private userService:UserserviceService){}

  ngOnInit(): void {
    if(localStorage.getItem("userLogin")!='true'){
      this.router.navigate(['/login'])
    }
    this.isLoader=true;
    setTimeout(()=>{                           
      this.isLoader=false;
      }, 1000);
    this.userService.getAllAccounts().subscribe((m:any)=>{
      if(m.Status==200){
        this.accounts = m.Data;
      }else{
        alert(m.Message);
      }
    })
      
  }
  create(formdate:{AccountNumber:String, CardType:String}){
    this.isLoader=true;
    this.userService.createCard(formdate).subscribe((m:any)=>{
      if(m.Status==200){
        setTimeout(()=>{
          this.isLoader=false;
          this.cardResponse = m.Data
          this.isSuccess=true;
          this.isZero=true;
          this.Message="Card Created Successfully!!"
          this.router.navigate(['/cards'])
        },1000)
      }else{
        setTimeout(()=>{
          this.isLoader=false;
          this.Message=m.Message;
          this.isZero=true;
        },1000)
       
      }
    })
  }
}
