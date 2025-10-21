import { Token } from './token';

export interface Visitor<R> {
  visitAssignExpr(expr: AssignExpr): R;
  visitBinaryExpr(expr: BinaryExpr): R;
  visitCallExpr(expr: CallExpr): R;
  visitGroupingExpr(expr: GroupingExpr): R;
  visitLiteralExpr(expr: LiteralExpr): R;
  visitLogicalExpr(expr: LogicalExpr): R;
  visitUnaryExpr(expr: UnaryExpr): R;
  visitVariableExpr(expr: VariableExpr): R;
}

export abstract class Expr {
  abstract accept<R>(visitor: Visitor<R>): R;
}

export class AssignExpr extends Expr {
  constructor(public readonly name: Token, public readonly value: Expr) {
    super();
  }
  accept<R>(visitor: Visitor<R>): R {
    return visitor.visitAssignExpr(this);
  }
}

export class BinaryExpr extends Expr {
  constructor(public readonly left: Expr, public readonly operator: Token, public readonly right: Expr) {
    super();
  }
  accept<R>(visitor: Visitor<R>): R {
    return visitor.visitBinaryExpr(this);
  }
}

export class CallExpr extends Expr {
    constructor(public readonly callee: Expr, public readonly paren: Token, public readonly args: Expr[]) {
      super();
    }
    accept<R>(visitor: Visitor<R>): R {
      return visitor.visitCallExpr(this);
    }
}

export class GroupingExpr extends Expr {
  constructor(public readonly expression: Expr) {
    super();
  }
  accept<R>(visitor: Visitor<R>): R {
    return visitor.visitGroupingExpr(this);
  }
}

export class LiteralExpr extends Expr {
  constructor(public readonly value: any) {
    super();
  }
  accept<R>(visitor: Visitor<R>): R {
    return visitor.visitLiteralExpr(this);
  }
}

export class LogicalExpr extends Expr {
  constructor(public readonly left: Expr, public readonly operator: Token, public readonly right: Expr) {
    super();
  }
  accept<R>(visitor: Visitor<R>): R {
    return visitor.visitLogicalExpr(this);
  }
}

export class UnaryExpr extends Expr {
  constructor(public readonly operator: Token, public readonly right: Expr) {
    super();
  }
  accept<R>(visitor: Visitor<R>): R {
    return visitor.visitUnaryExpr(this);
  }
}

export class VariableExpr extends Expr {
  constructor(public readonly name: Token) {
    super();
  }
  accept<R>(visitor: Visitor<R>): R {
    return visitor.visitVariableExpr(this);
  }
}

export interface StmtVisitor<R> {
  visitBlockStmt(stmt: BlockStmt): R;
  visitExpressionStmt(stmt: ExpressionStmt): R;
  visitIfStmt(stmt: IfStmt): R;
  visitPrintStmt(stmt: PrintStmt): R;
  visitVarStmt(stmt: VarStmt): R;
  visitWhileStmt(stmt: WhileStmt): R;
}

export abstract class Stmt {
  abstract accept<R>(visitor: StmtVisitor<R>): R;
}

export class BlockStmt extends Stmt {
  constructor(public readonly statements: Stmt[]) {
    super();
  }
  accept<R>(visitor: StmtVisitor<R>): R {
    return visitor.visitBlockStmt(this);
  }
}

export class ExpressionStmt extends Stmt {
  constructor(public readonly expression: Expr) {
    super();
  }
  accept<R>(visitor: StmtVisitor<R>): R {
    return visitor.visitExpressionStmt(this);
  }
}

export class IfStmt extends Stmt {
    constructor(
      public readonly condition: Expr,
      public readonly thenBranch: Stmt,
      public readonly elseBranch: Stmt | null
    ) {
      super();
    }
    accept<R>(visitor: StmtVisitor<R>): R {
      return visitor.visitIfStmt(this);
    }
}

export class PrintStmt extends Stmt {
  constructor(public readonly expression: Expr) {
    super();
  }
  accept<R>(visitor: StmtVisitor<R>): R {
    return visitor.visitPrintStmt(this);
  }
}

export class VarStmt extends Stmt {
  constructor(public readonly name: Token, public readonly initializer: Expr | null) {
    super();
  }
  accept<R>(visitor: StmtVisitor<R>): R {
    return visitor.visitVarStmt(this);
  }
}

export class WhileStmt extends Stmt {
  constructor(public readonly condition: Expr, public readonly body: Stmt) {
    super();
  }
  accept<R>(visitor: StmtVisitor<R>): R {
    return visitor.visitWhileStmt(this);
  }
}
