export const name="earbud_case";
export const id="dl_8084c74fb4b1c4f95192";
export const url=new URL("../icons/media/audio-devices-volume/earbud_case/earbud_case.svg?v=0d56c9eaac723fec817ca04b29809a49c1b7ab1e082c4a238dae87004df127f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
