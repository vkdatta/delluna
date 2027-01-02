export const name="cruelty-free-fill";
export const id="dl_ab03d13160a6fa8324a6";
export const url=new URL("../icons/nature/animals-insects/cruelty-free/cruelty-free-fill.svg?v=846d7373cccb9927d5b78a824807eb97ee793e428540562c658c4750a511db03",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
