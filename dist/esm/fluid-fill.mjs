export const name="fluid-fill";
export const id="dl_63b3a9166dd19a90f7d3";
export const url=new URL("../icons/health-medical/medical-care/fluid/fluid-fill.svg?v=39ed12e833145471d3e7344890595eeebbb904aa0a43d71e4bffbd567c429fe3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
