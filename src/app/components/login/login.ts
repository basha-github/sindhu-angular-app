import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  constructor(private apiService: Api,private router: Router) {}
  
  username:string = "";
  password:string = ""
  apiData:string = ""
  errorMessage:string = "";
  checkLogin(){

    console.log("username--->"+this.username);
     console.log("password--->"+this.password);
 this.router.navigate(['/home']);
    /* this.apiService.getData(this.username,this.password).subscribe({
      next: (data) => {
        this.apiData = data;
        console.log('Fetched data:', this.apiData);

        if (this.apiData) {
      // Navigate to the 'home' route
      console.log("Hello")
      this.router.navigate(['/home']);
    } else {
      // Handle login failure
      console.log('Login failed');
      this.errorMessage="Credentials are not good!!!";
      this.username = "";
      this.password=""
    }
      },
      error: (error) => {
        console.error('Error fetching data:', error);
        this.errorMessage = "some thing went wrong"
      },
      complete: () => {
        console.log('API call completed');
      }
    })*/
  }

}
