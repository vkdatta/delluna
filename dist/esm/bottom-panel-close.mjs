export const name="bottom-panel-close";
export const id="dl_08c03fddf99330446d97";
export const url=new URL("../icons/ui/layout-panels/bottom-panel-close/bottom-panel-close.svg?v=90d3cf82686430c4ffcec6d2446ac6449e9a14f4067b03c09b119493907e60f5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
