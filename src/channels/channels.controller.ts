import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { ChannelsService } from './channels.service';
import { CreateChannelDto, UpdateChannelDto } from './dto/channel.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Channels')
@ApiBearerAuth()
@Controller('channels')
@UseGuards(JwtAuthGuard)
export class ChannelsController {
  constructor(private readonly channelsService: ChannelsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un canal' })
  @ApiBody({ schema: { example: { name: 'general', type: 'text', guildId: 'uuid-del-servidor' } } })
  create(@Body() createChannelDto: CreateChannelDto) {
    return this.channelsService.create(createChannelDto);
  }

  @Get('guild/:guildId')
  @ApiOperation({ summary: 'Obtener canales de un servidor' })
  findByGuild(@Param('guildId') guildId: string) {
    return this.channelsService.findByGuild(guildId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un canal por ID' })
  findOne(@Param('id') id: string) {
    return this.channelsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un canal' })
  @ApiBody({ schema: { example: { name: 'canal-actualizado', type: 'text' } } })
  update(@Param('id') id: string, @Body() updateChannelDto: UpdateChannelDto) {
    return this.channelsService.update(id, updateChannelDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un canal' })
  remove(@Param('id') id: string) {
    return this.channelsService.remove(id);
  }
}
