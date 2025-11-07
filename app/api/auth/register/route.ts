import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, company } = await request.json();
    
    const usersPath = path.join(process.cwd(), 'data', 'users.json');
    const usersData = await fs.readFile(usersPath, 'utf-8');
    const users = JSON.parse(usersData);
    
    const existingUser = users.find((u: any) => u.email === email);
    if (existingUser) {
      return NextResponse.json({ error: 'Email already exists' }, { status: 400 });
    }
    
    const newUser = {
      id: String(users.length + 1),
      email,
      password,
      name,
      company: company || '',
      avatar: '/images/avatar-placeholder.png',
      timezone: 'America/New_York',
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    await fs.writeFile(usersPath, JSON.stringify(users, null, 2));
    
    const { password: _, ...userWithoutPassword } = newUser;
    
    return NextResponse.json({ 
      success: true, 
      user: userWithoutPassword,
      token: `mock_token_${newUser.id}`
    });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
