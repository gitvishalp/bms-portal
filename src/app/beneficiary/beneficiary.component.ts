import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-beneficiary',
  templateUrl: './beneficiary.component.html',
  styleUrls: ['./beneficiary.component.css']
})
export class BeneficiaryComponent implements OnInit{
  Message:any=''
  isLoader:any=false;
  isZero:any=false;
  zero:any=false;
  beneficiary:any=[]
  myBeneficiary:any=[]
  array:any=[]
  query:any=''
  constructor(private router:Router, private userService:UserserviceService, private route:ActivatedRoute){}
  ngOnInit(): void {
      if(localStorage.getItem("userLogin")!='true'){
        this.router.navigate(['/login'])
      }else{
        this.isLoader=true;
        this.userService.getBeneficiary().subscribe((m:any)=>{
          if(m.Status==200){
            setTimeout(()=>{
             this.isLoader=false;
             this.myBeneficiary = m.Data;
            },1000)
          }else{
            setTimeout(()=>{
              this.isLoader=false;
              this.zero=true;
              this.Message= m.Message
             },1000)
          }
        })
      }
  }
  sendMoney(accountNumber:any){
    this.router.navigate(['/transfer'],{queryParams:{acn:accountNumber}});
  }
}
