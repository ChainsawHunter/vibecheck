import { PrismaClient } from "./generated/client/client";

// PrismaClient constructor types in this generated client expect options;
// use a relaxed any cast to allow default construction.
const prisma = new (PrismaClient as any)();

export default prisma;

