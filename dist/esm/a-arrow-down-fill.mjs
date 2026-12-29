export const name="a-arrow-down-fill";
export const id="dl_ccab5ffd92ee4bc08126";
export const url=new URL("../icons/arrows/straight/a-arrow-down/a-arrow-down-fill.svg?v=6a430a72e70fbbfd53d7ac8ba48a579f273081ebdd35b10402ab6f6964cbf15f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
