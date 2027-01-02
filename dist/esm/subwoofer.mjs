export const name="subwoofer";
export const id="dl_a45e6ebcf80c0a4f438d";
export const url=new URL("../icons/media/audio-devices-volume/subwoofer/subwoofer.svg?v=97108241639253bc5196f696d153cf4030994127017d87db6adb981cd00ad265",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
