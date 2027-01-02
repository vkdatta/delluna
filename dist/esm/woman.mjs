export const name="woman";
export const id="dl_82fdb0fb3aa65c807985";
export const url=new URL("../icons/people/body-demographics/woman/woman.svg?v=d2a21b480d8bc4feb20a6ba86b9dd34ee4f753ad8420cdf5a44aeab6a84edd1f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
