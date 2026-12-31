export const name="spo2-fill";
export const id="dl_4d85d2a1eb031161f95e";
export const url=new URL("../icons/health-medical/medical-care/spo2/spo2-fill.svg?v=dfc1b34f931c3f2e93cf1f28b78c4eb1fef8ee123b879189ce710f62dc0f7a11",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
