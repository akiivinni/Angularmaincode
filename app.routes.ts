import { Routes } from '@angular/router';
import { LoginComponent } from './components/Auth/login/login.component';
import { RegisterComponent } from './components/Auth/register/register.component';
import { LayoutComponent } from './Layout/layout/layout.component';
import { HomeComponent } from './components/Home/home/home.component';
import { ForgetpasswordComponent } from './components/Auth/forgetpassword/forgetpassword/forgetpassword.component';
import { UserDetailsComponent } from './Admin/userdetails/user-details/user-details.component';
import { TendercoconutComponent } from './Admin/tender/tendercoconut/tendercoconut.component';
import { ProductComponent } from './Admin/product/product/product.component';
import { ErrorpageComponent } from './components/Errorpages/errorpage/errorpage.component';
import { CreateuserbasicComponent } from './components/createuserdetails/createuserbasic/createuserbasic.component';

export const routes: Routes = [
   { path: '', component: HomeComponent }, 

   { path: 'login', component: LoginComponent },
   { path: 'register', component: RegisterComponent },
   {path:'forgotpwd',component:ForgetpasswordComponent},
   
   // remove this layout route for now if not using it
   {
     path: '',
     component: LayoutComponent,
     children: [ 

      {path:'userdetails', component:UserDetailsComponent},
      {path:'tender',component:TendercoconutComponent},
      {path:'product',component:ProductComponent}
     ]
   },

   {path:'error',component:ErrorpageComponent},
   {path:'creatuser',component:CreateuserbasicComponent},

   { path: '**', redirectTo: '' }
];
