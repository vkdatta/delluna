export const name="layers-minus";
export const id="dl_458638ff779c44df9641";
export const url=new URL("../icons/ui/layout-panels/layers-minus/layers-minus.svg?v=e09190347a6115e7bb4c5399122e6047e71e4f5cc6be30f1363112290329feb6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
