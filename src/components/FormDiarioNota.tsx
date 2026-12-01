"use client";

import { z } from "zod";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { useRouter } from "next/navigation";
import { criarDiario } from "@/actions/criarDiarioAction";
import { useState, useTransition } from "react";


const schemaDiario = z.object({

    obraId: z.string().min(1, "Seleciona uma obra"),

    dataRegistro: z.date(),

    clima: z.enum([
        "ENSOLARADO",
        "NUBLADO",
        "CHUVOSO",
        "VENTOSO",
        "TEMPESTADE",
        "NEVOEIRO",
        "OUTRO"
    ]),

    climaDescricap: z.string().optional(),

    numeroFuncionario: z.number().int().min(0),

    descricao: z.string().trim().min(5, "A descrição é obrigatória"),

    fotoDiario: z
        .custom<FileList>()
        .refine(files => files && files.length > 0, "Seleciona pelo menos uma fotografia")
        .refine(files => files.length <= 10, "Máximo de 10 fotografias")
        .refine(
            files => Array.from(files).every(file => file.size <= 5 * 1024 * 1024),
            "Cada fotografia deve ter no máximo 5 MB"
        )
        .refine(
            files => Array.from(files).every(file =>
                ["image/jpeg", "image/png", "image/webp"].includes(file.type)
            ),
            "Formato de imagem inválido"
        )
})

type typeSchemaDiario = z.input<typeof schemaDiario>;
type typeSchemaDiarioOutput = z.output<typeof schemaDiario>;

type ObraOption = {
    id: string;
    nome: string;
};

type obra = {
    obra: ObraOption[];
};

