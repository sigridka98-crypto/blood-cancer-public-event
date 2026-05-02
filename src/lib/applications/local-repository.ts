import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

import type {
  LocalDatabase,
  StoredApplication,
  StoredDocument
} from "@/lib/applications/types";

const DATA_DIRECTORY = path.join(process.cwd(), ".data");
const DATABASE_FILE = path.join(DATA_DIRECTORY, "applications.json");

async function ensureDatabase() {
  await mkdir(DATA_DIRECTORY, { recursive: true });

  try {
    await readFile(DATABASE_FILE, "utf8");
  } catch {
    const initialDatabase: LocalDatabase = {
      applications: [],
      documents: []
    };

    await writeFile(DATABASE_FILE, JSON.stringify(initialDatabase, null, 2), "utf8");
  }
}

async function readDatabase(): Promise<LocalDatabase> {
  await ensureDatabase();
  const file = await readFile(DATABASE_FILE, "utf8");
  return JSON.parse(file) as LocalDatabase;
}

async function writeDatabase(database: LocalDatabase) {
  await writeFile(DATABASE_FILE, JSON.stringify(database, null, 2), "utf8");
}

export async function createApplicationRecord(
  application: Omit<StoredApplication, "id" | "created_at">
): Promise<StoredApplication> {
  const database = await readDatabase();

  const newApplication: StoredApplication = {
    ...application,
    id: randomUUID(),
    created_at: new Date().toISOString()
  };

  database.applications.unshift(newApplication);
  await writeDatabase(database);

  return newApplication;
}

export async function createDocumentRecords(
  documents: Array<Omit<StoredDocument, "id" | "created_at">>
): Promise<StoredDocument[]> {
  const database = await readDatabase();

  const newDocuments = documents.map((document) => ({
    ...document,
    id: randomUUID(),
    created_at: new Date().toISOString()
  }));

  database.documents.unshift(...newDocuments);
  await writeDatabase(database);

  return newDocuments;
}

