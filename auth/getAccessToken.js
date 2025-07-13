// auth/getAccessToken.js
const { GoogleAuth } = require('google-auth-library');
const key = require('./service-account.json');

async function getAccessToken() {
  const auth = new GoogleAuth({
    credentials: key,
    scopes: ['https://www.googleapis.com/auth/firebase.messaging'],
  });

  const client = await auth.getClient();
  const { token } = await client.getAccessToken();

  console.log('\n🔑 Your Access Token:\n');
  console.log(token);
}

getAccessToken();
