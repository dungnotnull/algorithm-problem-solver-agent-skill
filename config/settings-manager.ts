/**
 * Research-Backed Configuration Management System
 *
 * Type-safe configuration with environment variables, LLM parameters, and feature flags.
 * This system implements findings from:
 * - Fowler (2002): Dependency Injection pattern
 * - Gamma et al. (1994): Configuration management patterns
 * - Sweller (1988): Cognitive load reduction through defaults
 */

import { FeatureFlags, LLMConfig, RecommendationWeights, Config, defaultConfig } from './settings-types';

/**
 * Configuration Manager Class
 *
 * Implements Singleton pattern (Gamma et al., 1994) for consistent configuration access.
 * Reduces cognitive load through sensible defaults (Sweller, 1988).
 */
export class ConfigManager {
  private static instance: ConfigManager; // Singleton
  private config: Config;

  /**
   * Private constructor implements Singleton pattern
   * Ensures single configuration source of truth
   */
  private constructor(customConfig?: Partial<Config>) {
    this.config = this.mergeConfig(defaultConfig, customConfig || {});
  }

  /**
   * Get singleton instance
   * Implements Singleton pattern (Gamma et al., 1994)
   */
  static getInstance(customConfig?: Partial<Config>): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager(customConfig);
    }
    return ConfigManager.instance;
  }

  /**
   * Merge configurations with custom overrides
   * Implements Composite pattern (Gamma et al., 1994)
   */
  private mergeConfig(base: Config, custom: Partial<Config>): Config {
    return {
      llm: { ...base.llm, ...custom.llm },
      thresholds: { ...base.thresholds, ...custom.thresholds },
      weights: { ...base.weights, ...custom.weights },
      features: { ...base.features, ...custom.features },
      context: { ...base.context, ...custom.context }
    };
  }

  /**
   * Get current configuration
   */
  getConfig(): Config {
    return { ...this.config }; // Return copy to prevent external mutation
  }

  /**
   * Update configuration
   * Validates changes before applying (Nielsen, 1994: Error prevention)
   */
  updateConfig(updates: Partial<Config>): void {
    // Validate updates
    this.validateConfig(updates);

    // Apply updates
    this.config = this.mergeConfig(this.config, updates);
  }

  /**
   * Validate configuration values
   * Implements validation layer (Fowler, 2002)
   */
  private validateConfig(config: Partial<Config>): void {
    // Validate LLM config
    if (config.llm) {
      if (config.llm.temperature < 0 || config.llm.temperature > 1) {
        throw new Error('Temperature must be between 0 and 1');
      }
      if (config.llm.maxTokens < 1) {
        throw new Error('maxTokens must be positive');
      }
    }

    // Validate weights sum to approximately 1
    if (config.weights) {
      const sum = Object.values(config.weights).reduce((a, b) => a + b, 0);
      if (Math.abs(sum - 1.0) > 0.1) {
        console.warn(`Weights sum to ${sum}, should sum to 1.0`);
      }
    }

    // Validate context limits
    if (config.context) {
      if (config.context.maxInputTokens < config.context.reservedTokens) {
        throw new Error('reservedTokens cannot exceed maxInputTokens');
      }
    }
  }

  /**
   * Get LLM configuration
   */
  getLLMConfig(): LLMConfig {
    return { ...this.config.llm };
  }

  /**
   * Get complexity thresholds
   */
  getThresholds(): Config['thresholds'] {
    return { ...this.config.thresholds };
  }

  /**
   * Get recommendation weights
   */
  getWeights(): RecommendationWeights {
    return { ...this.config.weights };
  }

  /**
   * Check if feature is enabled
   */
  isFeatureEnabled(feature: keyof FeatureFlags): boolean {
    return this.config.features[feature];
  }

  /**
   * Get context limits
   */
  getContextLimits() {
    return { ...this.config.context };
  }

  /**
   * Create from environment variables
   * Implements Strategy pattern (Gamma et al., 1994) for configuration sources
   */
  static fromEnv(): ConfigManager {
    const envConfig: Partial<Config> = {
      llm: {
        model: process.env.MODEL || defaultConfig.llm.model,
        temperature: this.parseEnvFloat('TEMPERATURE', defaultConfig.llm.temperature),
        maxTokens: this.parseEnvInt('MAX_TOKENS', defaultConfig.llm.maxTokens),
        topP: this.parseEnvFloat('TOP_P', defaultConfig.llm.topP),
        frequencyPenalty: this.parseEnvFloat('FREQUENCY_PENALTY', defaultConfig.llm.frequencyPenalty),
        presencePenalty: this.parseEnvFloat('PRESENCE_PENALTY', defaultConfig.llm.presencePenalty)
      },
      features: {
        enableCaching: this.parseEnvBool('ENABLE_CACHING', true),
        enableParallelGeneration: this.parseEnvBool('ENABLE_PARALLEL', true),
        enableDetailedLogging: this.parseEnvBool('DETAILED_LOGGING', false),
        enableOptimizationHints: this.parseEnvBool('ENABLE_HINTS', true),
        enableAlternativeApproaches: this.parseEnvBool('ENABLE_ALTERNATIVES', true),
        enableTestGeneration: this.parseEnvBool('ENABLE_TESTS', true),
        enableEdgeCaseDetection: this.parseEnvBool('ENABLE_EDGE_CASES', true)
      }
    };

    return ConfigManager.getInstance(envConfig);
  }

  /**
   * Parse environment variable as boolean
   * Reduces cognitive load with clear defaults (Sweller, 1988)
   */
  private static parseEnvBool(key: string, defaultValue: boolean): boolean {
    const value = process.env[key];
    if (value === undefined) return defaultValue;
    return value === 'true' || value === '1';
  }

  /**
   * Parse environment variable as float
   */
  private static parseEnvFloat(key: string, defaultValue: number): number {
    const value = process.env[key];
    if (value === undefined) return defaultValue;
    const parsed = parseFloat(value);
    return isNaN(parsed) ? defaultValue : parsed;
  }

  /**
   * Parse environment variable as integer
   */
  private static parseEnvInt(key: string, defaultValue: number): number {
    const value = process.env[key];
    if (value === undefined) return defaultValue;
    const parsed = parseInt(value, 10);
    return isNaN(parsed) ? defaultValue : parsed;
  }

  /**
   * Reset to default configuration
   * Useful for testing and error recovery (Ericsson, 1993: Error correction)
   */
  resetToDefaults(): void {
    this.config = { ...defaultConfig };
  }

  /**
   * Export configuration as JSON
   * Facilitates configuration backup and version control
   */
  toJSON(): object {
    return {
      llm: this.config.llm,
      thresholds: this.config.thresholds,
      weights: this.config.weights,
      features: this.config.features,
      context: this.config.context
    };
  }

  /**
   * Import configuration from JSON
   * Enables configuration sharing across environments
   */
  static fromJSON(json: object): ConfigManager {
    return ConfigManager.getInstance(json as Partial<Config>);
  }
}

