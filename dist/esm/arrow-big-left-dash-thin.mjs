export const name="arrow-big-left-dash-thin";
export const id="dl_ff3f400309074f548092";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-left-dash/arrow-big-left-dash-thin.svg?v=a7cd1272055382416f5c1248f028472f272ede6a7584a849aedd892869c8601c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
