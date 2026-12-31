export const name="voicemail-2";
export const id="dl_f5772e48320a2e319dee";
export const url=new URL("../icons/media/music-audio/voicemail-2/voicemail-2.svg?v=645b2cadb2e78fc4e0cbd87114908f6fc74376519eb52305928ae57f96a9f2eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
