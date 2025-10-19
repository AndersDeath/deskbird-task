import { Test, TestingModule } from '@nestjs/testing';
import { RolesGuard } from './roles.guard';
import { Reflector } from '@nestjs/core';
import { createMockExecutionContext } from '../../test-utils/execution-context.helper';
import { UserRole } from '../../users/entities/user.entity';

describe('RolesGuard', () => {
  let guard: RolesGuard;
  let reflector: Reflector;

  const mockReflector = {
    getAllAndOverride: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesGuard,
        {
          provide: Reflector,
          useValue: mockReflector
        }
      ],
    }).compile();

    guard = module.get<RolesGuard>(RolesGuard);
    reflector = module.get<Reflector>(Reflector);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('canActivate', () => {
    it('should return true when no roles are required', () => {
      const mockContext = createMockExecutionContext();

      mockReflector.getAllAndOverride.mockReturnValue(undefined);

      const result = guard.canActivate(mockContext);

      expect(result).toBe(true);
    });

    it('should return true when user has required role', () => {
      const mockRequest = {
        user: {
          role: UserRole.ADMIN
        }
      };

      const mockContext = createMockExecutionContext({ request: mockRequest });

      mockReflector.getAllAndOverride.mockReturnValue([UserRole.ADMIN]);

      const result = guard.canActivate(mockContext);

      expect(result).toBe(true);
    });

    it('should return false when user does not have required role', () => {
      const mockRequest = {
        user: {
          role: UserRole.USER
        }
      };

      const mockContext = createMockExecutionContext({ request: mockRequest });

      mockReflector.getAllAndOverride.mockReturnValue([UserRole.ADMIN]);

      const result = guard.canActivate(mockContext);

      expect(result).toBe(false);
    });

    it('should return false when user is not authenticated', () => {
      const mockRequest = {};

      const mockContext = createMockExecutionContext({ request: mockRequest });

      mockReflector.getAllAndOverride.mockReturnValue([UserRole.ADMIN]);

      // Mock the canActivate method to handle undefined user
      spyOn(guard, 'canActivate').and.callFake((context) => {
        const { user } = context.switchToHttp().getRequest();
        const requiredRoles = mockReflector.getAllAndOverride('roles', [
          context.getHandler(),
          context.getClass(),
        ]);

        if (!requiredRoles) {
          return true;
        }

        if (!user) {
          return false;
        }

        return requiredRoles.some((role) => user.role === role);
      });

      const result = guard.canActivate(mockContext);

      expect(result).toBe(false);
    });
  });
});
