import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt from 'jsonwebtoken'

export async function requireAdmin() {
    const cookiesStore = await cookies()
    const token = cookiesStore.get('admin_token')

    if (!token) redirect('/admin')

    try {
        jwt.verify(token.value, process.env.JWT_SECRET)
    } catch (error) {
        redirect('/admin')
    }
}