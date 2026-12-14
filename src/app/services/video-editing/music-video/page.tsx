import Service,{generateMetadata as meta} from "../../[slug]/page";
const params=Promise.resolve({slug:"music-video"});
export function generateMetadata(){return meta({params})}
export default function Music(){return Service({params})}