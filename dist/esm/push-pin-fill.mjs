export const name="push-pin-fill";
export const id="dl_7d6efe3936474116b231";
export const url=new URL("../icons/maps-places/locations-pins/push-pin/push-pin-fill.svg?v=b3a7a363401c6e09ccd0fc5a7f6813c3183dab69b07eaca3419acf2fafe942b3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
