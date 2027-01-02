export const name="parking-valet";
export const id="dl_1af3909a95e47eb258b7";
export const url=new URL("../icons/transport/cars-road/parking-valet/parking-valet.svg?v=aba828fbd01f739b7f07fa1baa4a868fb2cf761eb1b82922c5e40c7bc2340d6b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
