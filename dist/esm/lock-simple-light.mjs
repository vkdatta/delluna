export const name="lock-simple-light";
export const id="dl_a700acc0272f4c45a992";
export const url=new URL("../icons/security/locks/lock-simple/lock-simple-light.svg?v=e0b5f96982db55ef735b5bb96a6d48d46bfdc34ac782b0bd08ab44e29af47e8a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
