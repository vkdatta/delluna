export const name="water-medium";
export const id="dl_f0c3642241d00d1daa45";
export const url=new URL("../icons/nature/weather/water-medium/water-medium.svg?v=0b5185f2e1b04cc6a7bb731efab4a23e2414262c22a171fe923952eeb81fbc4d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
