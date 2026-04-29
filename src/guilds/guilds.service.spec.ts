import { Test, TestingModule } from '@nestjs/testing';
import { GuildsService } from './guilds.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Guild } from './guild.entity';
import { NotFoundException, ForbiddenException } from '@nestjs/common';

const mockGuild = {
  id: 'guild-uuid-123',
  name: 'Mi servidor',
  description: 'Servidor de prueba',
  ownerId: 'user-uuid-123',
  owner: { id: 'user-uuid-123', username: 'jorge', email: 'jorge@test.com' },
  channels: [],
  createdAt: new Date(),
};

const mockGuildsRepository = {
  find: jest.fn(),
  findOne: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

describe('GuildsService', () => {
  let service: GuildsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GuildsService,
        { provide: getRepositoryToken(Guild), useValue: mockGuildsRepository },
      ],
    }).compile();

    service = module.get<GuildsService>(GuildsService);
  });

  afterEach(() => jest.clearAllMocks());

  describe('create', () => {
    it('debe crear un servidor correctamente', async () => {
      mockGuildsRepository.create.mockReturnValue(mockGuild);
      mockGuildsRepository.save.mockResolvedValue(mockGuild);

      const result = await service.create(
        { name: 'Mi servidor', description: 'Servidor de prueba' },
        'user-uuid-123',
      );

      expect(result).toHaveProperty('id');
      expect(result.name).toBe('Mi servidor');
    });
  });

  describe('findOne', () => {
    it('debe devolver un servidor por ID', async () => {
      mockGuildsRepository.findOne.mockResolvedValue(mockGuild);

      const result = await service.findOne('guild-uuid-123');
      expect(result).toHaveProperty('id', 'guild-uuid-123');
    });

    it('debe lanzar NotFoundException si no existe', async () => {
      mockGuildsRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne('no-existe')).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('debe eliminar un servidor si eres el owner', async () => {
      mockGuildsRepository.findOne.mockResolvedValue(mockGuild);
      mockGuildsRepository.delete.mockResolvedValue({});

      const result = await service.remove('guild-uuid-123', 'user-uuid-123');
      expect(result).toHaveProperty('message', 'Servidor eliminado correctamente');
    });

    it('debe lanzar ForbiddenException si no eres el owner', async () => {
      mockGuildsRepository.findOne.mockResolvedValue(mockGuild);

      await expect(
        service.remove('guild-uuid-123', 'otro-user-uuid'),
      ).rejects.toThrow(ForbiddenException);
    });
  });
});
