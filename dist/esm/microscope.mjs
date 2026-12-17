export const name="microscope";
export const id="dl_da3630069d3643cf9b07";
export const url=new URL("../icons/health-medical/science-lab/microscope/microscope.svg?v=d77b09d549d72015e78b5bce42f2767a2af517ca22d8321a5bd2f91eff761e80",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
