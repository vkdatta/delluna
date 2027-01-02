export const name="mist-fill";
export const id="dl_11fafb64a6a60da79998";
export const url=new URL("../icons/nature/weather/mist/mist-fill.svg?v=3a061a4fb7594e904c0bfebb3ba81fb2e3ccb8f4b93efcd3e29ac320a0db5142",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
