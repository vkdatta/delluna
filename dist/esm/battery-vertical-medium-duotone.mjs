export const name="battery-vertical-medium-duotone";
export const id="dl_6a71f977403e4a658451";
export const url=new URL("../icons/mobile/battery/battery-vertical-medium/battery-vertical-medium-duotone.svg?v=f57dbd83a4f4f037499e1056d5944e3ee74fca36ae2e82a9f0c063e2d60376bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
