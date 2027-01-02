export const name="cannabis-fill";
export const id="dl_db51779587dd905715e6";
export const url=new URL("../icons/health-medical/medical-care/cannabis/cannabis-fill.svg?v=64924e63e5e6bf96aa93b2711016b5e9e681bfba3ef15f752e3e0cbef01b18ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
