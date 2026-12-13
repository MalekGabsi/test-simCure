import { Component, Input } from '@angular/core';

import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.scss'],
})
export class UserDetailComponent {
  @Input({ required: true }) user!: User;

  get genderLabel(): string {
    return this.user.gender.trim() === 'female' ? 'Femme' : 'Homme';
  }
}
