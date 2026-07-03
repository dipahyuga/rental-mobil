import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// PUT - edit armada
export async function PUT(request, { params }) {
    try {
        const { id } = await params
        const body = await request.json()
        const {
            nama, slug, merk, tahun, kapasitas,
            transmisi, hargaMulai, fotoUrl, deskripsi, keunggulan
        } = body

        const armada = await prisma.armada.update({
            where: { id: parseInt(id) },
            data: {
                nama,
                slug,
                merk,
                tahun: parseInt(tahun),
                kapasitas: parseInt(kapasitas),
                transmisi,
                hargaMulai: parseInt(hargaMulai),
                fotoUrl,
                deskripsi,
                keunggulan,
            }
        })

        return NextResponse.json(armada)
    } catch (error) {
        console.error(error)
        return NextResponse.json(
            { error: 'Gagal mengupdate data' },
            { status: 500 }
        )
    }
}

// DELETE - hapus armada
export async function DELETE(request, {params}) {
    try {
        const { id } = await params

        await prisma.armada.delete({
            where: { id: parseInt(id) }
        })

        return NextResponse.json({ message: 'Berhasiln dihapus' })
    } catch (error) {
        console.error(error)
        return NextResponse.json(
            { error: 'Gagal menghapus data' },
            { status: 500 }
        )
    }
}

