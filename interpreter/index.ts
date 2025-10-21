import { Lexer } from './lexer';
import { Parser } from './parser';
import { Interpreter } from './interpreter';
import { RuntimeError } from './errors';

/**
 * Executes the given Studium source code.
 * @param source The source code string to run.
 * @returns An object containing the console output and any error that occurred.
 */
export const runStudiumCode = (source: string): { output: string[], error: Error | null } => {
  try {
    const lexer = new Lexer(source);
    const tokens = lexer.scanTokens();
    
    const parser = new Parser(tokens);
    const statements = parser.parse();

    // If there are parsing errors, don't attempt to interpret.
    if (parser.hadError) {
      // For simplicity, we'll just throw the first error.
      // A more advanced implementation could return all errors.
      throw new Error(parser.errors[0]);
    }

    const output: string[] = [];
    const captureOutput = (message: string) => output.push(message);
    
    const interpreter = new Interpreter(captureOutput);
    interpreter.interpret(statements);
    
    return { output, error: null };
  } catch (error) {
    // Catch both parsing and runtime errors
    if (error instanceof RuntimeError) {
        return { output: [], error: new Error(`[line ${error.token.line}] Runtime Error: ${error.message}`) };
    }
    return { output: [], error: error as Error };
  }
};
