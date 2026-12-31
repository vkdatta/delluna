export const name="coda-logo-thin";
export const id="dl_fa6b789ce2b244d2a0ed";
export const url=new URL("../icons/brands/logos/coda-logo/coda-logo-thin.svg?v=0c672d97fde55703f5a4c1af4664fa9079c3c7ef98b66f075b2eb5cd6e1a8784",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
