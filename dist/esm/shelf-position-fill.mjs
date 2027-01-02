export const name="shelf-position-fill";
export const id="dl_e1c948b5dba53c6233ab";
export const url=new URL("../icons/ui/layout-panels/shelf-position/shelf-position-fill.svg?v=a6bb69f62c86db5cd3663ecf555609e392ac421d2cd8aff78767b7210233e589",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
