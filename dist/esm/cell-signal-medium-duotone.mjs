export const name="cell-signal-medium-duotone";
export const id="dl_a9e27bcde62845a3bc23";
export const url=new URL("../icons/mobile/cellular-signal/cell-signal-medium/cell-signal-medium-duotone.svg?v=7445047a32154f1d4a7e9dc2f04db5f27f02eaffd1052e160d103ec6af57f163",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
