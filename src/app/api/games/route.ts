import { databaseUnavailable } from "@/lib/database-unavailable";
export async function GET() { return databaseUnavailable(); }

