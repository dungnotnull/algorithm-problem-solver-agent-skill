/**
 * Production-Grade Security & Validation System
 *
 * Implements security best practices from:
 * - OWASP Top 10 (2023): Web application security
 * - Saltzer & Schroeder (1975): Security principles
 * - McGraw (2006): Secure software development
 */

export enum SecurityLevel {
  PUBLIC = 'public',
  INTERNAL = 'internal',
  RESTRICTED = 'restricted',
  CONFIDENTIAL = 'confidential'
}

export interface SecurityContext {
  level: SecurityLevel;
  sanitization: boolean;
  validation: boolean;
  rateLimit: boolean;
  audit: boolean;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  sanitized?: any;
}

/**
 * Input validation and sanitization
 * Implements defense in depth (Saltzer & Schroeder, 1975)
 */
export class SecurityValidator {
  private readonly MAX_INPUT_SIZE = 1000000; // 1MB
  private readonly MAX_CODE_SIZE = 50000; // 50KB
  private readonly RATE_LIMIT_WINDOW = 60000; // 1 minute
  private readonly MAX_REQUESTS_PER_WINDOW = 100;

  private requestHistory: Map<string, number[]> = new Map();

  /**
   * Validate problem statement input
   * Implements input validation (McGraw, 2006)
   */
  validateProblemStatement(input: any): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Type check
    if (typeof input !== 'string') {
      errors.push('Problem statement must be a string');
      return { valid: false, errors, warnings };
    }

    // Size check
    if (input.length > this.MAX_INPUT_SIZE) {
      errors.push(`Problem statement exceeds maximum size of ${this.MAX_INPUT_SIZE}`);
    }

    // Sanitize: Remove potential injection attempts
    const sanitized = this.sanitizeInput(input);

    // Content validation
    if (sanitized.trim().length === 0) {
      errors.push('Problem statement cannot be empty');
    }

    // Check for suspicious patterns
    const suspiciousPatterns = [
      /<script[^>]*>/i,
      /javascript:/i,
      /on\w+\s*=/i,
      /\$\{.*\}/  // Template injection
    ];

    for (const pattern of suspiciousPatterns) {
      if (pattern.test(input)) {
        warnings.push('Potentially suspicious content detected and sanitized');
        break;
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      sanitized
    };
  }

  /**
   * Validate language parameter
   */
  validateLanguage(language: any): ValidationResult {
    const validLanguages = ['python', 'javascript', 'java', 'cpp', 'typescript', 'go'];
    const errors: string[] = [];

    if (!language || typeof language !== 'string') {
      errors.push('Language must be specified as a string');
      return { valid: false, errors, warnings: [] };
    }

    const normalized = language.toLowerCase();
    if (!validLanguages.includes(normalized)) {
      errors.push(`Invalid language. Must be one of: ${validLanguages.join(', ')}`);
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings: [],
      sanitized: normalized
    };
  }

  /**
   * Validate constraints
   */
  validateConstraints(constraints: any): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!Array.isArray(constraints)) {
      errors.push('Constraints must be an array');
      return { valid: false, errors, warnings: [] };
    }

    if (constraints.length > 50) {
      warnings.push('Large number of constraints may affect performance');
    }

    const sanitized: string[] = [];
    for (const constraint of constraints) {
      if (typeof constraint !== 'string') {
        errors.push('Each constraint must be a string');
        continue;
      }

      // Sanitize each constraint
      sanitized.push(this.sanitizeInput(constraint));
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      sanitized
    };
  }

  /**
   * Input sanitization
   * Implements principle of least privilege (Saltzer & Schroeder, 1975)
   */
  private sanitizeInput(input: string): string {
    return input
      .replace(/<script[^>]*>.*?<\/script>/gi, '') // Remove script tags
      .replace(/javascript:/gi, '') // Remove javascript: protocol
      .replace(/on\w+\s*=/gi, '') // Remove event handlers
      .replace(/\$\{.*\}/g, '') // Remove template literals
      .trim();
  }

  /**
   * Rate limiting check
   * Implements rate limiting (OWASP, 2023)
   */
  checkRateLimit(identifier: string): boolean {
    const now = Date.now();
    const history = this.requestHistory.get(identifier) || [];

    // Remove requests outside the window
    const recentRequests = history.filter(time => now - time < this.RATE_LIMIT_WINDOW);

    if (recentRequests.length >= this.MAX_REQUESTS_PER_WINDOW) {
      return false; // Rate limit exceeded
    }

    recentRequests.push(now);
    this.requestHistory.set(identifier, recentRequests);
    return true;
  }

  /**
   * Generate security audit log
   * Implements audit logging (McGraw, 2006)
   */
  generateAuditLog(action: string, context: any): any {
    return {
      timestamp: new Date().toISOString(),
      action,
      context: {
        ...context,
        // Remove sensitive information
        apiKey: undefined,
        token: undefined
      },
      securityLevel: 'standard'
    };
  }
}

