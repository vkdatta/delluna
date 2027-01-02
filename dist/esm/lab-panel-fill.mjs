export const name="lab-panel-fill";
export const id="dl_14b0c8a5b0d3d5986c98";
export const url=new URL("../icons/health-medical/science-lab/lab-panel/lab-panel-fill.svg?v=eb08fade74954696b583dc02600f0e7e6f4e32c9886e3e87b9f9be401d1b6e80",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
