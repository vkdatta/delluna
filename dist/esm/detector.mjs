export const name="detector";
export const id="dl_4fd98f2998b3f482d981";
export const url=new URL("../icons/smart-home/sensors-detectors/detector/detector.svg?v=852d2ace02efcd88d9f6b7300cb9561483914b08fb1319ee2dda113448d178e1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
