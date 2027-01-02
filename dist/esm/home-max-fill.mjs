export const name="home-max-fill";
export const id="dl_6399726227c8673c9aef";
export const url=new URL("../icons/smart-home/nest-devices/home-max/home-max-fill.svg?v=56f1a06898c4155b47b192f6abca37eb179bfd90be029c103552d6d019e7f378",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
