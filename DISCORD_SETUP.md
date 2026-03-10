# Discord Status Setup Guide

## Current Status: ❌ Not Monitored
Your Discord ID (`1469965605414113415`) is not being monitored by Lanyard.

## Step-by-Step Setup Instructions

### Step 1: Join Lanyard Discord Server
1. **Click this link**: https://discord.gg/lanyard
2. **Join the server** and read the rules
3. **Verify yourself** if required

### Step 2: Add Lanyard Bot to Your Server
1. **Go to Lanyard's website**: https://lanyard.rest/
2. **Click "Add to Discord"** button
3. **Select a server** where you have admin permissions
4. **Authorize the bot** with the requested permissions

### Step 3: Make Sure You're Active
1. **Join the server** where you added the bot
2. **Be online and active** in that server
3. **The bot needs to see you** to start monitoring

### Step 4: Wait and Test
1. **Wait 5-15 minutes** for monitoring to start
2. **Test the API**:
   ```bash
   curl "https://api.lanyard.rest/v1/users/1469965605414113415"
   ```
3. **Refresh your website** to see real-time status

## Expected API Response (After Setup)
```json
{
  "success": true,
  "data": {
    "discord_user": {
      "id": "1469965605414113415",
      "username": "your_username",
      "avatar": "avatar_hash",
      "global_name": "Your Display Name"
    },
    "discord_status": "online"
  }
}
```

## Troubleshooting

### Still Not Working?
- **Check if bot is online** in your server
- **Make sure you're active** in the server
- **Try different server** if the first one doesn't work
- **Wait longer** - sometimes it takes up to 30 minutes

### Alternative: Use Static Display
If Lanyard setup is too complicated, the current fallback shows:
- ✅ Your Discord ID
- ✅ Static "Online" status
- ✅ Clickable Discord profile link

## Need Help?
- **Lanyard Discord**: https://discord.gg/lanyard
- **Lanyard Website**: https://lanyard.rest/
- **Documentation**: https://docs.lanyard.rest/