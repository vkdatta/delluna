export const name="mobile-dots";
export const id="dl_26c315aad29196fedc0e";
export const url=new URL("../icons/mobile/phone/mobile-dots/mobile-dots.svg?v=8477a991943629453d7d4ac42368728a077b32418bdf1c47640eea47dcd12a80",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
