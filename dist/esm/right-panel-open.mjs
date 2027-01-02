export const name="right-panel-open";
export const id="dl_dfc8adb04df6748f80df";
export const url=new URL("../icons/ui/layout-panels/right-panel-open/right-panel-open.svg?v=ec4968199b9168b590e4d9ca059573f609334a35ac2b8672219c5011f6ec6c7c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
