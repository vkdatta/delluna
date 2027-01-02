export const name="chevrons-left-right-fill";
export const id="dl_b19a08b3017f42949c36";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left-right/chevrons-left-right-fill.svg?v=9c9eaef71dd6efa7dc8fe398561d331dbed5b1547982af44e457a15b7a479032",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
