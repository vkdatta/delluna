export const name="detector-co-fill";
export const id="dl_de4ac56889fb096ea90f";
export const url=new URL("../icons/smart-home/sensors-detectors/detector-co/detector-co-fill.svg?v=e839d9fd728ceea45f2799b698353c88749c3ece52070eef83cdec68508d44a1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
