export const name="shoe-cleats";
export const id="dl_defddd45aef3d1e8e790";
export const url=new URL("../icons/leisure/fashion/shoe-cleats/shoe-cleats.svg?v=b774050b2a0b167dc19232f60fb28a39b3650b9c9c31a2e0e8d92b3b42e43bcd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
