export const name="bell-simple-ringing-fill";
export const id="dl_18d0d94c09af4d6bbbc6";
export const url=new URL("../icons/ui/status-alerts/bell-simple-ringing/bell-simple-ringing-fill.svg?v=8cc5c1381ade9cbf34197470264458d296e61c5a463643865e2aefc62983c5c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
