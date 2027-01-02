export const name="token";
export const id="dl_f0f6beacf48685a7dcf5";
export const url=new URL("../icons/security/keys-passwords/token/token.svg?v=c09416a6a3933b88d72d9fa00a39906930fe20e6ca69af5fa897c93b7c236aad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
