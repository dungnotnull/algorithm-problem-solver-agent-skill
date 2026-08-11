/**
 * Production Monitoring & Observability System
 *
 * Implements monitoring best practices from:
 * - Google SRE Book (2016): Site Reliability Engineering
 * - SRE Workbook (2018): Practical SRE implementation
 * - Beynon (2020): Observability engineering
 */

export interface MetricData {
  name: string;
  value: number;
  timestamp: number;
  labels?: Record<string, string>;
}

export interface AlertCondition {
  metric: string;
  threshold: number;
  operator: 'gt' | 'lt' | 'eq';
  window: number; // milliseconds
}

export interface Alert {
  condition: AlertCondition;
  triggered: boolean;
  lastTriggered?: number;
  count: number;
}

/**
 * Metrics collection system
 * Implements RED methodology (Requests, Errors, Duration) [Google SRE, 2016]
 */
export class MetricsCollector {
  private metrics: Map<string, MetricData[]> = new Map();
  private readonly MAX_METRICS_PER_NAME = 10000;
  private readonly RETENTION_MS = 24 * 60 * 60 * 1000; // 24 hours

  /**
   * Record metric
   */
  record(data: MetricData): void {
    const key = data.name;
    const metric = {
      ...data,
      timestamp: data.timestamp || Date.now()
    };

    if (!this.metrics.has(key)) {
      this.metrics.set(key, []);
    }

    const values = this.metrics.get(key)!;
    values.push(metric);

    // Prune old metrics
    if (values.length > this.MAX_METRICS_PER_NAME) {
      values.shift();
    }

    // Remove metrics outside retention window
    const cutoff = Date.now() - this.RETENTION_MS;
    const index = values.findIndex(m => m.timestamp > cutoff);
    if (index > 0) {
      values.splice(0, index);
    }
  }

  /**
   * Get metrics for a name
   */
  get(name: string, since?: number): MetricData[] {
    const values = this.metrics.get(name) || [];

    if (!since) {
      return values;
    }

    return values.filter(m => m.timestamp >= since);
  }

  /**
   * Query metrics with aggregation
   */
  query(name: string, aggregation: 'sum' | 'avg' | 'count' | 'min' | 'max', since?: number): number | null {
    const values = this.get(name, since);

    if (values.length === 0) {
      return null;
    }

    switch (aggregation) {
      case 'sum':
        return values.reduce((sum, m) => sum + m.value, 0);
      case 'avg':
        return values.reduce((sum, m) => sum + m.value, 0) / values.length;
      case 'count':
        return values.length;
      case 'min':
        return Math.min(...values.map(m => m.value));
      case 'max':
        return Math.max(...values.map(m => m.value));
      default:
        return null;
    }
  }

  /**
   * Get all metric names
   */
  getNames(): string[] {
    return Array.from(this.metrics.keys());
  }

  /**
   * Clear all metrics
   */
  clear(): void {
    this.metrics.clear();
  }
}

/**
 * Alerting system
 * Implements alerting best practices [SRE Workbook, 2018]
 */
export class AlertManager {
  private alerts: Map<string, Alert> = new Map();
  private metrics: MetricsCollector;

  constructor(metrics: MetricsCollector) {
    this.metrics = metrics;
  }

  /**
   * Add alert condition
   */
  addAlert(id: string, condition: AlertCondition): void {
    this.alerts.set(id, {
      condition,
      triggered: false,
      count: 0
    });
  }

  /**
   * Remove alert
   */
  removeAlert(id: string): void {
    this.alerts.delete(id);
  }

  /**
   * Evaluate alert conditions
   */
  evaluate(): string[] {
    const triggered: string[] = [];
    const now = Date.now();

    for (const [id, alert] of this.alerts.entries()) {
      const { metric, threshold, operator, window } = alert.condition;

      // Get metrics within window
      const values = this.metrics.get(metric, now - window);

      if (values.length === 0) {
        continue;
      }

      // Calculate aggregation
      const value = this.calculateValue(values, operator);

      // Check condition
      let conditionMet = false;
      switch (operator) {
        case 'gt':
          conditionMet = value > threshold;
          break;
        case 'lt':
          conditionMet = value < threshold;
          break;
        case 'eq':
          conditionMet = Math.abs(value - threshold) < 0.001;
          break;
      }

      if (conditionMet) {
        if (!alert.triggered) {
          alert.triggered = true;
          alert.lastTriggered = now;
          alert.count++;
          triggered.push(id);
        }
      } else {
        alert.triggered = false;
      }
    }

    return triggered;
  }

