export const name="paragliding";
export const id="dl_034c28d2a2ceeecaa1fa";
export const url=new URL("../icons/transport/air-sea/paragliding/paragliding.svg?v=86db674a75ed96487c8117eaa512d97b48d2de16771dd220afa9910c46e7510d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
