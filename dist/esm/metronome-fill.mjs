export const name="metronome-fill";
export const id="dl_4eae104980294e10a7a6";
export const url=new URL("../icons/media/music-audio/metronome/metronome-fill.svg?v=8f707693578da3044e49c7cad11b766fc1d5ebe6c72a7c7acb250169df5fc5ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
