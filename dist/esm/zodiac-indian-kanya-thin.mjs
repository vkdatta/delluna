export const name="zodiac-indian-kanya-thin";
export const id="dl_beae90f3dc134885a3d3";
export const url=new URL("../icons/icons/zodiac-indian-kanya/zodiac-indian-kanya-thin.svg?v=5047ccfc840f702ced4ec1f89098b3f9a717620c619aa23c16c00ec3ae2696e6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
