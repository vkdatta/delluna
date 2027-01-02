export const name="detector-battery";
export const id="dl_069968d698dfdd01a9d3";
export const url=new URL("../icons/smart-home/sensors-detectors/detector-battery/detector-battery.svg?v=30a19986ac517a69f9086fa211c75bc0adddb8ce97307be54f17ec4d7271b40c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
