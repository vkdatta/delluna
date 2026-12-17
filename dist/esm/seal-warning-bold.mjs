export const name="seal-warning-bold";
export const id="dl_a38be5bb1ab45fb9c7a3";
export const url=new URL("../icons/security/shields-protection/seal-warning/seal-warning-bold.svg?v=4b118f38abc22df7d5af68e0bb496e7b95cded0bb91ad939375155f41626d48d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
