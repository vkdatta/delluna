export const name="cassette-tape-bold";
export const id="dl_52d0652457bd466b85ac";
export const url=new URL("../icons/media/music-audio/cassette-tape/cassette-tape-bold.svg?v=bc651331bd1cc6902089b897afa78ba44fb68dfcde227050b5c95c6dbca8615c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
