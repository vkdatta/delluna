export const name="nightlife";
export const id="dl_deb50d671a5365ade1d0";
export const url=new URL("../icons/food-drink/drinks/nightlife/nightlife.svg?v=9d36fdad63c9b31c5bbe22d20cd89623943ac2a80e06138ecae6d1d964ad29fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
