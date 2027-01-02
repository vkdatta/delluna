export const name="microbiology";
export const id="dl_3ae677245d76dc357d11";
export const url=new URL("../icons/health-medical/medical-care/microbiology/microbiology.svg?v=5568c05ab5de5c7caed9b32458e41ea593934b88d4f26127a1577501d0eeffcb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
