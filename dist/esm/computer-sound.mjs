export const name="computer-sound";
export const id="dl_ad2873ec26c8c14400bf";
export const url=new URL("../icons/devices/computers/computer-sound/computer-sound.svg?v=180568932c7b3f62f2adef89afbfdf09d6fd5d7852ca879623b0a7672bd07ad4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
