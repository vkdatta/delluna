export const name="layers-plus";
export const id="dl_0d0c8ce8f1114c1cba47";
export const url=new URL("../icons/ui/layout-panels/layers-plus/layers-plus.svg?v=eb6f139cc444b4be54094c291db91fce08c4f4489996c0db727a7dbd7803c9d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
