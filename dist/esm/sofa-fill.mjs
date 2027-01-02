export const name="sofa-fill";
export const id="dl_cc5b2e5b05af03e6f3ea";
export const url=new URL("../icons/smart-home/doors-windows-furniture/sofa/sofa-fill.svg?v=c7caf544e3c347b26a9abc7b4f75b303a7b562cd9bdddcefc11c73a077d0ece8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
