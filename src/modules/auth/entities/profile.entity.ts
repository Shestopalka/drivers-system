import { Users } from 'src/modules/users/entities/user.entity';
import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Profile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  username: string;

  @Column({ nullable: true })
  biography: string;

  @OneToOne(() => Users, (user) => user.user_profile)
  user: Users;

  @Column({ nullable: true })
  photo_account: string;
}
