export const name="format-image-front-fill";
export const id="dl_4830d602ee75e6fe6587";
export const url=new URL("../icons/text-editing/formatting/format-image-front/format-image-front-fill.svg?v=d21b41cdc5e8ee28667b80c39600d6958b86e3c507efd4c4e5bb46c5e752989c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
