export const name="ramen-dining";
export const id="dl_cd478e21ed2176e55769";
export const url=new URL("../icons/food-drink/food/ramen-dining/ramen-dining.svg?v=eb8a0c19dda3d7eb6ef589d0b37880ee16d7403edb5cee95add76e8243492cbd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
