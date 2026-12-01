import cloudinary from "@/lib/cloudinary";
import { UploadApiResponse } from "cloudinary";

export async function uploadFoto(
    file: File,
): Promise<UploadApiResponse> {
    
    const buffer = Buffer.from(await file.arrayBuffer());

    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream({
            folder: "/diario/formDiario",
            resource_type: "image",
            transformation: [
                { width: 1600, height: 1600, crop: "limit" },
                { quality: "auto" },
                { fetch_format: "auto" }
            ]
        }, (error, result) => {
            if (error || !result) {
                reject(error ?? new Error("Erros ao upload da image"));
                return;
            };

            resolve(result);
        })

        uploadStream.end(buffer)
    })
}