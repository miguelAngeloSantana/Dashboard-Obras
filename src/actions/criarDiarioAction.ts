"use server";

import { prisma } from "@/lib/prisma";
import { uploadFoto } from "@/lib/uploadFoto";
import cloudinary from "@/lib/cloudinary";

import z from "zod";

const diarioSchema = z.object({
    obraId: z.string(),
    dataRegistro: z.coerce.date(),
    clima: z.enum([ "ENSOLARADO", "NUBLADO", "CHUVOSO", "VENTOSO", "TEMPESTADE", "NEVOEIRO", "OUTRO"]),
    climaDescricap: z.string().optional(),
    numeroFuncionario: z.coerce.number(),
    descricao: z.string(),
});

export async function criarDiario(formData: FormData){
    const ficheiros = formData.getAll("fotoDiario")
        .filter((item): item is File => item instanceof File && item.size > 0);



    const validarDados = diarioSchema.safeParse({
        obraId: formData.get("obraId"),
        dataRegistro: formData.get("dataRegistro"),
        clima: formData.get("clima"),
        climaDescricao: formData.get("climaDescricao"),
        numeroFuncionario: formData.get("numeroFuncionario"),
        descricao: formData.get("descricao")
    });

    if (!validarDados.success) {
        return {
            sucess: false,
            error: "Dados invalidos",
        }
    }

    if (ficheiros.length > 10) {
        return {
            sucess: false,
            error: "Há um limite de 10 fotografia"
        }
    }

    const formatosPermitidos = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp"
    ];

    for (const ficheiro of ficheiros) {
        if (ficheiro.size > 5 * 1024 * 1024) {
            return {
                sucess: false,
                error: `A foto ${ficheiro.name} ultra os 5 MB permitidos`
            }
        }
        
        if (!formatosPermitidos.includes(ficheiro.type)) {
            return {
                sucess: false,
                error: "Formato não permitido"
            }
        }
    }

    const dados = validarDados.data;
    const obra = await prisma.obra.findUnique({
        where: {
            id: dados.obraId
        },
        select: {
            id: true
        }
    })

    if (!obra) {
        return {
            sucess: false,
            error: "A obra selecionada não existe"
        }
    }


    const diarioId = crypto.randomUUID();

    const imagemCarregada: {
        url: string,
        publicId: string,
        nomeArquivo: string
    }[] = []

    try {
        for (const ficheiro of ficheiros) {
            const resultado = await uploadFoto(
                ficheiro,
            );

            imagemCarregada.push({
                url: resultado.secure_url,
                publicId: resultado.public_id,
                nomeArquivo: ficheiro.name
            })
        };

        const diario = await prisma.diarioObraDB.create({
            data: {
                id: diarioId,
                descricao: dados.descricao,
                obraId: dados.obraId,
                dataRegistro: dados.dataRegistro,
                clima: dados.clima,
                climaDescricap: dados.climaDescricap || null,
                numeroFuncionario: dados.numeroFuncionario,
                fotoObra: {
                    create: imagemCarregada
                }
            },
            include: {
                fotoObra: true,
                obra: {
                    select: {
                        id: true
                    }
                }
            }
          
        });

        return {
            sucess: true,
            data: diario
        }
    }catch(error) {
        console.log("Error ao criar as notas para o diario: ", error);

        await Promise.allSettled(
            imagemCarregada.map(imagem => cloudinary.uploader.destroy(imagem.publicId))
        );

        return {
            sucess: false,
            error: "Error ao criar o registro, foto anexada será deletada"
        }
    }
}