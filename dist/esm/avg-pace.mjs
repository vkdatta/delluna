export const name="avg-pace";
export const id="dl_4de3f5aac0a760f585a7";
export const url=new URL("../icons/health-medical/fitness-wellness/avg-pace/avg-pace.svg?v=19ae2b01a2c75c4bc785187e54461ba2de84a8cd21c596573021a63a43c1ed55",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
