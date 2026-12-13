export const name="dropbox-logo";
export const id="dl_d0470d71fb6e4409ad4d";
export const url=new URL("../icons/brands/logos/dropbox-logo/dropbox-logo.svg?v=d3f3dfee969376f9d791809059a2cd8136bb6af2c8158273a35d30e16b8556fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
