export const name="face-slightly-smiling-plus";
export const id="dl_4b42de5e623947568461";
export const url=new URL("../icons/people/faces-emotions/face-slightly-smiling-plus/face-slightly-smiling-plus.svg?v=f39a7ba5aad3692532175b700e325b2c7818c74b233baee6e437fb48747a252a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
