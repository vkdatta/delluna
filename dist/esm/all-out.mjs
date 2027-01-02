export const name="all-out";
export const id="dl_92018223c036bceb160e";
export const url=new URL("../icons/ui/selection-controls/all-out/all-out.svg?v=b0ae2918436149a349a1b09e85f3b11ad562f1f56909601fe229c3952353de74",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
