import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-accounts',
  templateUrl: './accounts.component.html',
  styleUrls: ['./accounts.component.css']
})
export class AccountsComponent implements OnInit {

  accountsResponse:any=[]
  array=[]
  Message:any=''
  Zero:any=false;
  isLoader:any=false;
  isAccountActive:any=false;
  selectedAccountId:any=''
  selectedAccountNumber:any=''
  
  constructor(private router:Router, private route:ActivatedRoute, private userService:UserserviceService){}

  ngOnInit(): void {
      if(localStorage.getItem("userLogin")!='true'){
        this.router.navigate(['/login'])
      }else{
        this.isLoader=true
        this.userService.getAllAccounts().subscribe((m:any)=>{
          if(m.Status==200){
            setTimeout(()=>{                           
            this.isLoader=false;
            this.accountsResponse = m.Data;
            this.array=this.accountsResponse;
            if(this.array.length===0){
              this.Zero=true;
              this.Message='No Accounts found!'
            }
            }, 1000);
          }
        })
      }
  }
  accountActions(isActive:any, accountId:any,accountNumber:any){
    this.isAccountActive=isActive;
    this.selectedAccountId=accountId;
    this.selectedAccountNumber=accountNumber;
  }
  clearSelection(){
    this.isAccountActive='';
    this.selectedAccountId='';
    this.selectedAccountNumber=''
  }
  activateAccount(accountId:any){
      this.userService.activateAccount(accountId).subscribe((m:any)=>{
        if(m.Status===500){
          this.router.navigate(['/upload-document'],{queryParams:{a:accountId}});
        }
        if(m.Status===200){
           window.location.reload();
        }
        if(m.Status==404){
           alert(m.Message);
           window.location.reload();
        }
      })
      this.clearSelection();
    }

    deactivateAccount(accountId:any){
      this.userService.deactivateAccount(accountId).subscribe((m:any)=>{
        if(m.Status==200){
          window.location.reload();
        }else{
          alert(m.Message);
          window.location.reload();
        }
      })
      this.clearSelection();
    }
    viewDocuments(accountId:any){
      this.router.navigate(['/document'],{queryParams:{a:accountId}});
    }
    viewServices(accountId:any){
      this.router.navigate(['/services'],{queryParams:{a:accountId}});
    }
}
