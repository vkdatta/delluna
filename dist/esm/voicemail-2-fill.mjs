export const name="voicemail-2-fill";
export const id="dl_1a0da3dac10b5798dda8";
export const url=new URL("../icons/media/music-audio/voicemail-2/voicemail-2-fill.svg?v=aaf6ebfbaf259344ceda643fb762b4038caca9f77111981063dd0ef26bc7d50d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
