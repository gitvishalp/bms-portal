import { Injectable, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http'
import { Observable, tap } from 'rxjs'
import { Data } from '@angular/router';
@Injectable({
  providedIn: 'root'
})
export class UserserviceService {

  constructor(private http: HttpClient) { }
  response: any = {}
  apiUrl: String = 'http://localhost:8080/v1/user'
  accountApiUrl: String = 'http://localhost:8081/v1/account'
  cardApiUrl: String = 'http://localhost:8083/v1/card'
  trApiUrl:String = 'http://localhost:8082/v1/transaction'
  IpAddress: any = ''

  getIp() {
    this.http.get<any>('https://geolocation-db.com/json/')
      .subscribe(res => {
        console.log(res.IPv4);
        this.IpAddress = res.IPv4;
      })
  }

  login(formData: { PhoneNumber: String, Password: String }): Observable<any> {
    const header = new HttpHeaders().set('IpAddress', '1.1.1.1');
    return this.http.post<any>(this.apiUrl + '/login', formData, { headers: header })
      .pipe(tap((Data) => {
        this.response = Data;
        if (this.response.Status == 200) {
          localStorage.setItem('userToken', this.response.Data.Token);
          localStorage.setItem('userLogin', 'true');
        }
      }))
  }
  sendOtp(formData: { PhoneNumber: String }) {
    return this.http.post(this.apiUrl + '/send-otp', formData);
  }
  verifyPhone(formDate: { PhoneNumber: String, Otp: String }) {
    return this.http.post(this.apiUrl + '/verify-phone', formDate);
  }
  signup(formdata: {}) {
    return this.http.post(this.apiUrl + '/signup', formdata);
  }
  forgetPassword(email: String) {
    return this.http.post(this.apiUrl + `/forget-password/${email}`, {});
  }
  resetPasswordLink(query: String) {
    return this.http.get(this.apiUrl + '/reset-password?' + query);
  }
  resetPassword(userKey: String, formData: {}) {
    return this.http.post(this.apiUrl + '/reset-password?u=' + userKey, formData);
  }
  getUserDetails() {
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.get(this.apiUrl + '/', { headers: header })
  }
  updateAddress(formData: {}) {
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.post(this.apiUrl + '/update-address', formData, { headers: header })
  }

  ////Account Response/////////////

  getAllAccounts() {
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.get(this.accountApiUrl + '/accounts', { headers: header })
  }
  openAccount(formData: {}) {
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.post(this.accountApiUrl + '/open-account', formData, { headers: header });
  }
  uploadDocuments(formData: {}, a: any) {
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.post(this.accountApiUrl + '/upload-document?a=' + a, formData, { headers: header })
  }
  activateAccount(accountId: any) {
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.get(this.accountApiUrl + '/activate?a=' + accountId, { headers: header });
  }
  deactivateAccount(accountId: any) {
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.delete(this.accountApiUrl + '/deactivate?a=' + accountId, { headers: header });
  }
  getDocuments(accountId: any) {
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.get(this.accountApiUrl + '/documents?a=' + accountId, { headers: header });
  }
  getServices(accountId: any) {
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.get(this.accountApiUrl + '/services?a=' + accountId, { headers: header })
  }
  activateService(accountId: any, ServiceRequest: any) {
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.post(this.accountApiUrl + '/services/activate?a=' + accountId, ServiceRequest, { headers: header })
  }
  deactivateService(accountId: any, ServiceRequest: any) {
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.post(this.accountApiUrl + '/services/deactivate?a=' + accountId, ServiceRequest, { headers: header })
  }

  searchBeneficiary(query: any) {
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.get(this.accountApiUrl + '/search-beneficiary?' + query, { headers: header })
  }

  getBeneficiary() {
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.get(this.accountApiUrl + '/beneficiary', { headers: header })
  }
  addBeneficiary(requestBody: {}) {
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.post(this.accountApiUrl + '/add-beneficiary', requestBody, { headers: header })
  }

  ///////////////////CARD APIS/////////////////////////////////////////////////////////////////

  createCard(requestBody: {}) {
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.post(this.cardApiUrl + '/create', requestBody, { headers: header })
  }
  getCard(){
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.get(this.cardApiUrl + '/get', { headers: header })
  }

  ////////////////TRANSACTION APIS////////////////////////////////////////////////////////////////

  moneyTransfer(requestBody:{}){
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.post(this.trApiUrl + '/create-transfer', requestBody, { headers: header })
  }
  confirmTransfer(requestBody:{}){
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.post(this.trApiUrl + '/confirm-transfer', requestBody, { headers: header })
  }
  getAllTransaction(){
    const header = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('userToken')}`);
    return this.http.get(this.trApiUrl + '/get-all', { headers: header })
  }

}
