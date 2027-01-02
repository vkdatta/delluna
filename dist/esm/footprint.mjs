export const name="footprint";
export const id="dl_37ce1e307adb43898e3f";
export const url=new URL("../icons/health-medical/fitness-wellness/footprint/footprint.svg?v=cb8d25c2d3c4b542ad92e0c3df3afc17642f329f83522dcb8a6e570c036964a9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
