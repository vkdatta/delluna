export const name="fluid-balance";
export const id="dl_b66e6de5538ae4af8f89";
export const url=new URL("../icons/health-medical/medical-care/fluid-balance/fluid-balance.svg?v=d41f16f217fe9b71a24c25d42aba946502897ec83643730dfe16969a309e367b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
