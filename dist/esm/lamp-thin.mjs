export const name="lamp-thin";
export const id="dl_5374a0d9fb974d91a8c1";
export const url=new URL("../icons/smart-home/lighting/lamp/lamp-thin.svg?v=51716e7a3e8985fdfa0464a75fab0a26157007b4683483c0f31f7aafc9e3b6b6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
