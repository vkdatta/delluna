export const name="music-notes-minus-thin";
export const id="dl_0fcb7e068ac94942a177";
export const url=new URL("../icons/media/music-audio/music-notes-minus/music-notes-minus-thin.svg?v=02128473dd663e09bb42cd856428ab7bdd7121e1f09bb136a9824a98027a3cb2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
