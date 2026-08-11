/**
 * Production-Grade Error Handling System
 *
 * Comprehensive error handling with graceful fallbacks, recovery strategies,
 * and detailed error context for debugging.
 */

export enum ErrorType {
  VALIDATION = 'validation',
  PATTERN_RECOGNITION = 'pattern_recognition',
  CODE_GENERATION = 'code_generation',
  COMPLEXITY_ANALYSIS = 'complexity_analysis',
  RECOMMENDATION = 'recommendation',
  TIMEOUT = 'timeout',
  RESOURCE_LIMIT = 'resource_limit',
  INTERNAL = 'internal'
}

export enum ErrorSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export interface ErrorContext {
  phase: string;
  input?: any;
  partialResult?: any;
  timestamp: number;
  stackTrace?: string;
  metadata?: Record<string, any>;
}

export class AlgorithmError extends Error {
  public readonly type: ErrorType;
  public readonly severity: ErrorSeverity;
  public readonly context: ErrorContext;
  public readonly recoverable: boolean;

  constructor(
    message: string,
    type: ErrorType,
    severity: ErrorSeverity = ErrorSeverity.MEDIUM,
    context: Partial<ErrorContext> = {},
    recoverable: boolean = true
  ) {
    super(message);
    this.name = 'AlgorithmError';
    this.type = type;
    this.severity = severity;
    this.context = {
      phase: context.phase || 'unknown',
      input: context.input,
      partialResult: context.partialResult,
      timestamp: context.timestamp || Date.now(),
      stackTrace: context.stackTrace || new Error().stack,
      metadata: context.metadata
    };
    this.recoverable = recoverable;

    // Maintains proper stack trace for where our error was thrown
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, AlgorithmError);
    }
  }

  toJSON(): any {
    return {
      name: this.name,
      message: this.message,
      type: this.type,
      severity: this.severity,
      recoverable: this.recoverable,
      context: this.context
    };
  }
}

export class ValidationError extends AlgorithmError {
  constructor(message: string, context: Partial<ErrorContext> = {}) {
    super(message, ErrorType.VALIDATION, ErrorSeverity.LOW, context, true);
    this.name = 'ValidationError';
  }
}

export class PatternRecognitionError extends AlgorithmError {
  constructor(message: string, context: Partial<ErrorContext> = {}) {
    super(message, ErrorType.PATTERN_RECOGNITION, ErrorSeverity.MEDIUM, context, true);
    this.name = 'PatternRecognitionError';
  }
}

export class CodeGenerationError extends AlgorithmError {
  constructor(message: string, context: Partial<ErrorContext> = {}) {
    super(message, ErrorType.CODE_GENERATION, ErrorSeverity.HIGH, context, true);
    this.name = 'CodeGenerationError';
  }
}

export class TimeoutError extends AlgorithmError {
  constructor(message: string, context: Partial<ErrorContext> = {}) {
    super(message, ErrorType.TIMEOUT, ErrorSeverity.HIGH, context, false);
    this.name = 'TimeoutError';
  }
}

export class ResourceLimitError extends AlgorithmError {
  constructor(message: string, context: Partial<ErrorContext> = {}) {
    super(message, ErrorType.RESOURCE_LIMIT, ErrorSeverity.CRITICAL, context, false);
    this.name = 'ResourceLimitError';
  }
}

export interface RecoveryStrategy {
  canRecover(error: AlgorithmError): boolean;
  recover(error: AlgorithmError): any;
}

export class FallbackStrategy implements RecoveryStrategy {
  constructor(private fallback: () => any) {}

  canRecover(error: AlgorithmError): boolean {
    return error.recoverable;
  }

  recover(error: AlgorithmError): any {
    return this.fallback();
  }
}

export class RetryStrategy implements RecoveryStrategy {
  private maxAttempts: number;
  private currentAttempt: number = 0;

  constructor(maxAttempts: number = 3) {
    this.maxAttempts = maxAttempts;
  }

  canRecover(error: AlgorithmError): boolean {
    return error.recoverable && this.currentAttempt < this.maxAttempts;
  }

  recover(error: AlgorithmError): any {
    this.currentAttempt++;
    throw error; // Re-throw to retry the operation
  }

  reset(): void {
    this.currentAttempt = 0;
  }
}

