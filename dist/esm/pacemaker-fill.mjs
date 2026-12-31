export const name="pacemaker-fill";
export const id="dl_0a1ff20feaa3128be618";
export const url=new URL("../icons/health-medical/medical-care/pacemaker/pacemaker-fill.svg?v=85872adf18eede733b4362e2001230b220ce9f29e679fc68a2cebee29d319764",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
