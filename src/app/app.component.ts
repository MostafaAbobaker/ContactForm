import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';



@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  message:boolean = false;
  contactForm = new FormGroup({
    firstName: new FormControl('', [Validators.required]),
    lastName: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    queryType: new FormControl('', [Validators.required]),
    message: new FormControl('', [Validators.required]),
    consent: new FormControl(false, [Validators.requiredTrue])
  });


  submitForm() {
    if (this.contactForm.valid) {
      console.log('Form Data:', this.contactForm.value);
      this.message = true;
      this.contactForm.reset();
     setTimeout(() => {
      this.message = false;
    }, 3000);
    } else {
      console.log('Form is invalid');
    }
  }
}


