export const name="real-estate-agent-fill";
export const id="dl_8dd84247610f56f1bc37";
export const url=new URL("../icons/maps-places/buildings/real-estate-agent/real-estate-agent-fill.svg?v=3ac8ff9b9d438dbf507f593552107870dd1a940b473fb9d5648664c684216108",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
