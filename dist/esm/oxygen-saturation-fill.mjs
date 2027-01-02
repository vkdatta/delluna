export const name="oxygen-saturation-fill";
export const id="dl_82838f75a50d6b90679c";
export const url=new URL("../icons/health-medical/medical-care/oxygen-saturation/oxygen-saturation-fill.svg?v=e253ab842cf3abfecbc19806ee006b0800ba972a76ee68442bf1a5471bd0b54b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