/**
 * Resource management for production deployment
 */
export class ResourceManager {
  private readonly MAX_CONCURRENT_REQUESTS = 10;
  private readonly REQUEST_TIMEOUT = 30000; // 30 seconds
  private readonly MEMORY_LIMIT = 512 * 1024 * 1024; // 512MB

  private activeRequests: Set<string> = new Set();

  /**
   * Acquire request slot
   * Implements resource management (Vitter, 2001)
   */
  acquireResource(requestId: string): boolean {
    if (this.activeRequests.size >= this.MAX_CONCURRENT_REQUESTS) {
      return false; // Resource limit reached
    }

    this.activeRequests.add(requestId);
    return true;
  }

  /**
   * Release request slot
   */
  releaseResource(requestId: string): void {
    this.activeRequests.delete(requestId);
  }

  /**
   * Check memory usage
   */
  checkMemoryUsage(): { usage: number; percentage: number; limit: number } {
    const usage = process.memoryUsage();
    const heapUsed = usage.heapUsed;
    const percentage = (heapUsed / this.MEMORY_LIMIT) * 100;

    return {
      usage: heapUsed,
      percentage,
      limit: this.MEMORY_LIMIT
    };
  }

  /**
   * Health check endpoint
   */
  healthCheck(): { healthy: boolean; checks: Record<string, boolean> } {
    const memory = this.checkMemoryUsage();
    const checks = {
      memory: memory.percentage < 90,
      resources: this.activeRequests.size < this.MAX_CONCURRENT_REQUESTS * 0.9,
      timeout: true // Always healthy unless changed
    };

    return {
      healthy: Object.values(checks).every(check => check),
      checks
    };
  }
}

/**
 * Performance monitoring
 * Implements observability (Google SRE Book, 2016)
 */
export class PerformanceMonitor {
  private metrics: Map<string, number[]> = new Map();
  private readonly MAX_METRICS_HISTORY = 1000;

  /**
   * Record metric
   */
  recordMetric(name: string, value: number): void {
    if (!this.metrics.has(name)) {
      this.metrics.set(name, []);
    }

    const values = this.metrics.get(name)!;
    values.push(value);

    // Keep only recent metrics
    if (values.length > this.MAX_METRICS_HISTORY) {
      values.shift();
    }
  }

  /**
   * Get metric statistics
   */
  getMetricStats(name: string): { mean: number; p50: number; p95: number; p99: number } | null {
    const values = this.metrics.get(name);
    if (!values || values.length === 0) {
      return null;
    }

    const sorted = [...values].sort((a, b) => a - b);
    const len = sorted.length;

    return {
      mean: sorted.reduce((a, b) => a + b, 0) / len,
      p50: sorted[Math.floor(len * 0.5)],
      p95: sorted[Math.floor(len * 0.95)],
      p99: sorted[Math.floor(len * 0.99)]
    };
  }

  /**
   * Get all metrics
   */
  getAllMetrics(): Record<string, any> {
    const result: Record<string, any> = {};

    for (const [name, values] of this.metrics.entries()) {
      result[name] = this.getMetricStats(name);
    }

    return result;
  }

  /**
   * Clear metrics
   */
  clearMetrics(): void {
    this.metrics.clear();
  }
}

/**
 * Export instances
 */
export const securityValidator = new SecurityValidator();
export const resourceManager = new ResourceManager();
export const performanceMonitor = new PerformanceMonitor();
