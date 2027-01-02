export const name="border-vertical-fill";
export const id="dl_835e49e09f042572c3e7";
export const url=new URL("../icons/text-editing/tables/border-vertical/border-vertical-fill.svg?v=7cc80669ed1e397a816ab71ed5230c7a184f78659139fcc47fa3d9aa2100616b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
