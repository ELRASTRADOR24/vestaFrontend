import { NextResponse } from "next/server";

const BACKEND_URL = "http://localhost:5001/api";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id: teamId } = await params;

    try {
        const response = await fetch(`${BACKEND_URL}/teams/${teamId}`, {
            cache: "no-store",
            next: { revalidate: 86400 }
        });

        if (!response.ok) {
            const errorData = await response.json();
            return NextResponse.json(
                { error: errorData.message || "Failed to fetch team data" },
                { status: response.status }
            );
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Team Details Proxy Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
