import { ExecutionContext } from '@nestjs/common';

export interface MockExecutionContextOptions {
  request?: any;
  response?: any;
}

export function createMockExecutionContext(options: MockExecutionContextOptions = {}): ExecutionContext {
  const { request = {}, response = {} } = options;

  return {
    getHandler: jest.fn(),
    getClass: jest.fn(),
    getArgs: jest.fn(),
    getArgByIndex: jest.fn(),
    switchToRpc: jest.fn(),
    switchToHttp: () => ({
      getRequest: () => request,
      getResponse: () => response
    }),
    switchToWs: jest.fn(),
    getType: jest.fn()
  } as unknown as ExecutionContext;
}
