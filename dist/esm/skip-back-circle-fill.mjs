export const name="skip-back-circle-fill";
export const id="dl_7b8b8d23799dfa1f0040";
export const url=new URL("../icons/media/playback-controls/skip-back-circle/skip-back-circle-fill.svg?v=13017b2879c5ffe5c23c14a87c98c032b6e93560660710d924dbcb61e5b4fb88",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
