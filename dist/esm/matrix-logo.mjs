export const name="matrix-logo";
export const id="dl_10ef967d313a4eea9219";
export const url=new URL("../icons/brands/logos/matrix-logo/matrix-logo.svg?v=7e931af7a5a27e72cce70a11b1de36bcc5a8a159f0eebaf4e9dfb1e92f39a0dc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
