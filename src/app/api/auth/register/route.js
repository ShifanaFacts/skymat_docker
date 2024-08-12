import bcrypt from 'bcryptjs';

export async function POST(request) {
    const { username, password } = await request.json();
    const hashedPassword = await bcrypt.hash(password, 12);

    return new Response(JSON.stringify({ message: 'User registered successfully!' }), { status: 201 });
}
