import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-transactions',
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.css']
})
export class TransactionsComponent implements OnInit {

  isLoader:any=false;
  isZero:any=false;
  Message:any=''
  transactions:any=[]
  arry:any=[]
  constructor(private router:Router, private userService:UserserviceService,private route:ActivatedRoute){}
  
  ngOnInit(): void {
    this.isLoader=true;
    if(localStorage.getItem("userLogin")!='true'){
      this.router.navigate(['/login'])
    }
    this.userService.getAllTransaction().subscribe((m:any)=>{
        if(m.Status==200){
           setTimeout(()=>{
            this.isLoader=false
            this.transactions = m.Data;
            this.arry = this.transactions;
            if(this.arry.length===0){
              this.isLoader=false;
              this.isZero=true;
              this.Message='No Transactions found!'
            }
           },1000)
        }else{
          setTimeout(()=>{
              this.isLoader=false;
              this.isZero=true;
              this.Message= m.Message
           },1000)
        }
    })
  }

}
