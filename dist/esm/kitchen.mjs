export const name="kitchen";
export const id="dl_7d3d99193023ea2a318d";
export const url=new URL("../icons/smart-home/appliances-kitchen/kitchen/kitchen.svg?v=7898862a9738b8a6fab8be4674cbff8a74b038389d648400de71d7c1065ab642",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
