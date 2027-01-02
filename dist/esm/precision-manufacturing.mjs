export const name="precision-manufacturing";
export const id="dl_442cd150cde932013c13";
export const url=new URL("../icons/tools-energy/hand-tools/precision-manufacturing/precision-manufacturing.svg?v=ad6b10ffa1e69b00cf44c2caca4c513f02b38eead8dde9c652109d974dd3b899",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
