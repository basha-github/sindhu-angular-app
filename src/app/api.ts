// src/app/api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Api {
  private apiUrl = 'http://localhost:8080/tcs/bank/america/isValidUser'; // Replace with your API URL

  constructor(private http: HttpClient) { }

 // getData(username:string,password:string): Observable<any> { // Consider using an interface instead of any
    //return this.http.get<any[]>(this.apiUrl+"?username="+username+"&password="+password);
     getData(username:string,password:string):boolean{
    return true;
  }
}
