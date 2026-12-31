export const name="lego-smiley-bold";
export const id="dl_73a4564c4c714024a1e9";
export const url=new URL("../icons/leisure/games-toys/lego-smiley/lego-smiley-bold.svg?v=3ebf66dbebf26e8e7519a7e69620f388240744140acf4a2b0c41420eceade3ea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
