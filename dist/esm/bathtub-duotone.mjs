export const name="bathtub-duotone";
export const id="dl_4d6be7d041d74bd195f5";
export const url=new URL("../icons/smart-home/appliances-kitchen/bathtub/bathtub-duotone.svg?v=1632b919732e8f0855876a02a6e34b32cb3a5b3fbc19de7d06b7638be31995c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
