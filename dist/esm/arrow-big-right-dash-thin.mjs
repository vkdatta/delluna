export const name="arrow-big-right-dash-thin";
export const id="dl_6b384c63652b44c391ca";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-right-dash/arrow-big-right-dash-thin.svg?v=e848506022ebb2c8099b870bfc7e7203e3590d3b7c7f2a4212d79168670c59ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
