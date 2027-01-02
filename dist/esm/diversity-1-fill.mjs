export const name="diversity-1-fill";
export const id="dl_bc8a257b3b9e81c378db";
export const url=new URL("../icons/people/groups-community/diversity-1/diversity-1-fill.svg?v=eadcd02c431e2a5ace754bfb12e8998d4df7bccc9f7c8e50f6557a676da94a54",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
