export const name="layout-panel-top";
export const id="dl_3d6f09f9b18543d79050";
export const url=new URL("../icons/ui/layout-panels/layout-panel-top/layout-panel-top.svg?v=645744f41dae8d399c4c0d97b219524f35189083375b94ff4236161e3cdae0a6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
