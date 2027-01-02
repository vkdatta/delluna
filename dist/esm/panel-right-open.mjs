export const name="panel-right-open";
export const id="dl_31e0d961384a4195a136";
export const url=new URL("../icons/ui/layout-panels/panel-right-open/panel-right-open.svg?v=eff7290db8fb700126c69e47e4e533179611a51618e3c6d00ce91aaf06a9c153",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
