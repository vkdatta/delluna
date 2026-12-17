export const name="trademark-registered-bold";
export const id="dl_5b7d359e4dc914de5146";
export const url=new URL("../icons/symbols/flags-signs/trademark-registered/trademark-registered-bold.svg?v=87089d6cc6f265bf9a56afa9dbf3cedbab0247e92e5cf6990f232b48b074a42c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
