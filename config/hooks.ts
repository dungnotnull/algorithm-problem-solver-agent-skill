/**
 * Hooks & Tools System
 *
 * Reusable hooks for lifecycle management, state synchronization, event emission,
 * and rich tool definitions with schemas and execution handlers.
 */

export type HookHandler<T = any> = (data: T) => void | Promise<void>;
export type AsyncHookHandler<T = any> = (data: T) => Promise<void>;

export interface HookRegistry {
  beforeAnalysis: HookHandler<ProblemContext>[];
  afterAnalysis: HookHandler<AnalysisResult>[];
  beforeGeneration: HookHandler<GenerationContext>[];
  afterGeneration: HookHandler<GenerationResult>[];
  beforeRecommendation: HookHandler<RecommendationContext>[];
  afterRecommendation: HookHandler<RecommendationResult>[];
  onError: HookHandler<ErrorContext>[];
}

export interface ProblemContext {
  problemStatement: string;
  constraints: string[];
  language: string;
  context: string;
  timestamp: number;
}

export interface AnalysisResult {
  pattern: string;
  complexity: string;
  keywords: string[];
  edgeCases: string[];
  timestamp: number;
}

export interface GenerationContext {
  pattern: string;
  approaches: string[];
  language: string;
  constraints: string[];
  timestamp: number;
}

export interface GenerationResult {
  solutions: Solution[];
  testCases: TestCase[];
  timestamp: number;
}

export interface RecommendationContext {
  solutions: Solution[];
  context: string;
  constraints: string[];
  timestamp: number;
}

export interface RecommendationResult {
  recommended: Solution;
  alternatives: Solution[];
  reasoning: string;
  timestamp: number;
}

export interface ErrorContext {
  error: Error;
  phase: string;
  context?: any;
  timestamp: number;
}

export interface Solution {
  name: string;
  approach: string;
  timeComplexity: string;
  spaceComplexity: string;
  code: string;
  explanation: string;
  pros: string[];
  cons: string[];
  score: number;
}

export interface TestCase {
  description: string;
  input: any;
  expectedOutput: any;
  category: 'normal' | 'edge' | 'stress';
}

export class HookManager {
  private hooks: HookRegistry = {
    beforeAnalysis: [],
    afterAnalysis: [],
    beforeGeneration: [],
    afterGeneration: [],
    beforeRecommendation: [],
    afterRecommendation: [],
    onError: []
  };

  register<T>(phase: keyof HookRegistry, handler: HookHandler<T>): void {
    this.hooks[phase].push(handler as HookHandler);
  }

  unregister(phase: keyof HookRegistry, handler: HookHandler): void {
    const index = this.hooks[phase].indexOf(handler);
    if (index > -1) {
      this.hooks[phase].splice(index, 1);
    }
  }

  async execute<T>(phase: keyof HookRegistry, data: T): Promise<void> {
    const handlers = this.hooks[phase];
    for (const handler of handlers) {
      try {
        await handler(data);
      } catch (error) {
        await this.executeHooks('onError', {
          error: error as Error,
          phase,
          context: data,
          timestamp: Date.now()
        });
      }
    }
  }

  private async executeHooks<T>(phase: keyof HookRegistry, data: T): Promise<void> {
    const handlers = this.hooks[phase];
    for (const handler of handlers) {
      try {
        await handler(data);
      } catch (e) {
        // Silently ignore errors in error handlers to prevent infinite loops
      }
    }
  }

  clear(): void {
    Object.keys(this.hooks).forEach(key => {
      this.hooks[key as keyof HookRegistry] = [];
    });
  }

  getHooks(phase: keyof HookRegistry): HookHandler[] {
    return [...this.hooks[phase]];
  }
}

export const hookManager = new HookManager();

export class StateManager {
  private state: Map<string, any> = new Map();
  private listeners: Map<string, Set<HookHandler>> = new Map();

  setState<T>(key: string, value: T): void {
    const oldValue = this.state.get(key);
    this.state.set(key, value);

    const listeners = this.listeners.get(key);
    if (listeners) {
      listeners.forEach(handler => {
        try {
          handler({ key, oldValue, newValue: value });
        } catch (error) {
          // Log but don't throw to prevent cascade failures
          console.error(`Error in state change listener for key "${key}":`, error);
        }
      });
    }
  }

  getState<T>(key: string): T | undefined {
    return this.state.get(key);
  }

  hasState(key: string): boolean {
    return this.state.has(key);
  }

  deleteState(key: string): boolean {
    const listeners = this.listeners.get(key);
    if (listeners) {
      listeners.forEach(handler => {
        try {
          handler({ key, oldValue: this.state.get(key), newValue: undefined });
        } catch (error) {
          console.error(`Error in state deletion listener for key "${key}":`, error);
        }
      });
    }
    return this.state.delete(key);
  }

  subscribe(key: string, handler: HookHandler): () => void {
    if (!this.listeners.has(key)) {
      this.listeners.set(key, new Set());
    }
    this.listeners.get(key)!.add(handler);

    return () => {
      const listeners = this.listeners.get(key);
      if (listeners) {
        listeners.delete(handler);
      }
    };
  }

  clear(): void {
    this.state.clear();
    this.listeners.clear();
  }

  getAllState(): Record<string, any> {
    return Object.fromEntries(this.state.entries());
  }
}

export const stateManager = new StateManager();

export interface EventEmitter {
  on(event: string, handler: HookHandler): void;
  off(event: string, handler: HookHandler): void;
  emit(event: string, data: any): Promise<void>;
}

export class TypedEventEmitter implements EventEmitter {
  private events: Map<string, Set<HookHandler>> = new Map();

  on(event: string, handler: HookHandler): void {
    if (!this.events.has(event)) {
      this.events.set(event, new Set());
    }
    this.events.get(event)!.add(handler);
  }

  off(event: string, handler: HookHandler): void {
    const handlers = this.events.get(event);
    if (handlers) {
      handlers.delete(handler);
    }
  }

  async emit(event: string, data: any): Promise<void> {
    const handlers = this.events.get(event);
    if (handlers) {
      const promises = Array.from(handlers).map(handler => {
        try {
          return handler(data);
        } catch (error) {
          console.error(`Error in event handler for "${event}":`, error);
          return Promise.resolve();
        }
      });
      await Promise.all(promises);
    }
  }

  clear(): void {
    this.events.clear();
  }

  listenerCount(event: string): number {
    return this.events.get(event)?.size || 0;
  }
}

export const eventEmitter = new TypedEventEmitter();
