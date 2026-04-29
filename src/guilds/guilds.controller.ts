import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { GuildsService } from './guilds.service';
import { CreateGuildDto, UpdateGuildDto } from './dto/guild.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Guilds')
@ApiBearerAuth()
@Controller('guilds')
@UseGuards(JwtAuthGuard)
export class GuildsController {
  constructor(private readonly guildsService: GuildsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un servidor' })
  @ApiBody({ schema: { example: { name: 'Mi servidor', description: 'Servidor de prueba' } } })
  create(@Body() createGuildDto: CreateGuildDto, @Request() req) {
    return this.guildsService.create(createGuildDto, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los servidores' })
  findAll() {
    return this.guildsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un servidor por ID' })
  findOne(@Param('id') id: string) {
    return this.guildsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un servidor' })
  @ApiBody({ schema: { example: { name: 'Nombre actualizado', description: 'Nueva descripción' } } })
  update(@Param('id') id: string, @Body() updateGuildDto: UpdateGuildDto, @Request() req) {
    return this.guildsService.update(id, updateGuildDto, req.user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un servidor' })
  remove(@Param('id') id: string, @Request() req) {
    return this.guildsService.remove(id, req.user.id);
  }
}
