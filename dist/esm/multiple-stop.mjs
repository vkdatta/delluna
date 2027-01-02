export const name="multiple-stop";
export const id="dl_f79f27a6069dcdbbd6be";
export const url=new URL("../icons/media/playback-controls/multiple-stop/multiple-stop.svg?v=59185fe81f22025201c855b059d0fa6d7d3efbdd247c683aaed8900008ad2e99",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
