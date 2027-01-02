export const name="motion-play-fill";
export const id="dl_741b572240a60f5331eb";
export const url=new URL("../icons/media/playback-controls/motion-play/motion-play-fill.svg?v=733d542ebda5abbb36f99c91367dcf2fd65bc21f35f9f1094836f01e4d84d33a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
