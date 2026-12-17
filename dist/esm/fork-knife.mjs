export const name="fork-knife";
export const id="dl_529bcc0d07104fbfbb86";
export const url=new URL("../icons/development/version-control/fork-knife/fork-knife.svg?v=24388d27ec51856a899b2ba8a1f68b1c31b385ed1f27eb275d5685ebf951b80f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
