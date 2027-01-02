export const name="nest-clock-farsight-analog";
export const id="dl_eb8d772cfdd9ff0f97cb";
export const url=new URL("../icons/smart-home/nest-devices/nest-clock-farsight-analog/nest-clock-farsight-analog.svg?v=35673251665bafb3d382fbc81a66c0b941c8f2ae0abd74694292b07a3a4d1478",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
