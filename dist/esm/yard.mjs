export const name="yard";
export const id="dl_87cf80e33d05d2d1635d";
export const url=new URL("../icons/nature/plants-trees/yard/yard.svg?v=eb292a72e3fba83e9f9728a0d71cbe0ce371d8f5f2ee749850630bef02d12094",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
