export const name="mobile-loupe";
export const id="dl_20eea58dc2b4ce162e4c";
export const url=new URL("../icons/mobile/phone/mobile-loupe/mobile-loupe.svg?v=3bca9664a55640c240bb734109bfc21b446803c33e8198860247c8223367938c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
