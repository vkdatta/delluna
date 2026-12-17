export const name="arrow-square-down-fill";
export const id="dl_175bdf426e404ffda34a";
export const url=new URL("../icons/arrows/in-circle-square/arrow-square-down/arrow-square-down-fill.svg?v=391d4e47ccb778a71582ce2245ae61d70926f62ed785335a40e0b9aee92767a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
