export const name="arrow-big-down-dash";
export const id="dl_df9f75c1f8f54a79b8a5";
export const url=new URL("../icons/arrows/block-arrows/arrow-big-down-dash/arrow-big-down-dash.svg?v=06cf815af52c3cf08771dba5299d6632c8082855cd8239d3078a12a5c454f542",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
