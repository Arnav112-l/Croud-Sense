import requests
from urllib.parse import urlencode

CLIENT_ID = "eum4a3CnM08BHkgUZCmPyw"
CLIENT_SECRET = "lsCYj98tEioxPAMqdOH-LWmKr4xTHg"
REDIRECT_URI = "http://localhost:3000/auth/reddit/callback"

# Step 1: Generate authorization URL
params = {
    "client_id": CLIENT_ID,
    "response_type": "code",
    "state": "xyz123",
    "redirect_uri": REDIRECT_URI,
    "duration": "permanent",
    "scope": "read submit identity"
}
auth_url = f"https://www.reddit.com/api/v1/authorize?{urlencode(params)}"
print("Go to this URL and authorize the app:\n", auth_url)

# Step 2: After user authorizes, Reddit redirects to:
# http://localhost:3000/auth/reddit/callback?state=xyz123&code=AUTH_CODE
auth_code = input("Paste the 'code' parameter from the URL here: ").strip()

# Step 3: Exchange authorization code for access + refresh token
token_url = "https://www.reddit.com/api/v1/access_token"
auth = requests.auth.HTTPBasicAuth(CLIENT_ID, CLIENT_SECRET)
data = {
    "grant_type": "authorization_code",
    "code": auth_code,
    "redirect_uri": REDIRECT_URI
}
headers = {"User-Agent": "croudserve/0.1 by LettuceUpper5435"}

res = requests.post(token_url, auth=auth, data=data, headers=headers)
print("Response:", res.json())
