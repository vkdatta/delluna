export const name="close_fullscreen";
export const id="dl_edfb6dac27213cb87a54";
export const url=new URL("../icons/arrows/expand-collapse/close_fullscreen/close_fullscreen.svg?v=15fa23b7a46d0c8ceb37fa96d64ab62171d76b51057bb41969fb38eee854d6ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
