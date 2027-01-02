export const name="chips";
export const id="dl_e3bc10cecd38afeb6d25";
export const url=new URL("../icons/ui/layout-panels/chips/chips.svg?v=6ff80270572bafe00199465923e56809cad6a3dcda0e47277c014e51b4397ae5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
