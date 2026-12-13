export const name="apple-logo-thin";
export const id="dl_cf5cf50ad4dd4a2997d1";
export const url=new URL("../icons/brands/logos/apple-logo/apple-logo-thin.svg?v=a956a4b19eadd3b1e186071113c3364792fd23b2f9ad98b45f2a889708235862",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
