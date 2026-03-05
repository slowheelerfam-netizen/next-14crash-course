import { NextResponse } from "next/server"

export async function GET() {

    return NextResponse.json({
        fruits: ["apples", "grapes", "oranges"]
    })
}