export const name="frame";
export const id="dl_6d73f418d6d94e56b751";
export const url=new URL("../icons/ui/layout-panels/frame/frame.svg?v=8ab3f5ed66696655bfa20389eb04535951ff623ea64986bde55b411a4a8bb496",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
