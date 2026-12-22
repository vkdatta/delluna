export const name="zodiac-western-aries-light";
export const id="dl_faa416536d054ff4a4f1";
export const url=new URL("../icons/icons/zodiac-western-aries/zodiac-western-aries-light.svg?v=141a8b2779dc06b634ee331fd1def93b917f538f5ffe6e19e8e6bedcaf9a4ebb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
