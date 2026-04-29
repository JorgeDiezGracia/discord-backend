import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Channel } from './channel.entity';
import { CreateChannelDto, UpdateChannelDto } from './dto/channel.dto';

@Injectable()
export class ChannelsService {
  constructor(
    @InjectRepository(Channel)
    private channelsRepository: Repository<Channel>,
  ) {}

  async create(createChannelDto: CreateChannelDto) {
    const channel = this.channelsRepository.create(createChannelDto);
    return this.channelsRepository.save(channel);
  }

  async findByGuild(guildId: string) {
    return this.channelsRepository.find({
      where: { guildId },
      relations: ['guild'],
    });
  }

  async findOne(id: string) {
    const channel = await this.channelsRepository.findOne({
      where: { id },
      relations: ['guild', 'messages'],
    });
    if (!channel) throw new NotFoundException('Canal no encontrado');
    return channel;
  }

  async update(id: string, updateChannelDto: UpdateChannelDto) {
    const channel = await this.channelsRepository.findOne({ where: { id } });
    if (!channel) throw new NotFoundException('Canal no encontrado');
    Object.assign(channel, updateChannelDto);
    await this.channelsRepository.save(channel);
    return this.channelsRepository.findOne({
      where: { id },
      relations: ['guild', 'messages'],
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.channelsRepository.delete(id);
    return { message: 'Canal eliminado correctamente' };
  }
}
