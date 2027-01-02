export const name="full-coverage";
export const id="dl_07718cd3a5cd5726d7d3";
export const url=new URL("../icons/security/shields-protection/full-coverage/full-coverage.svg?v=38d6ef9bcca7028cb83a5e9a57af794ca4b441f08b703a83044d1c12e5c6cac6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
