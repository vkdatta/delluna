export const name="code-simple-fill";
export const id="dl_3c409a766a9f4de995bf";
export const url=new URL("../icons/development/code/code-simple/code-simple-fill.svg?v=845e50c3704709b3629b01ff2dd5073ec11ccd74091e8316711b8ec73e36b584",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
