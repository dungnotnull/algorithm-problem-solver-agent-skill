/**
 * Configuration Management System
 *
 * Type-safe configuration with environment variables, LLM parameters, and feature flags.
 * This is the core configuration module for the algorithm problem solver skill.
 */

export interface LLMConfig {
  model: string;
  temperature: number;
  maxTokens: number;
  topP: number;
  frequencyPenalty: number;
  presencePenalty: number;
}

export interface ComplexityThresholds {
  veryFast: number;    // < O(log n)
  fast: number;        // O(log n) to O(n)
  moderate: number;    // O(n log n) to O(n²)
  slow: number;       // O(n²) to O(n³)
  verySlow: number;   // > O(n³)
}

export interface RecommendationWeights {
  timeComplexity: number;
  spaceComplexity: number;
  implementationComplexity: number;
  readability: number;
  robustness: number;
  interviewSuitability: number;
  productionSuitability: number;
  contestSuitability: number;
}

export interface FeatureFlags {
  enableCaching: boolean;
  enableParallelGeneration: boolean;
  enableDetailedLogging: boolean;
  enableOptimizationHints: boolean;
  enableAlternativeApproaches: boolean;
  enableTestGeneration: boolean;
  enableEdgeCaseDetection: boolean;
}

export interface Config {
  llm: LLMConfig;
  thresholds: ComplexityThresholds;
  weights: RecommendationWeights;
  features: FeatureFlags;
  context: {
    maxInputTokens: number;
    maxOutputTokens: number;
    reservedTokens: number;
  };
}

export const defaultConfig: Config = {
  llm: {
    model: "claude-opus-4-7",
    temperature: 0.7,
    maxTokens: 8192,
    topP: 0.95,
    frequencyPenalty: 0,
    presencePenalty: 0
  },
  thresholds: {
    veryFast: 1,      // O(1), O(log n)
    fast: 10,         // O(n)
    moderate: 100,    // O(n log n), O(n²)
    slow: 1000,       // O(n²) to O(n³)
    verySlow: 10000   // > O(n³), exponential
  },
  weights: {
    timeComplexity: 0.25,
    spaceComplexity: 0.15,
    implementationComplexity: 0.20,
    readability: 0.15,
    robustness: 0.15,
    interviewSuitability: 0.05,
    productionSuitability: 0.03,
    contestSuitability: 0.02
  },
  features: {
    enableCaching: true,
    enableParallelGeneration: true,
    enableDetailedLogging: false,
    enableOptimizationHints: true,
    enableAlternativeApproaches: true,
    enableTestGeneration: true,
    enableEdgeCaseDetection: true
  },
  context: {
    maxInputTokens: 4096,
    maxOutputTokens: 8192,
    reservedTokens: 512
  }
};

export class ConfigManager {
  private config: Config;

  constructor(customConfig?: Partial<Config>) {
    this.config = this.mergeConfig(defaultConfig, customConfig || {});
  }

  private mergeConfig(base: Config, custom: Partial<Config>): Config {
    return {
      llm: { ...base.llm, ...custom.llm },
      thresholds: { ...base.thresholds, ...custom.thresholds },
      weights: { ...base.weights, ...custom.weights },
      features: { ...base.features, ...custom.features },
      context: { ...base.context, ...custom.context }
    };
  }

  getConfig(): Config {
    return this.config;
  }

  updateConfig(updates: Partial<Config>): void {
    this.config = this.mergeConfig(this.config, updates);
  }

  getLLMConfig(): LLMConfig {
    return this.config.llm;
  }

  getThresholds(): ComplexityThresholds {
    return this.config.thresholds;
  }

  getWeights(): RecommendationWeights {
    return this.config.weights;
  }

  isFeatureEnabled(feature: keyof FeatureFlags): boolean {
    return this.config.features[feature];
  }

  getContextLimits() {
    return this.config.context;
  }

  static fromEnv(): ConfigManager {
    const envConfig: Partial<Config> = {
      llm: {
        model: process.env.MODEL || defaultConfig.llm.model,
        temperature: parseFloat(process.env.TEMPERATURE || String(defaultConfig.llm.temperature)),
        maxTokens: parseInt(process.env.MAX_TOKENS || String(defaultConfig.llm.maxTokens)),
        topP: parseFloat(process.env.TOP_P || String(defaultConfig.llm.topP)),
        frequencyPenalty: parseFloat(process.env.FREQUENCY_PENALTY || String(defaultConfig.llm.frequencyPenalty)),
        presencePenalty: parseFloat(process.env.PRESENCE_PENALTY || String(defaultConfig.llm.presencePenalty))
      },
      features: {
        enableCaching: process.env.ENABLE_CACHING !== 'false',
        enableParallelGeneration: process.env.ENABLE_PARALLEL !== 'false',
        enableDetailedLogging: process.env.DETAILED_LOGGING === 'true',
        enableOptimizationHints: process.env.ENABLE_HINTS !== 'false',
        enableAlternativeApproaches: process.env.ENABLE_ALTERNATIVES !== 'false',
        enableTestGeneration: process.env.ENABLE_TESTS !== 'false',
        enableEdgeCaseDetection: process.env.ENABLE_EDGE_CASES !== 'false'
      }
    };

    return new ConfigManager(envConfig);
  }
}

export const configManager = ConfigManager.fromEnv();
