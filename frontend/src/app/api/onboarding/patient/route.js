import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const data = await request.json();
    
    // The payload containing the fields from the Onboarding UI
    const payload = {
      obj: {
        Linked_User: data.uid,
        Date_of_Birth: data.dateOfBirth,
        Blood_Group: data.bloodGroup,
        Gender: data.gender,
        Height: data.height,
        Weight: data.weight,
        Allergies: data.allergies,
        Existing_Conditions: data.existingConditions,
        Emergency_Contact_Name: data.emergencyContactName,
        Emergency_Contact_Number: data.emergencyContactNumber,
        Address: data.address
      }
    };

    // TODO: Replace with your actual Zoho Custom Function Webhook URL (Update_Patient_Profile)
    const webhookUrl = ''; 
    
    if (!webhookUrl) {
      // Mocked successful response if no webhook is provided yet.
      console.log("Mocking Patient Profile Update to Zoho:", payload);
      return NextResponse.json({ success: true, message: 'Profile updated in Mock Mode.', data: payload });
    }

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
      result = { rawBase: text };
    }

    if (response.ok && result.code === 0) {
      return NextResponse.json({ success: true, data: result });
    } else {
      return NextResponse.json({ success: false, message: 'Failed to update patient profile.', error: result }, { status: response.status });
    }
  } catch (error) {
    console.error('Patient Onboarding API Error:', error);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}
