import { NextResponse } from 'next/server';
import { getZohoAccessToken } from '../../zohoAuth';

export async function GET() {
    try {
        const { token: accessToken, domain: apiDomain } = await getZohoAccessToken();
        const workspace = process.env.ZOHO_WORKSPACE || 'demo1beingclouds';
        const appName = process.env.ZOHO_APP_NAME || 'ai-disease-prediction';
        const zohoApiUrl = `${apiDomain}/creator/v2.1/data/${workspace}/${appName}/report/All_Pharmacy_Inventory_Modules`;
        
        const res = await fetch(zohoApiUrl, {
            method: 'GET',
            headers: {
                'Authorization': `Zoho-oauthtoken ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });

        const data = await res.json();

        if (!res.ok || !data.data) {
            console.error('Zoho Pharmacy API Error:', data);
            return NextResponse.json({ success: false, message: 'Failed to fetch pharmacy inventory' }, { status: res.status });
        }

        const mapped = data.data.map(item => {
            const rawDosage = item.mg || '';
            const dosage = rawDosage.toString().toLowerCase().includes('mg') ? rawDosage : (rawDosage ? `${rawDosage} mg` : '');
            
            // Handle Zoho Currency fields which can be objects or strings
            let price = 0;
            let currencySymbol = '₹'; // Default
            
            const rawPrice = item.Price || item.price || 0; // Case-insensitive check
            
            if (rawPrice) {
                if (typeof rawPrice === 'object') {
                    price = parseFloat(rawPrice.value || 0);
                    if (rawPrice.display_value) {
                        const match = rawPrice.display_value.match(/^([^0-9.]+)/);
                        if (match) currencySymbol = match[1].trim();
                    }
                } else {
                    const priceStr = rawPrice.toString();
                    // Extract number (keeps dots for decimals)
                    const extracted = priceStr.replace(/[^0-9.]/g, '');
                    price = parseFloat(extracted) || 0;
                    
                    const match = priceStr.match(/^([^0-9.]+)/);
                    if (match) currencySymbol = match[1].trim();
                }
            }

            return {
                id: item.ID || Math.random().toString(),
                name: item.Medicine_Name || 'Unknown',
                dosage: dosage,
                category: item.Generic_Name || 'Other',
                price: price,
                currencySymbol: currencySymbol,
                prescription: false, 
                image: '💊'
            };
        });

        return NextResponse.json({ success: true, data: mapped });
    } catch (error) {
        console.error('Pharmacy API Route Error:', error);
        return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
    }
}
