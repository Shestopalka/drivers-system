import { LoginDto } from 'src/modules/auth/dto/login.dto';
import { PayloadDto } from 'src/modules/auth/dto/payload.dto';
import { RegDto } from 'src/modules/auth/dto/registration.dto';
import { UpdateUserDto } from 'src/modules/users/dto/update-user.dto';

export type Tdto = PayloadDto | RegDto | LoginDto | UpdateUserDto;
