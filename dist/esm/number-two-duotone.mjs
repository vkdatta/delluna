export const name="number-two-duotone";
export const id="dl_6e564802dff24fceb1c4";
export const url=new URL("../icons/math/numbers/number-two/number-two-duotone.svg?v=c41f28adcc774339ae4482e82376c7a35f09565049ed2995dd366309cab6a6a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
