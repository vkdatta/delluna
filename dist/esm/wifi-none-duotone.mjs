export const name="wifi-none-duotone";
export const id="dl_1cd671a6750e4c48854c";
export const url=new URL("../icons/mobile/wifi/wifi-none/wifi-none-duotone.svg?v=0e5c3988fba423fbac136b4faab4aa62bee52e1753b0fcbd3003048bdddb5374",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
