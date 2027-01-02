export const name="eco-fill";
export const id="dl_ae178a8dcce9efeed2cb";
export const url=new URL("../icons/nature/plants-trees/eco/eco-fill.svg?v=4da7c786e81b0e2f5975d08e4b194f19dfadf1c23b1e067f3048f7373554a7cd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
