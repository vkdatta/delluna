export const name="open-ai-logo-thin";
export const id="dl_977aa4459950468e9e6a";
export const url=new URL("../icons/brands/logos/open-ai-logo/open-ai-logo-thin.svg?v=d2adecfc6fbcc9c55f4fec91483f364e6cf2ea9dbe426f54010c79afd9e2ea6f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
