import { prisma } from '@/src/lib/prisma'
import { NextResponse } from 'next/server'

// GET - barcha foydalanuvchilarni olish
export async function GET() {
  try {
    const users = await prisma.user.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    })
    
    return NextResponse.json({
      success: true,
      data: users
    })
  } catch (error) {
    console.error('GET xatosi:', error)
    return NextResponse.json(
      { success: false, error: 'Ma\'lumotlarni olishda xatolik' },
      { status: 500 }
    )
  }
}

// POST - yangi foydalanuvchi yaratish
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, name } = body
    
    // Validatsiya
    if (!email) {
      return NextResponse.json(
        { success: false, error: 'Email kiritilishi shart' },
        { status: 400 }
      )
    }
    
    // Email unikal yoki yo'qligini tekshirish
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })
    
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'Bu email allaqachon ro\'yxatdan o\'tgan' },
        { status: 400 }
      )
    }
    
    // Yangi foydalanuvchi yaratish
    const newUser = await prisma.user.create({
      data: {
        email,
        name: name || null
      }
    })
    
    return NextResponse.json({
      success: true,
      data: newUser
    }, { status: 201 })
    
  } catch (error) {
    console.error('POST xatosi:', error)
    return NextResponse.json(
      { success: false, error: 'Foydalanuvchi yaratishda xatolik' },
      { status: 500 }
    )
  }
}