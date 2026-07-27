import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { parseCustomer } from "@/lib/customers";
import { Prisma } from "@/generated/prisma/client";

// GET /api/customers — list all customers (newest first)
export async function GET() {
  const customers = await prisma.customer.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(customers);
}

// POST /api/customers — create a customer
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { data, error } = parseCustomer(body);
  if (error || !data) {
    return NextResponse.json({ error: error ?? "Invalid input" }, { status: 400 });
  }

  try {
    const customer = await prisma.customer.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone ?? null,
        company: data.company ?? null,
        notes: data.notes ?? null,
      },
    });
    return NextResponse.json(customer, { status: 201 });
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2002"
    ) {
      return NextResponse.json(
        { error: "A customer with that email already exists" },
        { status: 409 }
      );
    }
    throw err;
  }
}
