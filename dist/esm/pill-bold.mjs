export const name="pill-bold";
export const id="dl_c11216e3843640e4b1f3";
export const url=new URL("../icons/health-medical/medical-care/pill/pill-bold.svg?v=6b9bfea5b922d53f1741a194bea05397a4afd0f14ca47b7b945179270a04cd7e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
