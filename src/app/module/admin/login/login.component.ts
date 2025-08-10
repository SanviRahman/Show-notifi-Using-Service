import { Component } from '@angular/core';
import { UserdataService } from 'src/app/services/userdata.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  title: any = "Login";

  constructor(private userSignup: UserdataService) {}

   showTitle(){
    this.title=this.userSignup.getUser(this.title);
  }
}
