import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL || "https://vestabackend.onrender.com/api";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;

    try {
        const response = await fetch(`${BACKEND_URL}/match/${id}/details`, {
            cache: "no-store",
        });

        if (!response.ok) {
            return NextResponse.json({ error: "Failed to fetch match details" }, { status: response.status });
        }

        const data = await response.json();
        return NextResponse.json(data);

    } catch (e) {
        console.error("Match Details Proxy Error:", e);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
