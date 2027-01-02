export const name="elderly-fill";
export const id="dl_af971231792197a652ee";
export const url=new URL("../icons/people/body-demographics/elderly/elderly-fill.svg?v=ea13a3a0ea26a967c00121223f4e42e733595676bad71f0eef0f56cb3531724d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
