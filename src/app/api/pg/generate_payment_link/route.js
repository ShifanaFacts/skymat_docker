import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json(); 

    const postData = {
      versionNo: "VER4.0.0",
      invoice_id: body.invoice_id, 
      refid: body.refid,
      SessionToken: body.SessionToken,
      mobileNo: body.mobileNo,
      amount: body.amount,
      custCode: body.custCode,
      emailId: body.emailId,
      addlNote1: "",
      addlNote2: "",
      addlNote3: "",
      addlNote4: "",
      callBackUrl: "https://yourdomain.com/some-post-callback",
      requestId: "20231005010101", 
      linkValidity: "20"
    };

    const response = await fetch('https://gwlive.utapbyeand.com/IPG/IPGEpg/GetPaymentLink', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(postData), 
      redirect: 'follow', 
    });

    const result = await response.json();

    return NextResponse.json(result);

  } catch (error) {
    console.error('Error fetching payment link:', error);
    return NextResponse.json({ error: 'Failed to fetch payment link' }, { status: 500 });
  }
}
