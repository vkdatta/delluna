export const name="deceased-fill";
export const id="dl_0442b0faea4385c68602";
export const url=new URL("../icons/health-medical/medical-care/deceased/deceased-fill.svg?v=9d7f7171651e106a5f16467108a9cdbaf4036c177ec38b474b2cf5863db678d2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
