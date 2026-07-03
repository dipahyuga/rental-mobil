import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function PUT(request, {params}) {
    try {
        const { id } = await params
        const body = await request.json()
        const { namaCustomer, tipeMobil, isi } = body

        const testimoni = await prisma.testimonial.update({
            where: { id: parseInt(id) },
            data: { namaCustomer, tipeMobil, isi }
        })

        return NextResponse.json(testimoni)
    } catch (error) {
        console.error('ERROR DETAIL:', error.message)
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}


export async function DELETE(request, {params}) {
    try {
        const { id } = await params

        await prisma.testimonial.delete({
            where: { id: parseInt(id) }
        })

        return NextResponse.json({ message: 'Berhasil dihapus '})
    } catch (error) {
        console.error('ERROR DETAIL:', error.message )
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}

