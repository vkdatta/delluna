export const name="push-pin-simple";
export const id="dl_bf62e3feb1bf4bfc875e";
export const url=new URL("../icons/maps-places/locations-pins/push-pin-simple/push-pin-simple.svg?v=98a383c08ded35a019629882dc948eb644c8b857e2213bc58290c513fcdb5140",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
