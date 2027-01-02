export const name="hand-light";
export const id="dl_9bed9def420148f5a555";
export const url=new URL("../icons/people/hands-gestures/hand/hand-light.svg?v=9e36d4b45de70cb7da31e2b063f1bc60d4af15717e6ab79ad88434043ffa3e42",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
