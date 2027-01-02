export const name="lock-key-open-thin";
export const id="dl_3bdf9ca316a14526bade";
export const url=new URL("../icons/security/locks/lock-key-open/lock-key-open-thin.svg?v=91eefa6e9fe4f9ead52c6b83db65d7b20868a14b24832824f3561ab99976cc40",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
