import { Test, TestingModule } from '@nestjs/testing';
import { JwtStrategy } from './jwt.strategy';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../../users/users.service';
import { User, UserRole } from '../../users/entities/user.entity';

describe('JwtStrategy', () => {
  let strategy: JwtStrategy;
  let usersService: UsersService;

  const mockUser: User = {
    id: '1',
    email: 'test@example.com',
    password: 'hashedPassword',
    firstName: 'Test',
    lastName: 'User',
    role: UserRole.USER,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  const mockUsersService = {
    findOne: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JwtStrategy,
        {
          provide: JwtService,
          useValue: {}
        },
        {
          provide: UsersService,
          useValue: mockUsersService
        },
        {
          provide: 'ConfigService',
          useValue: {
            get: jest.fn().mockReturnValue('test-secret')
          }
        }
      ],
    }).compile();

    strategy = module.get<JwtStrategy>(JwtStrategy);
    usersService = module.get<UsersService>(UsersService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('validate', () => {
    it('should return user data when user exists', async () => {
      const payload = {
        sub: 1,
        email: 'test@example.com',
        role: UserRole.USER
      };

      mockUsersService.findOne.mockResolvedValue(mockUser);

      const result = await strategy.validate(payload);

      expect(result).toEqual({
        id: mockUser.id,
        email: mockUser.email,
        firstName: mockUser.firstName,
        lastName: mockUser.lastName,
        role: mockUser.role
      });
      expect(mockUsersService.findOne).toHaveBeenCalledWith(payload.sub);
    });

    it('should return null when user does not exist', async () => {
      const payload = {
        sub: 999,
        email: 'nonexistent@example.com',
        role: UserRole.USER
      };

      mockUsersService.findOne.mockResolvedValue(null);

      const result = await strategy.validate(payload);

      expect(result).toBeNull();
    });
  });
});
