export const name="splitscreen-portrait";
export const id="dl_c3df42eca93cc1a4effa";
export const url=new URL("../icons/ui/layout-panels/splitscreen-portrait/splitscreen-portrait.svg?v=52e1f7d9e6d4792b7e0fd6994e599d4f46b64c57655b10ea931c0c61dfdb79bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
