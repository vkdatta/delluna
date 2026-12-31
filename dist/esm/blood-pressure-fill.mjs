export const name="blood-pressure-fill";
export const id="dl_fce65f9e631d67ffad52";
export const url=new URL("../icons/health-medical/medical-care/blood-pressure/blood-pressure-fill.svg?v=4641394559d3410403572802b701ef465e5acb6481f5825c14a3c336c06469d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
