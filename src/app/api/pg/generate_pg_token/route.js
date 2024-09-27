import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json(); 
    const response = await fetch('https://gwuaeuat.mswipedemo.com:8112/MswipeGenericAPI/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body), 
      redirect: 'follow', 
    });

    const result = await response.json();

    return NextResponse.json(result);

  } catch (error) {
    console.error('Error fetching token:', error);
    return NextResponse.json({ error: 'Failed to fetch token' }, { status: 500 });
  }
}
