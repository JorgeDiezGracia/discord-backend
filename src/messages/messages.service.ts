import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './message.entity';
import { CreateMessageDto, UpdateMessageDto } from './dto/message.dto';

@Injectable()
export class MessagesService {
  constructor(
    @InjectRepository(Message)
    private messagesRepository: Repository<Message>,
  ) {}

  async create(createMessageDto: CreateMessageDto, authorId: string) {
    const message = this.messagesRepository.create({
      ...createMessageDto,
      authorId,
    });
    return this.messagesRepository.save(message);
  }

  async findByChannel(channelId: string) {
  const messages = await this.messagesRepository.find({
    where: { channelId },
    relations: ['author'],
    order: { createdAt: 'ASC' },
  });
  return messages.map(message => ({
    ...message,
    author: {
      id: message.author.id,
      username: message.author.username,
      email: message.author.email,
      createdAt: message.author.createdAt,
    },
  }));
}

  async findOne(id: string) {
  const message = await this.messagesRepository.findOne({
    where: { id },
    relations: ['author', 'channel'],
  });
  if (!message) throw new NotFoundException('Mensaje no encontrado');
  return {
    ...message,
    author: {
      id: message.author.id,
      username: message.author.username,
      email: message.author.email,
      createdAt: message.author.createdAt,
    },
  };
}

  async update(id: string, updateMessageDto: UpdateMessageDto, userId: string) {
    const message = await this.findOne(id);
    if (message.authorId !== userId) throw new ForbiddenException('No puedes editar este mensaje');
    await this.messagesRepository.update(id, updateMessageDto);
    return this.findOne(id);
  }

  async remove(id: string, userId: string) {
    const message = await this.findOne(id);
    if (message.authorId !== userId) throw new ForbiddenException('No puedes eliminar este mensaje');
    await this.messagesRepository.delete(id);
    return { message: 'Mensaje eliminado correctamente' };
  }
}
