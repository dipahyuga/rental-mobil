import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
    try {
        const blog = await prisma.blog.findMany({
            orderBy: { createdAt: 'desc' }
        })
        return NextResponse.json(blog)
    } catch (error) {
        console.error('ERROR DETAIL:', error.message)
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}

export async function POST(request) {
    try {
        const body = await request.json()
        const { judul, slug, konten, fotoCover } = body
        
        const blog = await prisma.blog.create({
            data: { judul, slug, konten, fotoCover }
        })

        return NextResponse.json(blog, { status: 201 } )
    } catch (error) {
        console.error('ERROR DETAIL:', error.message )
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}