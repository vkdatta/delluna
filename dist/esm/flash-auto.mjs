export const name="flash-auto";
export const id="dl_cac73c71a22ee1356fe8";
export const url=new URL("../icons/media/image-editing/flash-auto/flash-auto.svg?v=b423d6ca3058ea857b9323e3f4486848876e0687142ce0f043672b302898d828",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
