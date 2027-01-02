export const name="mixture-med-fill";
export const id="dl_119e62a5ae82efff6402";
export const url=new URL("../icons/health-medical/medical-care/mixture-med/mixture-med-fill.svg?v=2583f6e63a00456e309b91baafe14f4a666e9b4392e5c3acf72c0b9883d5147b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
