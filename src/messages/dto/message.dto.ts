import { IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMessageDto {
  @ApiProperty({ example: 'Hola mundo!' })
  @IsString()
  content: string;

  @ApiProperty({ example: 'uuid-del-canal' })
  @IsString()
  channelId: string;
}

export class UpdateMessageDto {
  @ApiPropertyOptional({ example: 'Mensaje actualizado' })
  @IsString()
  @IsOptional()
  content?: string;
}