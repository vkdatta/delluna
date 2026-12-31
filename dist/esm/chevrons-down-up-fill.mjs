export const name="chevrons-down-up-fill";
export const id="dl_3974d0bfcb0d4332a884";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-down-up/chevrons-down-up-fill.svg?v=7a32f7db9d2e8d66919877836e09d38819b8de8e76df2ca3e67c56663475bcf1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
