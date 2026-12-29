import { DatabaseError, ForeignKeyConstraintError } from "sequelize";

// PostgreSQL 18 reports ON DELETE RESTRICT as restrict_violation (23001), which
// Sequelize does not map to ForeignKeyConstraintError.
export const isStillReferenced = (error: unknown): boolean =>
  error instanceof ForeignKeyConstraintError ||
  (error instanceof DatabaseError &&
    "code" in error.original &&
    error.original.code === "23001");
