export const name="minimize-fill";
export const id="dl_6e5878c4fa4bd8f58e83";
export const url=new URL("../icons/arrows/expand-collapse/minimize/minimize-fill.svg?v=3e4f2af7f31fad88cdb3e7919aedcea9349d1c63d282979c6afea0a74cab1b96",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
