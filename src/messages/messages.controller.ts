import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { MessagesService } from './messages.service';
import { CreateMessageDto, UpdateMessageDto } from './dto/message.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Messages')
@ApiBearerAuth()
@Controller('messages')
@UseGuards(JwtAuthGuard)
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  @ApiOperation({ summary: 'Enviar un mensaje' })
  @ApiBody({ schema: { example: { content: 'Hola mundo!', channelId: 'uuid-del-canal' } } })
  create(@Body() createMessageDto: CreateMessageDto, @Request() req) {
    return this.messagesService.create(createMessageDto, req.user.id);
  }

  @Get('channel/:channelId')
  @ApiOperation({ summary: 'Obtener mensajes de un canal' })
  findByChannel(@Param('channelId') channelId: string) {
    return this.messagesService.findByChannel(channelId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un mensaje por ID' })
  findOne(@Param('id') id: string) {
    return this.messagesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un mensaje' })
  @ApiBody({ schema: { example: { content: 'Mensaje actualizado' } } })
  update(@Param('id') id: string, @Body() updateMessageDto: UpdateMessageDto, @Request() req) {
    return this.messagesService.update(id, updateMessageDto, req.user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un mensaje' })
  remove(@Param('id') id: string, @Request() req) {
    return this.messagesService.remove(id, req.user.id);
  }
}
