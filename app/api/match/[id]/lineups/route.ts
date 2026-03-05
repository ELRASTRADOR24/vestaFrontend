import { NextResponse } from "next/server";

const BACKEND_URL = "http://localhost:5001/api";

export async function GET(
    _req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;

    try {
        const res = await fetch(`${BACKEND_URL}/match/${id}/lineups`, {
            cache: "no-store",
        });
        if (!res.ok) return NextResponse.json(null);
        const data = await res.json();
        return NextResponse.json(data ?? null);
    } catch {
        return NextResponse.json(null);
    }
}
