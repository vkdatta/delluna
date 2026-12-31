export const name="format-italic";
export const id="dl_dc1a1ed84bf93ebbab06";
export const url=new URL("../icons/text-editing/formatting/format-italic/format-italic.svg?v=77cc2874bb9e84eca28abc9664c661fb8f771689296faf67f471952b448244a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
