export const name="landscape-2-edit-fill";
export const id="dl_adc724f3f4ab9108db37";
export const url=new URL("../icons/nature/space-landscape-fire/landscape-2-edit/landscape-2-edit-fill.svg?v=fdb458352c54ebfd9fbbaaf7563f979cc477ba39a6a0ea4773fe20d789918d3d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
