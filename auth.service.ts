import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
// import { environment } from 'src/environments/environment'; 
import { environment } from '../../../environments/environment.development';
import { RegisterPayload } from '../../components/models/register.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = environment.apiBaseUrl;
  // private regUrl = environment.RegisterUrl;
  // private loginUrl = environment.LoginUrl; 
  // private updatepsw = environment.Updatepwd
  
  private login = this.baseUrl+environment.LoginUrl;
  private admin = this.baseUrl+environment.AdminUrl;
  private user = this.baseUrl+environment.UserUrl;
 


  // private updateuser = environment.UpdateUser;
  constructor(private http: HttpClient) {}

  registerUser(payload: RegisterPayload) {
  return this.http.post(`${this.login+environment.Login_RegUrl}`, payload);
}

  loginUser(payload: any) {
    return this.http.post(`${this.login+environment.Login_LoginUrl}`, payload); 
  }
  // updatesuser(payload: any)
  // {
  //   return this.http.post(`${this.updateuser}${this.updateuser}`,payload);
  // }

  updatepswd(payload: any)
  {
    return this.http.post(`${this.login+environment.Login_UpdatePswd}`,payload);
  }

 
admindata() {
  return this.http.get(`${this.admin + environment.Admin_UserList}`);
}


getUserBasicDetail(userID: string) {
  return this.http.get(`${this.admin + environment.Admin_UserDetails}?UserID=${userID}`);
}



  countrydetails()
  {
    return this.http.get(`${this.user + environment.User_UserCountry}`);
  }
   statedetails()
  {
    return this.http.get(`${this.user+environment.User_UserState}`);
  }

  createuserlist(payload:any)
  {
    return this.http.post(`${this.user+environment.User_BasicDetails}`,payload)
  }

  idproof()
  {
    return this.http.get(`${this.user + environment.User_IdProof}`);
  }

}
