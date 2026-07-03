import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET - ambil semua armada
export async function GET() {
    try {
        const armada = await prisma.armada.findMany({
            orderBy: { createdAt: 'desc' }
        })
        return NextResponse.json(armada)
    } catch (error) {
        console.error('ERROR DETAIL:', error.message)
        return NextResponse.json(
            { error: 'Gagal mengambil data' },
            { status: 500 }
        )
    }
}

// POST - tambah armada baru
export async function POST(request) {
    try {
        const body = await request.json()
        const {
            nama, slug, merk, tahun, kapasitas,
            transmisi, hargaMulai, fotoUrl, deskripsi, keunggulan
        } = body

        const armada = await prisma.armada.create({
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

        return NextResponse.json(armada, { status: 201 })
    } catch (error) {
        console.error('ERROR DETAIL:', error.message)
        return NextResponse.json(
            { error: 'Gagal menambah data' },
            { status: 500 }
        )
    }
}


