import { Test, TestingModule } from '@nestjs/testing';
import { JwtAuthGuard } from './jwt-auth.guard';
import { JwtService } from '@nestjs/jwt';
import { createMockExecutionContext } from '../../test-utils/execution-context.helper';

describe('JwtAuthGuard', () => {
  let guard: JwtAuthGuard;
  let jwtService: JwtService;

  const mockJwtService = {
    verify: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JwtAuthGuard,
        {
          provide: JwtService,
          useValue: mockJwtService
        }
      ],
    }).compile();

    guard = module.get<JwtAuthGuard>(JwtAuthGuard);
    jwtService = module.get<JwtService>(JwtService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('canActivate', () => {
    it('should return true for valid token', async () => {
      const mockRequest = {
        headers: {
          authorization: 'Bearer valid-token'
        }
      };

      const mockContext = createMockExecutionContext({ request: mockRequest });

      mockJwtService.verify.mockReturnValue({ sub: 1, email: 'test@example.com' });

      const result = await guard.canActivate(mockContext);

      expect(result).toBe(true);
      expect(mockJwtService.verify).toHaveBeenCalledWith('valid-token');
    });

    it('should return false for invalid token', async () => {
      const mockRequest = {
        headers: {
          authorization: 'Bearer invalid-token'
        }
      };

      const mockContext = createMockExecutionContext({ request: mockRequest });

      mockJwtService.verify.mockImplementation(() => {
        throw new Error('Invalid token');
      });

      const result = await guard.canActivate(mockContext);

      expect(result).toBe(false);
    });

    it('should return false for missing token', async () => {
      const mockRequest = {
        headers: {}
      };

      const mockContext = createMockExecutionContext({ request: mockRequest });

      const result = await guard.canActivate(mockContext);

      expect(result).toBe(false);
    });
  });
});
