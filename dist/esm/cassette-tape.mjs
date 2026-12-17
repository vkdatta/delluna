export const name="cassette-tape";
export const id="dl_48ccd81975a34b04afea";
export const url=new URL("../icons/media/music-audio/cassette-tape/cassette-tape.svg?v=3991a6db467ac30cea30da79efb6da3ec84bd81c4ea9409eb447160154e70d8e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
