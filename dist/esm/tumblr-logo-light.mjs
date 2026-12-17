export const name="tumblr-logo-light";
export const id="dl_fab151557b6e9c0244be";
export const url=new URL("../icons/brands/logos/tumblr-logo/tumblr-logo-light.svg?v=c37777ce26c035f241ceebe42597eee401c0efc187eb34bb7cdba2040d0ceb6d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
