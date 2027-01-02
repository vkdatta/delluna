export const name="electric-meter";
export const id="dl_ff3342f2c281292e1a2d";
export const url=new URL("../icons/tools-energy/power-electricity/electric-meter/electric-meter.svg?v=f7443a18ceb8490ec014094255e4349d7f2f9cfc3bb9ff5165647a2a8cd4e328",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
