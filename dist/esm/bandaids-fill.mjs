export const name="bandaids-fill";
export const id="dl_17c6674b8a3e43c1a5bd";
export const url=new URL("../icons/health-medical/medical-care/bandaids/bandaids-fill.svg?v=f9f75cfebe8c32c241f0e23851cd4f777e10b01f2fc626fb0a8e5aa7622c1584",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
