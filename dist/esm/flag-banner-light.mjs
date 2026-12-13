export const name="flag-banner-light";
export const id="dl_0bb9560d14e642c39dc4";
export const url=new URL("../icons/symbols/flags-signs/flag-banner/flag-banner-light.svg?v=fe6949306a731f20c8d3c606bd1b674bb58ec0dbe464ce97a06fd7f28fb4a39c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
