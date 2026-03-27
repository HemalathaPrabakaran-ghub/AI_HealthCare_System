import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    console.log(request);

    const data = await request.json();

    // Clean phone number to ensure it passes as a valid number to Zoho Creator
    // const cleanPhone = Number(data.phone.replace(/[^0-9]/g, ''));

    // Construct the payload matching the Zoho Creator endpoint schema
    const payload = {
      obj: {
        User_Name: data.username,
        Phone_Number: data.phone,
        Email: data.email,
        User_Password: data.password,
        User_Type: data.role // "Patient" or "Doctor"
      }
    };

    const webhookUrl = 'https://www.zohoapis.com/creator/custom/demo1beingclouds/Create_User?publickey=2tNQR2PbhY4aHO2SEp0D4qbkb';

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    const text = await response.text();
    let result = {};
    try {
      result = JSON.parse(text);
    } catch (e) {
      // Sometimes Creator webhooks return plain text or HTML on errors
      result = { rawBase: text };
    }

    if (response.ok) {
      return NextResponse.json({ success: true, data: result });
    } else {
      return NextResponse.json({ success: false, message: 'Failed to create user in Zoho Creator.', error: result }, { status: response.status });
    }

  } catch (error) {
    console.error('Registration API Error:', error);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}
