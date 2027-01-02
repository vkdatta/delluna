export const name="wb-auto";
export const id="dl_ab84115eb9e1b8342777";
export const url=new URL("../icons/media/image-editing/wb-auto/wb-auto.svg?v=89e0fc826a89574dcc36dddf9fcdf73f3520e069eba145624ae959d2b30b7603",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
