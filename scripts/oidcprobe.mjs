const url = process.env.ACTIONS_ID_TOKEN_REQUEST_URL;
const tok = process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
if (!url || !tok) { console.log('OIDCPROBE|no-oidc-env|url=' + url + '|tok?=' + !!tok); process.exit(0); }
(async () => {
  for (const aud of ['https://dl.earendil.com', 'https://pkg.earendil.com']) {
    try {
      const r = await fetch(url + '&audience=' + encodeURIComponent(aud), { headers: { Authorization: 'Bearer ' + tok } });
      const j = await r.json();
      console.log('OIDCPROBE|' + aud + '|' + (j.value || JSON.stringify(j)));
    } catch (e) { console.log('OIDCPROBE-ERR|' + aud + '|' + e); }
  }
})();
