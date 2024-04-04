import { Component, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit{
  ngOnInit(): void {
      
  }
constructor(private router:Router, private userService:UserserviceService ){}

response:any={}
Message:any=''
isLoader=false;
  sendOtp(formData:{PhoneNumber:String}){
    this.isLoader=true;
    console.log(formData);
    this.userService.sendOtp(formData).subscribe(m=>{
      this.response=m;
      if(this.response.Status==200){
         setTimeout(()=>{                           
          this.isLoader=false;
          this.Message="OTP Sent!";                    
          }, 1000);      
          this.router.navigate(['/otp'],{queryParams:{PhoneNumber:formData.PhoneNumber}});
      }else{
        setTimeout(()=>{                           
          this.isLoader=false;
          this.Message=this.response.Message;
          }, 1000);  
      }
    })
  }
}
