export const name="view-comfy";
export const id="dl_ee54bd810a2b461b6a8b";
export const url=new URL("../icons/ui/layout-panels/view-comfy/view-comfy.svg?v=b85e74e30e21e47298ec9c905a4b4d0bf874744c7e651292ddc52254bc8ee08a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
