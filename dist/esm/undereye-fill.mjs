export const name="undereye-fill";
export const id="dl_987c4db1aa3b81af9247";
export const url=new URL("../icons/health-medical/anatomy-specialties/undereye/undereye-fill.svg?v=df1b72becfc9911d6950fbf063e01263c03c6c0569f4cbc54b30bde7952b0f44",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
