export const name="projector-screen-duotone";
export const id="dl_51900455b1414f6fb467";
export const url=new URL("../icons/media/video-cinema/projector-screen/projector-screen-duotone.svg?v=30270680353a40aa0cf82467da17b58a8c032c73d9cd5d6dd01c88ba3e8f82c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
