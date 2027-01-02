export const name="man-fill";
export const id="dl_ee4fac034eb83ace1619";
export const url=new URL("../icons/people/body-demographics/man/man-fill.svg?v=deba01f39bc764d9d60338b9cb11f312d57fdd14fbeb2cb903ac6b7301436707",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
