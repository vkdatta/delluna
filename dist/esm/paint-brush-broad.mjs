export const name="paint-brush-broad";
export const id="dl_9a22037aa7d84afb8ebe";
export const url=new URL("../icons/drawing-design/drawing-tools/paint-brush-broad/paint-brush-broad.svg?v=f91cd53b559766993b6b10111077ac90024c9a36fbc8ce4d9c4b2458b4265dba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
