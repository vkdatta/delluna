export const name="landscape-2-edit-fill";
export const id="dl_adc724f3f4ab9108db37";
export const url=new URL("../icons/nature/space-landscape-fire/landscape-2-edit/landscape-2-edit-fill.svg?v=84e7b7793b96e105afd21ba15c055495ad41dea1976ca0d373ab21a9615cddb8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
