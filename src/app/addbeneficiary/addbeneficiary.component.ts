import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-addbeneficiary',
  templateUrl: './addbeneficiary.component.html',
  styleUrls: ['./addbeneficiary.component.css']
})
export class AddbeneficiaryComponent implements OnInit{


  Message:any=''
  isLoader:any=false;
  isZero:any=false;
  zero:any=false;
  beneficiary:any=[]
  myBeneficiary:any=[]
  array:any=[]
  query:any=''
  requestBody:any={}
  prfix:any=''
  suffix:any=''

  constructor(private router:Router,private userService:UserserviceService ){}
ngOnInit(): void {
  if(localStorage.getItem("userLogin")!='true'){
    this.router.navigate(['/login'])
  }
  this.isLoader=true;
  setTimeout(()=>{                           
    this.isLoader=false;
    }, 1000);
}

  search(formData:{SearchBy:String,value:String}){
    this.isZero=false;
    this.isLoader=true;
     if(formData.SearchBy=='PHONE'){
      this.query = 'PhoneNumber='+formData.value;
     }else if(formData.SearchBy=='ACCOUNT'){
      this.query = 'AccountNumber='+formData.value;
     }
     this.userService.searchBeneficiary(this.query).subscribe((m:any)=>{
      if(m.Status==200){
        setTimeout(()=>{                           
          this.isLoader=false;
          this.beneficiary = m.Data;
          this.array=this.beneficiary;
          if(this.array.length===0){
            this.isZero=true;
            this.Message='No Accounts found!'
          }
          }, 1000);
      }else{
        setTimeout(()=>{   
          this.beneficiary=[] 
          this.isZero=true;
          this.isLoader=false;                       
          this.Message= m.Message;
          }, 1000);
      }
     })
  }
  addBeneficiary(accountNumber:any){
    this.isLoader=true;
    this.requestBody.AccountNumber= accountNumber;
    this.userService.addBeneficiary(this.requestBody).subscribe((m:any)=>{
      if(m.Status==200){
        setTimeout(()=>{   
          this.isLoader=false;                       
          this.Message= m.Message;
          }, 1000);
          this.router.navigate(['/beneficiary']);
      }else{
          this.isLoader=false;   
          this.isZero=true;                    
          this.Message= m.Message;
      }
     })
      }
  }

