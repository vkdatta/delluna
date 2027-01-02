export const name="earbud-case";
export const id="dl_8084c74fb4b1c4f95192";
export const url=new URL("../icons/media/audio-devices-volume/earbud-case/earbud-case.svg?v=96721f59a298ea8ed7af568f4623c0c7422f812717927bb64a6b7d2f7edb99de",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
