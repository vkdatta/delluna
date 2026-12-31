export const name="arrow-big-right-light";
export const id="dl_ab5fdda391a844af8302";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-right/arrow-big-right-light.svg?v=1c83ef7acb663eee63b65cf8f8920ea21daa0f29d2c51810f25652550e8ba97b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
