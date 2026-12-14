import SYANGPages from "../../components/SYANGPages";
export default async function CategoryPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return <SYANGPages kind="category" slug={slug}/>;}
