import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { parseCustomer } from "@/lib/customers";
import { Prisma } from "@/generated/prisma/client";

type RouteContext = { params: Promise<{ id: string }> };

// GET /api/customers/[id] — fetch a single customer
export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const customer = await prisma.customer.findUnique({ where: { id } });
  if (!customer) {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }
  return NextResponse.json(customer);
}

// PUT /api/customers/[id] — update a customer
export async function PUT(request: Request, { params }: RouteContext) {
  const { id } = await params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { data, error } = parseCustomer(body, /* partial */ true);
  if (error || !data) {
    return NextResponse.json({ error: error ?? "Invalid input" }, { status: 400 });
  }

  try {
    const customer = await prisma.customer.update({
      where: { id },
      data,
    });
    return NextResponse.json(customer);
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2025") {
        return NextResponse.json(
          { error: "Customer not found" },
          { status: 404 }
        );
      }
      if (err.code === "P2002") {
        return NextResponse.json(
          { error: "A customer with that email already exists" },
          { status: 409 }
        );
      }
    }
    throw err;
  }
}

// DELETE /api/customers/[id] — remove a customer
export async function DELETE(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  try {
    await prisma.customer.delete({ where: { id } });
    return new NextResponse(null, { status: 204 });
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2025"
    ) {
      return NextResponse.json({ error: "Customer not found" }, { status: 404 });
    }
    throw err;
  }
}
