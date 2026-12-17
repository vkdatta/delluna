export const name="paintbrush";
export const id="dl_28b59e88f8544dde9e2e";
export const url=new URL("../icons/drawing-design/drawing-tools/paintbrush/paintbrush.svg?v=663ca6d6a07c7640727106d5bba1aceee334900fc2278ee07c76721088763807",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
