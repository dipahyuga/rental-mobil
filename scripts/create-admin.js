const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
    const email = 'admin@rentalmobil.com'
    const password = 'admin123'

    const hashedPassword = await bcrypt.hash(password, 10)

    const admin = await prisma.adminUser.create({
        data: {
            email: email,
            password: hashedPassword,
        },
    })

    console.log('Admin berhasil dibuat:', admin.email)
}

main()
    .catch((e) => console.error(e))
    .finally(() => prisma.$disconnect())
