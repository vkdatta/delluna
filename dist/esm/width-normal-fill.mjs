export const name="width-normal-fill";
export const id="dl_b714c6cd5610ee71602b";
export const url=new URL("../icons/ui/layout-panels/width-normal/width-normal-fill.svg?v=9d8eb94de37a66d33de915f4e70a5797a9e25077cb379dded3c08eceff6babef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
