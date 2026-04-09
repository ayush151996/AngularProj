import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { UserComponent } from './user/user.component';


export const routes: Routes = [
    { path: '', component: LoginComponent },
    { path: 'user', component: UserComponent }
];
