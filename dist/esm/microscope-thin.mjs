export const name="microscope-thin";
export const id="dl_4d81285c84b44d3e95a4";
export const url=new URL("../icons/health-medical/science-lab/microscope/microscope-thin.svg?v=03d515cf900d1854fad79c7005e627559dd15e95c479bb679683a13b5f59623d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
