export const name="reddit-logo-bold";
export const id="dl_d493087a26514eaca064";
export const url=new URL("../icons/brands/logos/reddit-logo/reddit-logo-bold.svg?v=3d1994f5c74189233825669f113a150c4e1838607681ec5da5a484c56606c435",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
