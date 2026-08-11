/**
 * Context Window Management System
 *
 * Efficient token management for optimal LLM usage with compression,
 * prioritization, and smart truncation strategies.
 */

export interface TokenBudget {
  maxInputTokens: number;
  maxOutputTokens: number;
  reservedTokens: number;
  availableInputTokens: number;
}

export interface ContentBlock {
  content: string;
  priority: number; // 0-1, higher = more important
  category: 'problem' | 'pattern' | 'solution' | 'code' | 'explanation' | 'metadata';
  compressed?: boolean;
  estimatedTokens?: number;
}

export interface TruncationResult {
  blocks: ContentBlock[];
  totalTokens: number;
  truncated: boolean;
  removedCategories: string[];
}

export class ContextManager {
  private budget: TokenBudget;
  private blocks: ContentBlock[] = [];
  private compressionEnabled: boolean;

  constructor(budget: TokenBudget, compressionEnabled: boolean = true) {
    this.budget = budget;
    this.compressionEnabled = compressionEnabled;
    this.budget.availableInputTokens = budget.maxInputTokens - budget.reservedTokens;
  }

  addBlock(block: ContentBlock): void {
    block.estimatedTokens = this.estimateTokens(block.content);
    this.blocks.push(block);
  }

  addProblem(content: string, priority: number = 1.0): void {
    this.addBlock({ content, priority, category: 'problem' });
  }

  addPattern(content: string, priority: number = 0.9): void {
    this.addBlock({ content, priority, category: 'pattern' });
  }

  addSolution(content: string, priority: number = 0.8): void {
    this.addBlock({ content, priority, category: 'solution' });
  }

  addCode(content: string, priority: number = 0.7): void {
    this.addBlock({ content, priority, category: 'code' });
  }

  addExplanation(content: string, priority: number = 0.6): void {
    this.addBlock({ content, priority, category: 'explanation' });
  }

  addMetadata(content: string, priority: number = 0.3): void {
    this.addBlock({ content, priority, category: 'metadata' });
  }

  estimateTokens(text: string): number {
    // Rough estimation: ~4 characters per token for English code/text
    // More accurate would be to use a tokenizer, but this is a reasonable approximation
    return Math.ceil(text.length / 4);
  }

  getTotalTokens(): number {
    return this.blocks.reduce((sum, block) => sum + (block.estimatedTokens || 0), 0);
  }

  getCategoryTokens(category: string): number {
    return this.blocks
      .filter(b => b.category === category)
      .reduce((sum, block) => sum + (block.estimatedTokens || 0), 0);
  }

  optimize(): TruncationResult {
    const result: TruncationResult = {
      blocks: [...this.blocks],
      totalTokens: this.getTotalTokens(),
      truncated: false,
      removedCategories: []
    };

    // Sort by priority (descending)
    result.blocks.sort((a, b) => b.priority - a.priority);

    // Remove low-priority blocks if over budget
    let currentTokens = 0;
    const keptBlocks: ContentBlock[] = [];
    const removedCategories = new Set<string>();

    for (const block of result.blocks) {
      const blockTokens = block.estimatedTokens || 0;

      if (currentTokens + blockTokens <= this.budget.availableInputTokens) {
        keptBlocks.push(block);
        currentTokens += blockTokens;
      } else {
        removedCategories.add(block.category);
      }
    }

    result.blocks = keptBlocks;
    result.totalTokens = currentTokens;
    result.truncated = removedCategories.size > 0;
    result.removedCategories = Array.from(removedCategories);

    return result;
  }

  compress(): ContentBlock[] {
    if (!this.compressionEnabled) {
      return this.blocks;
    }

    return this.blocks.map(block => {
      if (block.priority < 0.5) {
        return {
          ...block,
          content: this.compressText(block.content),
          compressed: true,
          estimatedTokens: this.estimateTokens(this.compressText(block.content))
        };
      }
      return block;
    });
  }

