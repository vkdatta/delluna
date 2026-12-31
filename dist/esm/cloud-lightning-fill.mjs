export const name="cloud-lightning-fill";
export const id="dl_2d19854aab0941b2a590";
export const url=new URL("../icons/nature/weather/cloud-lightning/cloud-lightning-fill.svg?v=416ede39fa8b05694d6397b285f196fc626d401b2118d861f598f0162544da0f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
