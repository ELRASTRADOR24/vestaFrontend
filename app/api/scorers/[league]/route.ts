import { NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL || "https://vestabackend.onrender.com/api";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ league: string }> }
) {
    const { league } = await params;

    try {
        const response = await fetch(`${BACKEND_URL}/scorers/${league}`, {
            cache: "no-store",
            next: { revalidate: 3600 }
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            return NextResponse.json(
                { error: errorData.message || "Failed to fetch scorers" },
                { status: response.status }
            );
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Scorers Proxy Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
