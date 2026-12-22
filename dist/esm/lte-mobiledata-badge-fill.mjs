export const name="lte-mobiledata-badge-fill";
export const id="dl_8b01bc2d81fb46e70895";
export const url=new URL("../icons/mobile/cellular-signal/lte-mobiledata-badge/lte-mobiledata-badge-fill.svg?v=f95f7a76ac45c7c190f467ccb459390699616bff126eaf2cc1ff5f106ba3ff56",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
