export const name="physical-therapy";
export const id="dl_92bd7705bca331769325";
export const url=new URL("../icons/health-medical/fitness-wellness/physical-therapy/physical-therapy.svg?v=d15d7c1e2584235227d15f4218a85b70675a6f5fdaca731c399e528e7b1a5a54",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
