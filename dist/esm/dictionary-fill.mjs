export const name="dictionary-fill";
export const id="dl_cd92c4cb587dae2b065d";
export const url=new URL("../icons/text-editing/headings-fonts/dictionary/dictionary-fill.svg?v=8545a113474fd9dd5d722362223b029fb5973c779cad304e5419d692b57a2788",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
