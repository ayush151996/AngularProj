import { Component, OnInit/*lifecycle hook interface , runs when runs when a component is initialized — right after Angular displays the component’s view */  } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-user',
  imports: [ReactiveFormsModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent implements OnInit{
     userForm: FormGroup;

     constructor(private fb: FormBuilder, private http: HttpClient){
        this.userForm = this.fb.group({
          first_name: [''],
          last_name: [''],
          email: ['']
        });
     }
     ngOnInit(){
      this.http.get<any>('https://reqres.in/api/users/2').subscribe(res => {
        this.userForm.patchValue(res.data); // uses patchValue() to populate the form with the returned res.data.
      });
     }
     save() {
      console.log(this.userForm.value);
    }
}
