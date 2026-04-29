import { IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateGuildDto {
  @ApiProperty({ example: 'Mi servidor' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 'Servidor de prueba' })
  @IsString()
  @IsOptional()
  description?: string;
}

export class UpdateGuildDto {
  @ApiPropertyOptional({ example: 'Mi servidor actualizado' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ example: 'Nueva descripción' })
  @IsString()
  @IsOptional()
  description?: string;
}