export const name="local-bar-fill";
export const id="dl_0a7c012df5fd42b288af";
export const url=new URL("../icons/food-drink/drinks/local-bar/local-bar-fill.svg?v=06d863c0662fcb31914daa8301277abfa93a75903607564d50761f06bab25aab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
