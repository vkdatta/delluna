export const name="light-group-2-fill";
export const id="dl_20b2bb9a005824bca916";
export const url=new URL("../icons/people/groups-community/light-group-2/light-group-2-fill.svg?v=5efe9f819697d045d0b1ef79bff8cf9c6e20f89b065370bd9163eeb89e11e126",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
