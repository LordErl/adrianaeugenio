# Auth Testing Playbook

## Step 1: Create Test User & Session
```bash
# Using Supabase - insert test user and session
curl -X POST "${REACT_APP_BACKEND_URL}/api/auth/session" \
  -H "Content-Type: application/json" \
  -d '{"session_id": "test_session"}'
```

## Step 2: Direct DB test user creation
The auth uses Supabase tables `users` and `user_sessions`.

## Step 3: Test backend
```bash
curl "${REACT_APP_BACKEND_URL}/api/auth/me" -H "Authorization: Bearer <token>"
curl "${REACT_APP_BACKEND_URL}/api/admin/stats" -H "Authorization: Bearer <token>"
```

## Step 4: Browser test with cookie
```python
await page.context.add_cookies([{
    "name": "session_token",
    "value": "YOUR_SESSION_TOKEN",
    "domain": "your-app.com",
    "path": "/",
    "httpOnly": True,
    "secure": True,
    "sameSite": "None"
}])
await page.goto("https://your-app.com/admin")
```
