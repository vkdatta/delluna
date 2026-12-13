export const name="panel-bottom-open";
export const id="dl_c61e2450185c48d89194";
export const url=new URL("../icons/ui/layout-panels/panel-bottom-open/panel-bottom-open.svg?v=b0d63c5c7d15d444a672c69a745470e11a061bf7e3aa45c32d7198843c1d7a69",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
