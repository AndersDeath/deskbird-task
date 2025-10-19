import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginationDto } from './dto/pagination.dto';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { UserRole } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

describe('UsersService', () => {
  let service: UsersService;
  let repository: Repository<User>;

  const mockUser: User = {
    id: '1',
    email: 'test@example.com',
    firstName: 'John',
    lastName: 'Doe',
    password: 'hashedPassword',
    role: 'user' as any,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    findAndCount: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repository = module.get<Repository<User>>(getRepositoryToken(User));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a user successfully', async () => {
      const createUserDto: CreateUserDto = {
        email: 'test@example.com',
        firstName: 'John',
        lastName: 'Doe',
        password: 'password123',
        role: 'user' as any,
      };

      mockRepository.findOne.mockResolvedValue(null);
      mockRepository.create.mockReturnValue(mockUser);
      mockRepository.save.mockResolvedValue(mockUser);

      const result = await service.create(createUserDto);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { email: createUserDto.email },
      });
      expect(mockRepository.create).toHaveBeenCalled();
      expect(mockRepository.save).toHaveBeenCalled();
      expect(result).toEqual(mockUser);
    });

    it('should throw ConflictException if user already exists', async () => {
      const createUserDto: CreateUserDto = {
        email: 'test@example.com',
        firstName: 'John',
        lastName: 'Doe',
        password: 'password123',
        role: UserRole.USER,
      };

      mockRepository.findOne.mockResolvedValue(mockUser);

      await expect(service.create(createUserDto)).rejects.toThrow(
        ConflictException,
      );
    });
  });

  describe('findAll', () => {
    it('should return all users', async () => {
      const users = [mockUser];
      mockRepository.find.mockResolvedValue(users);

      const result = await service.findAll();

      expect(mockRepository.find).toHaveBeenCalledWith({
        select: [
          'id',
          'email',
          'firstName',
          'lastName',
          'role',
          'createdAt',
          'updatedAt',
        ],
      });
      expect(result).toEqual(users);
    });
  });

  describe('findAllPaginated', () => {
    it('should return paginated users with default parameters', async () => {
      const users = [mockUser];
      const total = 1;
      const paginationDto: PaginationDto = {};

      mockRepository.findAndCount.mockResolvedValue([users, total]);

      const result = await service.findAllPaginated(paginationDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        select: [
          'id',
          'email',
          'firstName',
          'lastName',
          'role',
          'createdAt',
          'updatedAt',
        ],
        skip: 0,
        take: 10,
        order: {
          firstName: 'ASC',
        },
      });

      expect(result).toEqual({
        data: users,
        total,
        page: 1,
        limit: 10,
        totalPages: 1,
        hasNextPage: false,
        hasPreviousPage: false,
      });
    });

    it('should return paginated users with custom parameters', async () => {
      const users = [mockUser];
      const total = 25;
      const paginationDto: PaginationDto = {
        page: 2,
        limit: 5,
        sortBy: 'email',
        sortOrder: 'DESC',
      };

      mockRepository.findAndCount.mockResolvedValue([users, total]);

      const result = await service.findAllPaginated(paginationDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        select: [
          'id',
          'email',
          'firstName',
          'lastName',
          'role',
          'createdAt',
          'updatedAt',
        ],
        skip: 5, // (page - 1) * limit = (2 - 1) * 5 = 5
        take: 5,
        order: {
          email: 'DESC',
        },
      });

      expect(result).toEqual({
        data: users,
        total,
        page: 2,
        limit: 5,
        totalPages: 5, // Math.ceil(25 / 5) = 5
        hasNextPage: true,
        hasPreviousPage: true,
      });
    });

    it('should handle invalid sortBy field', async () => {
      const users = [mockUser];
      const total = 1;
      const paginationDto: PaginationDto = {
        sortBy: 'invalidField',
        sortOrder: 'ASC',
      };

      mockRepository.findAndCount.mockResolvedValue([users, total]);

      const result = await service.findAllPaginated(paginationDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        select: [
          'id',
          'email',
          'firstName',
          'lastName',
          'role',
          'createdAt',
          'updatedAt',
        ],
        skip: 0,
        take: 10,
        order: {
          firstName: 'ASC', // Should fallback to firstName
        },
      });

      expect(result.data).toEqual(users);
    });

    it('should calculate pagination metadata correctly', async () => {
      const users = [mockUser];
      const total = 23;
      const paginationDto: PaginationDto = {
        page: 3,
        limit: 10,
      };

      mockRepository.findAndCount.mockResolvedValue([users, total]);

      const result = await service.findAllPaginated(paginationDto);

      expect(result.totalPages).toBe(3); // Math.ceil(23 / 10) = 3
      expect(result.hasNextPage).toBe(false); // page 3 is last page
      expect(result.hasPreviousPage).toBe(true); // page 3 > 1
    });
  });

  describe('findOne', () => {
    it('should return a user by id', async () => {
      mockRepository.findOne.mockResolvedValue(mockUser);

      const result = await service.findOne('1');

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
        select: [
          'id',
          'email',
          'firstName',
          'lastName',
          'role',
          'createdAt',
          'updatedAt',
        ],
      });
      expect(result).toEqual(mockUser);
    });

    it('should throw NotFoundException if user not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne('1')).rejects.toThrow(NotFoundException);
    });
  });

  describe('findByEmail', () => {
    it('should return a user by email', async () => {
      mockRepository.findOne.mockResolvedValue(mockUser);

      const result = await service.findByEmail('test@example.com');

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { email: 'test@example.com' },
      });
      expect(result).toEqual(mockUser);
    });

    it('should return null if user not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.findByEmail('test@example.com');

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update a user successfully', async () => {
      const updateUserDto: UpdateUserDto = {
        firstName: 'Jane',
      };

      mockRepository.findOne.mockResolvedValue(mockUser);
      mockRepository.save.mockResolvedValue({ ...mockUser, ...updateUserDto });

      const result = await service.update('1', updateUserDto);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
      });
      expect(mockRepository.save).toHaveBeenCalled();
      expect(result.firstName).toBe('Jane');
    });

    it('should throw NotFoundException if user not found', async () => {
      const updateUserDto: UpdateUserDto = {
        firstName: 'Jane',
      };

      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.update('1', updateUserDto)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should hash password if provided', async () => {
      const updateUserDto: UpdateUserDto = {
        password: 'newPassword',
      };

      mockRepository.findOne.mockResolvedValue(mockUser);
      mockRepository.save.mockResolvedValue(mockUser);

      await service.update('1', updateUserDto);

      expect(updateUserDto.password).not.toBe('newPassword');
      expect(typeof updateUserDto.password).toBe('string');
    });
  });

  describe('remove', () => {
    it('should remove a user successfully', async () => {
      mockRepository.findOne.mockResolvedValue(mockUser);
      mockRepository.remove.mockResolvedValue(mockUser);

      await service.remove('1');

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
      });
      expect(mockRepository.remove).toHaveBeenCalledWith(mockUser);
    });

    it('should throw NotFoundException if user not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.remove('1')).rejects.toThrow(NotFoundException);
    });
  });
});
