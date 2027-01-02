export const name="toolbar";
export const id="dl_e680a191994d6449b74d";
export const url=new URL("../icons/ui/layout-panels/toolbar/toolbar.svg?v=685df19687aca3c9051b6a0cb53165d5f8f72c0fe8e318dfaa3285e47c584712",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
