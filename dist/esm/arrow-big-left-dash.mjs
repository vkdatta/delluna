export const name="arrow-big-left-dash";
export const id="dl_c1a016b2b00340a8a78b";
export const url=new URL("../icons/arrows/block-arrows/arrow-big-left-dash/arrow-big-left-dash.svg?v=768abc2b49f8769fb7c6d558b5fd1a20527922174f4cc3d8bb419e98696e3c5c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
