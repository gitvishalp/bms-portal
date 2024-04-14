import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-moneytransfer',
  templateUrl: './moneytransfer.component.html',
  styleUrls: ['./moneytransfer.component.css']
})
export class MoneytransferComponent implements OnInit {

  isLoader:any = false;
  Message:any= ''
  isZero:any = false;
  ToAccountNumber:any = {}
  beneficiary:any= false;
  found:any= false;
  findBeneficiary:any=[];
  benef:any={}
  accounts:any=[]
  ary:any=[]
  query:any=''
  constructor(private router:Router, private route:ActivatedRoute, private userService:UserserviceService){}

  refAccountNumber = this.route.snapshot.queryParamMap.get("acn");
  ngOnInit(): void {
    console.log(this.refAccountNumber)
    this.isLoader=true;
    if(localStorage.getItem("userLogin")!='true'){
      this.router.navigate(['/login'])
    }
    if(this.refAccountNumber!=null){
        this.ToAccountNumber.ToAccountNumber = this.refAccountNumber;
        this.beneficiary=true;
        console.log(this.ToAccountNumber);
    }
    setTimeout(()=>{                           
      this.isLoader=false;
      }, 1000);
    this.userService.getAllAccounts().subscribe((m:any)=>{
      if(m.Status==200){
        this.accounts = m.Data;
        this.ary = this.accounts;
        if(this.ary.length===0){
          this.isZero=true;
         this.Message='You dont have any account to money transfer';
        }
      }else{
         this.isZero=true;
         this.Message='You dont have any account to money transfer';
      }
    })
  }
  searchBeneficiary(accountNumber:any){
    this.isLoader=true;
    this.query = 'AccountNumber='+accountNumber;
    this.userService.searchBeneficiary(this.query).subscribe((m:any)=>{
     if(m.Status==200){
      setTimeout(()=>{
        this.found= true;
        this.isLoader=false;
        this.findBeneficiary = m.Data;
        this.benef = this.findBeneficiary[0];
      },1000)
     }else{
      setTimeout(()=>{
        this.isLoader=false;
        alert(m.Message)
      })
     }
    })
  }
  moneyTransfer(requestBody:any){
    this.isLoader=true;
    requestBody.TransactionType='TRANSFER';
    
    this.userService.moneyTransfer(requestBody).subscribe((m:any)=>{
      if(m.Status==200){
         setTimeout(()=>{
          this.isLoader=false;
          console.log(m.Data);
          this.router.navigate(['/confirm-transfer'],{queryParams:{trns:m.Data.TransactionId}});
         },1000)
      }else{
        this.isLoader=false;
        alert(m.Message)
      }
    })

  }

}
