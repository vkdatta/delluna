export const name="nightlight-fill";
export const id="dl_df9a261d795b62c0b9da";
export const url=new URL("../icons/smart-home/lighting/nightlight/nightlight-fill.svg?v=a33c47d1fca8cf4d8f5a68b5da15bce2e610df84c6c483f2f9a1c3fb1497dd93",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
