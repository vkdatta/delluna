export const name="cursor-text-light";
export const id="dl_e203cd8e21014ddfa242";
export const url=new URL("../icons/ui/cursors-pointers/cursor-text/cursor-text-light.svg?v=37b79a085ca24c254672886e1a4395584d51049202ef601a2b2f15c41c4546fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
