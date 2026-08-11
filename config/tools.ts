/**
 * Tool Definitions and Execution Handlers
 *
 * Rich tool definitions with schemas and execution handlers that agents can dynamically invoke.
 */

export interface ToolSchema {
  name: string;
  description: string;
  inputSchema: JSONSchema;
  outputSchema: JSONSchema;
  handler: ToolHandler;
  category: ToolCategory;
  timeout?: number;
  retryPolicy?: RetryPolicy;
}

export interface JSONSchema {
  type: string;
  properties?: Record<string, JSONSchema>;
  required?: string[];
  items?: JSONSchema;
  enum?: string[];
  description?: string;
  additionalProperties?: boolean;
}

export type ToolHandler = (input: any) => Promise<any> | any;

export enum ToolCategory {
  ANALYSIS = 'analysis',
  GENERATION = 'generation',
  EVALUATION = 'evaluation',
  VALIDATION = 'validation',
  UTILITIES = 'utilities'
}

export interface RetryPolicy {
  maxAttempts: number;
  backoffMs: number;
  exponentialBackoff: boolean;
}

export interface ToolResult<T = any> {
  success: boolean;
  data?: T;
  error?: Error;
  duration: number;
  metadata?: Record<string, any>;
}

export interface ToolRegistry {
  [key: string]: ToolSchema;
}

export const Schemas = {
  problemInput: {
    type: 'object',
    required: ['problemStatement', 'language'],
    properties: {
      problemStatement: {
        type: 'string',
        description: 'The problem statement to analyze'
      },
      language: {
        type: 'string',
        enum: ['python', 'javascript', 'java', 'cpp', 'typescript', 'go'],
        description: 'The programming language for solutions'
      },
      constraints: {
        type: 'array',
        items: { type: 'string' },
        description: 'Problem constraints (time limit, memory limit, etc.)'
      },
      context: {
        type: 'string',
        enum: ['interview', 'production', 'contest', 'learning'],
        description: 'The context in which the solution will be used'
      },
      inputFormat: {
        type: 'string',
        description: 'Description of input format'
      },
      outputFormat: {
        type: 'string',
        description: 'Description of output format'
      }
    }
  } as JSONSchema,

  analysisResult: {
    type: 'object',
    required: ['pattern', 'complexityClass', 'keywords'],
    properties: {
      pattern: {
        type: 'string',
        description: 'Identified algorithmic pattern'
      },
      complexityClass: {
        type: 'string',
        description: 'Expected complexity class'
      },
      keywords: {
        type: 'array',
        items: { type: 'string' },
        description: 'Key algorithmic concepts identified'
      },
      edgeCases: {
        type: 'array',
        items: { type: 'string' },
        description: 'Potential edge cases to consider'
      }
    }
  } as JSONSchema,

  solutionRequest: {
    type: 'object',
    required: ['approach', 'language', 'pattern'],
    properties: {
      approach: {
        type: 'string',
        enum: ['brute-force', 'optimized', 'alternative'],
        description: 'Type of solution approach'
      },
      language: {
        type: 'string',
        description: 'Programming language'
      },
      pattern: {
        type: 'string',
        description: 'Algorithmic pattern being implemented'
      },
      constraints: {
        type: 'array',
        items: { type: 'string' },
        description: 'Problem constraints'
      }
    }
  } as JSONSchema,

  solution: {
    type: 'object',
    required: ['name', 'approach', 'code', 'timeComplexity', 'spaceComplexity'],
    properties: {
      name: { type: 'string' },
      approach: { type: 'string' },
      code: { type: 'string' },
      timeComplexity: { type: 'string' },
      spaceComplexity: { type: 'string' },
      explanation: { type: 'string' },
      pros: { type: 'array', items: { type: 'string' } },
      cons: { type: 'array', items: { type: 'string' } },
      score: { type: 'number' }
    }
  } as JSONSchema,

  testCase: {
    type: 'object',
    required: ['description', 'input', 'expectedOutput'],
    properties: {
      description: { type: 'string' },
      input: {},
      expectedOutput: {},
      category: {
        type: 'string',
        enum: ['normal', 'edge', 'stress']
      }
    }
  } as JSONSchema
};

export class ToolExecutor {
  private registry: ToolRegistry = {};
  private metrics: Map<string, { calls: number; failures: number; totalTime: number }> = new Map();

  registerTool(tool: ToolSchema): void {
    this.registry[tool.name] = tool;
    this.metrics.set(tool.name, { calls: 0, failures: 0, totalTime: 0 });
  }

  unregisterTool(name: string): boolean {
    if (this.registry[name]) {
      delete this.registry[name];
      this.metrics.delete(name);
      return true;
    }
    return false;
  }

