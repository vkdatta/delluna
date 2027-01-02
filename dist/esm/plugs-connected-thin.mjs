export const name="plugs-connected-thin";
export const id="dl_307a418589dd4644be06";
export const url=new URL("../icons/tools-energy/power-electricity/plugs-connected/plugs-connected-thin.svg?v=d1c4591ebe3765a75742652fc2a5d1517c3977d34a5a743948d10dcc72c370c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