  /**
   * Calculate value for comparison
   */
  private calculateValue(values: MetricData[], operator: string): number {
    switch (operator) {
      case 'gt':
      case 'lt':
        return values.reduce((sum, m) => sum + m.value, 0) / values.length;
      case 'eq':
        return values[values.length - 1].value;
      default:
        return 0;
    }
  }

  /**
   * Get alert status
   */
  getAlertStatus(id: string): Alert | undefined {
    return this.alerts.get(id);
  }

  /**
   * Get all alerts
   */
  getAllAlerts(): Record<string, Alert> {
    return Object.fromEntries(this.alerts.entries());
  }
}

/**
 * Health check system
 * Implements health check patterns [SRE Workbook, 2018]
 */
export class HealthChecker {
  private checks: Map<string, () => Promise<boolean>> = new Map();

  /**
   * Register health check
   */
  register(name: string, check: () => Promise<boolean>): void {
    this.checks.set(name, check);
  }

  /**
   * Run all health checks
   */
  async runAll(): Promise<Record<string, boolean>> {
    const results: Record<string, boolean> = {};

    for (const [name, check] of this.checks.entries()) {
      try {
        results[name] = await check();
      } catch (error) {
        results[name] = false;
      }
    }

    return results;
  }

  /**
   * Run specific health check
   */
  async run(name: string): Promise<boolean> {
    const check = this.checks.get(name);
    if (!check) {
      throw new Error(`Health check '${name}' not found`);
    }

    try {
      return await check();
    } catch (error) {
      return false;
    }
  }
}

/**
 * Dashboard metrics
 * Implements golden signals [Google SRE, 2016]
 */
export class DashboardMetrics {
  private metrics: MetricsCollector;

  constructor(metrics: MetricsCollector) {
    this.metrics = metrics;
  }

  /**
   * Get golden signal metrics
   * Latency, Traffic, Errors, Saturation, Availability [Google SRE, 2016]
   */
  getGoldenSignals(): {
    latency: any;
    traffic: any;
    errors: any;
    saturation: any;
    availability: any;
  } {
    const now = Date.now();
    const fiveMinutesAgo = now - 5 * 60 * 1000;

    return {
      latency: {
        avg: this.metrics.query('request_duration', 'avg', fiveMinutesAgo),
        p95: this.metrics.query('request_duration_p95', 'avg', fiveMinutesAgo),
        p99: this.metrics.query('request_duration_p99', 'avg', fiveMinutesAgo)
      },
      traffic: {
        requests_per_second: this.metrics.query('requests_total', 'count', fiveMinutesAgo) / 300
      },
      errors: {
        error_rate: this.metrics.query('errors_total', 'count', fiveMinutesAgo) /
                   Math.max(1, this.metrics.query('requests_total', 'count', fiveMinutesAgo))
      },
      saturation: {
        cpu_usage: this.metrics.query('cpu_usage', 'avg', fiveMinutesAgo),
        memory_usage: this.metrics.query('memory_usage', 'avg', fiveMinutesAgo),
        active_connections: this.metrics.query('active_connections', 'avg', fiveMinutesAgo)
      },
      availability: {
        uptime_percentage: 100 - (this.metrics.query('errors_total', 'count', fiveMinutesAgo) /
                                   Math.max(1, this.metrics.query('requests_total', 'count', fiveMinutesAgo))) * 100
      }
    };
  }

