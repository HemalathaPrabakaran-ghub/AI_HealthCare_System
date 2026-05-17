import { NextResponse } from 'next/server';
import { getZohoAccessToken } from '../zohoAuth';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ success: false, message: 'Email and password are required' }, { status: 400 });
    }

    // Fetch dynamic access token
    const { token: accessToken, domain: apiDomain } = await getZohoAccessToken();

    // Zoho Creator API v2.1 endpoint to fetch records from a report based on criteria
    const workspace = process.env.ZOHO_WORKSPACE || 'demo1beingclouds';
    const appName = process.env.ZOHO_APP_NAME || 'ai-disease-prediction';
    const criteria = `Email=="${encodeURIComponent(email)}"`;
    
    const zohoApiUrl = `${apiDomain}/creator/v2.1/data/${workspace}/${appName}/report/All_User_Credentials?criteria=${criteria}`;

    const zohoResponse = await fetch(zohoApiUrl, {
      method: 'GET',
      headers: {
        'Authorization': `Zoho-oauthtoken ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });

    const data = await zohoResponse.json();

    // If API returns an error or no records found
    if (!zohoResponse.ok || !data.data || data.data.length === 0) {
      return NextResponse.json({ 
        success: false, 
        message: 'Account not found. Please register using your Email and set up a password.' 
      }, { status: 401 });
    }

    const userRecord = data.data[0];

    // Check if the password matches the User_Password field
    if (userRecord.User_Password !== password) {
      return NextResponse.json({ 
        success: false, 
        message: 'Invalid password. Please try again.' 
      }, { status: 401 });
    }

    // Login successful
    const role = userRecord.User_Type === 'Doctor' ? 'Doctor' : 'Patient';

    return NextResponse.json({ 
      success: true, 
      message: 'Login successful',
      user: { email, role }
    });

  } catch (error) {
    console.error('Login API Error:', error);
    return NextResponse.json({ success: false, message: 'Server error connecting to Zoho Creator' }, { status: 500 });
  }
}
