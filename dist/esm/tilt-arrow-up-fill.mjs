export const name="tilt-arrow-up-fill";
export const id="dl_679d842483c025be64a0";
export const url=new URL("../icons/arrows/straight/tilt-arrow-up/tilt-arrow-up-fill.svg?v=04f021df57a49b0ff3f086be73343b8c66d795ba9df714b2ac72ef231d908e5e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
