export const name="pencil-ruler-duotone";
export const id="dl_1495596624cf40eca01d";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-ruler/pencil-ruler-duotone.svg?v=43084736afc79ed556ffbff2d85cf5f0f4c34ac58e13902511fa7ea30cda31a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
