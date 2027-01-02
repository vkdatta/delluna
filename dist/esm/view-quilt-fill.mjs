export const name="view-quilt-fill";
export const id="dl_7ed7144ba6f60746e04f";
export const url=new URL("../icons/ui/layout-panels/view-quilt/view-quilt-fill.svg?v=345f4ec44c127f885c73e76042ab01a506754179b3ed1f96a2ca701161f4cca4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
