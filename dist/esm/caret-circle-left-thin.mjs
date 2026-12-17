export const name="caret-circle-left-thin";
export const id="dl_36b3a12b44fa46e2b13d";
export const url=new URL("../icons/arrows/chevrons-carets/caret-circle-left/caret-circle-left-thin.svg?v=8ffd609fa99a1598ab3c0f9d716eb6f02d737ec7ca6f6a0d1a5b1fc406020eb7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
