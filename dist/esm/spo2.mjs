export const name="spo2";
export const id="dl_1415f95cd6edf9340c67";
export const url=new URL("../icons/health-medical/medical-care/spo2/spo2.svg?v=177ca09a63fc5d7b3fd10cbb30e7efeab78f416869794fedb60f6145dabbc51a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
