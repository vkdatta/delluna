export const name="diagnosis-fill";
export const id="dl_4557b806970b5da2aea7";
export const url=new URL("../icons/health-medical/medical-care/diagnosis/diagnosis-fill.svg?v=bb997f1dd1380da51f0a61358c67dc3ca93907e49b23636dcc92d9e5ce4d1ca0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
