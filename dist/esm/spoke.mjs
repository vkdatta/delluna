export const name="spoke";
export const id="dl_5cb9545a5b9794b95691";
export const url=new URL("../icons/ui/layout-panels/spoke/spoke.svg?v=5a352ffee891ccf0c8b12d13c7e2125b0f4d91e9d67af47be3b889dd589834ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
