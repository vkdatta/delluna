export const name="arrow-big-left-fill";
export const id="dl_6dce490416634091acb8";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-left/arrow-big-left-fill.svg?v=03cb6c0a7cfe82b0cc2ec79cea23a0dc2d47d4fd5eb9019e653d3cb2fdab5d09",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
