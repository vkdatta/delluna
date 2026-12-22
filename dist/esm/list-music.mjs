export const name="list-music";
export const id="dl_aec2c3ac5fd64c5bbb3b";
export const url=new URL("../icons/text-editing/lists/list-music/list-music.svg?v=524f8f78cc5de82c763090eb095ce154339f6ef5d3a53654b64bcb7727c2cb3b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
