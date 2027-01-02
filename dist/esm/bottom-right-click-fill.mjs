export const name="bottom-right-click-fill";
export const id="dl_f0a584d03015b5fe9986";
export const url=new URL("../icons/ui/cursors-pointers/bottom-right-click/bottom-right-click-fill.svg?v=dc20187315cbb14cb88a15e717aaccfb73b926c39ef5080f335cdd29d5079e85",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
