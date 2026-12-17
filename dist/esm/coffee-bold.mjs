export const name="coffee-bold";
export const id="dl_7a84f274e616478297f7";
export const url=new URL("../icons/food-drink/drinks/coffee/coffee-bold.svg?v=cd918c1ae2a38d1b9fbd9d6a03abfa6622f70540e6fa5ced3a80a145de980605",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
