export const name="ice-cream-bowl";
export const id="dl_71920e4cc81247d99b2a";
export const url=new URL("../icons/food-drink/food/ice-cream-bowl/ice-cream-bowl.svg?v=427826a8f6f72d8cfe725cb8e41440e63e20659f735b031475ca14f392a22100",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
