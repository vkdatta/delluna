export const name="local-dining-fill";
export const id="dl_4b0f9ece47f6878c87e3";
export const url=new URL("../icons/food-drink/food/local-dining/local-dining-fill.svg?v=61e97533359384b7f90d0a35c19068800ade229eba0e04f9b53158934839d573",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
