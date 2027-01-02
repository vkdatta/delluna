export const name="surround-sound";
export const id="dl_5696c64451da6ee4529d";
export const url=new URL("../icons/media/music-audio/surround-sound/surround-sound.svg?v=566607046dd08ffbf82ce066414a5c7697d9a6551c074a06b37dcb3f72693a49",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
