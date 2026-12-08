// Compatibilidade estática com links antigos; a URL canônica aponta para /casos/.
import PaginaCaso, { generateStaticParams as parametros, generateMetadata as metadados } from "../../casos/[slug]/page";
export const dynamicParams = false;
export function generateStaticParams() { return parametros(); }
export function generateMetadata(props) { return metadados(props); }
export default PaginaCaso;
