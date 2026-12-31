export const name="skip-forward-duotone";
export const id="dl_86309868a5656c03f505";
export const url=new URL("../icons/media/playback-controls/skip-forward/skip-forward-duotone.svg?v=a76c0760fa058cbfbf9a1b7da7fb7fb43145dee3bfc24c4c381d1497bdf86e2c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
