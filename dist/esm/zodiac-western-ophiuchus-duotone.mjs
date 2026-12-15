export const name="zodiac-western-ophiuchus-duotone";
export const id="dl_d2bba1f11fb441f9a6ee";
export const url=new URL("../icons/icons/zodiac-western-ophiuchus/zodiac-western-ophiuchus-duotone.svg?v=81f8c84e969d91addb7a74a7fa8b593e16ecf30473e88f15994ce874afec1a22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
