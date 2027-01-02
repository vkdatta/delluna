export const name="fax";
export const id="dl_a5a5f2d1b28fb3a488dd";
export const url=new URL("../icons/communication/calls-contacts/fax/fax.svg?v=af1a3a828484e3b102fb1c309c9baad82f88184e25ae4bb5a775b4bb0a003bdc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
