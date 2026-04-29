import { IsEmail, IsString, MinLength, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiPropertyOptional({ example: 'jorge' })
  @IsString()
  username: string;

  @ApiPropertyOptional({ example: 'jorge@test.com' })
  @IsEmail()
  email: string;

  @ApiPropertyOptional({ example: '123456', minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string;
}

export class UpdateUserDto {
  @ApiPropertyOptional({ example: 'jorge_actualizado' })
  @IsString()
  @IsOptional()
  username?: string;

  @ApiPropertyOptional({ example: 'jorge@test.com' })
  @IsEmail()
  @IsOptional()
  email?: string;
}