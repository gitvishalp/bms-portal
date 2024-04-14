import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-paymentloader',
  templateUrl: './paymentloader.component.html',
  styleUrls: ['./paymentloader.component.css']
})
export class PaymentloaderComponent implements OnInit {
  isSuccess: boolean = false;
  isError: boolean = false;

  constructor(private router:Router, private route:ActivatedRoute) {
  }
  pm = this.route.snapshot.queryParamMap.get("pm");
  am = this.route.snapshot.queryParamMap.get("am");
  trn = this.route.snapshot.queryParamMap.get("trn");
  ngOnInit(): void {
    if(localStorage.getItem("userLogin")!='true'){
      this.router.navigate(['/login'])
    }
    if(this.pm==null){
      this.router.navigate(['/transfer'])
    }
    setTimeout(() => {
      if(this.pm=='true'){
        this.isSuccess = true;
      }else{
        this.isSuccess = false;
      }
      this.isError = !this.isSuccess;
    }, 3000);
  }
  navigate(){
    this.router.navigate(['/transactions']);
  }
}
