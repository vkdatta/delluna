export const name="hotel-class-fill";
export const id="dl_6c4f2b55b2b8bab32be0";
export const url=new URL("../icons/leisure/travel-hospitality/hotel-class/hotel-class-fill.svg?v=a838102966b86675b719fbec792b5f8679cb833db7a1b976c6de307e74625158",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
