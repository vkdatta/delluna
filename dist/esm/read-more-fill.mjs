export const name="read-more-fill";
export const id="dl_5da4148f92bc5d40c625";
export const url=new URL("../icons/ui/menus-navigation/read-more/read-more-fill.svg?v=f4d123ec3d64a16ef401fb58b16abe55d159286a17833303eb862fa60fed12b6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
