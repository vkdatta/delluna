export const name="coda-logo-fill";
export const id="dl_2aea9dc573a14bfeae3f";
export const url=new URL("../icons/brands/logos/coda-logo/coda-logo-fill.svg?v=ae76bbfff69a1dc34c147bf10fd8cfe831266ebd4f44a253db32746b5b9f04a9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
