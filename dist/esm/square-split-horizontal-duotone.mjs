export const name="square-split-horizontal-duotone";
export const id="dl_6b80ebfcd009e9777b8d";
export const url=new URL("../icons/ui/layout-panels/square-split-horizontal/square-split-horizontal-duotone.svg?v=6b71b5aa09b6ba501efc683c3d8ffdf6c3c6e469b8148564081d0dbb25e38f82",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
