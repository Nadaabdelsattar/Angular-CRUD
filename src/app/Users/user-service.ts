import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:3000/users';

  constructor(public http:HttpClient){};


  GetAll(){
    return this.http.get(`${this.apiUrl}`)
  }

  Add(user:any){
    return this.http.post(`${this.apiUrl}`,user)
  }

  Edit(user:any){
    return this.http.put(`${this.apiUrl}/${user.id}`,user)
  }

  Delete(userId:string){
    return this.http.delete(`${this.apiUrl}/${userId}`)
  }
  
}
