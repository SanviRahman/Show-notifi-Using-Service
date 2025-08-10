import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserdataService {

  getUser(title: string) {
    alert(title + " Successful");
    
    return title;
  }
}
