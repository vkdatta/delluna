export const name="lock-key-thin";
export const id="dl_d4181734a35642419a55";
export const url=new URL("../icons/security/locks/lock-key/lock-key-thin.svg?v=a4d05315b1af6437c686d5f1025486bf00682294356bf067ed9f0e8e01390049",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
