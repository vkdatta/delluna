export const name="keyboard-keys-fill";
export const id="dl_5da02bf6df07fa35c75f";
export const url=new URL("../icons/devices/computers/keyboard-keys/keyboard-keys-fill.svg?v=8e391209d6f138e05a5fe609fca3c201b115f848ab00d0da39b8e516e190f4bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
