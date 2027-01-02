export const name="nest-cam-floodlight";
export const id="dl_93af131046082ec76bb4";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-floodlight/nest-cam-floodlight.svg?v=1f7a1acf15d39b2cae3542a92857fda0637359400d69a39150a97940d592a561",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
