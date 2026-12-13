export const name="paint-roller-light";
export const id="dl_67d35997b16741d6b4ff";
export const url=new URL("../icons/drawing-design/drawing-tools/paint-roller/paint-roller-light.svg?v=eb291ce73f0454b0525c8dc33f691111ffcd2b40de37d3052d264bd9cd83af11",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
