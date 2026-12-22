export const name="3g-mobiledata";
export const id="dl_4723cadff2be020c0e24";
export const url=new URL("../icons/mobile/cellular-signal/3g-mobiledata/3g-mobiledata.svg?v=ace2944d493e48383d31489908434ea90bcae102fa1b3615d65a2b72a0c77ccb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
