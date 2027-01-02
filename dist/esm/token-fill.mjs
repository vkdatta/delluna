export const name="token-fill";
export const id="dl_e1b21e837ea943897db8";
export const url=new URL("../icons/security/keys-passwords/token/token-fill.svg?v=58637a0bdc124db0bac11d99af6fcefce52e845fcabde478ca18885c80380f28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