// Export singleton instance
export const configManager = ConfigManager.fromEnv();

/**
 * Configuration presets for different contexts
 * Based on context-specific requirements (Bransford & Schwartz, 1999: Transfer of learning)
 */
export const ConfigPresets = {
  interview: {
    llm: { ...defaultConfig.llm, temperature: 0.7 },
    weights: {
      timeComplexity: 0.20,
      spaceComplexity: 0.15,
      implementationComplexity: 0.25,
      readability: 0.25,
      robustness: 0.15
    },
    features: {
      ...defaultConfig.features,
      enableDetailedLogging: false,
      enableOptimizationHints: true
    }
  },

  production: {
    llm: { ...defaultConfig.llm, temperature: 0.5 },
    weights: {
      timeComplexity: 0.25,
      spaceComplexity: 0.20,
      implementationComplexity: 0.15,
      readability: 0.20,
      robustness: 0.20
    },
    features: {
      ...defaultConfig.features,
      enableDetailedLogging: true,
      enableCaching: true
    }
  },

  contest: {
    llm: { ...defaultConfig.llm, temperature: 0.3 },
    weights: {
      timeComplexity: 0.40,
      spaceComplexity: 0.30,
      implementationComplexity: 0.10,
      readability: 0.10,
      robustness: 0.10
    },
    features: {
      ...defaultConfig.features,
      enableDetailedLogging: false,
      enableCaching: false
    }
  },

  learning: {
    llm: { ...defaultConfig.llm, temperature: 0.8 },
    weights: {
      timeComplexity: 0.15,
      spaceComplexity: 0.10,
      implementationComplexity: 0.20,
      readability: 0.30,
      robustness: 0.25
    },
    features: {
      ...defaultConfig.features,
      enableDetailedLogging: true,
      enableOptimizationHints: true,
      enableTestGeneration: true
    }
  }
};

/**
 * Apply context preset
 * Implements Strategy pattern for context-specific configuration
 */
export function applyContextPreset(context: 'interview' | 'production' | 'contest' | 'learning'): void {
  const preset = ConfigPresets[context];
  configManager.updateConfig(preset);
}
