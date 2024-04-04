import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-openaccount',
  templateUrl: './openaccount.component.html',
  styleUrls: ['./openaccount.component.css']
})
export class OpenaccountComponent implements OnInit{
  userResponse:any={};
  constructor(private router:Router, private route:ActivatedRoute, private userService:UserserviceService){}
  firstName:any='Vishal Prajapati'
  AccountType:any='PERSONAL'
  requestBody:any={}
  Message:any=''
  isLoader=false;
  ngOnInit(): void {
    if(localStorage.getItem("userLogin")!='true'){
      this.router.navigate(['/login'])
    }else{
      this.isLoader=true;
      this.userService.getUserDetails()
      .subscribe((m:any)=>{
        setTimeout(()=>{                           
          this.isLoader=false;
          this.userResponse= m.Data;
          }, 1000);
      })
    }
}
 openAccount(formDate:{AccountType:String}){
   console.log(formDate)
   this.isLoader=true;
   this.requestBody.AccountType = formDate.AccountType;
   console.log(this.requestBody)
   this.userService.openAccount(this.requestBody).subscribe((m:any)=>{
    if(m.Status==200){
      console.log(m)
      setTimeout(()=>{                           
        this.isLoader=false;
        }, 1000);
        this.router.navigate(['/upload-document'],{queryParams:{a:m.Message}})
    }else{
      setTimeout(()=>{                           
        this.isLoader=false;
        this.Message=m.Message;
        }, 1000);
    }
   })
 }
}
