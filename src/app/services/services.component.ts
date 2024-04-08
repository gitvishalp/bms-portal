import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent implements OnInit {

  constructor(private router:Router, private route:ActivatedRoute,private userService:UserserviceService){};
  servicesResponse:any={}
  Message:any=''
  Zero:any=false;
  isLoader:any=false;
  hasService:any=false;
  ServiceRequest:any={}

  accountId = this.route.snapshot.queryParamMap.get("a");
  ngOnInit(): void {
     if(localStorage.getItem("userLogin")!='true'){
        this.router.navigate(['/login'])
      }
      if(this.accountId==null){
        this.router.navigate(['/accounts']);
      }else{
        this.isLoader=true
        this.userService.getServices(this.accountId).subscribe((m:any)=>{
          if(m.Status==200){
            setTimeout(()=>{ 
            this.hasService=true;                          
            this.isLoader=false;
            this.servicesResponse = m.Data;
            }, 1000);
          }else{
            setTimeout(()=>{
              this.Zero=true;
              this.isLoader=false;
              this.Message='Account is not active!'
            },1000)
          }
        })
      }
  }
  toggleButton(serviceName:any,isService:any){
      this.isLoader=true;
      console.log(serviceName+":"+isService);
      if(serviceName=='NETBANKING'){
        this.ServiceRequest.ServiceCode='NETBNK'
      }else if(serviceName=='CARDTRNSACTION'){
        this.ServiceRequest.ServiceCode='CARDTRNSC'
      }else if(serviceName=='MOBILEBANKING'){
        this.ServiceRequest.ServiceCode='MBLBNK'
      }
      if(isService==false){
         this.userService.activateService(this.accountId,this.ServiceRequest).subscribe((m:any)=>{
          if(m.Status==200){
            setTimeout(()=>{
              this.isLoader=false;
              this.Message=m.Message;
            },1000)
          }else{
            setTimeout(()=>{
              this.isLoader=false;
              this.Message=this.Message;
            })
          }
         })
      }else{
        this.userService.deactivateService(this.accountId,this.ServiceRequest).subscribe((m:any)=>{
          if(m.Status==200){
            setTimeout(()=>{
              this.isLoader=false;
              this.Message=m.Message;
            },1000)
          }else{
            setTimeout(()=>{
              this.isLoader=false;
              this.Message=this.Message;
            })
          }
         })
      }
      window.location.reload();
    }
}
