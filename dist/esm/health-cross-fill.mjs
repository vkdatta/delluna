export const name="health-cross-fill";
export const id="dl_829716c6d14e25679260";
export const url=new URL("../icons/health-medical/medical-care/health-cross/health-cross-fill.svg?v=ee6af38f8727b64c686250f7f05d3236623c88ab6a586cf4bb9d0f788aa37d97",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
