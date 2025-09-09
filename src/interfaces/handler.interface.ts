import { Tdto } from 'src/types/tDto.type';

export interface IHandler<R extends Tdto, T = void> {
  canHandle(dto: R): Promise<T>;
}
