export const name="fluid-med";
export const id="dl_ec4d9ae19a17afc46ee4";
export const url=new URL("../icons/health-medical/medical-care/fluid-med/fluid-med.svg?v=57b71a71902519269eb92e8ca30e509bdcc62a0ea5176da54ae3f011d20fa210",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
