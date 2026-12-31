export const name="dna";
export const id="dl_91551f1bb0024bbbb51a";
export const url=new URL("../icons/health-medical/science-lab/dna/dna.svg?v=9101af3d760f4ca2f32d5a24e6c6593367cde12e4c2b0ee3cdcaf22875dfd648",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
