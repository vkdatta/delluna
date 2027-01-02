export const name="keyboard-alt";
export const id="dl_f19ee567589c971854d8";
export const url=new URL("../icons/devices/computers/keyboard-alt/keyboard-alt.svg?v=755648176a3da7423cd8a677765e2bc4766ddf2863a7231341d2be9f2906792a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
