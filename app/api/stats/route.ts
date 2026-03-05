import { NextResponse } from "next/server";

const BACKEND_URL = "http://localhost:5001/api";

export async function GET() {
    try {
        const response = await fetch(`${BACKEND_URL}/stats`, {
            cache: "no-store",
        });

        if (!response.ok) {
            return NextResponse.json({ players: [], teams: [] });
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Stats Proxy Error:", error);
        return NextResponse.json({ players: [], teams: [] });
    }
}
