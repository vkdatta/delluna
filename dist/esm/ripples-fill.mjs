export const name="ripples-fill";
export const id="dl_1f73c2c36aebcfd8b56d";
export const url=new URL("../icons/shapes/basic-shapes/ripples/ripples-fill.svg?v=59f4ad3e261d7288f8c1704afca56be009a2de63d849c5231f73eacffd7cbece",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
