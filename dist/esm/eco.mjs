export const name="eco";
export const id="dl_981a8ad7573e6a3d63f4";
export const url=new URL("../icons/nature/plants-trees/eco/eco.svg?v=ac789727dbf9b8c14fe562722040cf83efc74dd32a1d9ee7574b75355e4e8714",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
