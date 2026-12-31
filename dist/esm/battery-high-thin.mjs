export const name="battery-high-thin";
export const id="dl_89f8b2faed034d63a958";
export const url=new URL("../icons/mobile/battery/battery-high/battery-high-thin.svg?v=ccad3a8d8d1c4d89c569b42c150a0d260cd6c0aad48d431533babceaf2ef1717",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
