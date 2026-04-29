import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Guild } from './guild.entity';
import { CreateGuildDto, UpdateGuildDto } from './dto/guild.dto';

@Injectable()
export class GuildsService {
  constructor(
    @InjectRepository(Guild)
    private guildsRepository: Repository<Guild>,
  ) {}

  async create(createGuildDto: CreateGuildDto, ownerId: string) {
    const guild = this.guildsRepository.create({ ...createGuildDto, ownerId });
    return this.guildsRepository.save(guild);
  }

  async findAll() {
  const guilds = await this.guildsRepository.find({ relations: ['owner', 'channels'] });
  return guilds.map(guild => ({
    ...guild,
    owner: {
      id: guild.owner.id,
      username: guild.owner.username,
      email: guild.owner.email,
      createdAt: guild.owner.createdAt,
    },
  }));
}

async findOne(id: string) {
  const guild = await this.guildsRepository.findOne({
    where: { id },
    relations: ['owner', 'channels'],
  });
  if (!guild) throw new NotFoundException('Servidor no encontrado');
  return {
    ...guild,
    owner: {
      id: guild.owner.id,
      username: guild.owner.username,
      email: guild.owner.email,
      createdAt: guild.owner.createdAt,
    },
  };
}

  async update(id: string, updateGuildDto: UpdateGuildDto, userId: string) {
    const guild = await this.findOne(id);
    if (guild.ownerId !== userId) throw new ForbiddenException('No tienes permiso');
    await this.guildsRepository.update(id, updateGuildDto);
    return this.findOne(id);
  }

  async remove(id: string, userId: string) {
    const guild = await this.findOne(id);
    if (guild.ownerId !== userId) throw new ForbiddenException('No tienes permiso');
    await this.guildsRepository.delete(id);
    return { message: 'Servidor eliminado correctamente' };
  }
}