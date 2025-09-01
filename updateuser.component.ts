import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../sevices/services/auth.service'; 
@Component({
  selector: 'app-updateuser',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './updateuser.component.html',
  styleUrls: ['./updateuser.component.css'] 
})
export class UpdateuserComponent {

  updateForm: FormGroup;
  genders = ['Male', 'Female', 'Other'];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.updateForm = this.fb.group({
      userID: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      gender: ['Other', Validators.required],
      mobileNumber: ['', Validators.required],
      emailID: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.updateForm.invalid) return;

    const payload = {
      ...this.updateForm.value,
      roleID: 0,
      approveBy: 0,
      createOn: new Date().toISOString().split('T')[0],
      isActive: true,
      role: 'string'
    };

    this.authService. updatesuser(payload).subscribe({
      next: () => {
        alert('User updated successfully!');
        this.router.navigate(['/login']); // or navigate elsewhere
      },
      error: (err) => {
        alert('Update failed: ' + JSON.stringify(err));
      }
    });
  }

}
