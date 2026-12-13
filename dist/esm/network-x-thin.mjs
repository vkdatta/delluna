export const name="network-x-thin";
export const id="dl_c5350a06037747b29bfb";
export const url=new URL("../icons/mobile/cellular-signal/network-x/network-x-thin.svg?v=36367156a2ffc9305154ac659b6216eace22036ed2fe8d77a3768855ba86808c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