  private compressText(text: string): string {
    // Remove extra whitespace
    let compressed = text.replace(/\s+/g, ' ').trim();

    // Remove verbose phrases (common in explanations)
    const verbosePhrases = [
      'in order to',
      'due to the fact that',
      'at this point in time',
      'for the purpose of',
      'in the event that',
      'it is important to note that',
      'it should be noted that',
      'it is worth noting that',
      'it should be mentioned that',
      'as previously mentioned',
      'as stated earlier'
    ];

    for (const phrase of verbosePhrases) {
      compressed = compressed.replace(new RegExp(phrase, 'gi'), this.getShortener(phrase));
    }

    // Shorten common phrases
    compressed = compressed
      .replace(/and the/g, ' &')
      .replace(/as well as/g, ' &')
      .replace(/in addition to/g, ' +')
      .replace(/is able to/g, 'can')
      .replace(/is capable of/g, 'can')
      .replace(/has the ability to/g, 'can')
      .replace(/it is necessary to/g, 'must')
      .replace(/it is required to/g, 'must')
      .replace(/make sure that/g, 'ensure')
      .replace(/in terms of/g, 'for')
      .replace(/on the other hand/g, 'however')
      .replace(/first and foremost/g, 'first')
      .replace(/last but not least/g, 'finally')
      .replace(/at the present time/g, 'now')
      .replace(/in the near future/g, 'soon');

    return compressed;
  }

  private getShortener(phrase: string): string {
    const shorteners: Record<string, string> = {
      'in order to': 'to',
      'due to the fact that': 'since',
      'at this point in time': 'now',
      'for the purpose of': 'to',
      'in the event that': 'if',
      'it is important to note that': '',
      'it should be noted that': '',
      'it is worth noting that': '',
      'it should be mentioned that': '',
      'as previously mentioned': '',
      'as stated earlier': ''
    };

    return shorteners[phrase.toLowerCase()] || '';
  }

  buildContext(): string {
    const optimized = this.optimize();

    let context = '';

    for (const block of optimized.blocks) {
      switch (block.category) {
        case 'problem':
          context += `## Problem\n${block.content}\n\n`;
          break;
        case 'pattern':
          context += `## Pattern: ${block.content}\n\n`;
          break;
        case 'solution':
          context += `### ${block.content}\n\n`;
          break;
        case 'code':
          context += '```' + this.detectLanguage(block.content) + '\n' + block.content + '\n```\n\n';
          break;
        case 'explanation':
          context += `**Explanation**: ${block.content}\n\n`;
          break;
        case 'metadata':
          context += `*${block.content}*\n\n`;
          break;
      }
    }

    return context;
  }

  private detectLanguage(code: string): string {
    // Simple language detection based on common patterns
    if (code.includes('def ') && code.includes(':')) return 'python';
    if (code.includes('function ') || code.includes('=>')) return 'javascript';
    if (code.includes('public class') || code.includes('public static')) return 'java';
    if (code.includes('#include') || code.includes('cout')) return 'cpp';
    if (code.includes('interface ') || code.includes(': string')) return 'typescript';
    if (code.includes('func ') && code.includes('{')) return 'go';
    return '';
  }

  getSummary(): any {
    const totalTokens = this.getTotalTokens();
    const byCategory: Record<string, number> = {};

    for (const block of this.blocks) {
      byCategory[block.category] = (byCategory[block.category] || 0) + (block.estimatedTokens || 0);
    }

    return {
      totalBlocks: this.blocks.length,
      totalTokens,
      availableTokens: this.budget.availableInputTokens,
      utilization: totalTokens / this.budget.availableInputTokens,
      byCategory,
      needsTruncation: totalTokens > this.budget.availableInputTokens
    };
  }

  updateBudget(newBudget: Partial<TokenBudget>): void {
    this.budget = { ...this.budget, ...newBudget };
    this.budget.availableInputTokens = this.budget.maxInputTokens - this.budget.reservedTokens;
  }

  clear(): void {
    this.blocks = [];
  }

  getBudget(): TokenBudget {
    return { ...this.budget };
  }
}

export function createContextManager(maxInputTokens: number = 4096, maxOutputTokens: number = 8192, reservedTokens: number = 512): ContextManager {
  return new ContextManager({
    maxInputTokens,
    maxOutputTokens,
    reservedTokens,
    availableInputTokens: maxInputTokens - reservedTokens
  });
}

// Preset configurations for different contexts
export const ContextPresets = {
  interview: {
    maxInputTokens: 4096,
    maxOutputTokens: 8192,
    reservedTokens: 512
  },
  production: {
    maxInputTokens: 8192,
    maxOutputTokens: 16384,
    reservedTokens: 1024
  },
  contest: {
    maxInputTokens: 2048,
    maxOutputTokens: 4096,
    reservedTokens: 256
  },
  learning: {
    maxInputTokens: 16384,
    maxOutputTokens: 8192,
    reservedTokens: 2048
  }
};
