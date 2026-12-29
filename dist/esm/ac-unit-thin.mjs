export const name="ac-unit-thin";
export const id="dl_869e7c82a87d407e8a9f";
export const url=new URL("../icons/icons-all/ac-unit/ac-unit-thin.svg?v=3e75aefb704e25c251d2fc9bb28623d88cf4bb0025a262b762d496d785172ca4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
