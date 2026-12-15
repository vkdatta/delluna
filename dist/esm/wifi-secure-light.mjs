export const name="wifi-secure-light";
export const id="dl_8f5d4355201947bcbc1c";
export const url=new URL("../icons/wifi-icons/wifi-secure/wifi-secure-light.svg?v=e5e2ee8547b8e03619d052d1a0705eb9d33d6a1ee14efcd0c4a7a0e7487d85ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
