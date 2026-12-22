export const name="apple-podcasts-logo-light";
export const id="dl_ce34c98bb1424ab98d9d";
export const url=new URL("../icons/brands/logos/apple-podcasts-logo/apple-podcasts-logo-light.svg?v=b4895ba37f04a435c9f42f134938f43d2dc0c10a28fea546397f509df6b050ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
