import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../sevices/services/auth.service';
import { CommonModule } from '@angular/common';
import { CommontableComponent } from '../../../components/commoncomponents/commontable/commontable.component';
import { CommonmodelComponent } from '../../../components/commoncomponents/commonmodel/commonmodel.component';
import { User } from '../../../components/models/uselist.model';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { MessageService, ConfirmationService } from 'primeng/api'; // ✅ added

@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [
    CommonModule,
    CommontableComponent,
    CommonmodelComponent,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule
  ],
  providers: [MessageService, ConfirmationService], // ✅ added
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css']
})
export class UserDetailsComponent implements OnInit {
  users: User[] = [];
  selectedUserDetail: any = null;
  showModal: boolean = false;

  columns: string[] = [
    'firstName',
    'lastName',
    'gender',
    'mobileNumber',
    'emailID',
    'role',
    'createOn',
    'isActive'
  ];

  labels: { [key: string]: string } = {
    firstName: 'First Name',
    lastName: 'Last Name',
    gender: 'Gender',
    mobileNumber: 'Mobile Number',
    emailID: 'Email ID',
    role: 'Role',
    createOn: 'Created On',
    isActive: 'Active Status'
  };

  constructor(
    private authService: AuthService,
    private router: Router,
    private messageService: MessageService,          // ✅ added
    private confirmationService: ConfirmationService // ✅ added
  ) {}

  ngOnInit(): void {
    this.authService.admindata().subscribe((res: any) => {
      this.users = res.data || [];
    });
  }

  onEditUser(userID: string) {
    this.authService.getUserBasicDetail(userID).subscribe({
      next: (res: any) => {
        if (res && res.data) {
          this.selectedUserDetail = res.data;
          this.showModal = true;
        } else {
          this.router.navigate(['/error']);
        }
      },
      error: (err) => {
        if (err.status === 404 || err.status === 409) {
          this.router.navigate(['/error']);
        } else {
          console.error('Error fetching user details:', err);
        }
      }
    });
  }

  closeModal() {
    this.showModal = false;
    this.selectedUserDetail = null;
  }

  confirm() {
    this.confirmationService.confirm({
      message: 'Do you want to save changes?',
      header: 'Confirmation',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Confirmed',
          detail: 'Changes saved successfully!'
        });
      },
      reject: () => {
        this.messageService.add({
          severity: 'warn',
          summary: 'Cancelled',
          detail: 'You cancelled the action.'
        });
      }
    });
  }
}
