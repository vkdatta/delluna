export const name="google-cardboard-logo-light";
export const id="dl_8ccec47bf97f4da398f8";
export const url=new URL("../icons/brands/logos/google-cardboard-logo/google-cardboard-logo-light.svg?v=2be709c5b2a61c074bb448d099c29c6a3217e903e00f704b373b397f100ac973",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
