export const name="microscope-bold";
export const id="dl_a914e78a538c45b4a0d8";
export const url=new URL("../icons/health-medical/science-lab/microscope/microscope-bold.svg?v=ba903077f9870927e8e4b24bdf9ba9abd53a8a605d02ebdaada7b9dd5c043679",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