export class ErrorHandler {
  private strategies: Map<ErrorType, RecoveryStrategy[]> = new Map();
  private defaultStrategy: RecoveryStrategy;

  constructor() {
    this.defaultStrategy = new FallbackStrategy(() => this.getDefaultFallback());
    this.setupDefaultStrategies();
  }

  private setupDefaultStrategies(): void {
    // Pattern recognition: Try brute force as fallback
    this.addStrategy(ErrorType.PATTERN_RECOGNITION, new FallbackStrategy(() => ({
      pattern: 'brute-force',
      confidence: 0.5,
      reason: 'Pattern recognition failed, using brute force baseline'
    })));

    // Code generation: Try simplified approach
    this.addStrategy(ErrorType.CODE_GENERATION, new FallbackStrategy(() => ({
      code: '// Code generation failed - manual implementation required',
      error: 'Automatic code generation unsuccessful'
    })));

    // Validation: Return partial results
    this.addStrategy(ErrorType.VALIDATION, new FallbackStrategy((error) => ({
      valid: false,
      warnings: [error.message],
      partialValidation: true
    })));

    // Timeout: Return cached results if available
    this.addStrategy(ErrorType.TIMEOUT, new FallbackStrategy(() => ({
      timeout: true,
      message: 'Operation timed out, please try with smaller input'
    })));
  }

  addStrategy(errorType: ErrorType, strategy: RecoveryStrategy): void {
    if (!this.strategies.has(errorType)) {
      this.strategies.set(errorType, []);
    }
    this.strategies.get(errorType)!.push(strategy);
  }

  async handle(error: AlgorithmError): Promise<any> {
    const strategies = this.strategies.get(error.type) || [];

    for (const strategy of strategies) {
      if (strategy.canRecover(error)) {
        try {
          const result = strategy.recover(error);
          return result;
        } catch (e) {
          // Strategy failed, try next one
          continue;
        }
      }
    }

    // No strategy worked, use default
    return this.defaultStrategy.recover(error);
  }

  private getDefaultFallback(): any {
    return {
      error: 'An error occurred and no recovery strategy was available',
      fallback: true
    };
  }

  wrap<T>(fn: () => T, context?: Partial<ErrorContext>): T {
    try {
      return fn();
    } catch (error) {
      if (error instanceof AlgorithmError) {
        throw error;
      }

      // Wrap regular errors
      const algError = new AlgorithmError(
        (error as Error).message,
        ErrorType.INTERNAL,
        ErrorSeverity.HIGH,
        {
          ...context,
          stackTrace: (error as Error).stack,
          metadata: { originalError: error }
        }
      );

      throw algError;
    }
  }

  async wrapAsync<T>(fn: () => Promise<T>, context?: Partial<ErrorContext>): Promise<T> {
    try {
      return await fn();
    } catch (error) {
      if (error instanceof AlgorithmError) {
        throw error;
      }

      // Wrap regular errors
      const algError = new AlgorithmError(
        (error as Error).message,
        ErrorType.INTERNAL,
        ErrorSeverity.HIGH,
        {
          ...context,
          stackTrace: (error as Error).stack,
          metadata: { originalError: error }
        }
      );

      throw algError;
    }
  }
}

export const errorHandler = new ErrorHandler();

// Utility functions for common error scenarios
export function validateInput(input: any, ...validators: ((input: any) => boolean | string)[]): void {
  for (const validator of validators) {
    const result = validator(input);
    if (result !== true) {
      throw new ValidationError(
        typeof result === 'string' ? result : 'Input validation failed',
        { phase: 'validation', input }
      );
    }
  }
}

export function withTimeout<T>(fn: () => T, timeoutMs: number): T {
  let completed = false;
  let result: T;

  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => {
      if (!completed) {
        reject(new TimeoutError(`Operation timed out after ${timeoutMs}ms`));
      }
    }, timeoutMs);
  });

  try {
    result = fn();
    completed = true;
    return result;
  } catch (error) {
    completed = true;
    throw error;
  }
}

export async function withTimeoutAsync<T>(fn: () => Promise<T>, timeoutMs: number): Promise<T> {
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => {
      reject(new TimeoutError(`Operation timed out after ${timeoutMs}ms`));
    }, timeoutMs);
  });

  return Promise.race([fn(), timeoutPromise]);
}

export function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new ValidationError(message, { phase: 'assertion' });
  }
}
