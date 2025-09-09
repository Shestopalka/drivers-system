import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { IHandler } from 'src/interfaces/handler.interface';
import { PayloadDto } from 'src/modules/auth/dto/payload.dto';

@Injectable()
export class GetJWt implements IHandler<PayloadDto, string> {
  constructor(private readonly jwtService: JwtService) {}
  async canHandle(dto: PayloadDto): Promise<string> {
    const acces_token = this.jwtService.sign(dto);
    return acces_token;
  }
}
