import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserserviceService } from '../userservice.service';
import SignaturePad from 'signature_pad';

@Component({
  selector: 'app-upload-document',
  templateUrl: './upload-document.component.html',
  styleUrls: ['./upload-document.component.css']
})
export class UploadDocumentComponent implements OnInit{
  @ViewChild('signaturePadCanvas') set signaturePadCanvasRef(canvas: ElementRef) {
    if (canvas) {
      this.signaturePadCanvas = canvas;
      this.initializeSignaturePad();
    }
  }
  signaturePadCanvas!: ElementRef;
  signaturePad: any;
  canvasClear=true;
  canvasFile=true;
  base64Files: string[] = [];

  initializeSignaturePad() {
    if (this.signaturePadCanvas) {
      this.signaturePad = new SignaturePad(this.signaturePadCanvas.nativeElement);
    } else {
      console.error('Signature pad canvas not found.');
    }
  }

  currentStep: number = 0;
  steps: { title: string }[] = [
    { title: 'Upload Picture' },
    { title: 'Upload Signature' },
    { title: 'Upload Id Proof' },
    { title: 'Review' }
  ];
  uploadedDocuments: File[] = [];
  requestBody:any={};
  Message:any=''
 isLoader=false;
  constructor(private route:ActivatedRoute, private router:Router, private userService:UserserviceService) { }

  a = this.route.snapshot.queryParamMap.get("a");
  ngOnInit(): void {
    if(this.a==null){
      this.router.navigate(['/open-account'])
    }
    if(localStorage.getItem("userLogin")!='true'){
      this.router.navigate(['/login'])
    }
  }

  onFileChange(event: any, type: string) {
    this.isLoader=true;
    if (event.target.files && event.target.files.length) {
      const file = event.target.files[0];
      if (type === 'Picture') {
        this.uploadedDocuments[0] = file;
      } else if (type === 'Signature') {
        this.uploadedDocuments[1] = file;
        this.canvasFile=false;
        this.clearSignature();
      } else if (type === 'Identity') {
        this.uploadedDocuments[2] = file;
      }
      this.isLoader=false;
    }
  }

  nextStep() {
    if(this.currentStep===2){
      this.convertFilesToBase64();
    }
    if (this.currentStep < this.steps.length - 1) {
      this.isLoader=true;
      setTimeout(()=>{                           
        this.isLoader=false;
        }, 1000);
      this.currentStep++;
    } else {
      this.isLoader=true;
      setTimeout(()=>{                           
        this.isLoader=false;
        }, 1000);
      this.submit();
    }
  }

  saveSignature() {
    if (this.signaturePad) {
      this.isLoader=true;
      const signatureImage = this.signaturePad.toDataURL();
      const file = this.dataURLtoFile(signatureImage, 'signature.png');
      this.uploadedDocuments[1]=file;
      console.log(signatureImage); // For testing purposes
      this.canvasClear=false;
      setTimeout(()=>{                           
        this.isLoader=false;
        }, 1000);
    } else {
      setTimeout(()=>{                           
        this.isLoader=false;
        }, 1000);
      console.error('Signature pad not initialized.');
    }
  }

  dataURLtoFile(dataUrl: string, filename: string): File {
    const arr = dataUrl.split(',');
    const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/png';
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
  }

  convertFilesToBase64() {
    // Iterate through the files array and convert each file to base64
    for (const file of this.uploadedDocuments) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result as string; // Base64 string
        this.base64Files.push(base64String); // Push the base64 string to the new array
      };
      reader.readAsDataURL(file);
    }
    // base64Files array now contains the base64 representations of the files
    console.log('Base64 Files:', this.base64Files);
  }

  clearSignature() {
    this.signaturePad.clear(); // Clear the signature from the canvas
    this.canvasClear=true;
  }

  submit() {
    this.isLoader=true;
    console.log(this.uploadedDocuments);
    const imageBody = new FormData();
    if(this.uploadedDocuments[0]==null){
      this.Message='Picture Required!'
    }
    if(this.uploadedDocuments[1]==null){
      this.Message='Signature Required!'
    }
    if(this.uploadedDocuments[2]==null){
      this.Message='ID Proof Required!'
    }
    imageBody.append('Picture',this.uploadedDocuments[0]);
    imageBody.append('Signature',this.uploadedDocuments[1]);
    imageBody.append('Identity',this.uploadedDocuments[2]);
    this.userService.uploadDocuments(imageBody,this.a).subscribe((m:any)=>{
      if(m.Status==200){
        setTimeout(()=>{                           
          this.isLoader=false;
          this.router.navigate(['/accounts'])
          }, 1000);
      }else{
        setTimeout(()=>{
          this.isLoader=false;
          this.Message=m.Message;
        },1000)
      }
    })
  }
}
