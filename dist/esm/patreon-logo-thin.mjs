export const name="patreon-logo-thin";
export const id="dl_7b2c4219558543e2a358";
export const url=new URL("../icons/brands/logos/patreon-logo/patreon-logo-thin.svg?v=719b9e452ccb57e242800f89f49b6f67e0446669a46d39cf3a14b8f2f92fd8df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
