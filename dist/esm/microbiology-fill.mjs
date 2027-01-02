export const name="microbiology-fill";
export const id="dl_8065fb02a786966de264";
export const url=new URL("../icons/health-medical/medical-care/microbiology/microbiology-fill.svg?v=acd45e137571aec0b389fbc5608451181b63cda11a49e06b000db19e9dda9409",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
