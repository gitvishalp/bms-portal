import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit{

loginData:any={}
response:any={}
Message:any=''
isLoader:any=false;

constructor(private router:Router,private route:ActivatedRoute, private userService:UserserviceService){}
ngOnInit(): void {
    if(localStorage.getItem("userLogin")==='true'){
        this.router.navigate(['/home'])
    }
}

login(formData:{PhoneNumber:String,Password:String}){
     this.isLoader=true;
     console.log(formData);
     this.userService.login(formData).subscribe(res=>{
       this.response=res;
       if(this.response.Status==200){
        setTimeout(()=>{                           
          this.isLoader=false;
          this.router.navigate(['/home']);
        }, 1000);
       }else{
        setTimeout(()=>{                           
          this.isLoader=false;
          this.Message=this.response.Message;
        }, 1000);
       }
     })
}
}
