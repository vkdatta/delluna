export const name="star-half-bold";
export const id="dl_406c46b0956470fca1b1";
export const url=new URL("../icons/symbols/ratings-favorites/star-half/star-half-bold.svg?v=1d7844cf1792678e1f1d59241c32c0cfd763dee05335059014d209749518eb7a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
