If Sign-in says MSAL is unavailable, the Microsoft CDN script in index.html <head> did not load.

1. Confirm you open the site as http://localhost:PORT/ (not file://).

2. In DevTools → Network, find msal-browser.min.js. If it is blocked or red:
   - Download: https://alcdn.msauth.net/browser/2.38.3/js/msal-browser.min.js
   - Save as this exact path next to index.html:
     vendor/msal-browser.min.js

3. In index.html <head>, replace the MSAL script line with:
   <script src="./vendor/msal-browser.min.js"></script>

4. Hard-refresh the page (Cmd+Shift+R).
