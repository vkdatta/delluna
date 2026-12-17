export const name="shield-x";
export const id="dl_4fd11011972f46ca9928";
export const url=new URL("../icons/security/shields-protection/shield-x/shield-x.svg?v=33e7abc71eb6ea236bef6111192b1e10f9ab3a130d80270ff3adc6e9dfdce140",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
