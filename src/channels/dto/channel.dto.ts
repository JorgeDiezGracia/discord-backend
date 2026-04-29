import { IsString, IsOptional, IsIn } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateChannelDto {
  @ApiProperty({ example: 'general' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 'text', enum: ['text', 'voice'] })
  @IsString()
  @IsIn(['text', 'voice'])
  @IsOptional()
  type?: string;

  @ApiProperty({ example: 'uuid-del-servidor' })
  @IsString()
  guildId: string;
}

export class UpdateChannelDto {
  @ApiPropertyOptional({ example: 'general-actualizado' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ example: 'text', enum: ['text', 'voice'] })
  @IsString()
  @IsIn(['text', 'voice'])
  @IsOptional()
  type?: string;
}