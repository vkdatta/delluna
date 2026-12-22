export const name="heart-straight-fill";
export const id="dl_5edd1edb94ae489893a3";
export const url=new URL("../icons/symbols/ratings-favorites/heart-straight/heart-straight-fill.svg?v=0228aaa550bf849bac9eaa1ad7787bba5dcbbf8c7c6cc44fcc49060b7d247522",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
