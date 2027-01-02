export const name="pattern-fill";
export const id="dl_4f8767951578dbf43334";
export const url=new URL("../icons/shapes/lines-dots-patterns/pattern/pattern-fill.svg?v=af039780d82626903f78b52e421530ae5dc061f43d3e11e388bdb6caaf38c837",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
