export const name="conditions-fill";
export const id="dl_b006aebca9899b8972fd";
export const url=new URL("../icons/health-medical/medical-care/conditions/conditions-fill.svg?v=2f224b84839f262f00fbe28faf72077062f4a4ab5232376d88094f8675490ef3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
