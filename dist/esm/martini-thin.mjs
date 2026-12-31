export const name="martini-thin";
export const id="dl_1371172d1da9462e85f9";
export const url=new URL("../icons/food-drink/drinks/martini/martini-thin.svg?v=c1ab0576c601264f36aa8de3e115d02de8c39d90703232f395884583c073e212",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
