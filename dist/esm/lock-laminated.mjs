export const name="lock-laminated";
export const id="dl_ab5871be08af4091b013";
export const url=new URL("../icons/security/locks/lock-laminated/lock-laminated.svg?v=b4f5c0062966fefc02c4a7294e23fa4ec4a06886278bd70d9dacb9459bc6c0b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
