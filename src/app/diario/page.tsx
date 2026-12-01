import Link from "next/link";

import { prisma } from "@/lib/prisma";
import Image from "next/image";

export default async function Diario() {

    const diarios = await prisma.diarioObraDB.findMany({
        include: {
            obra: {
                select: {
                    nome: true
                }
            },
            fotoObra: true
        },

        orderBy: {
            dataRegistro: "desc"
        }
    });

    return (
        <main className="max-w-250 mx-auto p-6">
            <div className="flex justify-between items-center my-7 ">
                <h1 className="font-bold text-base sm:text-2xl text-center">Diario do Meste de Obras</h1>

                <Link 
                    href={"/diario/formDiario"}
                    className="border rounded-xl px-5 py-3 font-bold"    
                >
                    Novo Registro
                </Link>
            </div>

            <div className="space-y-5">
                {
                    diarios.map((diario) => (
                        <article key={diario.id} className="border border-zinc-800 rounded-xl p-5">
                            <h2 className="font-bold text-lg">{diario.obra.nome}</h2>

                            <p className="text-sm text-zinc-400">
                                {diario.dataRegistro.toLocaleDateString("pt-BR", { timeZone: "UTC" })}
                            </p>

                            <p className="mt-3">Condições Meteorologicas: {diario.clima}</p>

                            <p>Numero de fúncionarios presentes: {diario.numeroFuncionario}</p>

                            <p className="mt-3">{diario.descricao}</p>

                            <div className="flex flex-wrap gap-3 mt-4">
                                { diario.fotoObra.map(foto => (
                                    <Image 
                                        key={foto.id}
                                        src={foto.url}
                                        alt={foto.nomeArquivo || "Fotos salvas durante o registro dessa nota"}
                                        className="w-32 h-32 object-cover rounded-lg"
                                        width={500}
                                        height={500}
                                        loading="eager"
                                    />
                                )) }
                            </div>
                        </article>
                    ))
                }

                { diarios.length === 0 && (
                    <p className="text-center text-zinc-400">Sem registros salvos no momento</p>
                ) }
            </div>
        </main>
    )
}