export const name="arrow-circle-up-duotone";
export const id="dl_f79be3b5a8be4b27b8d0";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-up/arrow-circle-up-duotone.svg?v=cd9b3cef3c8f3ef83bf74f74326cd3922c46ef180dc3d400f0bc0cbd11ab0734",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
