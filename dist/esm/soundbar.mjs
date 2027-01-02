export const name="soundbar";
export const id="dl_6bf0d6495cb214632db1";
export const url=new URL("../icons/media/audio-devices-volume/soundbar/soundbar.svg?v=be583a88f1318fffa4756ac675bdaab0ef57a90fbf23480b37333c79ded9fb14",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
