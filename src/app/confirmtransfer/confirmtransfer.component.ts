import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserserviceService } from '../userservice.service';
import { Subscription, interval } from 'rxjs';

@Component({
  selector: 'app-confirmtransfer',
  templateUrl: './confirmtransfer.component.html',
  styleUrls: ['./confirmtransfer.component.css']
})
export class ConfirmtransferComponent implements OnInit {

constructor(private router:Router, private route:ActivatedRoute, private userService:UserserviceService){}
isLoader:any = false;
Message:any=''
isZero:any=false;
requestBody:any={}
transactionResponse:any={}
transactionId = this.route.snapshot.queryParamMap.get("trns");
minutes: number = 1;
seconds: number = 0;
private timerSubscription: Subscription | undefined;


ngOnInit(): void {
  this.isLoader=true;
  if(localStorage.getItem("userLogin")!='true'){
    this.router.navigate(['/login'])
  }
  if(this.transactionId==null){
    this.router.navigate(['/transfer'])
  }
  setTimeout(()=>{ 
    this.startTimer();                          
    this.isLoader=false;
    }, 1000);
}
ngOnDestroy(): void {
  this.stopTimer();
}

startTimer(): void {
  const timer = interval(1000);
  this.timerSubscription = timer.subscribe(() => {
      if (this.seconds > 0) {
          this.seconds--;
      } else {
          if (this.minutes > 0) {
              this.minutes--;
              this.seconds = 59;
          } else {
              this.stopTimer();
          }
      }
  });
}

stopTimer(): void {
  if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
  }
}

confirmTransfer(formData:{Otp:String, TransactionId:String}){
    this.isLoader=true;
    this.requestBody.TransactionId = this.transactionId;
    this.requestBody.Otp = formData.Otp;
    console.log(this.requestBody)
    this.userService.confirmTransfer(this.requestBody).subscribe((m:any)=>{
    if(m.Status==200){
      setTimeout(()=>{
      this.transactionResponse = m.Data;
      this.isLoader=false;
      this.router.navigate(['/plXgfsryHbHGtdfrmks'],{queryParams:{pm:'true',am:this.transactionResponse.Amount,
      trn:this.transactionResponse.TransactionNumber}});
      },1000)
    }else{
      setTimeout(()=>{
        this.isLoader=false;
        this.router.navigate(['/plXgfsryHbHGtdfrmks'],{queryParams:{pm:'false',am:null,trn:null}});
      },1000)
    }
    })
}

}
