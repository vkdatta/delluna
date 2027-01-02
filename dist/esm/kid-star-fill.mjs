export const name="kid-star-fill";
export const id="dl_c2b7c1fd3baed7fc18c7";
export const url=new URL("../icons/symbols/ratings-favorites/kid-star/kid-star-fill.svg?v=c52802f3ff17c993c1d3a37fb6d9c6cc8bd829944f37182e52d11d6eccb36c57",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
