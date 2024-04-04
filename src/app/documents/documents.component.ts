import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-documents',
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.css']
})
export class DocumentsComponent implements OnInit{

  constructor(private router:Router, private route:ActivatedRoute, private userService:UserserviceService){}
  a = this.route.snapshot.queryParamMap.get("a");
  imageData:any=[]
  responseData:any={}
  Message:any=''
  zero:any=false;
  isLoader:any=false;

  ngOnInit(): void {
     if(this.a==null){
       this.router.navigate(['/accounts'])
     }else{
      this.isLoader=true;
       this.userService.getDocuments(this.a).subscribe((m:any)=>{
         if(m.Status==500){
          this.zero=true;
          setTimeout(()=>{                           
            this.isLoader=false;          
            this.Message=m.Message;
            }, 1000);
         }
         if(m.Status==200){
          setTimeout(()=>{                           
            this.isLoader=false;
            this.responseData=m.Data;
            if(this.responseData.Picture!=null){
              this.imageData[0]='data:image/jpeg;base64,' + this.responseData.Picture
            }
            if(this.responseData.Signature!=null){
              this.imageData[1]='data:image/jpeg;base64,' + this.responseData.Signature
            }
            if(this.responseData.Identity!=null){
              this.imageData[2]= 'data:image/jpeg;base64,' + this.responseData.Identity
            }
            }, 1000);
         }
       })
     } 
    }
    uploadDocuments(){
      this.router.navigate(['/upload-document'],{queryParams:{a:this.a}});
    }
}
