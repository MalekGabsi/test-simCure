import { Component, EventEmitter, Input, Output } from '@angular/core';

import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
})
export class UserListComponent {
  @Input() users: User[] = [];
  @Input() selectedId: number | null = null;
  @Output() userSelected = new EventEmitter<User>();

  select(user: User): void {
    this.userSelected.emit(user);
  }
}
