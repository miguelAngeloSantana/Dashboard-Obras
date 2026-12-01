import { prisma } from "@/lib/prisma";
import FormDiarioNota from "@/components/FormDiarioNota";


export default async function FormDiario() {

    const obra = await prisma.obra.findMany({
        select: {
            id: true,
            nome: true
        },
        orderBy: {
            nome: "asc"
        }
    });

    return (
         <main className="max-w-200 mx-auto px-6 py-6">

            <h1 className="text-2xl font-bold text-center my-6">
                Adicionar registo ao Diário de Obras
            </h1>

            <FormDiarioNota obra={obra} />

        </main>
    )
    
}