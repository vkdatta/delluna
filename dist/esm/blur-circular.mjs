export const name="blur-circular";
export const id="dl_284d34e1cd15bc1fa5e0";
export const url=new URL("../icons/media/image-editing/blur-circular/blur-circular.svg?v=ede276dfbcd4644cb7928e216ada673891fa0ffce4ebaee33ddc2cc24e81e144",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
