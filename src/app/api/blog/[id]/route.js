import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function PUT(request, {params}) {
    try {
        const { id } = await params
        const body = await request.json()
        const { judul, slug, konten, fotoCover } = body

        const blog = await prisma.blog.update({
            where: { id: parseInt(id) },
            data: { judul, slug, konten, fotoCover }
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

export async function DELETE(request, {params}) {
    try {
        const { id } = await params

        await prisma.blog.delete({
            where: { id: parseInt(id) }
        })

        return NextResponse.json({ message: 'Berhasil dihapus' })
    } catch (error) {
        console.error('ERROR DETAIL:', error.message)
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}