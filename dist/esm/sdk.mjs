export const name="sdk";
export const id="dl_002ac089c8d91878875a";
export const url=new URL("../icons/development/code/sdk/sdk.svg?v=bf09aae1bf658d62af6ffe182dcf2a93cd38353a0fc0bdcefbdfd4bc133505fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
