import { IsNotEmpty } from 'class-validator';

export class UpdateUserDto {
  @IsNotEmpty()
  userId: number;

  updateData: {
    username?: string;
    phone?: string;
    email?: string;
  };
}
