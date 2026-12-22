export const name="link-simple-horizontal-break-light";
export const id="dl_a22a7bedc1bc4a6ba184";
export const url=new URL("../icons/communication/sharing-links/link-simple-horizontal-break/link-simple-horizontal-break-light.svg?v=4b7b8d62f2482acdfaf6e5976b3d063fbe067ac311ee20b40cec9a1d6f4424ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
