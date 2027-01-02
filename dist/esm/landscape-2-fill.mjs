export const name="landscape-2-fill";
export const id="dl_09d615a34a004135aed7";
export const url=new URL("../icons/nature/space-landscape-fire/landscape-2/landscape-2-fill.svg?v=a2a693d3eabee8b381759a64c3d1172e0fdad6f7048fefeac66562f400dc6073",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
