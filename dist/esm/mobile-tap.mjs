export const name="mobile-tap";
export const id="dl_f6c3c3a816f5c3961ff2";
export const url=new URL("../icons/mobile/phone/mobile-tap/mobile-tap.svg?v=a2f95f8e74681fbfb9bc1d6344d938628c5c2193b66443092616b5d57aa31334",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
