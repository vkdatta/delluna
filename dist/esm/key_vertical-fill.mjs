export const name="key_vertical-fill";
export const id="dl_e4e3938a4e955c91be6d";
export const url=new URL("../icons/security/keys-passwords/key_vertical/key_vertical-fill.svg?v=19519a77300157eb6ce8a52de1e2957906ce3dbcae45602ad3d401e17f5ab0bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
