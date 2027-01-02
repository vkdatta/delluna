export const name="devices-fold-2";
export const id="dl_0886ef5dfaa462afad00";
export const url=new URL("../icons/devices/computers/devices-fold-2/devices-fold-2.svg?v=858c2b633990cbf3c75f7cb11a2d4397c0bd7776b9205943505b5dd09a534408",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
