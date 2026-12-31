export const name="arrow-u-right-up-light";
export const id="dl_791b587d6e7642a481a1";
export const url=new URL("../icons/arrows/straight/arrow-u-right-up/arrow-u-right-up-light.svg?v=075cb94b5e08ce9013a67f89ab3de1a5c937de60f6e6c4496b2d78343a14b5cd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
