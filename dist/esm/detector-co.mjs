export const name="detector-co";
export const id="dl_7e6aec438660dff93025";
export const url=new URL("../icons/smart-home/sensors-detectors/detector-co/detector-co.svg?v=375e7a79175d6f53d811c8f3b299685c8b10b1d47de5b5aa20da290c206b25b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
