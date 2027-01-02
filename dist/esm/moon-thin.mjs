export const name="moon-thin";
export const id="dl_e6787f0c2b694753bafb";
export const url=new URL("../icons/nature/weather/moon/moon-thin.svg?v=6ed4c01ef43a6343f814010106085d53883fe484bd406adc09074f2ff8a4fb7c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
