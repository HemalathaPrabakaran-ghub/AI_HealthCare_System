import { NextResponse } from 'next/server';
import { getZohoAccessToken } from '../../zohoAuth';

export async function POST(request) {
  try {
    console.log(request);

    const data = await request.json();

    // Clean phone number to ensure it passes as a valid number to Zoho Creator
    // const cleanPhone = Number(data.phone.replace(/[^0-9]/g, ''));

    // Construct the payload matching the EXACT API fields in Zoho Creator
    const payload = {
      data: {
        Email: data.email,
        User_Name: data.username,
        User_Password: data.password,
        User_Type: data.role || "Patient"
      }
    };

    // Fetch dynamic access token
    const { token: accessToken, domain: apiDomain } = await getZohoAccessToken();

    // Zoho Creator API v2.1 endpoint for adding a record to a form
    const workspace = process.env.ZOHO_WORKSPACE || 'demo1beingclouds';
    const appName = process.env.ZOHO_APP_NAME || 'ai-disease-prediction';
    const zohoApiUrl = `${apiDomain}/creator/v2.1/data/${workspace}/${appName}/form/User_Credentials`;

    const response = await fetch(zohoApiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Zoho-oauthtoken ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (response.ok && result.code === 3000) {
      return NextResponse.json({ success: true, data: result });
    } else {
      return NextResponse.json({ 
        success: false, 
        message: 'Failed to create user in Zoho Creator.', 
        error: result 
      }, { status: response.status || 400 });
    }

  } catch (error) {
    console.error('Registration API Error:', error);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}
