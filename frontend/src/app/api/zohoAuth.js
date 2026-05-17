let cachedToken = null;
let tokenExpiry = null;
let cachedDomain = null;

export async function getZohoAccessToken() {
    // Return cached token if it's still valid (leaving 1 min buffer)
    if (cachedToken && tokenExpiry && Date.now() < tokenExpiry - 60000) {
        return { token: cachedToken, domain: cachedDomain };
    }

    const clientId = process.env.ZOHO_CLIENT_ID;
    const clientSecret = process.env.ZOHO_CLIENT_SECRET;
    const refreshToken = process.env.ZOHO_REFRESH_TOKEN;

    const postData = new URLSearchParams({
        refresh_token: refreshToken,
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: 'refresh_token'
    });

    try {
        // Try .com first
        let url = `https://accounts.zoho.com/oauth/v2/token`;
        let response = await fetch(url, { method: 'POST', body: postData });
        let data = await response.json();

        // If invalid_client or error on .com, fallback to .in
        if (data.error) {
            url = `https://accounts.zoho.in/oauth/v2/token`;
            response = await fetch(url, { method: 'POST', body: postData });
            data = await response.json();
        }

        if (data.access_token) {
            cachedToken = data.access_token;
            cachedDomain = data.api_domain || 'https://www.zohoapis.com';
            tokenExpiry = Date.now() + (data.expires_in * 1000);
            
            // Return both the token and the api domain to use
            return { token: cachedToken, domain: cachedDomain };
        } else {
            console.error('Failed to refresh Zoho token on both domains:', data);
            throw new Error('Failed to refresh Zoho token');
        }
    } catch (error) {
        console.error('Error in getZohoAccessToken:', error);
        throw error;
    }
}
