export const name="health-and-beauty";
export const id="dl_32eb45e20a3d2e573b67";
export const url=new URL("../icons/health-medical/medical-care/health-and-beauty/health-and-beauty.svg?v=5c6443e76129db3f6d17a95483dc52a70081b831b856c73a2a25d74a5767e3b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
