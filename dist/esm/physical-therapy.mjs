export const name="physical-therapy";
export const id="dl_92bd7705bca331769325";
export const url=new URL("../icons/health-medical/fitness-wellness/physical-therapy/physical-therapy.svg?v=2f0c69f51de60cb7324134e81bc5272dce4479ba18243ba3e248f9d798a1d4be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
