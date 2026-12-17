export const name="globe-stand-bold";
export const id="dl_ac27d72f81dc490ca994";
export const url=new URL("../icons/maps-places/globes-world/globe-stand/globe-stand-bold.svg?v=b4c9032a761ab0b4ef8c18883d5363f209e9dc61b02dbd427befd662cb96a5a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
