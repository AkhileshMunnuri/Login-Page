import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import {Router, RouterModule} from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  
 imports: [
  CommonModule,
  FormsModule,
  MatCardModule,
  MatFormFieldModule,
  MatInputModule,
  MatButtonModule,
  MatIconModule,
  RouterModule
],

  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  hide=true;
  user={
    userid:'',
    password:''
  };
  storedUser={
    userid:'Akhilesh',
    password:'Akhilesh'
    
  };
  loginValid:boolean=true;
  router=inject(Router)
  validateLogin(userid:string,password:string):boolean{
    return userid===this.storedUser.userid && password===this.storedUser.password;
  }

  login(){
    if(this.validateLogin(this.user.userid,this.user.password)){
      localStorage.setItem('loggedInUser',JSON.stringify(this.user.userid));
      
      alert("Logged In");
      this.loginValid=true;
      this.router.navigate(['/dashboard']);

      


    }
    else{
      
      this.loginValid=false;
       this.user.userid = "";
    this.user.password = "";

    alert("Incorrect UserID or Password!");

    }
  }
}
