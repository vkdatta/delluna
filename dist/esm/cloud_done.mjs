export const name="cloud_done";
export const id="dl_1d604794a02d35767c49";
export const url=new URL("../icons/files-storage/cloud/cloud_done/cloud_done.svg?v=c35ca62888ce41b50626d1edef256351d30f726d2ed6c9383e127b72fc9aff8f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
