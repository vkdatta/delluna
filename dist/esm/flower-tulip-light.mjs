export const name="flower-tulip-light";
export const id="dl_6b6838fc1cdd4c8da851";
export const url=new URL("../icons/nature/plants-trees/flower-tulip/flower-tulip-light.svg?v=ca73710c513059dacf4aecdb83b2179cbdaccb474f597976ee0696a7187ccb2b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
