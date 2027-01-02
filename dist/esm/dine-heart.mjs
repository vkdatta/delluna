export const name="dine-heart";
export const id="dl_bd5b9d8817868d60c252";
export const url=new URL("../icons/food-drink/food/dine-heart/dine-heart.svg?v=c283d51d3cd330c3e384fae72d33b6bccb2263c0bd95e58e9ae5c46346ed8420",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
