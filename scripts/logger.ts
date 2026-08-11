/**
 * Structured Logging System
 *
 * Production-grade logging with levels, formatters, and output handlers.
 * Supports both development and production modes.
 */

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
  FATAL = 4
}

export interface LogEntry {
  timestamp: number;
  level: LogLevel;
  message: string;
  context?: Record<string, any>;
  error?: Error;
  module?: string;
}

export interface LogHandler {
  handle(entry: LogEntry): void | Promise<void>;
}

export class Logger {
  private handlers: LogHandler[] = [];
  private minLevel: LogLevel;
  private module: string;

  constructor(module: string, minLevel: LogLevel = LogLevel.INFO) {
    this.module = module;
    this.minLevel = minLevel;
  }

  addHandler(handler: LogHandler): void {
    this.handlers.push(handler);
  }

  removeHandler(handler: LogHandler): void {
    const index = this.handlers.indexOf(handler);
    if (index > -1) {
      this.handlers.splice(index, 1);
    }
  }

  setMinLevel(level: LogLevel): void {
    this.minLevel = level;
  }

  private log(level: LogLevel, message: string, context?: Record<string, any>, error?: Error): void {
    if (level < this.minLevel) {
      return;
    }

    const entry: LogEntry = {
      timestamp: Date.now(),
      level,
      message,
      context,
      error,
      module: this.module
    };

    for (const handler of this.handlers) {
      try {
        handler.handle(entry);
      } catch (e) {
        // Don't let logging errors crash the application
        console.error('Error in log handler:', e);
      }
    }
  }

  debug(message: string, context?: Record<string, any>): void {
    this.log(LogLevel.DEBUG, message, context);
  }

  info(message: string, context?: Record<string, any>): void {
    this.log(LogLevel.INFO, message, context);
  }

  warn(message: string, context?: Record<string, any>): void {
    this.log(LogLevel.WARN, message, context);
  }

  error(message: string, error?: Error, context?: Record<string, any>): void {
    this.log(LogLevel.ERROR, message, context, error);
  }

  fatal(message: string, error?: Error, context?: Record<string, any>): void {
    this.log(LogLevel.FATAL, message, context, error);
  }

  static create(module: string, minLevel: LogLevel = LogLevel.INFO): Logger {
    const logger = new Logger(module, minLevel);

    // Add default console handler
    logger.addHandler(new ConsoleLogHandler());

    return logger;
  }
}

export class ConsoleLogHandler implements LogHandler {
  handle(entry: LogEntry): void {
    const levelName = LogLevel[entry.level];
    const prefix = `[${entry.timestamp}] [${levelName}] [${entry.module || 'app'}]`;

    switch (entry.level) {
      case LogLevel.DEBUG:
      case LogLevel.INFO:
        console.log(prefix, entry.message, entry.context || '');
        break;
      case LogLevel.WARN:
        console.warn(prefix, entry.message, entry.context || '');
        break;
      case LogLevel.ERROR:
      case LogLevel.FATAL:
        console.error(prefix, entry.message, entry.context || '');
        if (entry.error) {
          console.error('Stack:', entry.error.stack);
        }
        break;
    }
  }
}

export class FileLogHandler implements LogHandler {
  private filePath: string;
  private fs: any;
  private path: any;

  constructor(filePath: string, fs: any, path: any) {
    this.filePath = filePath;
    this.fs = fs;
    this.path = path;

    // Ensure directory exists
    const dir = this.path.dirname(filePath);
    if (!this.fs.existsSync(dir)) {
      this.fs.mkdirSync(dir, { recursive: true });
    }
  }

  handle(entry: LogEntry): void {
    const line = this.format(entry);
    try {
      this.fs.appendFileSync(this.filePath, line + '\n');
    } catch (e) {
      console.error('Failed to write to log file:', e);
    }
  }

  private format(entry: LogEntry): string {
    const obj: any = {
      timestamp: new Date(entry.timestamp).toISOString(),
      level: LogLevel[entry.level],
      message: entry.message
    };

    if (entry.module) {
      obj.module = entry.module;
    }

    if (entry.context) {
      obj.context = entry.context;
    }

    if (entry.error) {
      obj.error = {
        message: entry.error.message,
        stack: entry.error.stack
      };
    }

    return JSON.stringify(obj);
  }
}

export class StructuredLogHandler implements LogHandler {
  private entries: LogEntry[] = [];
  private maxEntries: number;

  constructor(maxEntries: number = 1000) {
    this.maxEntries = maxEntries;
  }

  handle(entry: LogEntry): void {
    this.entries.push(entry);

    if (this.entries.length > this.maxEntries) {
      this.entries.shift();
    }
  }

  getEntries(level?: LogLevel): LogEntry[] {
    if (level === undefined) {
      return [...this.entries];
    }
    return this.entries.filter(e => e.level >= level);
  }

  getEntriesByModule(module: string): LogEntry[] {
    return this.entries.filter(e => e.module === module);
  }

  clear(): void {
    this.entries = [];
  }

  toJSON(): any[] {
    return this.entries.map(e => ({
      timestamp: new Date(e.timestamp).toISOString(),
      level: LogLevel[e.level],
      module: e.module,
      message: e.message,
      context: e.context,
      error: e.error ? { message: e.error.message, stack: e.error.stack } : undefined
    }));
  }
}

export const logger = Logger.create('algorithm-problem-solver', LogLevel.INFO);
