export const name="glucose";
export const id="dl_57df6d6d2759a41cb705";
export const url=new URL("../icons/health-medical/medical-care/glucose/glucose.svg?v=2f1d5f2d256909caf0349094d8e1569fa3c3408c913802d58ec8b1bc3ea68f16",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
