export const name="water-bottle-large-fill";
export const id="dl_3ced42dbb4061691a10c";
export const url=new URL("../icons/food-drink/drinks/water-bottle-large/water-bottle-large-fill.svg?v=05d73786ccdb74c16c5cb954da7d7e426d7fc9039c49f305ee48803e7b7e6c09",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
