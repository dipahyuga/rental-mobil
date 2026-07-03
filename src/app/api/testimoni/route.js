import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
    try {
        const testimoni = await prisma.testimonial.findMany({
            orderBy: { createdAt: 'desc' }
        })
        return NextResponse.json(testimoni)
    } catch (error) {
        console.error('ERROR DETAIL:', error.message )
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}

export async function POST(request) {
    try {
        const body = await request.json()
        const { namaCustomer, tipeMobil, isi } = body

        const testimoni = await prisma.testimonial.create({
            data: { namaCustomer, tipeMobil, isi }
        })

        return NextResponse.json(testimoni, { status: 201 })
    } catch (error) {
        console.error('ERROR DETAIL:', error.message)
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}



