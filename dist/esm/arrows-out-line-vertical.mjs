export const name="arrows-out-line-vertical";
export const id="dl_fc5edc2c16354f499098";
export const url=new URL("../icons/arrows/swap-sync/arrows-out-line-vertical/arrows-out-line-vertical.svg?v=143d29fe174808c3e2bb78b2a7ca944e5ed9ace230e97e8223c1bbcea8e32199",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
