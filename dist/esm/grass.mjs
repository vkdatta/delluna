export const name="grass";
export const id="dl_6620c03f79f56657593d";
export const url=new URL("../icons/nature/plants-trees/grass/grass.svg?v=036293887e683552542bc4d6061c2cdcda03b3554cb99524449b7a6d00041c3c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
