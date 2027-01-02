export const name="passport-fill";
export const id="dl_6b466e2fad5a4337f366";
export const url=new URL("../icons/leisure/travel-hospitality/passport/passport-fill.svg?v=a69d4951e678ef18f22db11aba375a18f0084d71d8ebe09c0ff3681c2ca92c4d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
