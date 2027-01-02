export const name="left-panel-open-fill";
export const id="dl_deb43e8f9ed7aa2bce18";
export const url=new URL("../icons/ui/layout-panels/left-panel-open/left-panel-open-fill.svg?v=e0c304dc0cbd9893ac0f408c9d69bafda83338c21f6b700f3d1c86a80876254d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
