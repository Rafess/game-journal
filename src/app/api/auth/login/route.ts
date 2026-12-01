import { databaseUnavailable } from "@/lib/database-unavailable";
export async function POST() { return databaseUnavailable(); }

