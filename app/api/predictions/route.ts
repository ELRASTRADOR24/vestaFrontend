import { NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL || "https://vestabackend.onrender.com/api";

export async function GET() {
    try {
        const response = await fetch(`${BACKEND_URL}/transfers`, {
            cache: "no-store",
        });

        if (!response.ok) {
            return NextResponse.json([]);
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Transfers Proxy Error:", error);
        return NextResponse.json([]);
    }
}
