export const name="waveform-fill";
export const id="dl_92a34dfe2f249ea0ac7b";
export const url=new URL("../icons/media/music-audio/waveform/waveform-fill.svg?v=fbbca82dbcc988184e314a671ac08517b4099540ab97605ae186998d9c0d3187",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
