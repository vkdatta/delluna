export const name="dropbox-logo-fill";
export const id="dl_9e1383ea6e1c4ee5afe3";
export const url=new URL("../icons/brands/logos/dropbox-logo/dropbox-logo-fill.svg?v=9bfb4f8ae2633887e685986aa76bc91e2f1812fa6e70e6b91de5dfa9c6c7a76c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