export default function FormDiarioNota({ obra }: obra) {

    const router = useRouter();

    const [isPending, startTransition] = useTransition();
    const [erro, setErro] = useState<string | null>(null);

    const { register, handleSubmit, formState: {errors} } = useForm<typeSchemaDiario, typeSchemaDiarioOutput>({
        resolver: zodResolver(schemaDiario),
        defaultValues: {
            dataRegistro: new Date(),
            clima: "ENSOLARADO",
            climaDescricap: "",
            numeroFuncionario: 0,
            descricao: "",
            obraId: ""
        }
    })

    async function handleSubmitDiario(dados: typeSchemaDiario) {
        setErro(null);


        const formData = new FormData();

        formData.append("obraId", dados.obraId);
        formData.append("dataRegistro", dados.dataRegistro.toISOString());
        formData.append("clima", dados.clima);
        formData.append("climaDescricao", dados.climaDescricap ?? "");
        formData.append("numeroFuncionario", String(dados.numeroFuncionario));
        formData.append("descricao", dados.descricao);

        Array.from(dados.fotoDiario).forEach(foto => {
            formData.append("fotoDiario", foto)
        })

        startTransition(async() => {
            try {
                const resultado = await criarDiario(formData);
                if (!resultado.sucess) {
                    setErro(resultado.error || "");
                    return;
                }

                router.back()
                router.refresh();
            } catch(error) {
                console.error(error);
                setErro("Não foi possivel criar uma nota para o diario")
            }
        })
    }

    return (
        <div>
            <h1 className="text-2xl text-center my-4">Adicionar um novo registro</h1>
            <form 
                className="flex flex-col justify-center items-center"
                onSubmit={handleSubmit(handleSubmitDiario, (error) => console.log(error))}    
            >

                <div className="flex flex-col text-center justify-center mb-5 w-full">
                    <label>Selecione uma obra que esse registro pertence</label>
                    <select 
                        required
                        {...register("obraId")}    
                    >
                        <option value="" className="bg-zinc-600">Escolha uma obra</option>
                        { obra.map((registro) => (
                            <option 
                                key={registro.id} 
                                value={registro.id}
                                className="bg-zinc-800"
                            >
                                {registro.nome}
                            </option>
                        )) }
                    </select>

                    { errors.obraId && (
                        <p className="text-red-600 text-sm">{errors.obraId.message}</p>
                    ) }
                </div>

                <div className="flex flex-col text-center justify-center mb-5 w-full">
                    <label className="text-xs mb-4">Data do Acontecimento</label>
                    <input 
                        type="date"
                        required
                        placeholder="23/02/2026"
                        className="border border-bs-zinc-800 shadow-sm h-10 bg-zinc-900 rounded focus:outline p-3 
                            w-[40%] mx-auto"
                        {...register("dataRegistro", { valueAsDate: true })}
                    />

                    { errors.dataRegistro && (
                        <p className="text-red-600 text-sm">{errors.dataRegistro.message}</p>
                    ) }
                </div>

                <div className="flex flex-col text-center justify-center mb-5">
                    <label className="text-lg font-bold">Condições meteorologicas</label>
                    <select 
                        required 
                        className="cursor-pointer border border-bs-zinc-800 my-4 bg-zinc-900"
                        {...register("clima")}    
                    >
                        <option value="">...</option>
                        <option value="ENSOLARADO">ENSOLARADO</option>
                        <option value="NUBLADO">NUBLADO</option>
                        <option value="CHUVOSO">CHUVOSO</option>
                        <option value="VENTOSO">VENTOSO</option>
                        <option value="TEMPESTADE">TEMPESTADE</option>
                        <option value="NEVOEIRO">NEVOEIRO</option>
                        <option value="OUTRO">OUTRO</option>
                    </select>

                    { errors.clima && (
                        <p className="text-red-600 text-sm">{errors.clima.message}</p>
                    ) }
                </div>

                <div className="flex flex-col text-center justify-center mb-5 w-full">
                    <label className="text-lg font-bold">Descrição Climatica (Opcional) </label>
                    <input 
                        type="text"
                        className="border border-zinc-800 shadow-sm h-10 bg-zinc-900 rounded focus:outline p-3 
                            w-[40%] mx-auto"
                        {...register("climaDescricap")}

                    />
                </div>

                { errors.climaDescricap && (
                        <p className="text-red-600 text-sm">{errors.climaDescricap.message}</p>
                    ) }

                <div className="flex flex-col text-center justify-center mb-5 w-full">
                    <label>Numero de Funcionarios</label>
                    <input 
                        type="number"
                        required
                        placeholder="Ex: 8 "
                        className="border border-zinc-800 shadow-sm h-10 bg-zinc-900 rounded focus:outline p-3 
                            w-[40%] mx-auto"
                        {...register("numeroFuncionario", { valueAsNumber: true })}
                    />

                    { errors.numeroFuncionario && (
                        <p className="text-red-600 text-sm">{errors.numeroFuncionario.message}</p>
                    ) }
                </div>

                <div className="flex flex-col text-center justify-center mb-5 w-full">
                    <label>Descrição dos Acontecimentos</label>
                    <textarea 
                        rows={6}
                        placeholder="Descreva trabalhos realizados, acontecimentos, materias recebidos..."
                        className="border border-bs-zinc-800 bg-zinc-900 rounded p-3"
                        {...register("descricao")}
                    />

                    { errors.descricao && (
                        <p className="text-red-600 text-sm">{errors.descricao.message}</p>
                    ) }
                </div>

                <div className="flex flex-col text-center justify-center mb-5">
                    <label>Fotografia</label>
                    <input 
                        type="file"
                        multiple
                        accept="image/jpeg, image/png, image/webp"
                        required
                        placeholder="Adicionar fotografias: JPG, PNG ou WEBP"
                        className="border border-zinc-800 shadow-sm h-10 bg-zinc-900 rounded focus:outline p-3 
                            w-[80%] mx-auto cursor-pointer"
                        {...register("fotoDiario")}
                    />

                    { errors.fotoDiario && (
                        <p className="text-red-600 text-sm">{errors.fotoDiario.message}</p>
                    ) }
                </div>

                { erro && (
                    <p className="text-red-500 text-sm">
                    {erro}
                    </p>
                ) }

                <button
                    className="border mx-auto w-[40%] py-2 rounded-[14px] font-bold text-lg cursor-pointer hover:bg-gray-950 my-4" 
                    type="submit"  
                    disabled={isPending || obra.length === 0}
                >
                    { isPending ? "A guardar registo..." : "Guardar registo"}
                </button> 
            </form>
        </div>
    )
}