export const name="arrow-up-left";
export const id="dl_861826e371ad482280a9";
export const url=new URL("../icons/arrows/straight/arrow-up-left/arrow-up-left.svg?v=dc0fe452a30d457f4265f3d2bf2acf777faad13fcd011f9476894e38c26a0ebe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
