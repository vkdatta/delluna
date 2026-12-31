export const name="dress-fill";
export const id="dl_8d1590802a3d405c8ae9";
export const url=new URL("../icons/leisure/fashion/dress/dress-fill.svg?v=bc21a64005b190952eae47a06a59311f992fc3c79c62d6eb6dc665d234cd88dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
