import {useRouter} from "expo-router";
import { CatalogoScreen } from "../src/screens/CatalogoScreen";

import {Vinilo} from "../src/types/vinilo";

export default function IndexScreen() {
    const router = useRouter();

    const handleSeleccionarVinilo = (vinilo: Vinilo) => {
        router.push(`/${vinilo.id}`)
};

const handleIrAlCarrito = () => {
    router.push('/carrito');
};

return (
    <CatalogoScreen
        onSeleccionarVinilo={handleSeleccionarVinilo}
        onIrAlCarrito={handleIrAlCarrito}
    />
);
}