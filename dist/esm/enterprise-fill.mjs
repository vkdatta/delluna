export const name="enterprise-fill";
export const id="dl_b1bd5f48d1e19440b4be";
export const url=new URL("../icons/education-work/business-office/enterprise/enterprise-fill.svg?v=bb94015fcce1df11951923f670d835cbb913de7b0c435dac1416ed1f9afc24aa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
