import { Component, Inject, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-user-dialog',
  standalone: false,
  templateUrl: './user-dialog.html',
  styleUrl: './user-dialog.css'
})
export class UserDialog {

   @ViewChild('userForm') userForm!: NgForm;

  userObject: any = {
    firstname: '',
    lastName: '',
    email: '',
    phone: '',
    role: ''
  };

  constructor(
    public dialogRef: MatDialogRef<UserDialog>, 
    @Inject(MAT_DIALOG_DATA) public data?: any
  ) {
    if (data) {
      this.userObject = { ...data };
    }
  }

  saveData() {
      let user: any = this.userForm.value;
      if (this.data) {
        user.id = this.data.id;
      }
      this.dialogRef.close(user);
  }

}

