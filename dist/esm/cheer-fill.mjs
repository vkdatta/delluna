export const name="cheer-fill";
export const id="dl_6aa4d23746c92e1e43b5";
export const url=new URL("../icons/food-drink/drinks/cheer/cheer-fill.svg?v=1c6be88c89c74ceb757841d95142afce5f946b85b83b5601c397c7398a5b88fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
