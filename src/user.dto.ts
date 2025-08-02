import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'John Doe', description: 'Nombre del usuario' })
  readonly name: string;
  readonly age: number;
  lastName: string;
}
