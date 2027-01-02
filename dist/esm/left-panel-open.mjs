export const name="left-panel-open";
export const id="dl_4dcae808d5b42217d90e";
export const url=new URL("../icons/ui/layout-panels/left-panel-open/left-panel-open.svg?v=efcec850bc89048210be57882dbeacadb0da86f61aa3d72dd7426c9501b2de4d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
