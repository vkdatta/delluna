export const name="group_add-fill";
export const id="dl_5477ec1f9d4e10861728";
export const url=new URL("../icons/people/groups-community/group_add/group_add-fill.svg?v=002bd7ae645d1c54fffd7ec46c2ed1e9848c8d2af00ac18e4734ac4be0a74347",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
