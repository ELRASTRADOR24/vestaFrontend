import { NextResponse } from "next/server";

const BACKEND_URL = "http://127.0.0.1:5001/api";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ league: string }> }
) {
    const { league } = await params;

    try {
        const { searchParams } = new URL(request.url);
        const season = searchParams.get("season");

        let url = `${BACKEND_URL}/standings/${league}`;
        if (season) url += `?season=${season}`;

        const response = await fetch(url, {
            cache: "no-store",
            next: { revalidate: 3600 }
        });

        if (!response.ok) {
            const errorData = await response.json();
            return NextResponse.json(
                { error: errorData.message || "Failed to fetch standings" },
                { status: response.status }
            );
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Standings Proxy Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
