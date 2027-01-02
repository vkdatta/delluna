export const name="cleaning-fill";
export const id="dl_a54902fa5ddc713edf5e";
export const url=new URL("../icons/smart-home/appliances-kitchen/cleaning/cleaning-fill.svg?v=17966c2355537ddc150f2a7b45f2b1428968ff3637cb05896e3ea0844a7f52e4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
