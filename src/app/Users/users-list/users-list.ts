import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { UserService } from '../user-service';
import { UserDialog } from '../user-dialog/user-dialog';

@Component({
  selector: 'app-users-list',
  standalone: false,
  templateUrl: './users-list.html',
  styleUrl: './users-list.css',
})
export class UsersList implements OnInit {
  displayedColumns: string[] = ['firstName', 'lastName', 'email', 'phone', 'role', 'actions'];

  userList: any = [];

  constructor(public userService: UserService, public dialog: MatDialog) {}

  ngOnInit(): void {
    this.GetAll();
  }

//Get All Users
  GetAll() {
    this.userService.GetAll().subscribe((reponse) => {
      this.userList = reponse;
    });
  }


// Add Users
  Add() {
    let dialogRef = this.dialog.open(UserDialog, { width: '80%', height: '60%' });

    dialogRef.afterClosed().subscribe((response) => {
      if (response) {
        this.userService.Add(response).subscribe((value) => {
          if (value) {
            this.GetAll();
          }
        });
      }
    });
  }


// Edit Users
  edit(user:any){
    let dialogRef= this.dialog.open(UserDialog,{data:user,width:"80%",height:"60%"});

    dialogRef.afterClosed().subscribe(response => {
      if(response){
        this.userService.Edit(response).subscribe(value => {
          if(value){
            this.GetAll();
          }
        });
      }
    });
  }


// Delete Users
  delete(userId:string){
    this.userService.Delete(userId).subscribe(response => {
      if(response){
        this.GetAll();
      }
    });
  }
 
}
