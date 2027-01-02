export const name="funicular";
export const id="dl_578883bbff310ba2184c";
export const url=new URL("../icons/transport/public-transit/funicular/funicular.svg?v=20b530d92f2ad37a205e535c3e1f91a26a6066a5cd8d4ba013df48e239d7d572",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
