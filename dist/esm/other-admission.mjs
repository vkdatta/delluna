export const name="other-admission";
export const id="dl_32a1689ae193020d8988";
export const url=new URL("../icons/health-medical/medical-care/other-admission/other-admission.svg?v=626fc13d6761a1c89f9918cd653ba1a63e928a005d0dc0c41f18957ea946f999",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
