export const name="detector-alarm";
export const id="dl_a45091d1c4c52a716670";
export const url=new URL("../icons/smart-home/sensors-detectors/detector-alarm/detector-alarm.svg?v=1ae359ea247429202229bf2f5723500ca11cfee86d348ef80fad6c542954a0ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
