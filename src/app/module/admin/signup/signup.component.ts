import { Component } from '@angular/core';
import { UserdataService } from 'src/app/services/userdata.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  title:any="Sign Up";

  constructor(private userSignup: UserdataService){ }

  showTitle(){
    this.title=this.userSignup.getUser(this.title);
  }
}
