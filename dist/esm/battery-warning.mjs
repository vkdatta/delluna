export const name="battery-warning";
export const id="dl_204f38af29bd4a23ba17";
export const url=new URL("../icons/mobile/battery/battery-warning/battery-warning.svg?v=76ee3f98efed9b663b40ebcb1842fba43a1c42e9843f2b7d16fb3e5fb52d75bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
