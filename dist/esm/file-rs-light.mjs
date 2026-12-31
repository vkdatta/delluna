export const name="file-rs-light";
export const id="dl_66cac8fb708544deb75f";
export const url=new URL("../icons/files-storage/files/file-rs/file-rs-light.svg?v=362a962d8ac81e7e7603ddadc67de7285d6f85053cdc3c93b28a463824783bd7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
