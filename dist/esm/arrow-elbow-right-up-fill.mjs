export const name="arrow-elbow-right-up-fill";
export const id="dl_2c02f21b9ca342e4a85c";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-right-up/arrow-elbow-right-up-fill.svg?v=ceff278bc210bec37aec521e6e378534c9e7d5316901831a49edd26cfd639473",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
