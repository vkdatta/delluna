export const name="udon";
export const id="dl_f8ebcc26ae72e91e3193";
export const url=new URL("../icons/food-drink/food/udon/udon.svg?v=1ddfd24204d93f093ac379492f3452c16605419ab316cdef31e8fdee06b9af95",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