  /**
   * Get business metrics
   * Problem-solving effectiveness metrics
   */
  getBusinessMetrics(): {
    pattern_recognition_accuracy: any;
    solution_success_rate: any;
    user_satisfaction: any;
    learning_progress: any;
  } {
    const now = Date.now();
    const oneHourAgo = now - 60 * 60 * 1000;

    return {
      pattern_recognition_accuracy: {
        avg: this.metrics.query('pattern_accuracy', 'avg', oneHourAgo),
        count: this.metrics.query('pattern_recognition_total', 'count', oneHourAgo)
      },
      solution_success_rate: {
        avg: this.metrics.query('solution_success', 'avg', oneHourAgo),
        count: this.metrics.query('solution_attempts_total', 'count', oneHourAgo)
      },
      user_satisfaction: {
        avg: this.metrics.query('user_satisfaction', 'avg', oneHourAgo),
        count: this.metrics.query('user_feedback_total', 'count', oneHourAgo)
      },
      learning_progress: {
        patterns_learned: this.metrics.query('patterns_learned', 'sum', oneHourAgo),
        problems_solved: this.metrics.query('problems_solved', 'sum', oneHourAgo)
      }
    };
  }
}

/**
 * Trace system for request tracking
 * Implements distributed tracing patterns [SRE Book, 2016]
 */
export class TraceManager {
  private traces: Map<string, any> = new Map();
  private readonly MAX_TRACE_SIZE = 1024 * 1024; // 1MB

  /**
   * Start new trace
   */
  startTrace(requestId: string, metadata: any = {}): string {
    const traceId = `${requestId}-${Date.now()}`;

    this.traces.set(traceId, {
      traceId,
      requestId,
      startTime: Date.now(),
      metadata,
      spans: []
    });

    return traceId;
  }

  /**
   * Add span to trace
   */
  addSpan(traceId: string, name: string, duration: number, metadata: any = {}): void {
    const trace = this.traces.get(traceId);
    if (!trace) {
      return;
    }

    trace.spans.push({
      name,
      duration,
      timestamp: Date.now(),
      metadata
    });

    // Check trace size
    if (JSON.stringify(trace).length > this.MAX_TRACE_SIZE) {
      // Trace too large, remove oldest spans
      while (trace.spans.length > 0 && JSON.stringify(trace).length > this.MAX_TRACE_SIZE) {
        trace.spans.shift();
      }
    }
  }

  /**
   * End trace
   */
  endTrace(traceId: string): any {
    const trace = this.traces.get(traceId);
    if (!trace) {
      return null;
    }

    trace.endTime = Date.now();
    trace.totalDuration = trace.endTime - trace.startTime;

    // Calculate statistics
    const spanDurations = trace.spans.map(s => s.duration);
    trace.statistics = {
      spanCount: trace.spans.length,
      totalSpanTime: spanDurations.reduce((a, b) => a + b, 0),
      avgSpanTime: spanDurations.length > 0 ? spanDurations.reduce((a, b) => a + b, 0) / spanDurations.length : 0,
      maxSpanTime: Math.max(...spanDurations, 0)
    };

    return trace;
  }

  /**
   * Get trace
   */
  getTrace(traceId: string): any | null {
    return this.traces.get(traceId) || null;
  }

  /**
   * Clean up old traces
   */
  cleanup(maxAge: number = 24 * 60 * 60 * 1000): void {
    const cutoff = Date.now() - maxAge;

    for (const [traceId, trace] of this.traces.entries()) {
      if (trace.startTime < cutoff) {
        this.traces.delete(traceId);
      }
    }
  }
}

/**
 * Export instances
 */
export const metricsCollector = new MetricsCollector();
export const alertManager = new AlertManager(metricsCollector);
export const healthChecker = new HealthChecker();
export const dashboardMetrics = new DashboardMetrics(metricsCollector);
export const traceManager = new TraceManager();

/**
 * Setup default health checks
 */
export function setupDefaultHealthChecks(): void {
  // Memory health check
  healthChecker.register('memory', async () => {
    const usage = process.memoryUsage();
    const heapUsed = usage.heapUsed;
    const heapTotal = usage.heapTotal;
    return heapUsed < heapTotal * 0.9;
  });

  // Disk health check
  healthChecker.register('disk', async () => {
    // Simplified check - in production, check actual disk space
    return true;
  });

  // Response time health check
  healthChecker.register('response_time', async () => {
    const avgDuration = metricsCollector.query('request_duration', 'avg');
    return avgDuration === null || avgDuration < 5000;
  });

  // Error rate health check
  healthChecker.register('error_rate', async () => {
    const errorCount = metricsCollector.query('errors_total', 'count') || 0;
    const totalCount = metricsCollector.query('requests_total', 'count') || 1;
    return (errorCount / totalCount) < 0.05; // Less than 5% error rate
  });
}
