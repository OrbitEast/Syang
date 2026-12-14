import SYANGPages from "../../components/SYANGPages";
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return <SYANGPages kind="product" slug={slug}/>;}
