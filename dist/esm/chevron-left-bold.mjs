export const name="chevron-left-bold";
export const id="dl_9c856eff77894b7aa364";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-left/chevron-left-bold.svg?v=d636bf2d34169b59b68b9e91d65adf8f97a61256a79544d7cb97c887686345e1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
