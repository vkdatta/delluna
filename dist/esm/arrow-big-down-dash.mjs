export const name="arrow-big-down-dash";
export const id="dl_df9f75c1f8f54a79b8a5";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-down-dash/arrow-big-down-dash.svg?v=57f1f48262be10d97aaf10bf3b167ae5f8c1a93d9da6f61ecde6e33e8296e987",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
