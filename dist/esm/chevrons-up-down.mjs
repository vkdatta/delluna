export const name="chevrons-up-down";
export const id="dl_6bb6cc67ca7343028dc6";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-up-down/chevrons-up-down.svg?v=ffc0a08358be3af18457ec8b21b8e597caa0d48b642a5f6e8be143da78c432f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
