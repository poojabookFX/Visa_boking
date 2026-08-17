import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "db.json");

export interface Traveler {
  fullName: string;
  passportNumber: string;
  dateOfBirth: string;
  nationality: string;
}

export interface Booking {
  id: string;
  reference: string;
  countrySlug: string;
  countryName: string;
  flag: string;
  applicantEmail: string;
  applicantPhone: string;
  travelDate: string;
  travelers: Traveler[];
  totalPrice: number;
  status: "pending_documents" | "in_review" | "approved" | "rejected";
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

interface DbShape {
  users: User[];
  bookings: Booking[];
}

function ensureDb(): DbShape {
  if (!fs.existsSync(DB_PATH)) {
    const initial: DbShape = { users: [], bookings: [] };
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2));
    return initial;
  }
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  try {
    return JSON.parse(raw) as DbShape;
  } catch {
    const initial: DbShape = { users: [], bookings: [] };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2));
    return initial;
  }
}

function saveDb(db: DbShape) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

export const database = {
  getUsers(): User[] {
    return ensureDb().users;
  },
  findUserByEmail(email: string): User | undefined {
    return ensureDb().users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
  },
  createUser(user: User): User {
    const db = ensureDb();
    db.users.push(user);
    saveDb(db);
    return user;
  },
  getBookings(): Booking[] {
    return ensureDb().bookings;
  },
  getBookingsByEmail(email: string): Booking[] {
    return ensureDb().bookings.filter(
      (b) => b.applicantEmail.toLowerCase() === email.toLowerCase()
    );
  },
  getBookingById(id: string): Booking | undefined {
    return ensureDb().bookings.find((b) => b.id === id);
  },
  createBooking(booking: Booking): Booking {
    const db = ensureDb();
    db.bookings.push(booking);
    saveDb(db);
    return booking;
  },
};
