#!/usr/bin/env node

// Quick test script to check Lanyard API status
const userId = '1469965605414113415';

console.log('🔍 Testing Lanyard API for Discord ID:', userId);
console.log('📡 Making request to: https://api.lanyard.rest/v1/users/' + userId);
console.log('');

fetch(`https://api.lanyard.rest/v1/users/${userId}`)
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      console.log('✅ SUCCESS! Lanyard is monitoring your Discord account');
      console.log('');
      console.log('📊 User Data:');
      console.log('   Username:', data.data.discord_user.username);
      console.log('   Display Name:', data.data.discord_user.global_name);
      console.log('   Status:', data.data.discord_status);
      console.log('   Avatar:', data.data.discord_user.avatar ? 'Yes' : 'No');
      console.log('');
      console.log('🎉 Your website should now show real-time Discord status!');
      console.log('   Refresh your site at http://localhost:8081/');
    } else {
      console.log('❌ FAILED:', data.error.message);
      console.log('');
      console.log('🔧 Setup needed:');
      console.log('   1. Join: https://discord.gg/lanyard');
      console.log('   2. Add Lanyard bot to a server');
      console.log('   3. Be active in that server');
      console.log('   4. Wait 5-15 minutes');
      console.log('   5. Run this script again');
    }
  })
  .catch(err => {
    console.log('❌ NETWORK ERROR:', err.message);
    console.log('   Check your internet connection and try again');
  });