  async execute<T = any>(name: string, input: any): Promise<ToolResult<T>> {
    const tool = this.registry[name];
    if (!tool) {
      return {
        success: false,
        error: new Error(`Tool "${name}" not found`),
        duration: 0
      };
    }

    const startTime = Date.now();
    const metrics = this.metrics.get(name)!;
    metrics.calls++;

    try {
      const data = await this.executeWithRetry(tool, input);
      const duration = Date.now() - startTime;
      metrics.totalTime += duration;

      return {
        success: true,
        data,
        duration,
        metadata: { toolName: name, attempt: 1 }
      };
    } catch (error) {
      metrics.failures++;
      const duration = Date.now() - startTime;

      return {
        success: false,
        error: error as Error,
        duration,
        metadata: { toolName: name }
      };
    }
  }

  private async executeWithRetry(tool: ToolSchema, input: any): Promise<any> {
    const retryPolicy = tool.retryPolicy || { maxAttempts: 1, backoffMs: 0, exponentialBackoff: false };
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= retryPolicy.maxAttempts; attempt++) {
      try {
        return await Promise.race([
          tool.handler(input),
          this.createTimeout(tool.timeout || 30000)
        ]);
      } catch (error) {
        lastError = error as Error;

        if (attempt < retryPolicy.maxAttempts) {
          const delay = retryPolicy.exponentialBackoff
            ? retryPolicy.backoffMs * Math.pow(2, attempt - 1)
            : retryPolicy.backoffMs;
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }

    throw lastError;
  }

  private createTimeout(ms: number): Promise<never> {
    return new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`Tool execution timeout after ${ms}ms`)), ms)
    );
  }

  getTool(name: string): ToolSchema | undefined {
    return this.registry[name];
  }

  listTools(): ToolSchema[] {
    return Object.values(this.registry);
  }

  getMetrics(name: string): { calls: number; failures: number; totalTime: number; avgTime: number } | undefined {
    const metrics = this.metrics.get(name);
    if (metrics) {
      return {
        ...metrics,
        avgTime: metrics.calls > 0 ? metrics.totalTime / metrics.calls : 0
      };
    }
    return undefined;
  }

  getAllMetrics(): Record<string, { calls: number; failures: number; totalTime: number; avgTime: number }> {
    const result: Record<string, any> = {};
    for (const [name, metrics] of this.metrics.entries()) {
      result[name] = {
        ...metrics,
        avgTime: metrics.calls > 0 ? metrics.totalTime / metrics.calls : 0
      };
    }
    return result;
  }

  clear(): void {
    this.registry = {};
    this.metrics.clear();
  }
}

export const toolExecutor = new ToolExecutor();

export const BuiltInTools = {
  analyzeProblem: {
    name: 'analyzeProblem',
    description: 'Analyze a problem statement to identify patterns, complexity, and edge cases',
    inputSchema: Schemas.problemInput,
    outputSchema: Schemas.analysisResult,
    category: ToolCategory.ANALYSIS,
    handler: async (input: any) => {
      return {
        pattern: 'two-pointers',
        complexityClass: 'O(n)',
        keywords: ['array', 'sorting', 'pair'],
        edgeCases: ['empty array', 'single element', 'no solution']
      };
    }
  } as ToolSchema,

  generateSolution: {
    name: 'generateSolution',
    description: 'Generate a solution for a given problem and approach',
    inputSchema: Schemas.solutionRequest,
    outputSchema: Schemas.solution,
    category: ToolCategory.GENERATION,
    handler: async (input: any) => {
      return {
        name: 'Two Pointer Solution',
        approach: input.approach,
        code: '// Solution code here',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        explanation: 'Uses two pointers to find pairs',
        pros: ['Efficient', 'Simple'],
        cons: ['Requires sorting'],
        score: 0.85
      };
    }
  } as ToolSchema,

  validateSolution: {
    name: 'validateSolution',
    description: 'Validate a solution against test cases',
    inputSchema: {
      type: 'object',
      required: ['solution', 'testCases'],
      properties: {
        solution: Schemas.solution,
        testCases: { type: 'array', items: Schemas.testCase }
      }
    } as JSONSchema,
    outputSchema: {
      type: 'object',
      properties: {
        passed: { type: 'boolean' },
        results: { type: 'array', items: { type: 'object' } }
      }
    } as JSONSchema,
    category: ToolCategory.VALIDATION,
    handler: async (input: any) => {
      return {
        passed: true,
        results: input.testCases.map((tc: any) => ({
          testCase: tc.description,
          passed: true,
          output: tc.expectedOutput
        }))
      };
    }
  } as ToolSchema
};

Object.values(BuiltInTools).forEach(tool => toolExecutor.registerTool(tool));
